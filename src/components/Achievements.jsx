import { useEffect, useRef, useState } from "react";
import { achievements } from "../data/achievements";

function Counter({ value, suffix }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const tick = (t) => {
            const p = Math.min(1, (t - start) / duration);
            setN(Math.round(value * (0.2 + 0.8 * p)));
            if (p < 1) requestAnimationFrame(tick);
            else setN(value);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);

  return <div ref={ref} className="ach-counter">{n}{suffix}</div>;
}

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="container">
        <h2 className="section-title"><span className="grad">Achievements</span></h2>
        <p className="section-sub">Highlights in problem solving, competitive programming, and application development</p>
        <div className="ach-grid">
          {achievements.map((a, i) => (
            <div key={i} className="ach-card reveal">
              <span className="ach-icon">{a.icon}</span>
              <Counter value={a.value} suffix={a.suffix} />
              <div className="ach-title">{a.title}</div>
              <div className="ach-desc">{a.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}