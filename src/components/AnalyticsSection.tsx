'use client'

import { useEffect, useState } from 'react'
import ChapterSection from '@/components/ChapterSection'
import TiltCard from '@/components/TiltCard'
import { CARD_HOVER } from '@/lib/cardHover'

interface AggregateRow {
  label: string
  count: number
}

interface PublicAnalytics {
  available: boolean
  totalVisits: number | null
  initializedAt: string | null
  countries: AggregateRow[]
  pages: AggregateRow[]
  sources: AggregateRow[]
}

const emptyAnalytics: PublicAnalytics = {
  available: false,
  totalVisits: null,
  initializedAt: null,
  countries: [],
  pages: [],
  sources: [],
}

export default function AnalyticsSection() {
  const [analytics, setAnalytics] = useState<PublicAnalytics | null>(null)

  useEffect(() => {
    let isActive = true

    const loadAnalytics = async () => {
      try {
        const response = await fetch('/api/track-visitor', { cache: 'no-store' })
        if (!response.ok) throw new Error('analytics request failed')
        const result: PublicAnalytics = await response.json()
        if (isActive) setAnalytics(result)
      } catch {
        if (isActive) setAnalytics(emptyAnalytics)
      }
    }

    loadAnalytics()
    const refreshId = window.setInterval(loadAnalytics, 5 * 60 * 1000)

    return () => {
      isActive = false
      window.clearInterval(refreshId)
    }
  }, [])

  const groups = analytics ? [
    { label: 'countries', rows: analytics.countries },
    { label: 'popular pages', rows: analytics.pages },
    { label: 'referrers', rows: analytics.sources },
  ] : []

  return (
    <ChapterSection
      sectionId="analytics"
      titleId="analytics-heading"
      eyebrow="public aggregates"
      title="site pulse"
      blurb="only broad totals are shown here; individual visits stay private."
      compact
    >
      <div className="border-y border-[var(--color-medium-gray)]/70">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--color-medium-gray)]/45 py-3">
          <div>
            <p className="mb-1 text-[10px] tracking-[0.1em] text-[var(--color-nothing-red)]">new feature · public analytics</p>
            <p className="text-[10px] tracking-[0.1em] text-[var(--color-accent-gray)]">recorded page visits</p>
            <p className="mt-1 font-mono text-xl font-normal text-[var(--color-off-white)] tabular-nums">
              {analytics?.totalVisits ?? (analytics?.available ? 'warming up' : 'offline')}
            </p>
          </div>
          <p className="text-[10px] text-[var(--color-accent-gray)]">
            {analytics?.available ? 'small groups hidden until 5 visits' : 'aggregate storage is not configured'}
          </p>
        </div>

        {analytics?.available && analytics.initializedAt ? (
          <p className="border-b border-[var(--color-medium-gray)]/45 py-2 text-[10px] text-[var(--color-accent-gray)]">
            aggregate tracking initialized {new Date(analytics.initializedAt).toLocaleString()}
          </p>
        ) : null}

        {analytics?.available ? (
          <div className="grid gap-x-6 sm:grid-cols-3 sm:gap-x-5">
            {groups.map((group) => (
              <TiltCard key={group.label} className={`border-b border-[var(--color-medium-gray)]/45 px-2 py-3 last:border-0 sm:border-0 ${CARD_HOVER}`}>
                <p className="mb-2 text-[10px] tracking-[0.1em] text-[var(--color-nothing-red)]">{group.label}</p>
                {group.rows.length ? (
                  <ul className="space-y-1.5">
                    {group.rows.map((row) => (
                      <li key={row.label} className="flex justify-between gap-2 text-xs text-[var(--color-off-white)]">
                        <span className="truncate">{row.label}</span>
                        <span className="shrink-0 font-mono tabular-nums text-[var(--color-accent-gray)]">{row.count}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[11px] text-[var(--color-accent-gray)]">not enough visits yet</p>
                )}
              </TiltCard>
            ))}
          </div>
        ) : (
          <p className="py-3 text-xs leading-relaxed text-[var(--color-accent-gray)]">
            no numbers made up for the aesthetic. configure the existing firebase store to publish aggregate counts.
          </p>
        )}
      </div>
    </ChapterSection>
  )
}
