const ITEMS = [
  'Node.js', 'NestJS', 'TypeScript', 'React', 'Next.js',
  'Python · FastAPI', 'AWS Lambda', 'Docker', 'PostgreSQL',
  'Event-Driven Architecture', 'Kafka', 'Redis', 'Microservices',
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <section className="mq-sec" aria-hidden="true">
      <div className="mq-wrap">
        <div className="mq-track">
          {doubled.map((item, i) => (
            <div key={i} className="mq-item">
              <span className="mq-star">✦</span>
              <span className="mq-txt">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
