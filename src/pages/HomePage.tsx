import { useState, useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PageHelmet } from '../components/seo/PageHelmet'
import {
  ScrollReveal,
} from '../components/animations/ScrollReveal'
import { SplitTextReveal } from '../components/animations/SplitTextReveal'
import { ExperienceCardReveal } from '../components/animations/ExperienceCardReveal'
import { HeroMainButton, HeroWidget } from '../components/animations/HeroWidget'
import { LottieArrow } from '../components/animations/LottieArrow'
import { Section } from '../components/ui/Section'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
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
    <div className="widgets-field">
      <div className="widgets-container-1">
        {/* IX2: portfolio delay 500ms from y 32%; linkedin delay 400ms */}
        <HeroWidget
          to="/projects"
          className="widget-portfolio"
          entrance={{ delay: 0.5, y: '32%', scale: 0.8 }}
        >
          <WidgetChrome>
            <div className="widget-name dark">Портфолио</div>
          </WidgetChrome>
          <div className="widget-background-portfolio">
            <img src="/images/Portfolio-min.png" loading="eager" alt="" className="portfolio-image" />
          </div>
        </HeroWidget>
        <HeroWidget
          href="https://www.linkedin.com/in/anastasia-kobeleva/"
          target="_blank"
          rel="noopener noreferrer"
          className="widget-linkedin"
          entrance={{ delay: 0.4, y: '100%', x: '20%', scale: 0.8, rotate: -7 }}
        >
          <WidgetChrome>
            <div className="widget-name dark">LinkedIn</div>
          </WidgetChrome>
          <div className="widget-background-linkedin">
            <img src="/images/LinkedIn-mob.png" loading="eager" alt="" className="linkedin-mob" />
            <img src="/images/LinkedIn.png" loading="eager" alt="" className="linkedin" />
          </div>
        </HeroWidget>
      </div>
      <div className="widgets-container-2">
        {/* IX2: resume delay 600ms; telegram delay 700ms */}
        <HeroWidget
          to="/about?tab=experience"
          className="widget-resume"
          entrance={{ delay: 0.6, y: '45%', scale: 0.8 }}
        >
          <WidgetChrome>
            <div className="widget-name dark desktop">Резюме / CV</div>
            <div className="widget-name dark mobile">CV</div>
          </WidgetChrome>
          <div className="widget-background-resume">
            <img src="/images/CV-min.png" loading="eager" alt="" className="resume-inage" />
          </div>
        </HeroWidget>
        <HeroWidget
          href="https://t.me/KobelevaAnastasia"
          target="_blank"
          rel="noopener noreferrer"
          className="widget-telegram"
          entrance={{ delay: 0.7, y: '107%', x: '-40%', scale: 0.8, rotate: 7 }}
        >
          <WidgetChrome>
            <div className="widget-name dark">Telegram</div>
          </WidgetChrome>
          <div className="widget-background-contact">
            <img src="/images/Telegram-Bg.png" loading="lazy" alt="" className="contact-bg" />
            <img src="/images/Telegram.png" loading="eager" alt="" className="contact-bg-image" />
          </div>
        </HeroWidget>
      </div>
    </div>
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
        <div className="section-container section-container--skills">
          <ScrollReveal className="section-intro horizontal">
            <SplitTextReveal text="Основные направления" className="heading-2" as="h1" />
          </ScrollReveal>
          <ScrollReveal className="skills-contemt">
            <div className="scills-images-wrapper" aria-hidden>
              <div className="skills-img">
                {SKILL_DECOR_IMAGES.map((src, i) => (
                  <div
                    key={src}
                    className={`skills-img-inner-${i + 1}${activeIndex === i ? ' is-active' : ''}`}
                    style={{ backgroundImage: `url(${src})` }}
                  />
                ))}
              </div>
            </div>
            <div className="skills-items">
              {MAIN_SKILLS.map((skill, i) => (
                <div
                  key={skill.title}
                  ref={(el) => { itemRefs.current[i] = el }}
                  className={`skills-item-${i + 1}`}
                >
                  <div
                    className={`skills-img-mob-${i + 1}`}
                    style={{ backgroundImage: `url(${SKILL_DECOR_IMAGES[i]})` }}
                    role="presentation"
                  />
                  <div className="skills-card-content">
                    <div className="skills-card-title">
                      <div className="body-xl-webflow">{skill.title}</div>
                    </div>
                    <div className="body-s-webflow">{skill.description}</div>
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
      <Navbar />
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
            <ScrollReveal className="curve-arrow-2" delay={0.05} amount={0.1}>
              <LottieArrow />
            </ScrollReveal>
          </a>

          <div className="hero-content">
            {/* Order: title (200ms) → widgets (400–700ms) → button (800ms) */}
            <ScrollReveal className="hero-title" delay={0.2} amount={0.15}>
              <div className="hero-tilte-icon-2">
                <div className="heading-wrapper-home heading-wrapper heading-home">
                  <img
                    loading="lazy"
                    src="/images/20-ezgif.com-optimize.gif"
                    alt=""
                    className="emoji-2-webflow emoji-2"
                  />
                  <h1 className="heading-1">Привет! Я Анастасия, продуктовый дизайнер.</h1>
                </div>
              </div>
              <div className="wrapper hero-subtitle-wrapper">
                <h1 className="subtitle-webflow subtitle">Более 4 лет создаю удобные и интуитивно понятные интерфейсы, которые объединяют
                  бизнес-цели и потребности пользователей.</h1>
              </div>
            </ScrollReveal>
            <HeroMainButton
              href="mailto:kobelevaanastasiia@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                width={24}
                height={24}
                alt=""
                src="/images/1.svg"
                loading="lazy"
                className="button-icon-arrow"
              />
              <span className="body-m-webflow semibold light">Связаться со мной</span>
            </HeroMainButton>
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
              <ScrollReveal className="section-intro horizontal-with-button">
                <div className="wrapper">
                  <SplitTextReveal
                    id="home-heading-projects"
                    text="Мои проекты"
                    className="heading-2 light"
                    as="h1"
                  />
                </div>
                <Link to="/projects" className="button-secondary-webflow dark-mode">
                  <span className="body-s-webflow body-s semibold light">Смотреть все</span>
                  <img src="/images/1.svg" loading="lazy" alt="" className="home-icon-arrow dark-mode" />
                </Link>
              </ScrollReveal>
              <ScrollReveal className="cards-wrapper-webflow" amount={0.08}>
                {projectsData.map((project) => {
                  const colors = PROJECT_CARD_COLORS[project.slug] ?? {
                    bg: 'var(--grey-bg)',
                    border: 'var(--grey-03)',
                  }
                  return (
                    <Link
                      key={project.slug}
                      to={`/${project.slug}`}
                      className="card"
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
                      <div className="wrapper gap-0-5-rem">
                        <div className="wrapper">
                          <div className="body-l-webflow body-l light">{project.title}</div>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </ScrollReveal>
            </section>

            {/* Experience */}
            <div className="flex flex-col gap-12" style={{ paddingBottom: 0 }}>
              <ScrollReveal className="section-intro horizontal-with-button" once={false} amount={0.15}>
                <div className="wrapper max-75">
                  <SplitTextReveal text="Опыт работы" className="heading-2 light" as="h1" once={false} amount={0.15} />
                  <p className="body-s-webflow body-s light">
                    В последние годы я работала над мобильными приложениями в сфере финтеха, а также
                    веб-сайтами и CRM-системами. Участвовала в проектах на разных этапах — от создания
                    продуктов с нуля в стартапах до масштабирования и улучшения функционала в крупных
                    компаниях.
                  </p>
                </div>
                <Link to="/about?tab=experience" className="button-secondary-webflow dark-mode">
                  <span className="body-s-webflow body-s semibold light">Подробнее</span>
                  <img src="/images/1.svg" loading="lazy" alt="" className="home-icon-arrow dark-mode" />
                </Link>
              </ScrollReveal>
              <div className="experience-list">
                {experienceData.map((item, index) => (
                  <ExperienceCardReveal
                    key={item.company}
                    className={`experience-item${index === experienceData.length - 1 ? ' last-item' : ''}`}
                  >
                    <div className="experiece-item-content-webflow">
                      <div className="section-intro horizontal">
                        <h3 className="body-xl-webflow body-xl light">{item.company}</h3>
                        <h3 className="body-xl-webflow body-xl light align-right job-title">{item.role}</h3>
                      </div>
                      <div className="section-intro horizontal">
                        <div className="wrapper experience-text">
                          <p className="body-s-webflow body-s light">{item.description}</p>
                        </div>
                        <div className="wrapper">
                          <p className="body-s-webflow body-s light align-right">{item.period}</p>
                        </div>
                      </div>
                    </div>
                  </ExperienceCardReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SkillsSection />

      <Footer variant="home" />
      <BackToTop />
    </div>
  )
}
