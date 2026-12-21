import { useState } from "react";
import { projects } from "../data/projects";

export default function Projects() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">Featured <span className="grad">Projects</span></h2>
        <p className="section-sub">A selection of full-stack work I'm proud of</p>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <article key={p.title} className="project-card reveal">
              <figure className="project-preview">
                <img
                  src={p.previewImage}
                  alt={p.previewAlt}
                  width="1536"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Concept preview · not a live app screenshot</figcaption>
              </figure>
              <div className="project-duration">{p.duration}</div>
              <h3>{p.title}</h3>
              <p className="project-aim">"{p.aim}"</p>
              <p className="project-desc">{p.description}</p>
              <div className="tech-stack">
                {p.tech.map((t) => <span key={t}>{t}</span>)}
              </div>
              <ul className={`features-list ${openIdx === i ? "open" : ""}`}>
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className="project-actions">
                <a className="btn btn-primary" href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="btn" href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>
                <button
                  className="btn btn-ghost"
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                >
                  {openIdx === i ? "Hide Details" : "View Details"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}