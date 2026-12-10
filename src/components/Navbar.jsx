import { useState, useEffect } from 'react'
import { NAV_LINKS } from '../data'

export default function Navbar({ scrolled }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onResize = () => { if (window.innerWidth > 1180) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a className="nav-brand" href="#home" onClick={(e) => go(e, '#home')} aria-label="Go to top">
        <span>AC</span>
        <span className="dot" aria-hidden="true" />
      </a>

      <button
        className={`nav-toggle ${open ? 'open' : ''}`}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="nav-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className={`nav-links ${open ? 'open' : ''}`} id="nav-menu">
        {NAV_LINKS.map((link) => (
          <li key={link.id}>
            <a
              className="nav-link"
              data-section={link.id}
              href={link.href}
              onClick={(e) => go(e, link.href)}
            >
              {link.label}
            </a>
          </li>
        ))}
        <li className="mobile-cta">
          <a className="btn btn-primary" href="#contact" onClick={(e) => go(e, '#contact')}>
            Let&apos;s Talk
          </a>
        </li>
      </ul>

      <div className="nav-cta-wrap">
        <a className="btn btn-primary nav-cta" href="#contact" onClick={(e) => go(e, '#contact')}>
          Let&apos;s Talk
        </a>
      </div>
    </header>
  )
}
