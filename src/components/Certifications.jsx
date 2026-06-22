import { certifications } from "../data/certifications";

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="container">
        <h2 className="section-title"><span className="grad">Certifications</span></h2>
        <p className="section-sub">Verified learning milestones</p>
        <div className="certs-grid">
          {certifications.map((c, i) => (
            <div key={i} className="cert-card reveal" style={{ "--stagger": i }}>
              <span className="cert-icon">{c.icon}</span>
              <div>
                <h3>{c.title}</h3>
                <div className="issuer">{c.issuer}</div>
                <span className="year">{c.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}