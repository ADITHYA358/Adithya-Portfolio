import { PROFILE } from '../data'

export default function Hero() {
  const go = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-head">
          <p className="hero-eyebrow">
            <span className="line" aria-hidden="true" />
            <span>Portfolio</span>
            <span className="pill">/ 2026</span>
          </p>

          <h1 className="hero-title" aria-label="Adithya Charan">
            <span className="word">{PROFILE.first}</span>
            <span className="word outline">{PROFILE.last}</span>
          </h1>

          <p className="hero-headline">
            Computer Science student &amp; <span className="accent">full-stack developer</span>
          </p>
        </div>

        <div className="hero-body">
          <div className="hero-portrait" aria-label="Portrait of Adithya Charan">
            <div className="hero-portrait-frame">
              <div className="hero-portrait-card">
                <img
                  src="/profile.webp"
                  alt="Aduri Adithya Charan portrait"
                  className="hero-portrait-img"
                  width="720"
                  height="900"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="hero-content">
            <p className="hero-intro">
              I build thoughtful digital products with clean code, cloud-ready
              architecture, and a sharp eye for detail &mdash; turning ideas into
              reliable, polished experiences.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects" onClick={(e) => go(e, '#projects')}>
                <span>View Projects</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </a>
              <a className="btn btn-outline" href="#contact" onClick={(e) => go(e, '#contact')}>
                <span>Get in Touch</span>
              </a>
            </div>

            <div className="socials hero-socials" aria-label="Social links">
              <a className="social-link" href={PROFILE.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                </svg>
              </a>
              <a className="social-link" href={`mailto:${PROFILE.email}`} aria-label="Email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 6h16v12H4z" />
                  <path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7" />
                </svg>
              </a>
            </div>

            <div className="hero-meta">
              <div className="hero-meta-item">
                <span className="label">Location</span>
                <span className="value">Vijayawada, India</span>
              </div>
              <div className="hero-meta-item">
                <span className="label">Focus</span>
                <span className="value">Full-Stack &amp; Cloud</span>
              </div>
              <div className="hero-meta-item">
                <span className="label">Email</span>
                <a className="value" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stats-strip">
          <div className="hero-card hero-card-compact">
            <p className="hero-card-label">At a glance</p>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value">9.42<span className="accent">/10</span></div>
                <div className="stat-label">Current CGPA<br />at KL University</div>
              </div>
              <div className="stat">
                <div className="stat-value">5<span className="accent">+</span></div>
                <div className="stat-label">Projects built<br />end-to-end</div>
              </div>
              <div className="stat">
                <div className="stat-value">5<span className="accent">+</span></div>
                <div className="stat-label">Industry<br />certifications</div>
              </div>
              <div className="stat">
                <div className="stat-value">1<span className="accent"></span></div>
                <div className="stat-label">Salesforce<br />internship</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
