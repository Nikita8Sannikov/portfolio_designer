import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ScrollReveal } from '../animations/ScrollReveal'
import { PageHelmet } from '../seo/PageHelmet'
import meta from '../../data/meta.json'

export function CaseStudyMissing() {
  return (
    <div className="mx-auto max-w-[80rem] px-4 py-20 md:px-8">
      <PageHelmet
        title={`Кейс недоступен — ${meta.authorName}`}
        description="Материалы кейса не найдены или не загрузились. Вернитесь к списку проектов или обновите страницу."
      />
      <p className="text-base text-[var(--black-text-secondary)]">
        Не удалось загрузить материалы кейса. Попробуйте обновить страницу или вернитесь к списку проектов.
      </p>
      <Link
        to="/projects"
        className="mt-6 inline-flex items-center gap-2 text-base text-[var(--black-text)] no-underline transition-opacity hover:opacity-70"
      >
        К проектам
      </Link>
    </div>
  )
}

export interface CaseHeroProps {
  title: string
  type: string
  category: string
  year: string
  heroImage: string
  logoImage?: string
  logoAlt?: string
}

export function CaseHero({ title, type, category, year, heroImage, logoImage, logoAlt }: CaseHeroProps) {
  const [heroFailed, setHeroFailed] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <section className="relative w-full overflow-hidden">
      <div className="mx-auto flex max-w-[80rem] flex-col items-center gap-8 px-4 py-12 md:gap-12 md:px-8 md:py-16">
        <ScrollReveal className="flex w-full flex-col items-center gap-8 md:gap-12" variant="slide-up">
          <div className="flex flex-col items-center gap-4 text-center">
            {logoImage && !logoFailed && (
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-white/5">
                <img
                  src={logoImage}
                  alt={logoAlt ?? ''}
                  className="h-12 w-12 object-contain"
                  onError={() => setLogoFailed(true)}
                />
              </div>
            )}
            <h1 className="text-2xl font-semibold uppercase tracking-wide text-[var(--black-text)] md:text-3xl lg:text-4xl">
              {title}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[var(--black-text-secondary)]">
              <span>{type}</span>
              <span className="opacity-50">·</span>
              <span>{category}</span>
              <span className="opacity-50">·</span>
              <span>{year}</span>
            </div>
          </div>
          <div className="w-full max-w-[50rem]">
            {!heroFailed ? (
              <img
                src={heroImage}
                alt={title}
                className="w-full object-contain"
                loading="eager"
                onError={() => setHeroFailed(true)}
              />
            ) : (
              <div className="flex min-h-[12rem] items-center justify-center rounded-xl border border-dashed border-[var(--grey-03)] bg-[var(--grey-02)] px-6 py-10 text-center text-sm text-[var(--black-text-secondary)]">
                Изображение недоступно
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function CaseBackLink() {
  return (
    <div className="mx-auto max-w-[80rem] px-4 pt-8 md:px-8">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-base font-normal text-[var(--black-text)] no-underline transition-opacity hover:opacity-70"
      >
        <svg className="h-6 w-6 shrink-0 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
        <span>К проектам</span>
      </Link>
    </div>
  )
}

export function CaseSection({ id, title, children }: { id?: string; title?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-t border-[var(--grey-03)] py-12 md:py-16">
      <div className="mx-auto max-w-[80rem] px-4 md:px-8">
        <ScrollReveal variant="slide-up">
          {title && (
            <h2 className="mb-8 text-2xl font-semibold text-[var(--black-text)] md:text-3xl">{title}</h2>
          )}
          <div className="prose prose-lg max-w-none text-[var(--black-text-secondary)] [&>p]:text-base [&>p]:leading-[155%]">
            {children}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function CaseCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[var(--grey-03)] bg-[var(--grey-02)] p-6 md:p-8">
      <h3 className="mb-4 text-lg font-semibold text-[var(--black-text)]">{title}</h3>
      <div className="space-y-2 text-base leading-[155%] text-[var(--black-text-secondary)]">{children}</div>
    </div>
  )
}

export function CaseImage({ src, alt }: { src?: string | null; alt?: string }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (!src) {
    return (
      <div className="mt-6 flex min-h-[10rem] items-center justify-center rounded-xl border border-dashed border-[var(--grey-03)] bg-[var(--grey-02)] px-4 py-8 text-center text-sm text-[var(--black-text-secondary)]">
        Изображение не задано
      </div>
    )
  }

  if (failed) {
    return (
      <div className="mt-6 flex min-h-[10rem] items-center justify-center rounded-xl border border-dashed border-[var(--grey-03)] bg-[var(--grey-02)] px-4 py-8 text-center text-sm text-[var(--black-text-secondary)]">
        Изображение недоступно
      </div>
    )
  }

  return (
    <div className="mt-6 w-full overflow-hidden rounded-xl">
      <img
        src={src}
        alt={alt ?? ''}
        className="w-full object-contain"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
