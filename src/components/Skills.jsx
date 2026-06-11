import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">Skills & <span className="grad">Tech Stack</span></h2>
        <p className="section-sub">Technologies and tools I work with</p>
        <div className="skills-grid">
          {skillCategories.map((c) => (
            <div key={c.title} className="skill-card reveal">
              <div className="skill-head">
                <span className="skill-icon">{c.icon}</span>
                <h3>{c.title}</h3>
              </div>
              <div className="skill-list">
                {c.skills.map((s) => <span key={s} className="skill-pill">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}