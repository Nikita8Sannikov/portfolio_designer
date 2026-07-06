const EMAIL = 'kobelevanastasiia@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/anastasia-kobeleva/'
const TELEGRAM = 'https://t.me/KobelevaAnastasia'
const COPYRIGHT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="home-footer-webflow" id="Contact">
      <div className="footer-container-webflow">
        <div className="w-full md:w-4/5 flex flex-col gap-6">
          <p className="body-xl-webflow text-center hidden sm:block text-[var(--white-text)]">
            У вас есть проект, в котором я могла бы поучаствовать?
            <br />
            Буду рада обсудить детали! ✨
          </p>
          <p className="body-xl-webflow text-center sm:hidden text-[var(--white-text)]">
            У вас есть проект, в котором я могла бы поучаствовать? Буду рада обсудить детали! ✨
          </p>
        </div>

        <div className="flex flex-col items-center justify-between w-full gap-4 md:flex-row md:items-center">
          <div className="hidden md:block body-s-webflow text-[var(--light-grey-text)]">
            © Kobeleva Anastasia, {COPYRIGHT_YEAR}
          </div>

          <div className="footer-links-webflow">
            {[
              { href: `mailto:${EMAIL}`, label: 'Email' },
              { href: LINKEDIN, label: 'LinkedIn' },
              { href: TELEGRAM, label: 'Telegram' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="button-secondary-webflow"
              >
                <span className="body-s-webflow font-semibold">{link.label}</span>
              </a>
            ))}
          </div>

          <div className="md:hidden block body-s-webflow text-[var(--light-grey-text)]">
            © Kobeleva Anastasia, {COPYRIGHT_YEAR}
          </div>
        </div>
      </div>
    </footer>
  )
}
