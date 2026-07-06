import { Link } from 'react-router-dom'
import { PageHelmet } from '../components/seo/PageHelmet'
import { Button } from '../components/ui/Button'
import meta from '../data/meta.json'

export function NotFoundPage() {
  return (
    <section className="flex min-h-[50vh] w-full justify-center px-4 py-16 md:px-8 md:py-24">
      <PageHelmet
        title={`Страница не найдена — ${meta.authorName}`}
        description="Запрашиваемая страница не существует. Вернитесь на главную или к списку проектов."
      />
      <div className="flex w-full max-w-[40rem] flex-col items-center gap-6 text-center md:gap-8">
        <p className="font-manrope text-6xl font-semibold tabular-nums text-[var(--black-text)] md:text-8xl">
          404
        </p>
        <div className="flex flex-col gap-3">
          <h1 className="text-xl font-semibold text-[var(--black-text)] md:text-2xl">
            Страница не найдена
          </h1>
          <p className="text-base leading-relaxed text-[var(--black-text-secondary)] md:text-lg">
            Возможно, ссылка устарела или адрес введён с ошибкой.
          </p>
        </div>
        <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:justify-center">
          <Button to="/" variant="primary">
            На главную
          </Button>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 rounded-[1.5rem] border border-[var(--grey-03)] bg-[var(--grey-02)] px-8 py-4 text-lg font-semibold text-[var(--black-text)] no-underline transition-opacity hover:opacity-85 motion-reduce:transition-none motion-reduce:hover:opacity-100"
          >
            К проектам
          </Link>
        </div>
        <Link
          to="/about"
          className="text-sm text-[var(--black-text-secondary)] no-underline underline-offset-4 transition-opacity hover:opacity-70 hover:underline"
        >
          Обо мне
        </Link>
      </div>
    </section>
  )
}
