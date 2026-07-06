import { Link } from 'react-router-dom'
import { CaseStudyHelmet } from '../components/seo/PageHelmet'
import caseStudies from '../data/caseStudies.json'
import {
  CaseHero,
  CaseBackLink,
  CaseSection,
  CaseCard,
  CaseImage,
  CaseStudyMissing,
} from '../components/case/CasePageLayout'

const data = caseStudies['o-redesign' as keyof typeof caseStudies] as (typeof caseStudies)['o-redesign']

export function ORedesignPage() {
  if (!data) return <CaseStudyMissing />

  return (
    <>
      <CaseStudyHelmet data={data} />
      <div className="bg-white pb-16">
      <CaseBackLink />
      <CaseHero
        title={data.subtitle}
        type={data.type}
        category={data.category}
        year={data.year}
        heroImage={data.heroImage}
        logoImage={data.logoImage}
      />

      <CaseSection id="about" title={data.about.title}>
        {data.about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </CaseSection>

      <CaseSection id="goals">
        <div className="flex flex-col gap-6">
          <CaseCard title="📌 Задача">
            <p>{data.goals.task}</p>
          </CaseCard>
          <CaseCard title="⚡️ Решение">
            {data.goals.solution.map((s, i) => (
              <p key={i}>{s}</p>
            ))}
          </CaseCard>
          <CaseCard title="⭐️ Результат">
            {data.goals.result.map((r, i) => (
              <p key={i}>{r}</p>
            ))}
          </CaseCard>
        </div>
      </CaseSection>

      <CaseSection id="audience" title={data.audience.title}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.audience.items.map((item, i) => (
            <div key={i} className="rounded-xl border border-[var(--grey-03)] bg-[var(--grey-02)] p-6">
              <p className="mb-2 font-semibold text-[var(--black-text)]">{item.title}</p>
              <p className="text-sm leading-[155%] text-[var(--black-text-secondary)]">{item.desc}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection id="current-design" title={data.currentDesign.title}>
        {data.currentDesign.paragraphs.map((p, i) => (
          <p key={i} className="mb-4">{p}</p>
        ))}
        <CaseImage src={data.currentDesign.image} alt="Текущий дизайн" />
      </CaseSection>

      <CaseSection id="benchmarking" title={data.benchmarking.title}>
        <p className="mb-6">{data.benchmarking.text}</p>
        <p className="mb-2 text-base leading-[155%] text-[var(--black-text-secondary)]">
          {data.benchmarking.criteriaHeading}
        </p>
        <div className="mb-6 flex flex-wrap gap-2">
          {data.benchmarking.criteria.map((c, i) => (
            <span key={i} className="rounded-lg bg-[var(--grey-02)] px-3 py-1 text-sm">
              {c}
            </span>
          ))}
        </div>
        <p className="mb-4 text-base leading-[155%] text-[var(--black-text-secondary)]">
          {data.benchmarking.problemsIntro}
        </p>
        <ul className="list-disc space-y-1 pl-6">
          {data.benchmarking.problems.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection id="scenarios" title={data.scenarios.title}>
        <p className="mb-6">{data.scenarios.text}</p>
        <CaseImage src={data.scenarios.image} alt="JTBD и сценарии" />
      </CaseSection>

      <CaseSection id="solution" title={data.solution.title}>
        <div className="flex flex-col gap-16">
          {data.solution.screens.map((screen, i) => (
            <div key={i}>
              <h3 className="mb-4 text-xl font-semibold text-[var(--black-text)]">{screen.title}</h3>
              {screen.improvements && (
                <div className="mb-4">
                  <p className="mb-2 font-medium">Улучшения:</p>
                  <ul className="list-none space-y-1 pl-0">
                    {screen.improvements.map((imp, j) => (
                      <li key={j} className="text-base leading-[155%]">
                        ✦ {imp}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <CaseImage src={screen.image} alt={screen.title} />
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection id="result" title={data.result.title}>
        {data.result.paragraphs.map((p, i) => (
          <p key={i} className="mb-4">{p}</p>
        ))}
      </CaseSection>

      <div className="mx-auto max-w-[80rem] border-t border-[var(--grey-03)] px-4 py-8 md:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-base font-normal text-[var(--black-text)] no-underline transition-opacity hover:opacity-70"
        >
          <svg className="h-6 w-6 shrink-0 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
          <span>К проектам</span>
        </Link>
      </div>
      </div>
    </>
  )
}
