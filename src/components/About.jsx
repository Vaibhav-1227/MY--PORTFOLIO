import React from "react";
import { personalInfo, aboutMe, education, certifications } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <span className="section-tag">01. Biography</span>
        <h2 className="section-title">About Me</h2>
        
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "2.5rem", alignItems: "start" }}>
          <div>
            <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: "1.8", marginBottom: "1.5rem" }}>
              {aboutMe.bio}
            </p>

            <h3 style={{ fontSize: "1.2rem", color: "var(--text-main)", marginBottom: "1rem", marginTop: "2rem" }}>
              🌟 Key Highlights & Achievements
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              {aboutMe.highlights.map((item, index) => (
                <div 
                  key={index}
                  className="glass-card" 
                  style={{ padding: "0.9rem 1.2rem", display: "flex", alignItems: "center", gap: "0.8rem", fontSize: "0.95rem" }}
                >
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Education Card */}
            <div className="glass-card" style={{ padding: "1.8rem" }}>
              <div className="section-tag" style={{ marginBottom: "0.8rem" }}>🎓 Education</div>
              {education.map((edu, i) => (
                <div key={i}>
                  <h4 style={{ fontSize: "1.1rem", color: "var(--text-main)", marginBottom: "0.3rem" }}>
                    {edu.degree}
                  </h4>
                  <p style={{ color: "var(--secondary)", fontWeight: "500", fontSize: "0.9rem" }}>
                    {edu.school}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", margin: "0.8rem 0", fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--text-dim)" }}>
                    <span>{edu.duration}</span>
                    <span style={{ color: "var(--success)", fontWeight: "600" }}>{edu.grade}</span>
                  </div>
                  <ul className="exp-bullet-list">
                    {edu.highlights.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certifications & Badges */}
            <div className="glass-card" style={{ padding: "1.8rem" }}>
              <div className="section-tag" style={{ marginBottom: "0.8rem", borderColor: "rgba(255, 0, 127, 0.3)", color: "var(--accent)" }}>
                🏆 Honors & Credentials
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {certifications.map((cert, i) => (
                  <div key={i} style={{ fontSize: "0.88rem", color: "var(--text-muted)", padding: "0.4rem 0", borderBottom: i !== certifications.length - 1 ? "1px solid var(--border-color)" : "none" }}>
                    {cert}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
