import { PROFILE } from '../data'

const PROJECTS = [
  {
    num: '01',
    name: 'DreamRide',
    subtitle: 'Ride Booking Platform',
    desc: 'A full-stack ride-booking platform that makes scheduling and managing rides effortless. Built around clear user flows, reliable data handling, and a responsive interface from booking to confirmation.',
    features: [
      'Streamlined ride booking flow',
      'Trip scheduling & management',
      'Responsive, user-first interface',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Full-Stack'],
    live: 'https://dream-ride-tau.vercel.app',
    github: 'https://github.com/ADITHYA358/DreamRide',
  },
  {
    num: '02',
    name: 'TripVeda',
    subtitle: 'Travel Booking Platform',
    desc: 'A travel booking platform for discovering destinations and organizing trips end-to-end. Structured content and a clean interface turn destination research into a clear, seamless itinerary.',
    features: [
      'Destination discovery & trip planning',
      'Structured itinerary organization',
      'Clean, content-first browsing experience',
    ],
    tags: ['React', 'JavaScript', 'UI/UX', 'Web App'],
    live: 'https://tripvedatravel.vercel.app/',
  },
  {
    num: '03',
    name: 'Car Rentals Platform',
    subtitle: 'MERN Stack',
    desc: 'A rental management platform covering vehicle listings, availability, and booking workflows. Designed to mirror real-world rental operations with a straightforward, user-friendly experience.',
    features: [
      'Vehicle listings & availability',
      'End-to-end booking workflow',
      'MERN-stack architecture',
    ],
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js'],
  },
  {
    num: '04',
    name: 'Service Management System',
    subtitle: 'Operations Workflow',
    desc: 'An end-to-end system for managing service requests and tracking their lifecycle. Organized records, status updates, and a clear administrative workflow keep operations moving.',
    features: [
      'Service request tracking',
      'Lifecycle status updates',
      'Organized records & admin workflow',
    ],
    tags: ['Java', 'Database', 'CRUD', 'Management'],
  },
  {
    num: '05',
    name: 'DevOps Metrics',
    subtitle: 'Measuring Success & Identifying Bottlenecks',
    desc: 'A metrics-driven project focused on measuring DevOps success and surfacing bottlenecks. Turns delivery, reliability, and operational data into insights teams can act on.',
    features: [
      'Delivery & reliability metrics',
      'Bottleneck identification',
      'CI/CD performance insights',
    ],
    tags: ['DevOps', 'AWS', 'CI/CD', 'Metrics'],
  },
]

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
)

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
  </svg>
)

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects-header reveal">
          <div>
            <p className="section-label">Projects</p>
            <h2 className="section-heading" id="projects-heading">
              Selected <span className="stroke">work.</span>
            </h2>
            <p className="section-intro">
              A collection of projects that reflect how I think, build, and solve problems
              across the stack.
            </p>
          </div>
          <a className="btn btn-outline" href={PROFILE.github} target="_blank" rel="noreferrer noopener">
            <span>View GitHub</span>
            <ExternalIcon />
          </a>
        </div>

        <div className="projects-grid" data-reveal-group>
          {PROJECTS.map((p, i) => (
            <article className={`project-card reveal reveal-delay-${(i % 3) + 1}`} key={p.num}>
              <div className="project-card-top">
                <span className="project-num">{p.num}</span>
                {p.live && (
                  <span className="project-status">
                    Live
                  </span>
                )}
              </div>

              <h3 className="project-name">{p.name}</h3>
              <p className="project-subtitle">{p.subtitle}</p>
              <p className="project-desc">{p.desc}</p>

              <ul className="project-features">
                {p.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="project-tags">
                {p.tags.map((t) => (
                  <span className="project-tag" key={t}>{t}</span>
                ))}
              </div>

              {(p.live || p.github) && (
                <div className="project-actions">
                  {p.live && (
                    <a
                      className="btn btn-primary project-action"
                      href={p.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Open ${p.name} live demo (opens in a new tab)`}
                    >
                      <span>Live Demo</span>
                      <ExternalIcon />
                    </a>
                  )}
                  {p.github && (
                    <a
                      className="btn btn-outline project-action"
                      href={p.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`View ${p.name} on GitHub (opens in a new tab)`}
                    >
                      <GitHubIcon />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
