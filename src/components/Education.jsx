const education = [
  {
    school: "CVR College of Engineering, Hyderabad",
    degree: "B.Tech in Computer Science and Engineering",
    duration: "2023 - 2027",
    grade: "CGPA: 8.50",
  },
  {
    school: "Sr Junior College, Nizamabad",
    degree: "Board of Intermediate Education, MPC",
    duration: "2021 - 2023",
    grade: "Percentage: 97.8%",
  },
  {
    school: "Matrusri High School, Nizamabad",
    degree: "Board of Secondary Education",
    duration: "2021",
    grade: "Percentage: 100%",
  },
];

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title"><span className="grad">Education</span></h2>
        <p className="section-sub">My academic journey</p>
        <div className="timeline">
          {education.map((e) => (
            <div key={e.school} className="timeline-item reveal">
              <h3>{e.school}</h3>
              <div className="meta">{e.degree} · {e.duration}</div>
              <div className="grade">{e.grade}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}