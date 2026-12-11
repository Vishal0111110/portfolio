import ChapterSection from '@/components/ChapterSection'
import TiltCard from '@/components/TiltCard'
import { CARD_HOVER } from '@/lib/cardHover'
import type { NowEntry } from '@/data'

export default function NowSection({ entries }: { entries: NowEntry[] }) {
  return (
    <ChapterSection
      sectionId="now"
      titleId="now-heading"
      eyebrow="this week"
      title="right now"
      compact
    >
      <div className="border-y border-[var(--color-medium-gray)]/70">
        {entries.map((entry, index) => (
          <TiltCard key={`${entry.label}-${index}`} className={`grid grid-cols-[1.5rem_4.25rem_1fr] items-baseline gap-2 border-b border-[var(--color-medium-gray)]/45 px-2 py-3 last:border-b-0 sm:grid-cols-[2rem_6rem_1fr] sm:gap-3 sm:py-3.5 ${CARD_HOVER}`}>
            <span className="font-mono text-[10px] tabular-nums text-[var(--color-accent-gray)]/70">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="text-[10px] sm:text-xs tracking-[0.08em] text-[var(--color-nothing-red)]">
              {entry.label}
            </p>
            {entry.href ? (
              <a
                href={entry.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-normal text-[var(--color-off-white)] leading-[1.5] hover:text-[var(--color-nothing-red)] transition-colors"
              >
                {entry.text} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p className="text-sm font-normal text-[var(--color-off-white)] leading-[1.5]">
                {entry.text}
              </p>
            )}
          </TiltCard>
        ))}
      </div>
    </ChapterSection>
  )
}
