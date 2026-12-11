import { NextRequest, NextResponse } from 'next/server';
import { isIP } from 'node:net';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { Resend } from 'resend';
import { projects } from '@/data/projects';

const PUBLIC_VISITOR_THRESHOLD = 5;
const PUBLIC_ANALYTICS_COLLECTION = 'visitor_analytics_public';

// Types
interface VisitorData {
  ip: string;
  city: string | null;
  region: string | null;
  country: string | null;
  country_code: string | null;
  continent: string | null;
  latitude: number | null;
  longitude: number | null;
  timezone: string | null;
  isp: string | null;
  organization: string | null;
  network_domain: string | null;
  asn: string | null;
  user_agent: string;
  referrer: string | null;
  timestamp: Date;
  path: string | null;
}

interface IPGeolocationData {
  ip: string;
  city: string | null;
  region: string | null;
  country: string | null;
  country_code: string | null;
  continent: string | null;
  latitude: number | null;
  longitude: number | null;
  timezone: string | null;
  isp: string | null;
  organization: string | null;
  network_domain: string | null;
  asn: string | null;
}

// Environment variables
const FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID;
const FIREBASE_CLIENT_EMAIL = process.env.FIREBASE_CLIENT_EMAIL;
const FIREBASE_PRIVATE_KEY = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const YOUR_EMAIL = process.env.YOUR_EMAIL || 'buyyarapuvishalgaurav616@gmail.com';

// Firebase Admin initialization
let db: any = null;

function getFirebaseDB() {
  if (!db && FIREBASE_PROJECT_ID && FIREBASE_CLIENT_EMAIL && FIREBASE_PRIVATE_KEY) {
    if (!getApps().length) {
      initializeApp({
        credential: cert({
          projectId: FIREBASE_PROJECT_ID,
          clientEmail: FIREBASE_CLIENT_EMAIL,
          privateKey: FIREBASE_PRIVATE_KEY,
        }),
      });
    }
    db = getFirestore();
  }
  return db;
}

// Fetch IP geolocation data
async function getIPGeolocation(ip: string): Promise<IPGeolocationData> {
  try {
    const fields = 'ip,success,message,city,region,country,country_code,continent,latitude,longitude,timezone.id,connection.asn,connection.org,connection.isp,connection.domain';
    const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=${fields}`, {
      cache: 'no-store',
    });
    if (!response.ok) {
      throw new Error('Failed to fetch geolocation data');
    }
    const data = await response.json();
    if (!data.success) throw new Error(data.message || 'IP lookup failed');
    const connection = data.connection || {};
    return {
      ip: data.ip || ip,
      city: data.city || null,
      region: data.region || null,
      country: data.country || null,
      country_code: data.country_code || null,
      continent: data.continent || null,
      latitude: data.latitude || null,
      longitude: data.longitude || null,
      timezone: data.timezone?.id || null,
      isp: connection.isp || null,
      organization: connection.org || null,
      network_domain: connection.domain || null,
      asn: connection.asn ? String(connection.asn) : null,
    };
  } catch (error) {
    console.error('Error fetching IP geolocation:', error);
    return { ip, city: null, region: null, country: null, country_code: null, continent: null, latitude: null, longitude: null, timezone: null, isp: null, organization: null, network_domain: null, asn: null };
  }
}

function estimateVpnLikelihood(isp: string | null, organization: string | null, domain: string | null) {
  const networkLabel = [isp, organization, domain].filter(Boolean).join(' ').toLowerCase();
  const knownVpnName = /\b(nordvpn|surfshark|expressvpn|proton ?vpn|mullvad|cyberghost|windscribe|ipvanish|private internet access)\b/i.test(networkLabel);
  const vpnKeyword = /\b(vpn|proxy|private relay|tor exit)\b/i.test(networkLabel);
  const hostingName = /\b(aws|amazon web services|azure|google cloud|digitalocean|hetzner|ovh|vultr|linode|leaseweb|hosting|datacenter|data center|cloud)\b/i.test(networkLabel);

  if (knownVpnName) return { score: 88, basis: 'vpn provider name matched' };
  if (vpnKeyword) return { score: 78, basis: 'vpn or proxy keyword matched' };
  if (hostingName) return { score: 58, basis: 'hosting name matched; hosting is not proof of vpn' };
  return { score: 18, basis: 'no direct vpn indicator found' };
}

function maskPublicIp(ip: string): string {
  if (ip.includes('.')) {
    const octets = ip.split('.');
    return octets.length === 4 ? `${octets[0]}.${octets[1]}.x.x` : 'masked';
  }
  if (ip.includes(':')) return `${ip.split(':').slice(0, 2).join(':')}:…`;
  return 'masked';
}

function getPublicPage(path: string): { id: string; label: string } {
  if (path === '/') return { id: 'page_home', label: 'home' };

  const projectSlug = path.match(/^\/work\/([a-z0-9-]+)$/i)?.[1];
  const project = projects.find((entry) => entry.slug === projectSlug);
  if (project?.slug) return { id: `page_${project.slug}`, label: project.name };

  return { id: 'page_other', label: 'other pages' };
}

function getPublicReferrer(referrer: string | null): string {
  if (!referrer) return 'direct';

  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (host.includes('linkedin')) return 'linkedin';
    if (host.includes('github')) return 'github';
    if (host.includes('google')) return 'google';
    if (host.includes('bing')) return 'bing';
    return 'other';
  } catch {
    return 'other';
  }
}

// Send email notification
async function sendVisitorEmail(visitorData: VisitorData) {
  if (!RESEND_API_KEY || !YOUR_EMAIL) {
    console.log('Email notification skipped: Missing API credentials');
    console.error('Email config check:', {
      hasApiKey: !!RESEND_API_KEY,
      hasEmail: !!YOUR_EMAIL,
      email: YOUR_EMAIL,
    });
    return;
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    
    const location = visitorData.city
      ? `${visitorData.city}, ${visitorData.region || ''}, ${visitorData.country || ''}`.replace(/,\s*,/g, ',').trim()
      : 'Unknown location';

    console.log('Attempting to send email to:', YOUR_EMAIL);

    const result = await resend.emails.send({
      from: 'Portfolio Visitor <onboarding@resend.dev>',
      to: YOUR_EMAIL,
      subject: `🌐 New Visitor to Your Portfolio - ${visitorData.timestamp.toLocaleString()}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #333; border-bottom: 2px solid #ff3b30; padding-bottom: 10px;">
            New Website Visitor
          </h2>
          
          <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #666;">Visitor Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">IP Address:</td>
                <td style="padding: 8px; color: #666;">${visitorData.ip}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">Location:</td>
                <td style="padding: 8px; color: #666;">${location}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">Country:</td>
                <td style="padding: 8px; color: #666;">${visitorData.country || 'Unknown'} (${visitorData.country_code || 'N/A'})</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">ISP / Organization:</td>
                <td style="padding: 8px; color: #666;">${visitorData.isp || 'Unknown'} / ${visitorData.organization || 'Unknown'}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">ASN:</td>
                <td style="padding: 8px; color: #666;">${visitorData.asn ? `AS${visitorData.asn}` : 'Unknown'}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">Coordinates:</td>
                <td style="padding: 8px; color: #666;">${visitorData.latitude && visitorData.longitude ? `${visitorData.latitude}, ${visitorData.longitude}` : 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">Timezone:</td>
                <td style="padding: 8px; color: #666;">${visitorData.timezone || 'Unknown'}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">Timestamp:</td>
                <td style="padding: 8px; color: #666;">${visitorData.timestamp.toLocaleString()}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">Page:</td>
                <td style="padding: 8px; color: #666;">${visitorData.path || '/'}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">Referrer:</td>
                <td style="padding: 8px; color: #666;">${visitorData.referrer || 'Direct visit'}</td>
              </tr>
            </table>
          </div>

          <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0; font-size: 12px; color: #666;">
            <strong>User Agent:</strong><br/>
            <code style="word-break: break-all;">${visitorData.user_agent}</code>
          </div>

          <p style="color: #999; font-size: 12px; text-align: center; margin-top: 30px;">
            This is an automated notification from your portfolio website.
          </p>
        </div>
      `,
    });
    
    console.log('Visitor email sent successfully:', result);
  } catch (error) {
    console.error('Error sending visitor email:', error);
    console.error('Email error details:', JSON.stringify(error, null, 2));
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ip, user_agent, referrer, path } = body;

    if (typeof ip !== 'string' || isIP(ip) === 0 || typeof user_agent !== 'string' || !user_agent) {
      return NextResponse.json(
        { error: 'Missing required fields: ip and user_agent' },
        { status: 400 }
      );
    }

    // Get geolocation data
    const geoData = await getIPGeolocation(ip);

    // Create visitor data object
    const visitorData: VisitorData = {
      ip: geoData.ip,
      city: geoData.city,
      region: geoData.region,
      country: geoData.country,
      country_code: geoData.country_code,
      continent: geoData.continent,
      latitude: geoData.latitude,
      longitude: geoData.longitude,
      timezone: geoData.timezone,
      isp: geoData.isp,
      organization: geoData.organization,
      network_domain: geoData.network_domain,
      asn: geoData.asn,
      user_agent,
      referrer: referrer || null,
      timestamp: new Date(),
      path: path || null,
    };

    // Store in Firebase Firestore if configured
    const firebaseDB = getFirebaseDB();
    if (firebaseDB) {
      try {
        const batch = firebaseDB.batch();
        batch.set(firebaseDB.collection('visitors').doc(), visitorData);

        const aggregateCollection = firebaseDB.collection(PUBLIC_ANALYTICS_COLLECTION);
        batch.set(aggregateCollection.doc('summary'), {
          kind: 'summary',
          totalVisits: FieldValue.increment(1),
          updatedAt: FieldValue.serverTimestamp(),
        }, { merge: true });

        const page = getPublicPage(visitorData.path || '/');
        const countryCode = visitorData.country_code?.toLowerCase().replace(/[^a-z]/g, '') || 'unknown';
        const referrerSource = getPublicReferrer(visitorData.referrer);
        const counters = [
          { id: page.id, kind: 'page', label: page.label },
          { id: `country_${countryCode}`, kind: 'country', label: visitorData.country || 'unknown' },
          { id: `source_${referrerSource}`, kind: 'source', label: referrerSource },
        ];

        counters.forEach(({ id, kind, label }) => {
          batch.set(aggregateCollection.doc(id), {
            kind,
            label,
            count: FieldValue.increment(1),
          }, { merge: true });
        });

        await batch.commit();
        console.log('Visitor and aggregate data stored in Firebase Firestore');
      } catch (dbError) {
        console.error('Error storing visitor data in Firebase:', dbError);
        console.error('Firebase config check:', {
          hasProjectId: !!FIREBASE_PROJECT_ID,
          hasClientEmail: !!FIREBASE_CLIENT_EMAIL,
          hasPrivateKey: !!FIREBASE_PRIVATE_KEY,
        });
      }
    } else {
      console.log('Firebase not configured, skipping database storage');
      console.error('Firebase config check:', {
        hasProjectId: !!FIREBASE_PROJECT_ID,
        hasClientEmail: !!FIREBASE_CLIENT_EMAIL,
        hasPrivateKey: !!FIREBASE_PRIVATE_KEY,
      });
    }

    // Send email notification
    await sendVisitorEmail(visitorData);

    const vpnEstimate = estimateVpnLikelihood(visitorData.isp, visitorData.organization, visitorData.network_domain);

    return NextResponse.json({ 
      success: true, 
      message: 'Visitor tracked successfully',
      data: {
        ip: visitorData.ip,
        maskedIp: maskPublicIp(visitorData.ip),
        location: visitorData.city ? `${visitorData.city}, ${visitorData.country}` : 'Unknown',
        isp: visitorData.isp,
        organization: visitorData.organization,
        networkDomain: visitorData.network_domain,
        asn: visitorData.asn,
        vpnEstimate,
        timestamp: visitorData.timestamp,
      }
    });

  } catch (error) {
    console.error('Error tracking visitor:', error);
    return NextResponse.json(
      { error: 'Failed to track visitor' },
      { status: 500 }
    );
  }
}

export const dynamic = 'force-dynamic';

export async function GET() {
  const firebaseDB = getFirebaseDB();
  if (!firebaseDB) {
    return NextResponse.json({ available: false }, { status: 200 });
  }

  try {
    const snapshot = await firebaseDB.collection(PUBLIC_ANALYTICS_COLLECTION).get();
    const counters = snapshot.docs.map((doc: { data: () => Record<string, unknown> }) => doc.data());
    const summaryDocument = snapshot.docs.find((doc: { id: string }) => doc.id === 'summary');
    const summary = summaryDocument?.data();
    const visibleCounters = (kind: string) => counters
      .filter((counter: any) => counter.kind === kind && Number(counter.count) >= PUBLIC_VISITOR_THRESHOLD)
      .map((counter: any) => ({ label: String(counter.label), count: Number(counter.count) }))
      .sort((left: { count: number }, right: { count: number }) => right.count - left.count)
      .slice(0, 5);

    const totalVisits = Number(summary?.totalVisits || 0);
    return NextResponse.json({
      available: true,
      totalVisits: totalVisits >= PUBLIC_VISITOR_THRESHOLD ? totalVisits : null,
      initializedAt: summaryDocument?.createTime?.toDate().toISOString() || null,
      countries: visibleCounters('country'),
      pages: visibleCounters('page'),
      sources: visibleCounters('source'),
      updatedAt: summary?.updatedAt instanceof Date ? summary.updatedAt.toISOString() : null,
    }, {
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' },
    });
  } catch (error) {
    console.error('Error reading public visitor aggregates:', error);
    return NextResponse.json({ available: false }, { status: 503 });
  }
}
