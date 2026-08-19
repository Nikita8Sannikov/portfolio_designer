const EMAIL = 'kobelevaanastasiia@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/anastasia-kobeleva/'
const TELEGRAM = 'https://t.me/KobelevaAnastasia'
const COPYRIGHT_YEAR = new Date().getFullYear()

const FOOTER_LINKS = [
  { href: `mailto:${EMAIL}`, label: 'Email' },
  { href: LINKEDIN, label: 'LinkedIn' },
  { href: TELEGRAM, label: 'Telegram' },
] as const

const CTA_DESKTOP = (
  <>
    У вас есть проект, в котором я могла бы поучаствовать?
    <br />
    Буду рада обсудить детали! ✨
  </>
)

const CTA_MOBILE = <>У вас есть проект, в котором я могла бы поучаствовать? Буду рада обсудить детали! ✨</>

type FooterProps = {
  /** home — тёмный футер главной; inner — светлый футер внутренних страниц */
  variant?: 'home' | 'inner'
}

export function Footer({ variant = 'inner' }: FooterProps) {
  const isHome = variant === 'home'

  return (
    <footer
      className={isHome ? 'home-footer-webflow' : 'footer-webflow'}
      id="Contact"
    >
      <div
        className={`footer-container-webflow${isHome ? '' : ' footer-container-webflow--inner'}`}
      >
        {!isHome && (
          <div className="line-border-2">
            <div className="line-fill-2 light" />
          </div>
        )}

        <div className="wrapper footer-text">
          {isHome ? (
            <>
              <div className="body-xl-webflow body-xl light align-center desktop">{CTA_DESKTOP}</div>
              <div className="body-xl-webflow body-xl light align-center mobile">{CTA_MOBILE}</div>
            </>
          ) : (
            <>
              <div className="body-xl-webflow body-xl align-center desktop">{CTA_DESKTOP}</div>
              <div className="body-xl-webflow body-xl align-center mobile">{CTA_MOBILE}</div>
            </>
          )}
        </div>

        <div className="section-intro horizontal align-center">
          <div className={`copyright desktop${isHome ? ' dark-mode' : ''}`}>
            © Kobeleva Anastasia, {COPYRIGHT_YEAR}
          </div>

          <div className="links">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`button-secondary-webflow${isHome ? ' dark-mode' : ' light-mode'}`}
              >
                <span
                  className={`body-s-webflow body-s semibold${isHome ? ' light' : ''}`}
                >
                  {link.label}
                </span>
              </a>
            ))}
          </div>

          <div className={`copyright mobile${isHome ? ' dark-mode' : ''}`}>
            © Kobeleva Anastasia, {COPYRIGHT_YEAR}
          </div>
        </div>
      </div>
    </footer>
  )
}
