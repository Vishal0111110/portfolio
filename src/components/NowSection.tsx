import ChapterSection from '@/components/ChapterSection'
import type { NowEntry } from '@/data'

export default function NowSection({ entries }: { entries: NowEntry[] }) {
  return (
    <ChapterSection
      sectionId="now"
      titleId="now-heading"
      eyebrow="this week"
      title="right now"
      blurb="work, reading, and weekend plans."
    >
      <div className="divide-y divide-[var(--color-medium-gray)]/60 border-y border-[var(--color-medium-gray)]/60">
        {entries.map((entry, index) => (
          <article key={`${entry.label}-${index}`} className="grid grid-cols-[4.5rem_1fr] gap-3 py-3.5 sm:grid-cols-[6.5rem_1fr] sm:gap-5 sm:py-4">
            <p className="text-[10px] sm:text-xs tracking-[0.12em] text-[var(--color-nothing-red)]">
              {entry.label}
            </p>
            {entry.href ? (
              <a
                href={entry.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--color-off-white)] leading-[1.55] hover:text-[var(--color-nothing-red)] transition-colors"
              >
                {entry.text} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p className="text-sm text-[var(--color-off-white)] leading-[1.55]">
                {entry.text}
              </p>
            )}
          </article>
        ))}
      </div>
    </ChapterSection>
  )
}
