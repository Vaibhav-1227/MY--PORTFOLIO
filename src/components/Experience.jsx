import React from "react";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <span className="section-tag">04. Milestones & Track Record</span>
        <h2 className="section-title">Research & Experience</h2>
        <p className="section-subtitle">
          My academic research publications, hackathon accomplishments, and competitive software development journey.
        </p>

        <div className="timeline-container">
          {experience.map((exp, idx) => (
            <div className="timeline-item" key={idx}>
              <div className="timeline-dot" />
              <div className="glass-card exp-card">
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.4rem" }}>
                  <span className="exp-badge">{exp.type}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--secondary)" }}>
                    {exp.duration} • {exp.location}
                  </span>
                </div>

                <h3 className="exp-title">{exp.role}</h3>
                <p className="exp-company">{exp.company}</p>

                <ul className="exp-bullet-list">
                  {exp.description.map((point, pIdx) => (
                    <li key={pIdx}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
