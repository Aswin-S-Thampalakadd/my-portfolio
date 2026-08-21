import img from '../assets/Images/african-american-skilled-analyst-reviewing-monthly-revenue-balance.jpg'
import img1 from '../assets/Images/data-center-computer-systems-controlling-network-resources-closeup.webp'
import img2 from '../assets/Images/teleworker-using-laptop-coding-software-developing.webp'


const SERVICES = [
  {
    num: '01',
    name: 'Backend & APIs',
    cat: 'Engineering',
    desc: 'Scalable REST and event-driven services with Node.js, Express, NestJS and Python FastAPI — clean contracts, solid data models, real production load.',
    tech: ['Node.js', 'NestJS', 'FastAPI', 'PostgreSQL'],
    img: img,
  },
  {
    num: '02',
    name: 'Cloud-Native Architecture',
    cat: 'AWS & Microservices',
    desc: 'Modernizing legacy monoliths into microservices on AWS — ECS, Lambda, Step Functions and S3 — improving reliability and operational performance by 35%.',
    tech: ['AWS ECS', 'Lambda', 'Step Functions', 'Docker'],
    img: img1,
    featured: true,
  },
  {
    num: '03',
    name: 'DevSecOps & CI/CD',
    cat: 'Delivery',
    desc: 'Automated pipelines, SonarQube static analysis and test coverage with Jest, Mocha and Cypress — shipping fast without loosening security standards.',
    tech: ['GitHub Actions', 'SonarQube', 'Cypress', 'Jest'],
    img: img2,
  },
];

export default function Services() {
  return (
    <section id="about" className="svc-sec" aria-labelledby="svc-h">

      <div className="svc-blob sb1" aria-hidden="true" />
      <div className="svc-blob sb2" aria-hidden="true" />

      <div className="wrap">
        <div className="svc-hd">
          <div>
            <span className="stag inv">What I Do</span>
            <h2 id="svc-h" className="stitle inv">
              My <span className="gt">Services</span>
            </h2>
          </div>
          <p className="svc-hd-r rev-r d1">
            From architecture to production — I own the full stack, partnering
            with product and UX teams in Agile/SAFe environments.
          </p>
        </div>

        <div className="svc-grid">
          {SERVICES.map((s, i) => (
            <article key={s.name}
              className={`svc-card rev d${i + 1}${s.featured ? ' svc-feat' : ''}`}>

              <div className="svc-body">
                <div className="svc-meta">
                  <span className="svc-num">{s.num}</span>
                  <span className="svc-cat">{s.cat}</span>
                </div>
                <h3 className="svc-name">{s.name}</h3>
                <p className="svc-desc">{s.desc}</p>
                <div className="svc-tech">
                  {s.tech.map(t => (
                    <span key={t} className="svc-tp">{t}</span>
                  ))}
                </div>
              </div>

              <div className="svc-img-wrap">
                <img src={s.img} alt={s.name} className="svc-img" loading="lazy" />
                <div className="svc-ov" />
              </div>

              <div className="svc-arrow" aria-hidden="true">↗</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
