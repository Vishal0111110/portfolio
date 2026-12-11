import ChapterSection from '@/components/ChapterSection'
import { CARD_HOVER } from '@/lib/cardHover'
import type { NowEntry } from '@/data'

export default function NowSection({ entries }: { entries: NowEntry[] }) {
  return (
    <ChapterSection
      sectionId="now"
      titleId="now-heading"
      eyebrow="this week"
      title="right now"
      blurb="plans, in-progress work, and one optimistic market thesis."
    >
      <div className="grid gap-3 sm:gap-4">
        {entries.map((entry, index) => (
          <article
            key={entry.label}
            className={`glass-mono rounded-lg border border-[var(--color-medium-gray)]/60 p-4 sm:p-5 ${CARD_HOVER}`}
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-[10px] sm:text-xs tracking-[0.12em] text-[var(--color-nothing-red)]">
                {entry.label}
              </p>
              <span className="text-[10px] text-[var(--color-accent-gray)] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-off-white)] leading-[1.65]">
              {entry.text}
            </p>
          </article>
        ))}
      </div>
    </ChapterSection>
  )
}
