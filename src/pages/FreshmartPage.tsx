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

const data = caseStudies['freshmart' as keyof typeof caseStudies] as (typeof caseStudies)['freshmart']

export function FreshmartPage() {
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
        <div className="mt-6 flex flex-wrap gap-8">
          <div>
            <p className="mb-1 font-semibold text-[var(--black-text)]">Моя роль</p>
            <p className="text-sm text-[var(--black-text-secondary)]">{data.about.role}</p>
          </div>
          <div>
            <p className="mb-1 font-semibold text-[var(--black-text)]">Инструменты</p>
            <p className="text-sm text-[var(--black-text-secondary)]">{data.about.tools}</p>
          </div>
        </div>
      </CaseSection>

      <CaseSection id="goals">
        <div className="flex flex-col gap-6">
          <CaseCard title="⭐️ Цель">
            <p>{data.goals.goal}</p>
          </CaseCard>
          <CaseCard title="📌 Задача">
            <p>{data.goals.task}</p>
          </CaseCard>
        </div>
      </CaseSection>

      <CaseSection id="audience" title={data.audience.title}>
        <p className="mb-6">{data.audience.intro}</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.audience.items.map((item, i) => (
            <div key={i} className="rounded-xl border border-[var(--grey-03)] bg-[var(--grey-02)] p-6">
              <p className="mb-2 font-semibold text-[var(--black-text)]">{item.title}</p>
              <p className="text-sm leading-[155%] text-[var(--black-text-secondary)]">{item.desc}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection id="benchmarking" title={data.benchmarking.title}>
        {data.benchmarking.paragraphs.map((p, i) => (
          <p key={i} className="mb-4">{p}</p>
        ))}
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

      <CaseSection id="problem" title={data.problem.title}>
        <div className="flex flex-col gap-8">
          {data.problem.items.map((item, i) => (
            <div key={i}>
              <p className="mb-4 font-semibold text-[var(--black-text)]">{item.title}</p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border-l-4 border-red-500 bg-red-50/50 p-6">
                  <p className="mb-2 font-semibold text-[var(--black-text)]">Проблема</p>
                  <p className="text-sm leading-[155%]">{item.problem}</p>
                </div>
                <div className="rounded-xl border-l-4 border-green-500 bg-green-50/50 p-6">
                  <p className="mb-2 font-semibold text-[var(--black-text)]">Гипотеза</p>
                  <p className="text-sm leading-[155%]">{item.hypothesis}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection id="user-persona" title={data.userPersona.title}>
        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <div className="shrink-0">
            <img
              src={data.userPersona.image}
              alt={data.userPersona.name}
              className="h-48 w-48 rounded-2xl object-cover md:h-64 md:w-64"
            />
            <p className="mt-4 font-semibold text-[var(--black-text)]">{data.userPersona.name}</p>
            <p className="text-sm text-[var(--black-text-secondary)]">{data.userPersona.role}</p>
          </div>
          <div className="flex flex-1 flex-col gap-4">
            <div>
              <p className="mb-1 font-semibold text-[var(--black-text)]">Мотивация</p>
              <p className="whitespace-pre-line text-sm leading-[155%]">{data.userPersona.motivation}</p>
            </div>
            <div>
              <p className="mb-1 font-semibold text-[var(--black-text)]">Цели</p>
              <p className="whitespace-pre-line text-sm leading-[155%]">{data.userPersona.goals}</p>
            </div>
            <div>
              <p className="mb-1 font-semibold text-[var(--black-text)]">Болевые точки</p>
              <p className="whitespace-pre-line text-sm leading-[155%]">{data.userPersona.painPoints}</p>
            </div>
          </div>
        </div>
        <div className="mt-12">
          <h3 className="mb-6 text-xl font-semibold">Карта эмпатий</h3>
          <CaseImage src={data.userPersona.empathyMapImage} alt="Карта эмпатий" />
        </div>
      </CaseSection>

      <CaseSection id="user-flow" title={data.userFlow.title}>
        <CaseImage src={data.userFlow.image} alt="Юзер флоу" />
      </CaseSection>

      <CaseSection id="solution" title={data.solution.title}>
        <div className="flex flex-col gap-16">
          {data.solution.screens.map((screen, i) => (
            <div key={i}>
              <h3 className="mb-4 text-xl font-semibold text-[var(--black-text)]">{screen.title}</h3>
              {screen.desc && (
                <p className="mb-6 whitespace-pre-line text-base leading-[155%] text-[var(--black-text-secondary)]">
                  {screen.desc}
                </p>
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
