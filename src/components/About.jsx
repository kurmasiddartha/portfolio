const stats = [
  { v: "560+", l: "Coding Problems Solved" },
  { v: "8.44", l: "Current CGPA" },
  { v: "1729", l: "LeetCode Contest Rating" },
  { v: "15+",  l: "Rated Contests" },
  { v: "2",    l: "Major Full-Stack Projects" },
  { v: "3",    l: "Certifications" },
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About <span className="grad">Me</span></h2>
        <p className="section-sub">A quick introduction</p>

        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I am a Computer Science and Engineering undergraduate with strong foundations in
              Data Structures, Algorithms, Object-Oriented Programming, and full-stack development.
              I enjoy building REST APIs and database-driven web applications using Java, React.js,
              Node.js, Express.js, and MongoDB.
            </p>
            <p>
              I am actively preparing for software development roles by improving my DSA,
              CS fundamentals, aptitude, and project implementation skills.
            </p>
            <div className="about-meta">
              <div><strong>College</strong>CVR College of Engineering</div>
              <div><strong>Degree</strong>B.Tech CSE (2023–2027)</div>
              <div><strong>Location</strong>Hyderabad, India</div>
              <div><strong>Status</strong>Open to opportunities</div>
            </div>
          </div>

          <div className="stats-grid reveal">
            {stats.map((s) => (
              <div key={s.l} className="stat-card">
                <div className="stat-value">{s.v}</div>
                <div className="stat-label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}