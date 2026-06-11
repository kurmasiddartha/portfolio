const badges = ["Full Stack Developer", "Java Developer", "DSA Enthusiast", "MERN Stack Developer"];
const cubeFaces = ["JAVA", "REACT", "NODE", "MONGO", "DSA", "API"];
const orbitLabels = ["Java", "React", "Node.js", "MongoDB", "DSA", "REST API"];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="reveal visible">
          <span className="hero-eyebrow">
            <span className="dot"></span> Available for SDE roles · 2027
          </span>
          <h1 className="hero-name">
            Hi, I'm <span className="grad">Kurma Siddartha</span>
          </h1>
          <p className="hero-role">
            Final Year CSE Student · Full Stack Developer · DSA Enthusiast
          </p>
          <h2 className="hero-headline">
            Building Scalable Full-Stack Applications with Strong Problem-Solving Skills
          </h2>
          <p className="hero-sub">
            Computer Science undergraduate skilled in Java, React.js, Node.js, Express.js,
            MongoDB, REST APIs, Data Structures, Algorithms, and database-driven web applications.
          </p>
          <div className="hero-badges">
            {badges.map((b) => <span key={b} className="badge">{b}</span>)}
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View Projects</a>
            <a className="btn" href="/MyResume.pdf" download>Download Resume</a>
            <a className="btn btn-ghost" href="#contact">Contact Me</a>
          </div>
          <div className="socials">
            <a href="https://github.com/kurmasiddartha0401" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">GH</a>
            <a href="https://www.linkedin.com/in/kurma-siddartha-4a8932313/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">in</a>
            <a href="https://leetcode.com/u/kurmasiddartha0401/" target="_blank" rel="noreferrer" aria-label="LeetCode" title="LeetCode">LC</a>
            <a href="mailto:kurmasiddartha0401@gmail.com" aria-label="Email" title="Email">@</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="cube-scene">
            {cubeFaces.map((f, i) => (
              <div key={f} className={`cube-face f${i + 1}`}>{f}</div>
            ))}
          </div>
          {orbitLabels.map((l) => (
            <span key={l} className="orbit-label">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}