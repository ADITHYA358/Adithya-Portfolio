export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <div className="experience-layout">
          <div className="reveal">
            <p className="section-label">Experience</p>
            <h2 className="section-heading" id="experience-heading">
              Real-world <span className="stroke">exposure.</span>
            </h2>
            <p className="section-intro">
              Hands-on experience applying platform skills in a structured,
              industry-oriented environment.
            </p>
          </div>

          <div className="exp-card reveal reveal-delay-2">
            <span className="exp-badge">Virtual Internship</span>
            <h3 className="exp-role">Salesforce Developer</h3>
            <p className="exp-company">SmartInternz</p>
            <p className="exp-type">Salesforce Developer Virtual Internship</p>

            <p className="exp-desc">
              Completed a Salesforce Developer virtual internship focused on building
              practical skills on the Salesforce platform &mdash; from understanding the data
              model to developing custom solutions.
            </p>

            <div className="exp-points">
              <div className="exp-point">
                <span>Worked with Salesforce fundamentals including objects, relationships, and platform customization.</span>
              </div>
              <div className="exp-point">
                <span>Gained exposure to building business logic and automations within the Salesforce ecosystem.</span>
              </div>
              <div className="exp-point">
                <span>Strengthened understanding of CRM workflows and how cloud platforms support real business processes.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="exp-aside reveal" style={{ marginTop: '40px' }}>
          <div className="exp-aside-block">
            <span className="exp-aside-label">What I took away</span>
            <h4>Platform thinking</h4>
            <p>
              The internship reinforced how powerful platforms can be when paired with clean
              data models, thoughtful automation, and a focus on the end user.
            </p>
          </div>
          <div className="exp-aside-block">
            <span className="exp-aside-label">Areas explored</span>
            <div className="exp-tools">
              <span className="exp-tool">Salesforce Platform</span>
              <span className="exp-tool">Apex Basics</span>
              <span className="exp-tool">Lightning</span>
              <span className="exp-tool">Data Modeling</span>
              <span className="exp-tool">Automation</span>
              <span className="exp-tool">CRM Workflows</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
