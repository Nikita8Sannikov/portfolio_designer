import { useCallback, useRef, type KeyboardEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHelmet } from '../components/seo/PageHelmet'
import {
  ScrollReveal,
  ScrollRevealStagger,
  ScrollRevealStaggerItem,
} from '../components/animations/ScrollReveal'
import experienceData from '../data/experience.json'
import skillsData from '../data/skills.json'
import meta from '../data/meta.json'

const CV_URL = '/documents/Kobeleva_Anastasia_CV_2025.pdf'
const TAB_ABOUT = 'about'
const TAB_EXPERIENCE = 'experience'

function resolveAboutTab(rawTab: string | null): typeof TAB_ABOUT | typeof TAB_EXPERIENCE {
  if (rawTab === TAB_ABOUT) return TAB_ABOUT
  if (rawTab === TAB_EXPERIENCE || rawTab === 'resume') return TAB_EXPERIENCE
  return TAB_EXPERIENCE
}

const TAB_ORDER = [TAB_EXPERIENCE, TAB_ABOUT] as const

const TAB_IDS = {
  [TAB_EXPERIENCE]: 'about-tab-experience',
  [TAB_ABOUT]: 'about-tab-about',
} as const

const PANEL_IDS = {
  [TAB_EXPERIENCE]: 'about-panel-experience',
  [TAB_ABOUT]: 'about-panel-about',
} as const

export function AboutPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawTab = searchParams.get('tab')
  const activeTab = resolveAboutTab(rawTab)

  const experienceTabRef = useRef<HTMLButtonElement>(null)
  const aboutTabRef = useRef<HTMLButtonElement>(null)

  const setTab = (value: string) => {
    setSearchParams({ tab: value }, { replace: true })
  }

  const focusTabButton = useCallback((tab: (typeof TAB_ORDER)[number]) => {
    const ref = tab === TAB_EXPERIENCE ? experienceTabRef : aboutTabRef
    queueMicrotask(() => ref.current?.focus())
  }, [])

  const handleTabListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const idx = TAB_ORDER.indexOf(activeTab as (typeof TAB_ORDER)[number])
    if (idx === -1) return

    let nextIdx: number | null = null

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      nextIdx = (idx + 1) % TAB_ORDER.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      nextIdx = (idx - 1 + TAB_ORDER.length) % TAB_ORDER.length
    } else if (event.key === 'Home') {
      event.preventDefault()
      nextIdx = 0
    } else if (event.key === 'End') {
      event.preventDefault()
      nextIdx = TAB_ORDER.length - 1
    }

    if (nextIdx !== null) {
      const nextTab = TAB_ORDER[nextIdx]
      setTab(nextTab)
      focusTabButton(nextTab)
    }
  }

  return (
    <section className="flex justify-center w-full relative">
      <PageHelmet
        title={`Обо мне — ${meta.authorName}`}
        description="Продуктовый дизайнер, более 4 лет в дизайне, 2 года в финтехе. Опыт работы, образование, навыки и подход к продукту."
      />
      <div className="w-full max-w-[70rem] flex flex-col gap-8 md:gap-12 pt-24 md:pt-40 pb-16 px-4 md:px-8">
        {/* Hero block: photo + intro */}
        <ScrollReveal className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-8 items-start">
          <img
            src="/images/Photo-min.png"
            alt="Кобелева Анастасия"
            width={256}
            height={256}
            className="rounded-[20rem] w-48 h-48 md:w-64 md:h-64 object-cover"
          />
          <div className="flex flex-col gap-4">
            <h1 className="text-xl md:text-2xl font-semibold leading-[140%] text-[var(--black-text)]">
              Кобелева Анастасия
            </h1>
            <p className="text-lg font-semibold text-[var(--black-text)]">
              Продуктовый дизайнер
            </p>
            <p className="text-base md:text-lg leading-[155%] text-[var(--black-text)]">
              В дизайне я более 4 лет, 2 из них в финтехе. Мой подход к дизайну основан на глубоком
              исследовании пользователей, бизнес-целей и технологических возможностей. Я уверена, что
              отличный продуктовый дизайн — это не только красивые интерфейсы, но и тщательно
              продуманная логика взаимодействия, которая делает использование продукта простым и
              интуитивно понятным.
            </p>
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-2xl px-8 py-4 bg-[var(--grey-02)] border border-[var(--grey-01)] text-[var(--black-text)] no-underline font-semibold text-base hover:bg-[var(--grey-01)] transition-colors"
            >
              Резюме / CV
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </a>
          </div>
        </ScrollReveal>

        {/* Tabs */}
        <div className="flex flex-col w-full">
          <div
            role="tablist"
            aria-label="Разделы страницы обо мне"
            className="flex gap-8 pb-4 border-b border-transparent"
            onKeyDown={handleTabListKeyDown}
          >
            <button
              ref={experienceTabRef}
              id={TAB_IDS[TAB_EXPERIENCE]}
              type="button"
              role="tab"
              aria-selected={activeTab === TAB_EXPERIENCE}
              aria-controls={PANEL_IDS[TAB_EXPERIENCE]}
              tabIndex={activeTab === TAB_EXPERIENCE ? 0 : -1}
              onClick={() => setTab(TAB_EXPERIENCE)}
              className={`flex flex-col justify-between h-12 px-0 py-0 bg-transparent border-b-2 border-transparent transition-all duration-250 font-medium text-base ${
                activeTab === TAB_EXPERIENCE
                  ? 'opacity-100 border-[var(--black-text-secondary)]'
                  : 'opacity-50 hover:opacity-70'
              }`}
            >
              Мой опыт
            </button>
            <button
              ref={aboutTabRef}
              id={TAB_IDS[TAB_ABOUT]}
              type="button"
              role="tab"
              aria-selected={activeTab === TAB_ABOUT}
              aria-controls={PANEL_IDS[TAB_ABOUT]}
              tabIndex={activeTab === TAB_ABOUT ? 0 : -1}
              onClick={() => setTab(TAB_ABOUT)}
              className={`flex flex-col justify-between h-12 px-0 py-0 bg-transparent border-b-2 border-transparent transition-all duration-250 font-medium text-base ${
                activeTab === TAB_ABOUT
                  ? 'opacity-100 border-[var(--black-text-secondary)]'
                  : 'opacity-50 hover:opacity-70'
              }`}
            >
              Обо мне
            </button>
          </div>

          <div className="pt-8 w-full">
            {activeTab === TAB_EXPERIENCE ? (
            <div
              key="panel-experience"
              id={PANEL_IDS[TAB_EXPERIENCE]}
              role="tabpanel"
              aria-labelledby={TAB_IDS[TAB_EXPERIENCE]}
              className="flex flex-col gap-12"
            >
              {/* Experience */}
              <div className="flex flex-col gap-8">
                <ScrollReveal variant="fade">
                  <h2 className="text-xl md:text-2xl font-semibold text-[var(--black-text)]">
                    Опыт работы
                  </h2>
                  <div className="w-full h-px bg-[var(--grey-03)]" />
                </ScrollReveal>
                <ScrollRevealStagger className="flex flex-col gap-12">
                  {experienceData.map((item) => (
                    <ScrollRevealStaggerItem key={item.company} className="contents">
                    <div
                      className="grid grid-cols-1 md:grid-cols-[0.35fr_1fr] gap-6"
                    >
                      <div className="flex flex-col gap-4">
                        {item.link ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-2 text-[var(--black-text)] no-underline font-semibold text-base"
                          >
                            {item.company}
                            <svg
                              className="w-4 h-4 mt-1 shrink-0"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                              />
                            </svg>
                          </a>
                        ) : (
                          <span className="font-semibold text-base text-[var(--black-text)]">
                            {item.company}
                          </span>
                        )}
                        <span className="text-base text-[var(--light-grey-text)]">
                          {item.period}
                        </span>
                      </div>
                      <div className="flex flex-col gap-4">
                        <div className="font-semibold text-base text-[var(--black-text)]">
                          {item.role}
                        </div>
                        <p className="text-base leading-[150%] text-[var(--black-text-secondary)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    </ScrollRevealStaggerItem>
                  ))}
                </ScrollRevealStagger>
              </div>

              {/* Education */}
              <ScrollReveal className="flex flex-col gap-8">
                <h2 className="text-xl md:text-2xl font-semibold text-[var(--black-text)]">
                  Образование
                </h2>
                <div className="w-full h-px bg-[var(--grey-03)]" />
                <div className="flex flex-col gap-4">
                  <div className="font-semibold text-base text-[var(--black-text)]">
                    Уральский государственный архитектурно-художественный университет
                  </div>
                  <p className="text-base text-[var(--black-text-secondary)]">
                    Художник станковой живописи{' '}
                    <span className="text-[var(--light-grey-text)]">(2016–2022)</span>
                  </p>
                </div>
              </ScrollReveal>

              {/* Skills (Resume tab — matches Webflow) */}
              <div className="flex flex-col gap-8">
                <ScrollReveal variant="fade">
                  <h2 className="text-xl md:text-2xl font-semibold text-[var(--black-text)]">
                    Навыки
                  </h2>
                  <div className="w-full h-px bg-[var(--grey-03)]" />
                </ScrollReveal>
                <ScrollRevealStagger className="flex flex-col gap-8">
                  {skillsData.map((skill) => (
                    <ScrollRevealStaggerItem key={skill.title} className="contents">
                    <div
                      className="grid grid-cols-1 md:grid-cols-[0.35fr_1fr] gap-6"
                    >
                      <div className="font-semibold text-base text-[var(--black-text)]">
                        {skill.title}
                      </div>
                      <p className="text-base leading-[150%] text-[var(--black-text-secondary)]">
                        {skill.description}
                      </p>
                    </div>
                    </ScrollRevealStaggerItem>
                  ))}
                </ScrollRevealStagger>
              </div>
            </div>
            ) : (
            <div
              key="panel-about"
              id={PANEL_IDS[TAB_ABOUT]}
              role="tabpanel"
              aria-labelledby={TAB_IDS[TAB_ABOUT]}
              className="flex flex-col gap-12"
            >
              <ScrollReveal className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <div className="flex flex-col gap-6">
                  <p className="text-lg leading-[155%] text-[var(--black-text)]">
                    Я всегда стараюсь смотреть на продукт глазами пользователя — как им будет удобно,
                    где могут возникнуть сложности и как сделать опыт взаимодействия приятным. Люблю
                    копаться в деталях, изучать, как работает продукт, проводить исследования и
                    находить решения, которые действительно помогают людям.
                  </p>
                  <p className="text-lg leading-[155%] text-[var(--black-text)]">
                    Мне важно работать в команде — обсуждать идеи, задавать вопросы и вместе искать
                    лучшие решения. Я верю, что хорошая коммуникация и совместная работа делают
                    продукт сильнее.
                  </p>
                  <p className="text-lg leading-[155%] text-[var(--black-text)]">
                    Помимо дизайна я увлекаюсь искусством, музыкой и постоянно изучаю что-то новое. В
                    свободное время рисую, изучаю 3D и исследую новые инструменты для визуализации
                    идей.
                  </p>
                </div>
                <img
                  src="/images/IMG_7303-2_1.webp"
                  alt=""
                  width={750}
                  height={1000}
                  className="rounded-[2rem] w-full h-auto"
                />
              </ScrollReveal>

              <ScrollReveal className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
                <h2 className="text-lg font-semibold text-[var(--black-text)] shrink-0">
                  Что меня вдохновляет?
                </h2>
                <div className="flex flex-col gap-4 max-w-[70%]">
                  <p className="text-lg leading-[155%] text-[var(--black-text)]">
                    У меня высшее образование в сфере изобразительного искусства, поэтому я особенно
                    ценю баланс между функциональностью и эстетикой в дизайне. Искусство и музыка
                    вдохновляют меня, помогают находить свежие идеи и создавать более выразительные
                    цифровые решения. Мне нравится, что продуктовый дизайн сочетает в себе
                    креативность, аналитику и понимание поведения пользователей — это делает каждую
                    задачу по-настоящему интересной.
                  </p>
                  <img
                    src="/images/IMG_5598.webp"
                    alt=""
                    width={1200}
                    height={900}
                    className="rounded-[2rem] w-full h-auto"
                  />
                </div>
              </ScrollReveal>
            </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
