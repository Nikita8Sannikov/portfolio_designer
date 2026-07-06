import { useState, useEffect, useCallback, useRef, Fragment } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const EMAIL = 'kobelevanastasiia@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/anastasia-kobeleva/'
const TELEGRAM = 'https://t.me/KobelevaAnastasia'
const CV_URL = '/documents/Kobeleva_Anastasia_CV_2025.pdf'

const MENU_PANEL_ID = 'burger-menu-panel'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

const navLinks = [
  { to: '/projects', label: 'Проекты' },
  { to: '/about', label: 'Обо мне' },
]

const socialLinks = [
  { href: `mailto:${EMAIL}`, label: 'Email', icon: '/images/Sms.svg' },
  { href: LINKEDIN, label: 'LinkedIn', icon: '/images/LinkedIn.svg' },
  { href: TELEGRAM, label: 'Telegram', icon: '/images/Telegram.svg' },
]

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
}

export function BurgerMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const burgerButtonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => {
    setIsOpen(false)
    document.body.classList.remove('no-scroll')
    queueMicrotask(() => burgerButtonRef.current?.focus())
  }, [])

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        document.body.classList.remove('no-scroll')
        queueMicrotask(() => burgerButtonRef.current?.focus())
        return false
      }
      document.body.classList.add('no-scroll')
      return true
    })
  }, [])

  useEffect(() => {
    return () => {
      document.body.classList.remove('no-scroll')
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const focusPanelOrFirst = () => {
      const panel = panelRef.current
      if (!panel) return
      const focusables = getFocusableElements(panel)
      const target = focusables[0] ?? panel
      target.focus()
    }

    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(focusPanelOrFirst)
    })

    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const onResize = () => {
      if (window.innerWidth >= 992) close()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [isOpen, close])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
        return
      }
      if (e.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return

      const list = getFocusableElements(panel)
      if (list.length === 0) return

      const first = list[0]
      const last = list[list.length - 1]
      const active = document.activeElement as HTMLElement | null

      if (e.shiftKey) {
        if (active === first || !panel.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !panel.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, close])

  return (
    <>
      {/* Burger button — две линии как в оригинале (navbar_toggle) */}
      <button
        ref={burgerButtonRef}
        type="button"
        onClick={toggle}
        className="burger-toggle-webflow"
        aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={isOpen}
        aria-controls={MENU_PANEL_ID}
      >
        <span className={`navbar_line navbar-line-top ${isOpen ? 'active' : ''}`} />
        <span className={`navbar_line navbar-line-bottom ${isOpen ? 'active' : ''}`} />
      </button>

      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <Fragment key="burger-menu-portal">
              {/* Overlay — как navbar_overlay в оригинале */}
              <motion.div
                key="burger-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={close}
                className="burger-overlay-webflow"
                aria-hidden="true"
              />

              {/* Dropdown panel — выезжает снизу как navbar_dropdown-list */}
              <motion.div
                key="burger-panel"
                ref={panelRef}
                id={MENU_PANEL_ID}
                role="dialog"
                aria-modal="true"
                aria-label="Главное меню"
                tabIndex={-1}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'tween', duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="burger-dropdown-panel"
                onClick={(e) => e.stopPropagation()}
              >
                <nav className="navbar_drop-content-wrapper" aria-label="Меню">
                  <div className="wrapper max-85">
                    {/* Блок: Проекты, Обо мне */}
                    <motion.div
                      className="navbar_drop-content"
                      initial={{ y: '-2rem', scale: 0.98, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      transition={{ duration: 0.35, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      <div className="navbar_link-wrapper-2">
                        {navLinks.map((link, i) => (
                          <div key={link.to} className="into-view-1">
                            <Link
                              to={link.to}
                              onClick={close}
                              className={`navbar_link-3-item ${i === 0 ? 'top' : i === navLinks.length - 1 ? 'bottom' : ''}`}
                            >
                              <span className="nav-link-2 item">{link.label}</span>
                              <img
                                src="/images/icon-back.svg"
                                alt=""
                                className="icon-24 icon-back-180"
                                loading="lazy"
                                width={24}
                                height={24}
                              />
                            </Link>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Блок: Резюме */}
                    <motion.div
                      className="navbar_drop-content resume"
                      initial={{ y: '-2rem', scale: 0.98, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      transition={{ duration: 0.35, delay: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      <div className="navbar_link-wrapper-2">
                        <div className="into-view-1">
                          <a
                            href={CV_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={close}
                            className="navbar_link-3-item middle"
                          >
                            <span className="nav-link-2 item">Резюме</span>
                            <div className="icon-48">
                              <img
                                src="/images/message-text.svg"
                                alt=""
                                className="icon-24"
                                loading="lazy"
                                width={24}
                                height={24}
                              />
                            </div>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  <div className="wrapper">
                    {/* Блок: Обсудим идеи + иконки */}
                    <motion.div
                      className="navbar_drop-content _2"
                      initial={{ y: '-2rem', scale: 0.98, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      transition={{ duration: 0.35, delay: 0.26, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                      <div className="section-intro align-center burger-social-block">
                        <div className="heading-2-webflow bold text-center">Обсудим идеи 👋🏻</div>
                        <div className="icons-wrapper">
                          {socialLinks.map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={close}
                              className="icon"
                              aria-label={item.label}
                            >
                              <img
                                src={item.icon}
                                alt=""
                                className="icon-24"
                                loading="lazy"
                                width={24}
                                height={24}
                              />
                            </a>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </nav>
              </motion.div>
            </Fragment>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}
