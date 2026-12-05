import img from '../assets/Images/african-american-skilled-analyst-reviewing-monthly-revenue-balance.jpg'
import img1 from '../assets/Images/data-center-computer-systems-controlling-network-resources-closeup.webp'
import img2 from '../assets/Images/teleworker-using-laptop-coding-software-developing.webp'
import img3 from '../assets/Images/rm373batch5-18a.jpg'


const SERVICES = [
  {
    num: '01',
    name: 'Web Development',
    cat: 'Frontend',
    desc: 'Fast, responsive and accessible web applications with polished interfaces, strong SEO foundations and a reliable, maintainable codebase.',
    tech: ['React', 'Next.js', 'Vue.js', 'TypeScript'],
    img: img2,
  },
  {
    num: '02',
    name: 'Mobile App Development',
    cat: 'Cross-Platform',
    desc: 'Smooth mobile experiences for Android and iOS, built around intuitive navigation, reusable components and dependable API integrations.',
    tech: ['React Native', 'Flutter', 'REST APIs', 'Firebase'],
    img: img,
  },
  {
    num: '03',
    name: 'Backend Development',
    cat: 'APIs & Services',
    desc: 'Secure, scalable REST and event-driven backends with clean API contracts, efficient data models and real-world production performance.',
    tech: ['Node.js', 'NestJS', 'FastAPI', 'PostgreSQL'],
    img: img1,
  },
  {
    num: '04',
    name: 'Architecture & Cloud Solutions',
    cat: 'System Design',
    desc: 'Practical system architecture for cloud-native platforms, microservices and distributed workloads designed for scale, resilience and observability.',
    tech: ['AWS', 'Microservices', 'Docker', 'Kafka'],
    img: img3,
    featured: true,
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
