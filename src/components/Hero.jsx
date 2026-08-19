import React from "react";
import { personalInfo } from "../data/portfolioData";
import myImage from "../photo/myimage.jif";

export default function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-intro">
            <div className="status-pill" style={{ marginBottom: "1.2rem" }}>
              <span className="status-dot"></span>
              <span>Open to Full Stack & Software Roles</span>
            </div>

            <p style={{ fontFamily: "var(--font-mono)", color: "var(--secondary)", fontSize: "1rem" }}>
              Hi, my name is
            </p>

            <h1>
              <span className="gradient-text">{personalInfo.name}</span>
            </h1>

            <p style={{ fontSize: "1.3rem", fontWeight: "600", color: "var(--text-main)", marginBottom: "1rem" }}>
              {personalInfo.title}
            </p>

            <p className="hero-tagline">
              {personalInfo.tagline}
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
              <a href="#projects" className="btn-primary">
                🚀 View My Projects
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                ⚡ GitHub Profile
              </a>
              <a href="#contact" className="btn-secondary" style={{ borderColor: "rgba(255, 0, 127, 0.4)", color: "var(--accent)" }}>
                ✉️ Contact Me
              </a>
            </div>

            <div className="hero-stats">
              {personalInfo.stats.map((stat, i) => (
                <div className="stat-card" key={i}>
                  <div className="stat-val">{stat.value}</div>
                  <div className="stat-lbl">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-avatar-wrapper">
            <div className="avatar-outer-ring">
              <div className="avatar-img-container">
                <img 
                  src={myImage} 
                  alt={personalInfo.name} 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentNode.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:4rem;font-weight:800;color:white;background:linear-gradient(135deg,var(--primary),var(--secondary));">VJ</div>`;
                  }}
                />
              </div>
            </div>

            <div className="floating-badge badge-top-right">
              <span>💻 MERN Stack & React.js</span>
            </div>

            <div className="floating-badge badge-bottom-left">
              <span>⚡ 500+ DSA Solved</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
