const badges = ["Full Stack Developer", "Java Developer", "DSA Enthusiast", "MERN Stack Developer"];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="reveal visible">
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
            <a href="https://github.com/kurmasiddartha" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">GH</a>
            <a href="https://www.linkedin.com/in/kurma-siddartha-4a8932313/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">in</a>
            <a href="https://leetcode.com/u/kurmasiddartha416/" target="_blank" rel="noreferrer" aria-label="LeetCode" title="LeetCode">LC</a>
            <a href="mailto:kurmasiddartha0401@gmail.com" aria-label="Email" title="Email">@</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="terminal-card" role="img" aria-label="Developer terminal">
            <div className="terminal-head">
              <span className="tdot tdot-red" />
              <span className="tdot tdot-yellow" />
              <span className="tdot tdot-green" />
              <span className="terminal-title">developer@portfolio:~</span>
            </div>
            <div className="terminal-body">
              <div className="tline"><span className="tprompt">$</span> <span className="tcmd">whoami</span></div>
              <div className="tout">Kurma Siddartha</div>
              <div className="tline"><span className="tprompt">$</span> <span className="tcmd">echo "Full Stack Developer 🚀"</span></div>
              <div className="tout">Full Stack Developer 🚀</div>
              <div className="tline"><span className="tprompt">$</span> <span className="tcmd">tech stack --list</span></div>
              <div className="tout">Java, Python, JavaScript</div>
              <div className="tout">React.js, Node.js, Express.js</div>
              <div className="tout">MongoDB, SQL, REST APIs</div>
              <div className="tout">Git, GitHub, Postman, VS Code</div>
              <div className="tline"><span className="tprompt">$</span> <span className="tcursor" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}