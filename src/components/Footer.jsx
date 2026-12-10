import { PROFILE, NAV_LINKS } from '../data'

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.66c0-1.35-.03-3.09-1.97-3.09-1.97 0-2.27 1.47-2.27 2.99V21h-4V9Z" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6h16v12H4z" />
    <path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7" />
  </svg>
)

export default function Footer() {
  const goTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const go = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">
            <span>AC</span>
            <span className="dot" aria-hidden="true" />
          </div>
          <p className="footer-copy">
            &copy; 2026 <span>{PROFILE.name}</span>. All rights reserved.
          </p>
          <p className="footer-sub">Designed &amp; developed by Adithya Charan.</p>

          <div className="footer-socials" aria-label="Social links">
            <a className="footer-social-link" href={PROFILE.github} target="_blank" rel="noreferrer noopener">
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            {PROFILE.linkedin && (
              <a className="footer-social-link" href={PROFILE.linkedin} target="_blank" rel="noreferrer noopener">
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
            )}
            <a className="footer-social-link" href={`mailto:${PROFILE.email}`}>
              <MailIcon />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="footer-right">
          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_LINKS.slice(0, 6).map((l) => (
              <a key={l.id} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>
            ))}
          </nav>
          <a className="footer-top" href="#home" onClick={goTop}>
            <span>Back to top</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 19V5" />
              <path d="m6 11 6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
