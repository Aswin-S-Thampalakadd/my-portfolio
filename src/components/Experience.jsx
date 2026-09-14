const JOBS = [
  {
    co: "Word360",
    badge: "Current",
    role: "Senior Full Stack Engineer — Node.js / TypeScript Lead",
    period: "Jul 2024 – Present · Remote",
    main: true,
    bullets: [
      "Developing V3 version of large-scale language services platform for managing clients, linguists, bookings, interpreting services, and invoicing.",
      "Worked extensively with AWS services, including Lambda, ECS, S3, and Step Functions, for scalable and reliable application infrastructure.",
      "Contributed to CI/CD and DevSecOps practices, including automated pipelines, code quality checks, and Automted test using Cypress.",
      "Leveraged AI-assisted development and Cursor AI to improve engineering productivity and accelerate development workflows.",
    ],
  },
  {
    co: "Infolitz Software (Thinking Wealth)",
    badge: "",
    role: "Full Stack Team Lead",
    period: "Mar 2022 – Jul 2024 · Kochi, Kerala",
    main: false,
    bullets: [
      "Led a cross-functional engineering team building a high-scale FinTech engine using TypeScript, Python & Vue.js",
      "Migrated monolithic investment logic into cloud-native microservices on AWS Lambda, Step Functions (FaaS) & ECS for elastic scaling at peak trading loads",
      "Built RESTful and event-driven services with Node.js, Express & FastAPI backed by PostgreSQL, MongoDB and Redis, covered by Jest, Mocha & Cypress",
      "Led migration from fragmented data stores to optimized PostgreSQL RDS with 100% data integrity across institutional trading workflows",
    ],
  },
  {
    co: "Centresource Consultancy",
    badge: "",
    role: "Software Engineer (Node.js)",
    period: "Aug 2021 – Mar 2022 · Kochi, Kerala",
    main: false,
    bullets: [
      "Developed full stack solutions for e-commerce and education platforms using Node.js, Express, React & RESTful API architectures",
      "Containerized services with Docker and deployed them via CI/CD pipelines with S3-backed file storage",
      "Implemented structured logging that reduced incident response time by 20%",
      "Modelled and optimized MongoDB and MySQL schemas and queries backing high-traffic product and course catalogues",
      "Wrote unit and integration tests with Jest & Mocha and took part in peer code reviews to keep release quality consistent",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="exp-sec" aria-labelledby="exp-h">
      <div className="wrap">
        <div className="exp-hd">
          <div>
            <span className="stag inv">Career</span>
            <h2 id="exp-h" className="stitle inv">
              Work <span className="gt">Experience</span>
            </h2>
          </div>
          <p className="exp-hd-r rev-r d1">
            5+ years across FinTech, e-commerce & enterprise SaaS — owning
            systems end to end, from architecture and API design to production
            deployment.
          </p>
        </div>

        <div className="exp-grid">
          {JOBS.map((j, i) => (
            <div
              key={j.co}
              className={`exp-card rev d${i + 1} ${
                j.main ? "exp-card-main" : ""
              }`}
            >
              {j.badge && (
                <div className="exp-badge">
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "var(--pink)",
                      display: "inline-block",
                      animation: "pulse 2s infinite",
                    }}
                    aria-hidden="true"
                  />
                  {j.badge}
                </div>
              )}
              <div className="exp-co">{j.co}</div>
              <div className="exp-role">{j.role}</div>
              <div className="exp-period">{j.period}</div>
              <ul className="exp-bs" aria-label="Responsibilities">
                {j.bullets.map((b) => (
                  <li key={b} className="exp-b">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="edu-strip">
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <span className="stag inv" style={{ marginBottom: 0 }}>
              Education
            </span>
            <h2 className="stitle inv" style={{ marginBottom: 0 }}>
              Academic <span className="gt">Background</span>
            </h2>
          </div>
          <div style={{ marginTop: 24 }}>
            <div className="edu-card rev d1">
              <div className="edu-ico" aria-hidden="true">
                🎓
              </div>
              <div>
                <div className="edu-deg">
                  Bachelor of Technology — Electronics &amp; Communication
                  Engineering
                </div>
                <div className="edu-col">
                  Govt. Engineering College Bartonhill, Trivandrum
                </div>
                <div className="edu-yr">2017 – 2021 · Trivandrum, Kerala</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
