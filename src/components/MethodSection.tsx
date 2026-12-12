import ChapterSection from '@/components/ChapterSection'
import { CARD_HOVER } from '@/lib/cardHover'
import TiltCard from '@/components/TiltCard'
import type { ResumeData } from '@/data/resume'

type Method = ResumeData['method']

export default function MethodSection({ method }: { method: Method }) {
  return (
    <ChapterSection
      sectionId="method"
      titleId="method-heading"
      eyebrow={method.eyebrow}
      title={method.title}
      blurb={method.blurb}
    >
      <div className="border-y border-[var(--color-medium-gray)]/70">
        <TiltCard className={`glass-mono rounded-xl p-4 sm:p-5 space-y-4 border-b border-[var(--color-medium-gray)]/45 last:border-b-0 ${CARD_HOVER}`}>
          {method.paragraphs.map((paragraph, i) => (
            <p key={i} className="text-sm font-normal text-[var(--color-off-white)] leading-[1.6]">
              {paragraph}
            </p>
          ))}
        </TiltCard>
      </div>
    </ChapterSection>
  )
}
