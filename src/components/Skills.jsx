const SKILLS = [
  {
    name: 'Java',
    desc: 'Object-oriented programming, backend logic, and building reliable applications.',
    tags: ['OOP', 'DSA', 'Backend'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 18c-2 0-3-1-3-2s1-2 3-2 4 1 4 2-2 2-4 2Z" />
        <path d="M12 16V6c0-1 1-2 2-2h2" />
        <path d="M9 8c1-2 0-3-1-4" />
        <path d="M13 8c1-2 0-3-1-4" />
      </svg>
    ),
  },
  {
    name: 'Python',
    desc: 'Scripting, problem solving, and automation with clean, readable code.',
    tags: ['Scripting', 'Automation', 'Logic'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3c-4 0-4 2-4 2v2h4v1H7s-2 0-2 4 2 4 2 4h1v-2s0-2 2-2h4s2 0 2-2V5s0-2-4-2Z" />
        <path d="M12 21c4 0 4-2 4-2v-2h-4v-1h5s2 0 2-4-2-4-2-4h-1v2s0 2-2 2h-4s-2 0-2 2v2s0 2 4 2Z" />
        <circle cx="9.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="17.5" r="0.75" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'React',
    desc: 'Building responsive, component-driven interfaces with a modern frontend stack.',
    tags: ['Components', 'UI', 'SPA'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    desc: 'Server-side development, REST APIs, and scalable backend services.',
    tags: ['APIs', 'Server', 'Runtime'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="M8 10v4l2.5-2 2.5 2v-4" />
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    desc: 'Flexible document databases for modern, data-driven applications.',
    tags: ['NoSQL', 'Documents', 'Atlas'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3s5 4 5 9.5c0 3.5-2.5 6-5 7.5-2.5-1.5-5-4-5-7.5C7 7 12 3 12 3Z" />
        <path d="M12 20v-7" />
      </svg>
    ),
  },
  {
    name: 'SQL',
    desc: 'Structured data modeling, querying, and relational database design.',
    tags: ['Queries', 'RDBMS', 'Design'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="6" ry="2.5" />
        <path d="M6 6v6c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6" />
        <path d="M6 12v6c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-6" />
      </svg>
    ),
  },
  {
    name: 'AWS',
    desc: 'Cloud fundamentals, deployment, and building scalable infrastructure.',
    tags: ['Cloud', 'EC2/S3', 'Deploy'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 18h10a3 3 0 0 0 .7-5.9A5 5 0 0 0 8 9.7 3.5 3.5 0 0 0 7 18Z" />
        <path d="m9 14 2 2 4-5" />
      </svg>
    ),
  },
  {
    name: 'DevOps',
    desc: 'CI/CD mindset, version control, and practices that ship software reliably.',
    tags: ['CI/CD', 'Git', 'Workflow'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 3 4 7l4 4" />
        <path d="M4 7h10a3 3 0 0 1 3 3v1" />
        <path d="m16 21 4-4-4-4" />
        <path d="M20 17H10a3 3 0 0 1-3-3v-1" />
      </svg>
    ),
  },
]

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="skills-header reveal">
          <div>
            <p className="section-label">Skills</p>
            <h2 className="section-heading" id="skills-heading">
              Tools I <span className="lime">work with.</span>
            </h2>
          </div>
          <p className="section-intro">
            A practical stack for building full-stack products &mdash; from interface to
            infrastructure.
          </p>
        </div>

        <div className="skills-grid">
          {SKILLS.map((skill, i) => (
            <article className={`skill-card reveal reveal-delay-${(i % 4) + 1}`} key={skill.name}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <p>{skill.desc}</p>
              <div className="skill-tags">
                {skill.tags.map((t) => (
                  <span className="skill-tag" key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
