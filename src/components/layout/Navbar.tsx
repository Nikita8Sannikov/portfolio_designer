import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BurgerMenu } from './BurgerMenu'

const EMAIL = 'kobelevanastasiia@gmail.com'
const NAV_BREAK = 992

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= NAV_BREAK : false
  )
  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${NAV_BREAK}px)`)
    const onChange = (e: MediaQueryListEvent | MediaQueryList) => setIsDesktop(e.matches)
    onChange(mql)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])
  return isDesktop
}

export function Navbar() {
  const isDesktop = useIsDesktop()

  return (
    <header
      role="banner"
      style={{
        zIndex: 1000,
        position: 'fixed',
        inset: '0 0 auto 0',
        backdropFilter: 'blur(50px)',
        WebkitBackdropFilter: 'blur(50px)',
        backgroundImage: 'linear-gradient(#fff, #ffffff80)',
      }}
    >
      <div className="navbar-padding-webflow">
        <nav
          className="navbar-webflow flex justify-center items-center w-full"
          aria-label="Основная навигация"
        >
          <div className="flex justify-between items-center w-full min-w-0 max-w-[120rem]">
            <Link to="/" className="flex gap-0.5 items-center no-underline text-[var(--black-text)]">
              <span className="text-base font-normal leading-6 tracking-[0.5px] select-none font-manrope">
                Анастасия Кобелева
              </span>
            </Link>

            <div className="flex justify-between items-center">
              {isDesktop && (
                <div className="flex gap-4 items-center">
                  <Link
                    to="/projects"
                    className="flex items-center gap-2 py-3 px-4 rounded-full text-base font-normal no-underline text-[var(--black-text)] tracking-[0.5px] bg-white/[0.03]"
                  >
                    Проекты
                  </Link>
                  <Link
                    to="/about"
                    className="flex items-center gap-2 py-3 px-4 rounded-full text-base font-normal no-underline text-[var(--black-text)] tracking-[0.5px] bg-white/[0.03]"
                  >
                    Обо мне
                  </Link>
                  <a
                    href={`mailto:${EMAIL}`}
                    title={EMAIL}
                    className="flex min-w-0 max-w-[11rem] items-center gap-2 truncate rounded-full border border-[var(--grey-01)] bg-[var(--grey-02)] px-3 py-3 text-sm font-normal text-[var(--black-text-secondary)] no-underline transition-colors hover:bg-[var(--grey-01)] xl:max-w-none xl:px-4 xl:text-base"
                  >
                    {EMAIL}
                  </a>
                </div>
              )}

              {!isDesktop && <BurgerMenu />}
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
