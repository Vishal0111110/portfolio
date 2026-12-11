import ChapterSection from '@/components/ChapterSection'
import type { TasteEntry } from '@/data'

export default function TasteSection({ entries }: { entries: TasteEntry[] }) {
  return (
    <ChapterSection
      sectionId="taste"
      titleId="taste-heading"
      eyebrow="off-screen"
      title="currently into"
      compact
    >
      <div className="grid gap-x-6 sm:grid-cols-2 sm:gap-x-8">
        {entries.map((entry) => (
          <article key={entry.label} className="border-t border-[var(--color-medium-gray)]/60 py-3">
            <p className="mb-2 text-[10px] tracking-[0.12em] text-[var(--color-nothing-red)]">
              {entry.label}
            </p>
            {entry.items.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {entry.items.map((item) =>
                  item.href ? (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[var(--color-medium-gray)]/65 px-2 py-1 text-[11px] leading-tight text-[var(--color-off-white)] hover:border-[var(--color-nothing-red)]/70 hover:text-[var(--color-nothing-red)] transition-colors"
                    >
                      {item.name} ↗
                    </a>
                  ) : (
                    <span key={item.name} className="border border-[var(--color-medium-gray)]/65 px-2 py-1 text-[11px] leading-tight text-[var(--color-off-white)]">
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
