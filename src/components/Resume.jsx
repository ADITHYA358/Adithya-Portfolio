import { PROFILE } from '../data'

export default function Resume() {
  return (
    <section className="section" id="resume" aria-labelledby="resume-heading">
      <div className="container">
        <div className="resume-banner reveal">
          <div className="resume-copy">
            <span className="resume-kicker">Resume</span>
            <h2 className="resume-title" id="resume-heading">
              The full <span className="lime">picture.</span>
            </h2>
            <p className="resume-text">
              Want a concise overview of my education, skills, projects, and experience?
              Download my resume or reach out directly &mdash; I&apos;m happy to connect.
            </p>
            <div className="resume-actions">
              <a className="btn btn-primary" href="/resume.pdf" download="Adithya_Charan_Resume.pdf">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 3v12" />
                  <path d="m7 11 5 5 5-5" />
                  <path d="M5 19h14" />
                </svg>
                <span>Download Resume</span>
              </a>
              <a className="btn btn-outline" href={`mailto:${PROFILE.email}`}>
                <span>Email Me</span>
              </a>
            </div>
          </div>

          <div className="resume-meta">
            <div className="resume-meta-card">
              <span className="k">Degree</span>
              <span className="v">B.Tech CSE</span>
            </div>
            <div className="resume-meta-card">
              <span className="k">CGPA</span>
              <span className="v lime">9.42</span>
            </div>
            <div className="resume-meta-card">
              <span className="k">University</span>
              <span className="v">KL University</span>
            </div>
            <div className="resume-meta-card">
              <span className="k">Graduation</span>
              <span className="v">2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
