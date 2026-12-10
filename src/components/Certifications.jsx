const CERTS = [
  {
    issuer: 'Amazon Web Services',
    name: 'AWS Certified Cloud Practitioner',
    href: '/certificates/aws.pdf',
    desc: 'Foundational understanding of AWS cloud concepts, services, security, and architecture.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 18h10a3 3 0 0 0 .7-5.9A5 5 0 0 0 8 9.7 3.5 3.5 0 0 0 7 18Z" />
      </svg>
    ),
  },
  {
    issuer: 'Red Hat',
    name: 'Red Hat Certified Enterprise Application Developer',
    href: '/certificates/redhat.pdf',
    desc: 'Skills in building, deploying, and managing enterprise Java applications on Red Hat platforms.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    ),
  },
  {
    issuer: 'Salesforce',
    name: 'Salesforce Certified AI Associate',
    href: '/certificates/salesforce-ai.pdf',
    desc: 'Knowledge of responsible AI concepts and how AI is applied within the Salesforce ecosystem.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v3" />
        <path d="M12 18v3" />
        <path d="M4.2 7.5 6.8 9" />
        <path d="M17.2 15l2.6 1.5" />
        <path d="M3 12h3" />
        <path d="M18 12h3" />
        <path d="M4.2 16.5 6.8 15" />
        <path d="M17.2 9l2.6-1.5" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    ),
  },
  {
    issuer: 'Salesforce',
    name: 'Salesforce Certified Platform Developer I',
    href: '/certificates/salesforce-pd1.pdf',
    desc: 'Proficiency in building custom applications and programmatic solutions on the Salesforce platform.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m8 9-3 3 3 3" />
        <path d="m16 9 3 3-3 3" />
        <path d="M13 8 11 16" />
      </svg>
    ),
  },
  {
    issuer: 'Automation Anywhere',
    name: 'Automation Anywhere Certified Essentials RPA Professional',
    href: '/certificates/rpa.pdf',
    desc: 'Hands-on understanding of robotic process automation for building efficient, automated workflows.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="7" width="12" height="10" rx="2" />
        <path d="M9 7V5" />
        <path d="M15 7V5" />
        <path d="M9 12h.01" />
        <path d="M15 12h.01" />
        <path d="M9 16h6" />
      </svg>
    ),
  },
]

export default function Certifications() {
  return (
    <section className="section" id="certifications" aria-labelledby="certs-heading">
      <div className="container">
        <div className="reveal">
          <p className="section-label">Certifications</p>
          <h2 className="section-heading" id="certs-heading">
            Credentials &amp; <span className="lime">learning.</span>
          </h2>
          <p className="section-intro">
            Industry-recognized certifications that validate my skills across cloud,
            enterprise development, CRM, and automation.
          </p>
        </div>

        <div className="certs-grid" data-reveal-group>
          {CERTS.map((c, i) => (
            <article className={`cert-card reveal reveal-delay-${(i % 3) + 1}`} key={c.name}>
              <div className="cert-icon">{c.icon}</div>
              <div className="cert-body">
                <span className="cert-issuer">{c.issuer}</span>
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
                <a
                  className="cert-link"
                  href={c.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`View ${c.name} certificate (opens in a new tab)`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 4h6v6" />
                    <path d="M20 4 11 13" />
                    <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
                  </svg>
                  View Certificate
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
