import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { BurgerMenu } from './BurgerMenu'
import { MagneticA } from '../animations/Magnetic'

const EMAIL = 'kobelevaanastasiia@gmail.com'
const ABOUT_TAB = '/about?tab=about'
const NAV_BREAK = 992

const NAV_EASE = [0.25, 0.46, 0.45, 0.94] as const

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
  const isHome = useLocation().pathname === '/'
  const reduceMotion = useReducedMotion()

  // Webflow: .navbar-wrapper[.home] > .padding-horizontal > .navbar.w-nav > .padding-horizontal.padding-0 > .navbar_component
  const headerClassName = `navbar-wrapper${isHome ? ' home' : ''}`

  const content = (
    <div className="padding-horizontal">
      <div className="navbar w-nav">
        <div className="padding-horizontal padding-0">
          <div className="navbar_component">
            <div className="navbar-menu-wrapper-2 logo">
              <Link to="/" className="logo-2">
                <div className="nav-logo">
                  <span className="logo-name-2">Анастасия Кобелева</span>
                </div>
              </Link>
            </div>

            <div className="navbar_right">
              {isDesktop && (
                <div className="navbar-menu-wrapper-2">
                  <NavLink
                    to="/projects"
                    className={({ isActive }) => `nav-link-2 item${isActive ? ' is-active' : ''}`}
                  >
                    Проекты
                  </NavLink>
                  <NavLink
                    to={ABOUT_TAB}
                    className={({ isActive }) => `nav-link-2 item${isActive ? ' is-active' : ''}`}
                  >
                    Обо мне
                  </NavLink>
                  <MagneticA
                    href={`mailto:${EMAIL}`}
                    className="nav-link-2 mail"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={
                      reduceMotion
                        ? undefined
                        : {
                            scale: 1.05,
                            backgroundColor: 'rgba(185, 185, 185, 0.2)',
                            transition: { duration: 0.35, ease: [0.34, 1.56, 0.64, 1] },
                          }
                    }
                  >
                    {EMAIL}
                  </MagneticA>
                </div>
              )}

              {!isDesktop && (
                <div className="navbar_dropdown">
                  <BurgerMenu />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (reduceMotion) {
    return (
      <header role="banner" className={headerClassName}>
        {content}
      </header>
    )
  }

  return (
    <motion.header
      role="banner"
      className={headerClassName}
      initial={isHome ? { opacity: 0, y: '-2rem' } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: NAV_EASE }}
    >
      {content}
    </motion.header>
  )
}
