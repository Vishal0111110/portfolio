'use client';

import { useEffect, useState } from 'react';

interface VisitorTrackerProps {
  enabled?: boolean;
}

interface VisitorNotice {
  ip: string;
  location: string;
  pagePath: string;
  protocol: string;
  observedAt: string;
}

export default function VisitorTracker({ enabled = true }: VisitorTrackerProps) {
  const [notice, setNotice] = useState<VisitorNotice | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const trackVisitor = async () => {
      try {
        // Get client IP using a free IP service
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();
        const ip = ipData.ip;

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
          pagePath: path,
          protocol: window.location.protocol.replace(':', ''),
          observedAt: new Date().toLocaleTimeString(),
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
          <p className="text-[var(--color-nothing-red)]">visitor detected <span className="text-green-400">[online]</span></p>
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
      <p className="mt-3 text-[10px] text-[var(--color-accent-gray)]">connection summary</p>
      <dl className="mt-1 grid grid-cols-[6rem_1fr] gap-x-2 gap-y-1 text-[11px] leading-relaxed">
        <dt className="text-[var(--color-accent-gray)]">public ip</dt>
        <dd className="break-all">{notice.ip}</dd>
        <dt className="text-[var(--color-accent-gray)]">approx. location</dt>
        <dd>{notice.location}</dd>
        <dt className="text-[var(--color-accent-gray)]">requested path</dt>
        <dd className="break-all">{notice.pagePath}</dd>
        <dt className="text-[var(--color-accent-gray)]">transport</dt>
        <dd>{notice.protocol}</dd>
      </dl>
      <p className="mt-3 border-t border-[var(--color-medium-gray)] pt-2 text-[10px] leading-relaxed text-[var(--color-accent-gray)]">
        relax, i’m just a guy who builds random stuff to piss people. this site records your public ip for visitor analytics; no access to your device or files.
      </p>
    </aside>
  );
}
