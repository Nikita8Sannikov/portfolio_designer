import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ScrollReveal,
  ScrollRevealStagger,
  ScrollRevealStaggerItem,
} from '../components/animations/ScrollReveal'
import { PageHelmet } from '../components/seo/PageHelmet'
import projectsData from '../data/projects.json'
import meta from '../data/meta.json'

const MotionLink = motion(Link)

const projectCardMotion = {
  whileHover: { scale: 1.012, opacity: 0.94 },
  whileTap: { scale: 0.992 },
  transition: { type: 'spring', stiffness: 420, damping: 28 },
}

const PROJECT_CARD_STYLES: Record<string, { bg: string; border: string }> = {
  fintrack: { bg: 'bg-[#e3eaff]', border: 'border-[#d4daec]' },
  't-bank-call-center-operator-interface': { bg: 'bg-[#d5dfeb]', border: 'border-[#bbcce0]' },
  'o-redesign': { bg: 'bg-[#f7e0ff]', border: 'border-[#f1d6ff]' },
  freshmart: { bg: 'bg-[#d0eee2]', border: 'border-[#b8e0d0]' },
}

export function ProjectsPage() {
  return (
    <section className="flex justify-center w-full">
      <PageHelmet
        title={`Проекты — ${meta.authorName}`}
        description="Мои проекты в продуктовом дизайне: мобильные приложения, CRM и веб. Кейсы Fintrack, Т-банк, Мой О!, Freshmart."
      />
      <div className="w-full max-w-[80rem] flex flex-col gap-8 md:gap-16 pt-24 md:pt-40 pb-16 px-4 md:px-8">
        <div className="flex flex-col gap-8 w-full">
          <ScrollReveal className="max-w-[62ch]">
            <h1 className="text-3xl md:text-[38px] font-bold leading-[44px] text-[var(--black-text)]">
              Мои проекты
            </h1>
          </ScrollReveal>

          <ScrollRevealStagger className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start w-full max-w-[90rem]">
            {projectsData.map((project) => {
              const styles = PROJECT_CARD_STYLES[project.slug] ?? {
                bg: 'bg-[var(--grey-bg)]',
                border: 'border-[var(--grey-03)]',
              }
              return (
                <ScrollRevealStaggerItem key={project.slug} className="contents">
                <MotionLink
                  to={`/${project.slug}`}
                  className="flex flex-col gap-4 no-underline text-inherit will-change-transform"
                  {...projectCardMotion}
                >
                  <div
                    className={`rounded-[2rem] flex justify-center items-center h-[37vw] max-h-[32rem] relative overflow-hidden border ${styles.bg} ${styles.border}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="eager"
                      className={`w-[60%] min-w-64 max-w-[23rem] relative -top-[5%] ${
                        project.slug === 't-bank-call-center-operator-interface' ||
                        project.slug === 'freshmart'
                          ? 'w-[80%] min-w-[22rem] max-w-[30rem] rounded-xl'
                          : project.slug === 'o-redesign'
                            ? 'rounded-xl'
                            : ''
                      }`}
                    />
                    <div className="absolute right-6 bottom-6 flex gap-2 z-10">
                      <span className="bg-white rounded-full px-4 py-2 text-base font-normal text-[var(--black-text-secondary)]">
                        {project.type}
                      </span>
                      <span className="bg-white rounded-full px-4 py-2 text-base font-normal text-[var(--black-text-secondary)]">
                        {project.year}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="text-lg md:text-xl font-semibold leading-[155%] text-[var(--black-text)]">
                      {project.title}
                    </div>
                  </div>
                </MotionLink>
                </ScrollRevealStaggerItem>
              )
            })}
          </ScrollRevealStagger>

          <div className="h-16" />
          <ScrollReveal variant="fade">
            <p className="text-lg text-[var(--black-text-secondary)]">
              🙈 Остальные проекты пока под NDA. Готова рассказать подробности и детали своего
              опыта при личной встрече.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
