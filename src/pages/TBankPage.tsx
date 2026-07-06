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

const data = caseStudies['t-bank' as keyof typeof caseStudies] as (typeof caseStudies)['t-bank']

export function TBankPage() {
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

      <CaseSection id="user-story" title={data.userStory.title}>
        <CaseCard title={data.userStory.heading}>
          {data.userStory.items.map((item, i) => (
            <p key={i}>{item}</p>
          ))}
        </CaseCard>
      </CaseSection>

      <CaseSection id="hypotheses" title={data.hypotheses.title}>
        <p className="mb-6">{data.hypotheses.intro}</p>
        <div className="flex flex-col gap-6">
          {data.hypotheses.items.map((item, i) => (
            <div key={i} className="rounded-xl border border-[var(--grey-03)] p-6">
              <p className="mb-2 font-semibold text-[var(--black-text)]">{i + 1}. {item.title}</p>
              <p className="text-sm leading-[155%] text-[var(--black-text-secondary)]">{item.desc}</p>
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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--grey-03)] p-6">
              <p className="mb-2 font-semibold text-[var(--black-text)]">Что делает?</p>
              <p className="whitespace-pre-line text-sm leading-[155%]">{data.userPersona.empathyMap.whatDoes}</p>
            </div>
            <div className="rounded-xl border border-[var(--grey-03)] p-6">
              <p className="mb-2 font-semibold text-[var(--black-text)]">Что слышит?</p>
              <p className="whitespace-pre-line text-sm leading-[155%]">{data.userPersona.empathyMap.whatHears}</p>
            </div>
            <div className="rounded-xl border border-[var(--grey-03)] p-6">
              <p className="mb-2 font-semibold text-[var(--black-text)]">Что думает?</p>
              <p className="whitespace-pre-line text-sm leading-[155%]">{data.userPersona.empathyMap.whatThinks}</p>
            </div>
            <div className="rounded-xl border border-[var(--grey-03)] p-6">
              <p className="mb-2 font-semibold text-[var(--black-text)]">Что видит?</p>
              <p className="whitespace-pre-line text-sm leading-[155%]">{data.userPersona.empathyMap.whatSees}</p>
            </div>
          </div>
        </div>
      </CaseSection>

      <CaseSection id="solution" title={data.solution.title}>
        <div className="flex flex-col gap-16">
          {data.solution.screens.map((screen, i) => (
            <div key={i}>
              <h3 className="mb-4 text-xl font-semibold text-[var(--black-text)]">{screen.title}</h3>
              <p className="whitespace-pre-line text-base leading-[155%] text-[var(--black-text-secondary)]">
                {screen.desc}
              </p>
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
