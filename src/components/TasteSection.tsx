import ChapterSection from '@/components/ChapterSection'
import type { TasteEntry } from '@/data'

export default function TasteSection({ entries }: { entries: TasteEntry[] }) {
  return (
    <ChapterSection
      sectionId="taste"
      titleId="taste-heading"
      eyebrow="off-screen"
      title="currently into"
      blurb="watching, reading, and listening when work is not running."
    >
      <div className="divide-y divide-[var(--color-medium-gray)]/60 border-y border-[var(--color-medium-gray)]/60">
        {entries.map((entry) => (
          <article key={entry.label} className="grid gap-1 py-3.5 sm:grid-cols-[7.5rem_1fr] sm:gap-5 sm:py-4">
            <p className="text-[10px] sm:text-xs tracking-[0.12em] text-[var(--color-nothing-red)]">
              {entry.label}
            </p>
            {entry.items.length > 0 ? (
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {entry.items.map((item) =>
                  item.href ? (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[var(--color-off-white)] underline decoration-[var(--color-medium-gray)] underline-offset-4 hover:text-[var(--color-nothing-red)] hover:decoration-[var(--color-nothing-red)] transition-colors"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <span key={item.name} className="text-sm text-[var(--color-off-white)]">
                      {item.name}
                    </span>
                  )
                )}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </ChapterSection>
  )
}
