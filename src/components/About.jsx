import { useState } from 'react';
import img from "../assets/Images/rear-view-programmer-working-all-night-long_1098-18697.avif"
import img1 from "../assets/Images/rm373batch5-18a.jpg"


const STATS = [
  { n: '5+',   label: 'Years Experience' },
  { n: '400+', label: 'LeetCode Solved'  },
  { n: '35%',  label: 'Reliability Gain' },
  { n: '100%', label: 'Data Integrity'   },
];

const CATS = [
  {
    icon: '🖥️',
    name: 'Frontend',
    accent: '#7461ef',
    desc: 'Building responsive, accessible interfaces with React, Next.js and Vue.js — including BFF-pattern layers that keep the client thin and fast.',
    img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85',
    skills: ['React', 'Next.js', 'Vue.js', 'Redux', 'TypeScript', 'BFF Pattern'],
  },
  {
    icon: '⚙️',
    name: 'Backend',
    accent: '#10b981',
    desc: 'Designing RESTful and event-driven services with Node.js, Express, NestJS, Django and FastAPI — from API contracts to microservice boundaries.',
    img: img,
    skills: ['Node.js', 'Express.js', 'NestJS', 'Django', 'FastAPI', 'GraphQL'],
  },
  {
    icon: '☁️',
    name: 'Cloud & DevOps',
    accent: '#00d4ff',
    desc: 'Architecting cloud-native systems on AWS with containerized and serverless workloads, wired to automated CI/CD and infrastructure as code.',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85',
    skills: ['AWS ECS', 'Lambda', 'Step Functions', 'S3 & IAM', 'Docker', 'Terraform'],
  },
  {
    icon: '🗄️',
    name: 'Data & Messaging',
    accent: '#f97316',
    desc: 'Modeling relational and document stores and connecting them through event-driven pipelines built for high-throughput workloads.',
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=85',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'SQS/SNS'],
  },
  {
    icon: '🧪',
    name: 'Testing & Quality',
    accent: '#f59e0b',
    desc: 'Guarding releases with unit, integration and end-to-end coverage plus static analysis gates baked straight into the pipeline.',
    img: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=900&q=85',
    skills: ['Cypress', 'Jest', 'Mocha', 'SonarQube', 'Static Analysis'],
  },
  {
    icon: '🤖',
    name: 'AI Tooling',
    accent: '#ec4899',
    desc: 'Integrating LLM tooling into engineering workflows — Copilot-assisted development, OpenAI API orchestration and LangChain prototypes.',
    img: img1,
    skills: ['GitHub Copilot', 'OpenAI API', 'LangChain', 'Prompt Engineering'],
  },
];

export default function About() {
  const [active, setActive] = useState(0);
  const cat = CATS[active];

  return (
    <section id="skills" className="sk-sec" aria-labelledby="sk-h">
      <div className="sk-bg-glow" aria-hidden="true" />
      <div className="sk-bg-grid" aria-hidden="true" />

      <div className="wrap">

        {/* ── Section header ── */}
        <div className="sk-intro rev">
          <div>
            <span className="stag">
              <span className="stag-dot" /> Tech Stack
            </span>
            <h2 id="sk-h" className="stitle">
              Skills &amp; <span className="gt">Expertise</span>
            </h2>
          </div>
          <p className="sk-intro-p rev-r d1">
            Full stack by trade, cloud-native by design — the tools I reach for
            when a system has to stay fast, secure, and available under load.
          </p>
        </div>

        {/* ── Stats strip ── */}
        <div className="sk-stats rev d1">
          {STATS.map((s, idx) => (
            <div key={s.n} className="sk-stat" style={{ '--idx': idx }}>
              <span className="sk-stat-n">{s.n}</span>
              <span className="sk-stat-lbl">{s.label}</span>
            </div>
          ))}
        </div>

        {/* ── Category tabs ── */}
        <div className="sk-tabs rev d2" role="tablist" aria-label="Skill categories">
          {CATS.map((c, i) => (
            <button
              key={c.name}
              role="tab"
              aria-selected={active === i}
              aria-controls="sk-panel"
              className={`sk-tab-btn${active === i ? ' active' : ''}`}
              style={{ '--ska': c.accent }}
              onClick={() => setActive(i)}
            >
              <span className="sk-tab-ico" aria-hidden="true">{c.icon}</span>
              <span className="sk-tab-label">{c.name}</span>
            </button>
          ))}
        </div>

        {/* ── Content panel ── */}
        <div
          id="sk-panel"
          role="tabpanel"
          className="sk-panel"
          style={{ '--ska': cat.accent }}
        >
          {/* Left — image */}
          <div className="sk-panel-img">
            <img src={cat.img} alt={cat.name} loading="lazy" />
            <div className="sk-panel-overlay" aria-hidden="true" />
            <div className="sk-panel-badge" aria-hidden="true">
              <span className="sk-panel-badge-ico">{cat.icon}</span>
            </div>
          </div>

          {/* Right — content */}
          <div className="sk-panel-body">
            <div className="sk-panel-hd">
              <div className="sk-panel-ico">{cat.icon}</div>
              <div className="sk-panel-meta">
                <h3 className="sk-panel-name">{cat.name}</h3>
                <span className="sk-panel-count">{cat.skills.length} skills</span>
              </div>
            </div>

            <p className="sk-panel-desc">{cat.desc}</p>

            <div className="sk-panel-tags" role="list">
              {cat.skills.map(s => (
                <span key={s} className="sk-panel-tag" role="listitem">{s}</span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
