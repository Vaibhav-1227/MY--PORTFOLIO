import React, { useState } from "react";
import { personalInfo } from "../data/portfolioData";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="#hero" className="nav-brand">
          <div className="brand-icon">VJ</div>
          <span>Vaibhav<span style={{ color: "var(--secondary)" }}>.dev</span></span>
        </a>

        <div className="status-pill" style={{ display: "none" }}>
          <span className="status-dot"></span>
          <span>{personalInfo.status}</span>
        </div>

        <nav>
          <ul className={`nav-links ${mobileOpen ? "active" : ""}`}>
            <li>
              <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
            </li>
            <li>
              <a href="#skills" onClick={() => setMobileOpen(false)}>Skills</a>
            </li>
            <li>
              <a href="#projects" onClick={() => setMobileOpen(false)}>Projects</a>
            </li>
            <li>
              <a href="#experience" onClick={() => setMobileOpen(false)}>Experience</a>
            </li>
            <li>
              <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
            </li>
            <li>
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary btn-sm"
                style={{ marginLeft: "0.5rem" }}
              >
                ⚡ GitHub
              </a>
            </li>
          </ul>
        </nav>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
