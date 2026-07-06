import { useState, useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PageHelmet } from '../components/seo/PageHelmet'
import {
  ScrollReveal,
  ScrollRevealStagger,
  ScrollRevealStaggerItem,
} from '../components/animations/ScrollReveal'
import { LottieArrow } from '../components/animations/LottieArrow'
import { Section } from '../components/ui/Section'
import { Footer } from '../components/layout/Footer'
import projectsData from '../data/projects.json'
import experienceData from '../data/experience.json'
import skillsData from '../data/skills.json'
import meta from '../data/meta.json'

const PROJECT_CARD_COLORS: Record<string, { bg: string; border: string }> = {
  fintrack: { bg: '#c9cfff', border: '#d3d8ff' },
  't-bank-call-center-operator-interface': { bg: '#bbcce0', border: '#d5dfeb' },
  'o-redesign': { bg: '#f1d6ff', border: '#f7e0ff' },
  freshmart: { bg: '#b8e0d0', border: '#d0eee2' },
}

const SKILL_DECOR_IMAGES = [
  '/images/Graphic-design.png',
  '/images/UX-research.png',
  '/images/Graphic-design-1.png',
  '/images/Development.png',
] as const

const MAIN_SKILLS = skillsData.slice(0, 4)

function WidgetChrome({ children }: { children: ReactNode }) {
  return (
    <div className="text-icon">
      {children}
      <img
        src="/images/Frame-960.svg"
        alt=""
        width={20}
        height={20}
        className="widget-icon-arrow-dark"
      />
    </div>
  )
}

function HeroWidgetsField() {
  return (
    <ScrollReveal className="widgets-field" delay={0.2}>
      <div className="widgets-container-1">
        <Link to="/projects" className="widget-portfolio" draggable={false}>
          <WidgetChrome>
            <div className="widget-name dark">Портфолио</div>
          </WidgetChrome>
          <div className="widget-background-portfolio">
            <img src="/images/Portfolio-min.png" loading="eager" alt="" className="portfolio-image" />
          </div>
        </Link>
        <a
          href="https://www.linkedin.com/in/anastasia-kobeleva/"
          target="_blank"
          rel="noopener noreferrer"
          className="widget-linkedin"
          draggable={false}
        >
          <WidgetChrome>
            <div className="widget-name dark">LinkedIn</div>
          </WidgetChrome>
          <div className="widget-background-linkedin">
            <img src="/images/LinkedIn-mob.png" loading="eager" alt="" className="linkedin-mob" />
            <img src="/images/LinkedIn.png" loading="eager" alt="" className="linkedin" />
          </div>
        </a>
      </div>
      <div className="widgets-container-2">
        <Link
          to="/about"
          className="widget-resume"
          draggable={false}
        >
          <WidgetChrome>
            <div className="widget-name dark desktop">Резюме / CV</div>
            <div className="widget-name dark mobile">CV</div>
          </WidgetChrome>
          <div className="widget-background-resume">
            <img src="/images/CV-min.png" loading="eager" alt="" className="resume-inage" />
          </div>
        </Link>
        <a
          href="https://t.me/KobelevaAnastasia"
          target="_blank"
          rel="noopener noreferrer"
          className="widget-telegram"
          draggable={false}
        >
          <WidgetChrome>
            <div className="widget-name dark">Telegram</div>
          </WidgetChrome>
          <div className="widget-background-contact">
            <img src="/images/Telegram-Bg.png" loading="lazy" alt="" className="contact-bg" />
            <img src="/images/Telegram.png" loading="eager" alt="" className="contact-bg-image" />
          </div>
        </a>
      </div>
    </ScrollReveal>
  )
}

function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const elements = itemRefs.current.filter(Boolean) as HTMLDivElement[]
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = itemRefs.current.indexOf(entry.target as HTMLDivElement)
            if (idx !== -1) setActiveIndex(idx)
          }
        }
      },
      { threshold: 0.5 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="about-skills">
      <div className="about-skills-container-webflow">
        <div className="section-container" style={{ paddingTop: 0, paddingBottom: 0, maxWidth: '80rem' }}>
          <ScrollReveal variant="fade">
            <h2 className="heading-2-webflow" style={{ color: 'var(--black-text)' }}>
              Основные направления
            </h2>
          </ScrollReveal>
          <ScrollReveal className="skills-contemt">
            <div
              className="scills-images-wrapper"
              style={{ flexFlow: 'column', justifyContent: 'flex-start', alignItems: 'center', width: '50%', height: '100%', marginLeft: 'auto', paddingTop: '2rem', paddingBottom: '2rem', paddingRight: '2rem', position: 'absolute', inset: '0% auto auto 0%' }}
              aria-hidden
            >
              <div className="skills-img" style={{ borderRadius: '2rem', pointerEvents: 'none', userSelect: 'none', justifyContent: 'center', height: '25rem', display: 'flex', position: 'sticky', top: '40vh', overflow: 'clip' }}>
                {SKILL_DECOR_IMAGES.map((src, i) => (
                  <div
                    key={src}
                    className={`skills-img-inner-${i + 1}`}
                    style={{
                      backgroundImage: `url(${src})`,
                      backgroundPosition: '0 0',
                      backgroundSize: 'cover',
                      borderRadius: '1.5rem',
                      width: '100%',
                      height: '25rem',
                      transition: 'opacity 0.4s ease',
                      position: 'absolute',
                      zIndex: activeIndex === i ? 10 : i + 1,
                      opacity: activeIndex === i ? 1 : 0,
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="skills-items" style={{ gridColumnGap: '8.75rem', gridRowGap: '8.75rem', flexFlow: 'column', width: '50%', marginLeft: 'auto', paddingTop: '2rem', paddingBottom: '2rem', paddingLeft: '2rem', display: 'flex' }}>
              {MAIN_SKILLS.map((skill, i) => (
                <div
                  key={skill.title}
                  ref={(el) => { itemRefs.current[i] = el }}
                  className={`skills-item-${i + 1}`}
                  style={{ gridColumnGap: '1.5rem', gridRowGap: '1.5rem', flexFlow: 'column', transition: 'opacity .15s', display: 'flex' }}
                >
                  <div
                    className={`skills-img-mob-${i + 1}`}
                    style={{ backgroundImage: `url(${SKILL_DECOR_IMAGES[i]})`, backgroundPosition: '0 0', backgroundSize: 'cover', width: '100%', height: '25rem', transition: 'all .3s', display: 'none', position: 'absolute' }}
                    role="presentation"
                  />
                  <div className="skills-card-content" style={{ gridColumnGap: '1.5rem', gridRowGap: '1.5rem', flexFlow: 'column', display: 'flex' }}>
                    <div className="skills-card-title" style={{ gridColumnGap: '0rem', gridRowGap: '0rem', flexFlow: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex' }}>
                      <div className="body-xl-webflow" style={{ color: 'var(--black-text)' }}>
                        {skill.title}
                      </div>
                    </div>
                    <div className="body-s-webflow" style={{ color: 'var(--black-text-secondary)' }}>
                      {skill.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="#Hero-Section"
      draggable={false}
      className={`back-to-top-webflow ${visible ? 'visible' : ''}`}
      aria-label="Наверх"
      onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
    >
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </a>
  )
}

export function HomePage() {
  return (
    <div className="full-page home relative overflow-clip" style={{ backgroundColor: 'var(--black-background)' }}>
      <PageHelmet
        title={meta.siteName}
        description="Привет! Я Анастасия, продуктовый дизайнер. Более 4 лет создаю удобные и интуитивно понятные интерфейсы, которые объединяют бизнес-цели и потребности пользователей."
      />

      {/* Hero */}
      <Section
        id="Hero-Section"
        className="home-hero-section white-bg"
      >
        <div className="hero-container">
          <a
            href="#Projects"
            className="hero-scroll-arrow w-inline-block"
            aria-label="Перейти к разделу проектов"
          >
            <div className="curve-arrow-2" style={{ border: '1px solid var(--grey-04)', backgroundColor: 'var(--white-text)', borderRadius: '100rem', justifyContent: 'center', alignItems: 'center', width: '3rem', height: '3rem', display: 'flex' }}>
              <LottieArrow />
            </div>
          </a>

          <div className="hero-content">
            <ScrollReveal className="hero-title" delay={0}>
              <div className="hero-tilte-icon-2">
                <div className="heading-wrapper-home">
                  <img
                    loading="lazy"
                    src="/images/20-ezgif.com-optimize.gif"
                    alt=""
                    className="emoji-2-webflow"
                  />
                  <h1 className="heading-1" style={{ color: 'var(--black-text)' }}>
                    Привет! Я Анастасия, продуктовый дизайнер.
                  </h1>
                </div>
              </div>
              <div className="wrapper" style={{ gridColumnGap: '1.5rem', gridRowGap: '1.5rem', flexFlow: 'column', display: 'flex' }}>
                <h1 className="subtitle-webflow">
                  Более 4 лет создаю удобные и интуитивно понятные интерфейсы, которые объединяют
                  бизнес-цели и потребности пользователей.
                </h1>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <a
                href="mailto:kobelevanastasiia@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="main-button-webflow"
              >
                <img width="24" height="24" alt="" src="/images/1.svg" loading="lazy" className="pointer-events-none" style={{ width: '1.8vw', height: '1.8vw', minWidth: '20px', minHeight: '20px' }} />
                <span className="body-m-webflow font-semibold" style={{ color: 'var(--white-text)' }}>Связаться со мной</span>
              </a>
            </ScrollReveal>
          </div>

          <HeroWidgetsField />
        </div>
      </Section>

      {/* Projects + Experience */}
      <section className="flex justify-center bg-white relative" style={{ zIndex: 50 }}>
        <div className="experience-projects-container">
          <div className="flex flex-col gap-16 w-full max-w-[80rem]" style={{ paddingTop: 0 }}>
            {/* Projects */}
            <section
              id="Projects"
              aria-labelledby="home-heading-projects"
              className="scroll-mt-28 flex flex-col gap-12"
            >
              <ScrollReveal className="section-heading-row">
                <div className="flex flex-col gap-4">
                  <h2
                    id="home-heading-projects"
                    className="heading-2-webflow"
                    style={{ color: 'var(--white-text)', fontWeight: 500 }}
                  >
                    Мои проекты
                  </h2>
                </div>
                <Link
                  to="/projects"
                  className="button-secondary-webflow"
                >
                  <span className="body-s-webflow font-semibold" style={{ color: 'var(--white-text)' }}>Смотреть все</span>
                  <img src="/images/1.svg" loading="lazy" alt="" className="pointer-events-none select-none" style={{ width: '1.3rem' }} />
                </Link>
              </ScrollReveal>
              <ScrollRevealStagger className="cards-wrapper-webflow">
                {projectsData.map((project) => {
                  const colors = PROJECT_CARD_COLORS[project.slug] ?? {
                    bg: 'var(--grey-bg)',
                    border: 'var(--grey-03)',
                  }
                  return (
                    <ScrollRevealStaggerItem key={project.slug} className="w-full">
                      <Link
                        to={`/${project.slug}`}
                        className="flex w-full flex-col gap-4 no-underline transition-opacity duration-150 hover:opacity-90"
                      >
                        <div
                          className="project-card-webflow"
                          style={{
                            backgroundColor: colors.bg,
                            border: `1px solid ${colors.border}`,
                          }}
                        >
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="eager"
                            className={`relative ${
                              project.slug === 't-bank-call-center-operator-interface' ||
                              project.slug === 'freshmart'
                                ? 'w-[80%] min-w-[18rem] max-w-[30rem] rounded-xl z-[1]'
                                : project.slug === 'o-redesign'
                                  ? 'w-[60%] min-w-[16rem] max-w-[23rem] rounded-xl'
                                  : 'w-[60%] min-w-[16rem] max-w-[23rem] -top-[5%]'
                            }`}
                          />
                          <div className="tooltip-wrapper-webflow absolute bottom-6 right-6 z-10 flex gap-2">
                            <div className="tooltip-webflow">
                              <span className="body-xs-webflow">{project.type}</span>
                            </div>
                            <div className="tooltip-webflow">
                              <span className="body-xs-webflow">{project.year}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="body-l-webflow" style={{ color: 'var(--white-text)' }}>
                            {project.title}
                          </div>
                        </div>
                      </Link>
                    </ScrollRevealStaggerItem>
                  )
                })}
              </ScrollRevealStagger>
            </section>

            {/* Experience */}
            <div className="flex flex-col gap-12" style={{ paddingBottom: 0 }}>
              <ScrollReveal className="section-heading-row">
                <div className="flex flex-col gap-6" style={{ width: '75%', minWidth: 0 }}>
                  <h2 className="heading-2-webflow" style={{ color: 'var(--white-text)', fontWeight: 500 }}>
                    Опыт работы
                  </h2>
                  <p className="body-s-webflow" style={{ color: 'var(--white-text-secondary)' }}>
                    В последние годы я работала над мобильными приложениями в сфере финтеха, а также
                    веб-сайтами и CRM-системами. Участвовала в проектах на разных этапах — от создания
                    продуктов с нуля в стартапах до масштабирования и улучшения функционала в крупных
                    компаниях.
                  </p>
                </div>
                <Link
                  to="/about"
                  className="button-secondary-webflow"
                >
                  <span className="body-s-webflow font-semibold" style={{ color: 'var(--white-text)' }}>Подробнее</span>
                  <img src="/images/1.svg" loading="lazy" alt="" className="pointer-events-none select-none" style={{ width: '1.3rem' }} />
                </Link>
              </ScrollReveal>
              <ScrollRevealStagger className="flex w-full flex-col gap-4">
                {experienceData.map((item, index) => {
                  const isLast = index === experienceData.length - 1
                  return (
                    <ScrollRevealStaggerItem key={item.company} className="contents">
                      {/* <div className="relative flex w-full flex-col"> */}
                        {/* <div className="experience-line-webflow" aria-hidden="true">
                          <div className="experience-line-fill" />
                        </div> */}
                        <div className="experiece-item-content-webflow">
                          <div className="flex w-full flex-col gap-4 md:flex-row md:items-start md:justify-between">
                            <h3 className="body-xl-webflow" style={{ color: 'var(--white-text)' }}>
                              {item.company}
                            </h3>
                            <h3 className="body-xl-webflow md:text-right" style={{ color: 'var(--white-text)' }}>
                              {item.role}
                            </h3>
                          </div>
                          <div className="flex w-full flex-col gap-4 md:flex-row md:justify-between">
                            <div className="flex flex-col gap-3" style={{ width: '65%' }}>
                              <p className="body-s-webflow" style={{ color: 'var(--white-text-secondary)' }}>
                                {item.description}
                              </p>
                            </div>
                            <div>
                              <p className="body-s-webflow md:text-right" style={{ color: 'var(--white-text-secondary)' }}>
                                {item.period}
                              </p>
                            </div>
                          </div>
                        </div>
                        {isLast && (
                          <div className="experience-line-webflow" aria-hidden="true">
                            <div className="experience-line-fill" />
                          </div>
                        )}
                      {/* </div> */}
                    </ScrollRevealStaggerItem>
                  )
                })}
              </ScrollRevealStagger>
            </div>
          </div>
        </div>
      </section>

      <SkillsSection />

      <Footer />
      <BackToTop />
    </div>
  )
}
