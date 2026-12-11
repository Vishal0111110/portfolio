'use client';

import { useEffect, useState } from 'react';

interface VisitorTrackerProps {
  enabled?: boolean;
}

interface VisitorNotice {
  ip: string;
  location: string;
  isp: string;
  organization: string;
  asn: string;
  vpnLikelihood: number;
  vpnBasis: string;
  pagePath: string;
  protocol: string;
  observedAt: string;
  events: Array<{ time: string; message: string }>;
}

export default function VisitorTracker({ enabled = true }: VisitorTrackerProps) {
  const [notice, setNotice] = useState<VisitorNotice | null>(null);
  const [reportMode, setReportMode] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const timer = window.setTimeout(() => setReportMode(true), 30_000);
    return () => window.clearTimeout(timer);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const trackVisitor = async () => {
      try {
        const incomingAt = new Date().toLocaleTimeString();

        // Get client IP using a free IP service
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();
        const ip = ipData.ip;
        const ipResolvedAt = new Date().toLocaleTimeString();

        // Get user agent and referrer
        const userAgent = navigator.userAgent;
        const referrer = document.referrer || undefined;
        const path = window.location.pathname;

        // Send visitor data to our API
        const response = await fetch('/api/track-visitor', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ip,
            user_agent: userAgent,
            referrer,
            path,
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error('API request failed:', response.status, errorText);
          throw new Error(`API returned ${response.status}: ${errorText}`);
        }

        const result = await response.json();
        if (!result.success || !result.data?.ip) return;

        const storageKey = 'portfolio-visitor-notice-shown';
        try {
          if (sessionStorage.getItem(storageKey)) return;
          sessionStorage.setItem(storageKey, 'true');
        } catch {
          // Keep the notice available if session storage is disabled.
        }

        setNotice({
          ip: result.data.ip,
          location: result.data.location || 'location unavailable',
          isp: result.data.isp || 'unavailable',
          organization: result.data.organization || 'unavailable',
          asn: result.data.asn ? `AS${result.data.asn}` : 'unavailable',
          vpnLikelihood: result.data.vpnEstimate?.score ?? 18,
          vpnBasis: result.data.vpnEstimate?.basis || 'no direct indicator found',
          pagePath: path,
          protocol: window.location.protocol.replace(':', ''),
          observedAt: new Date().toLocaleTimeString(),
          events: [
            { time: incomingAt, message: 'incoming page request' },
            { time: ipResolvedAt, message: 'public ip resolved' },
            { time: new Date().toLocaleTimeString(), message: 'approx. network metadata ready' },
          ],
        });
      } catch (error) {
        console.error('Error tracking visitor:', error);
      }
    };

    // Track visitor on page load
    trackVisitor();
  }, [enabled]);

  if (!notice) return null;

  return (
    <aside
      role="status"
      aria-live="polite"
      className="fixed right-4 top-20 z-[60] w-[min(23rem,calc(100vw-2rem))] border border-[var(--color-medium-gray)] border-l-2 border-l-[var(--color-nothing-red)] bg-[var(--color-off-black)]/95 p-4 font-mono text-xs text-[var(--color-off-white)] shadow-xl backdrop-blur-md animate-in slide-in-from-right-3 duration-300"
    >
      <div className="flex items-start justify-between gap-3 border-b border-[var(--color-medium-gray)] pb-2">
        <div>
          <p className="text-[var(--color-nothing-red)]">{reportMode ? 'surveillance report' : 'visitor detected'} <span className="text-green-400">[online]</span></p>
          <p className="mt-1 text-[10px] text-[var(--color-accent-gray)]">session scan // {notice.observedAt}</p>
        </div>
        <button
          type="button"
          onClick={() => setNotice(null)}
          aria-label="Dismiss visitor notice"
          className="text-[var(--color-accent-gray)] hover:text-[var(--color-off-white)]"
        >
          ×
        </button>
      </div>
      {!reportMode ? (
        <>
          <div className="mt-3 space-y-1 text-[10px] leading-relaxed text-[var(--color-accent-gray)]" aria-label="visitor event log">
            {notice.events.map((event) => (
              <p key={`${event.time}-${event.message}`}><span className="text-green-400">[{event.time}]</span> {event.message}</p>
            ))}
          </div>
          <p className="mt-3 text-[10px] text-[var(--color-accent-gray)]">connection summary</p>
          <dl className="mt-1 grid grid-cols-[6rem_1fr] gap-x-2 gap-y-1 text-[11px] leading-relaxed">
            <dt className="text-[var(--color-accent-gray)]">public ip</dt>
            <dd className="break-all">{notice.ip}</dd>
            <dt className="text-[var(--color-accent-gray)]">approx. location</dt>
            <dd>{notice.location}</dd>
            <dt className="text-[var(--color-accent-gray)]">isp</dt>
            <dd>{notice.isp}</dd>
            <dt className="text-[var(--color-accent-gray)]">network / asn</dt>
            <dd className="break-words">{notice.organization} · {notice.asn}</dd>
            <dt className="text-[var(--color-accent-gray)]">vpn-ish likelihood</dt>
            <dd>{notice.vpnLikelihood}% · {notice.vpnBasis}</dd>
            <dt className="text-[var(--color-accent-gray)]">path / transport</dt>
            <dd className="break-all">{notice.pagePath} · {notice.protocol}</dd>
          </dl>
        </>
      ) : (
        <div className="my-3 border-y border-[var(--color-medium-gray)] py-3">
          <p className="text-[var(--color-nothing-red)]">still here?</p>
          <p className="mt-1 text-[11px] leading-relaxed">you’ve spent 00:30 exploring my portfolio.</p>
          <p className="mt-1 text-[10px] leading-relaxed text-[var(--color-accent-gray)]">no vulnerabilities detected in this visitor. curiosity level: high.</p>
          <p className="mt-2 text-[10px] text-green-400">anyway, thanks for stopping by.</p>
        </div>
      )}
      <p className="mt-3 border-t border-[var(--color-medium-gray)] pt-2 text-[10px] leading-relaxed text-[var(--color-accent-gray)]">
        relax, i’m just a guy who builds random stuff to piss people. i’m loaded with logic, not money, so this regex is standing in for a paid threat feed. don’t cite it in court. no device or file access.
      </p>
    </aside>
  );
}
