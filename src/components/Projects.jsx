import { useRef, useCallback } from 'react';
import img from "../assets/Projects/Screenshot 2026-08-20 214924.png"
import img1 from "../assets/Projects/Screenshot 2026-08-20 215220.png"
import img2 from "../assets/Projects/Screenshot 2026-08-20 215321.png"



function TiltCard({ children, className }) {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    const r = ref.current; if (!r) return;
    const b = r.getBoundingClientRect();
    const x = ((e.clientX - b.left) / b.width  - 0.5) * 10;
    const y = ((e.clientY - b.top)  / b.height - 0.5) * -10;
    r.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${y}deg) scale(1.022)`;
  }, []);
  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = '';
  }, []);
  return (
    <article ref={ref} className={className}
      onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ transition: 'transform .22s cubic-bezier(.4,0,.2,1), box-shadow .25s ease' }}>
      {children}
    </article>
  );
}

const CARDS = [
  {
    id: 'a',
    cat: 'ORUCOM',
    title: '',
    img: img,
    link:"https://orucom.com/"
  },
  {
    id: 'b',
    cat: 'FINTECH',
    title: 'Real-Time Analytics Dashboard',
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 'c',
    cat: 'AWS SERVERLESS',
    title: 'Investment Microservices',
    img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'd',
    cat: 'DATA ENGINEERING',
    title: '',
    img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 'e',
    cat: 'DEVSECOPS',
    title: '',
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80",
  link: "https://www.offrolls.com/in"
  },
  {
    id: 'f',
    cat: 'OPERON',
    title: '',
    img: img2,
    link:"https://www.operonjournal.com/"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="prj-sec" aria-labelledby="prj-h">
      <div className="wrap">

        {/* Section header */}
        <div className="prj-mag-hd rev">
          <span className="stag">Selected Work</span>
          <h2 id="prj-h" className="prj-mag-title">
            Featured Projects<span className="prj-period">.</span>
          </h2>
          <p className="prj-mag-sub">
            Strategic cloud-native work — from monolith-to-microservice migrations
            to event-driven FinTech analytics, delivered into live production systems.
          </p>
        </div>

        {/* Magazine grid: "a a b c" / "d e f f" */}
        <div className="prj-magazine">
          {CARDS.map((card, i) => (
            <TiltCard key={card.id} className={`prj-card prc-${card.id} rev d${Math.min(i+1,4)}`}>
              <img
                src={card.img}
                alt={card.title}
                className="prc-img"
                loading="lazy"
              />
              <div className="prc-ov" />
              <div className="prc-body">
                <span className="prc-cat">{card.cat}</span>
                {/* <h3 className="prc-title">{card.title}</h3> */}
                <a href={card.link}  target="_blank"  className="prc-btn">View Project ↗</a>
              </div>
            </TiltCard>
          ))}
        </div>

      </div>
    </section>
  );
}
