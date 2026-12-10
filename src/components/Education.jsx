export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <div className="container">
        <div className="education-layout">
          <div className="reveal">
            <p className="section-label">Education</p>
            <h2 className="section-heading" id="education-heading">
              Academic <span className="stroke">foundation.</span>
            </h2>
            <p className="section-intro">
              A strong computer science education built on consistent performance,
              curiosity, and hands-on learning.
            </p>
          </div>

          <div className="edu-card reveal reveal-delay-2">
            <div className="edu-card-top">
              <span className="edu-year">2022 &mdash; 2026</span>
              <span className="edu-status">Undergraduate</span>
            </div>

            <h3 className="edu-degree">Bachelor of Technology</h3>
            <p className="edu-school">KL University</p>
            <p className="edu-field">Computer Science &amp; Engineering</p>

            <div className="edu-divider" />

            <div className="edu-stats">
              <div className="edu-stat">
                <span className="edu-stat-label">CGPA</span>
                <span className="edu-stat-value lime">9.42</span>
              </div>
              <div className="edu-stat">
                <span className="edu-stat-label">Duration</span>
                <span className="edu-stat-value">4 Years</span>
              </div>
              <div className="edu-stat">
                <span className="edu-stat-label">Status</span>
                <span className="edu-stat-value">Pursuing</span>
              </div>
            </div>
          </div>
        </div>

        <div className="edu-points" style={{ marginTop: '48px' }}>
          <div className="edu-point reveal">
            <span className="edu-point-num">01</span>
            <div>
              <h4>Core Computer Science</h4>
              <p>Built a solid grounding in data structures, algorithms, databases, operating systems, and software engineering principles.</p>
            </div>
          </div>
          <div className="edu-point reveal reveal-delay-1">
            <span className="edu-point-num">02</span>
            <div>
              <h4>Practical Development</h4>
              <p>Applied classroom knowledge through real projects &mdash; from full-stack web apps to cloud and DevOps workflows.</p>
            </div>
          </div>
          <div className="edu-point reveal reveal-delay-2">
            <span className="edu-point-num">03</span>
            <div>
              <h4>Consistent Performance</h4>
              <p>Maintained a 9.42 CGPA through disciplined learning, curiosity, and a focus on understanding concepts deeply.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
