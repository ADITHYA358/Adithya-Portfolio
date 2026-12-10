import { useState } from 'react'
import { PROFILE } from '../data'

const initial = { name: '', email: '', subject: '', message: '' }

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6h16v12H4z" />
    <path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7" />
  </svg>
)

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

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.7" />
  </svg>
)

const BriefcaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    <path d="M3 12h18" />
  </svg>
)

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
)

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', msg: '' })

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (!form.subject.trim()) next.subject = 'Please enter a subject.'
    if (!form.message.trim()) next.message = 'Please enter a message.'
    else if (form.message.trim().length < 10) next.message = 'A little more detail would help (at least 10 characters).'
    return next
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setStatus({ type: '', msg: '' })
    const next = validate()
    if (Object.keys(next).length > 0) {
      setErrors(next)
      setStatus({ type: 'error', msg: 'Please fix the highlighted fields and try again.' })
      return
    }

    const subject = encodeURIComponent(form.subject.trim())
    const body = encodeURIComponent(
      `Hi Adithya,\n\n${form.message.trim()}\n\n---\nFrom: ${form.name.trim()}\nEmail: ${form.email.trim()}`
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-left reveal">
            <p className="section-label">Contact</p>
            <h2 className="section-heading" id="contact-heading">
              Let&apos;s <span className="lime">Connect.</span>
            </h2>

            <div className="contact-status" aria-label="Availability status">
              <span className="status-pill status-pill-lime">
                <span className="status-dot" aria-hidden="true" />
                {PROFILE.availability}
              </span>
              <span className="status-pill">
                <BriefcaseIcon />
                {PROFILE.opportunities}
              </span>
            </div>

            <p className="contact-intro">
              I&apos;m open to full-time roles, internships, and collaborative projects.
              Have an opportunity or an idea worth building? Send me a note — I&apos;d
              love to hear from you.
            </p>

            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${PROFILE.email}`}>
                <MailIcon />
                <span>Email Me</span>
              </a>
              <a className="btn btn-outline" href={PROFILE.github} target="_blank" rel="noreferrer noopener">
                <GitHubIcon />
                <span>GitHub</span>
              </a>
              {PROFILE.linkedin && (
                <a className="btn btn-outline" href={PROFILE.linkedin} target="_blank" rel="noreferrer noopener">
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>

            <div className="contact-channels">
              <a className="channel" href={`mailto:${PROFILE.email}`}>
                <span className="channel-icon" aria-hidden="true">
                  <MailIcon />
                </span>
                <span>
                  <span className="channel-label">Email</span>
                  <span className="channel-value">{PROFILE.email}</span>
                </span>
              </a>

              <a className="channel" href={PROFILE.github} target="_blank" rel="noreferrer noopener">
                <span className="channel-icon" aria-hidden="true">
                  <GitHubIcon />
                </span>
                <span>
                  <span className="channel-label">GitHub</span>
                  <span className="channel-value">{PROFILE.githubLabel}</span>
                </span>
              </a>

              {PROFILE.linkedin && (
                <a className="channel" href={PROFILE.linkedin} target="_blank" rel="noreferrer noopener">
                  <span className="channel-icon" aria-hidden="true">
                    <LinkedInIcon />
                  </span>
                  <span>
                    <span className="channel-label">LinkedIn</span>
                    <span className="channel-value">{PROFILE.linkedinLabel}</span>
                  </span>
                </a>
              )}

              <div className="channel">
                <span className="channel-icon" aria-hidden="true">
                  <PinIcon />
                </span>
                <span>
                  <span className="channel-label">Location</span>
                  <span className="channel-value">{PROFILE.contactLocation}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="reveal reveal-delay-2">
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="contact-form-head">
                <h3>Start a conversation</h3>
                <p>Share a few details and I&apos;ll get back to you.</p>
              </div>

              <div className="form-row">
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={onChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  <p className={`field-hint ${errors.name ? 'error' : ''}`} id="name-error" role="status">
                    {errors.name || ''}
                  </p>
                </div>
                <div className={`field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={onChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  <p className={`field-hint ${errors.email ? 'error' : ''}`} id="email-error" role="status">
                    {errors.email || ''}
                  </p>
                </div>
              </div>

              <div className={`field ${errors.subject ? 'has-error' : ''}`}>
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={onChange}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                <p className={`field-hint ${errors.subject ? 'error' : ''}`} id="subject-error" role="status">
                  {errors.subject || ''}
                </p>
              </div>

              <div className={`field ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me a bit about your project or opportunity..."
                  value={form.message}
                  onChange={onChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                <p className={`field-hint ${errors.message ? 'error' : ''}`} id="message-error" role="status">
                  {errors.message || ''}
                </p>
              </div>

              <div className="form-footer">
                <button type="submit" className="btn btn-primary">
                  <span>Open Email Draft</span>
                  <ArrowIcon />
                </button>
                <span className="form-note">
                  Opens a pre-filled draft in your email app. Nothing is sent automatically.
                </span>
              </div>

              {status.msg && (
                <p className={`form-status ${status.type}`} role="status" aria-live="polite">
                  {status.msg}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
