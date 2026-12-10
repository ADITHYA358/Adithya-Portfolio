import { PROFILE } from '../data'

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal">
            <p className="section-label">About</p>
            <h2 className="section-heading" id="about-heading">
              Building with <span className="lime">purpose.</span>
            </h2>
            <p>
              I&apos;m <strong>{PROFILE.name}</strong>, a Computer Science undergraduate at
              KL University with a deep interest in building products that are useful,
              reliable, and well-crafted.
            </p>
            <p>
              My work spans full-stack web development, cloud technologies, and DevOps
              practices. I enjoy taking an idea from concept to a working product &mdash; designing
              the interface, wiring the backend, and making sure the experience feels smooth.
            </p>
            <p>
              With a strong academic foundation (CGPA 9.42) and hands-on project experience,
              I&apos;m focused on growing as a developer who writes clean code and solves real problems.
            </p>

            <div className="about-signature">
              <span className="sig-line" aria-hidden="true" />
              <div>
                <div className="sig-name">{PROFILE.shortName}</div>
                <div className="sig-role">B.Tech CSE, KL University</div>
              </div>
            </div>
          </div>

          <div className="about-panel reveal reveal-delay-2">
            <p className="about-panel-title">Quick details</p>
            <dl className="info-list">
              <div className="info-row">
                <dt className="info-key">Name</dt>
                <dd className="info-val">{PROFILE.name}</dd>
              </div>
              <div className="info-row">
                <dt className="info-key">Degree</dt>
                <dd className="info-val">B.Tech, Computer Science</dd>
              </div>
              <div className="info-row">
                <dt className="info-key">University</dt>
                <dd className="info-val">KL University</dd>
              </div>
              <div className="info-row">
                <dt className="info-key">Location</dt>
                <dd className="info-val">{PROFILE.location}</dd>
              </div>
              <div className="info-row">
                <dt className="info-key">Email</dt>
                <dd className="info-val">
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </dd>
              </div>
              <div className="info-row">
                <dt className="info-key">GitHub</dt>
                <dd className="info-val">
                  <a href={PROFILE.github} target="_blank" rel="noreferrer noopener">
                    {PROFILE.githubLabel}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="about-badges">
              <span className="badge">Full-Stack Dev</span>
              <span className="badge">Cloud &amp; DevOps</span>
              <span className="badge">Problem Solver</span>
              <span className="badge">Open to Opportunities</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
