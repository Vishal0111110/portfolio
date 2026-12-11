import ChapterSection from '@/components/ChapterSection'
import TiltCard from '@/components/TiltCard'
import { CARD_HOVER } from '@/lib/cardHover'
import type { TasteEntry } from '@/data'

export default function TasteSection({ entries, onRecommend }: { entries: TasteEntry[]; onRecommend: () => void }) {
  const featuredTrack = entries.find((entry) => entry.label === 'music')?.items.find((item) => item.name === 'kabira encore')

  return (
    <ChapterSection
      sectionId="taste"
      titleId="taste-heading"
      eyebrow="off-screen"
      title="currently into"
      compact
    >
      {featuredTrack ? (
        <TiltCard className={`mb-4 flex items-center justify-between gap-4 border-y border-[var(--color-medium-gray)]/70 px-2 py-3 sm:mb-5 sm:py-4 ${CARD_HOVER}`}>
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--color-nothing-red)]/50 text-xs text-[var(--color-nothing-red)]" aria-hidden="true">
              ♫
            </span>
            <div className="min-w-0">
              <p className="text-[9px] tracking-[0.12em] text-[var(--color-accent-gray)]">on repeat</p>
              <p className="truncate text-sm text-[var(--color-off-white)]">{featuredTrack.name}</p>
              {featuredTrack.artist ? (
                <p className="truncate text-[10px] text-[var(--color-accent-gray)]">{featuredTrack.artist}</p>
              ) : null}
            </div>
          </div>
          {featuredTrack.href ? (
            <a
              href={featuredTrack.href}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-[10px] tracking-[0.08em] text-[var(--color-accent-gray)] transition-colors hover:text-[var(--color-nothing-red)]"
            >
              listen ↗
            </a>
          ) : null}
        </TiltCard>
      ) : null}
      <div className="grid gap-x-6 sm:grid-cols-2 sm:gap-x-8">
        {entries.map((entry) => (
          <TiltCard key={entry.label} className={`border-t border-[var(--color-medium-gray)]/60 px-2 py-3 ${CARD_HOVER}`}>
            <p className="mb-2 text-[10px] tracking-[0.12em] text-[var(--color-nothing-red)]">
              {entry.label}
            </p>
            {entry.items.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {entry.items.filter((item) => !(entry.label === 'music' && item === featuredTrack)).map((item) =>
                  item.href ? (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[var(--color-medium-gray)]/65 px-2 py-1 text-xs font-normal leading-tight text-[var(--color-off-white)] hover:border-[var(--color-nothing-red)]/70 hover:text-[var(--color-nothing-red)] transition-colors"
                    >
                      {item.name} ↗
                    </a>
                  ) : (
                    <span key={item.name} className="border border-[var(--color-medium-gray)]/65 px-2 py-1 text-xs font-normal leading-tight text-[var(--color-off-white)]">
                      {item.name}
                    </span>
                  )
                )}
              </div>
            ) : null}
          </TiltCard>
        ))}
      </div>
      <div className="mt-3 border-t border-[var(--color-medium-gray)]/60 pt-3">
        <button
          type="button"
          onClick={onRecommend}
          className="inline-flex items-center gap-2 text-xs text-[var(--color-accent-gray)] transition-colors hover:text-[var(--color-off-white)]"
        >
          got a good recommendation? tell me <span aria-hidden="true">↗</span>
        </button>
      </div>
    </ChapterSection>
  )
}
