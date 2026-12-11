import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { CaseStudyContent } from '@/data/projects'
import { getProjectCaseStudy, projectSlugs } from '@/data/projects'
import TiltCard from '@/components/TiltCard'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return projectSlugs().map((slug) => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const data = getProjectCaseStudy(params.slug)
  if (!data) {
    return { title: 'Case study' }
  }
  return {
    title: `${data.project.name} — Case study`,
    description: data.caseStudy.headline,
    openGraph: {
      title: `${data.project.name} — Case study`,
      description: data.caseStudy.headline,
    },
  }
}

const fields: { key: keyof CaseStudyContent; label: string }[] = [
  { key: 'problem', label: 'Problem' },
  { key: 'constraints', label: 'Constraints' },
  { key: 'approach', label: 'Approach' },
  { key: 'outcome', label: 'Outcome' },
  { key: 'redo', label: 'What I’d redo' },
]

export default function CaseStudyPage({ params }: Props) {
  const data = getProjectCaseStudy(params.slug)
  if (!data) {
    notFound()
  }
  const { project, caseStudy } = data

  return (
    <div className="min-h-screen bg-[var(--color-off-black)] text-[var(--color-off-white)]">
      <header className="border-b border-[var(--color-medium-gray)]/70">
        <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 safe-area-left safe-area-right">
          <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-nothing-red)] mb-3">Case study</p>
          <h1 className="font-display text-2xl sm:text-3xl font-normal text-white tracking-tight mb-3">{project.name}</h1>
          <p className="max-w-2xl text-sm text-[var(--color-accent-gray)] leading-[1.6] font-normal">{caseStudy.headline}</p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.12em] text-[var(--color-white)] hover:text-[var(--color-nothing-red)] transition-colors"
            >
              Repository →
            </a>
            <Link href="/#projects" className="text-xs uppercase tracking-[0.12em] text-[var(--color-nothing-red)] hover:text-[var(--color-white)] transition-colors">
              ← Back to projects
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12 safe-area-left safe-area-right">
        <div className="border-l border-[var(--color-medium-gray)]/60 pl-5 sm:pl-7 space-y-7 sm:space-y-9">
          {fields.map(({ key, label }, index) => (
            <TiltCard key={key} className="relative rounded-lg border border-[var(--color-medium-gray)]/55 p-4 sm:p-5">
              <span className="absolute -left-[calc(1.25rem+1px)] sm:-left-[calc(1.75rem+1px)] top-5 h-2 w-2 rounded-full border border-[var(--color-nothing-red)] bg-[var(--color-off-black)]" aria-hidden="true" />
              <section aria-labelledby={`cs-${key}`}>
                <div className="mb-2 flex items-baseline gap-3">
                  <span className="text-[10px] tabular-nums text-[var(--color-nothing-red)]">{String(index + 1).padStart(2, '0')}</span>
                  <h2 id={`cs-${key}`} className="font-display text-base text-white font-normal tracking-tight">
                    {label}
                  </h2>
                </div>
                <p className="text-[var(--color-off-white)] leading-[1.65] text-sm font-normal">{caseStudy[key]}</p>
              </section>
            </TiltCard>
          ))}
        </div>
      </main>

      <footer className="border-t border-[var(--color-medium-gray)]/60 py-8 sm:py-10">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Link href="/" className="text-xs uppercase tracking-[0.12em] text-[var(--color-accent-gray)] hover:text-white transition-colors">
            Home
          </Link>
        </div>
      </footer>
    </div>
  )
}
