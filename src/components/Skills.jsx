import React, { useState } from "react";
import { skills } from "../data/portfolioData";

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Languages", "Frameworks & Web Dev", "Developer Tools", "Databases"];

  const filteredSkills = skills.filter((skill) => {
    if (selectedCategory === "All") return true;
    return skill.category === selectedCategory;
  });

  return (
    <section id="skills">
      <div className="container">
        <span className="section-tag">02. Tech Capabilities</span>
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">
          Core technical competencies, programming languages, web development frameworks, and database tools I specialize in.
        </p>

        {/* Tab Navigation */}
        <div className="skills-tab-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`skill-tab-item ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div className="skills-cards-grid">
          {filteredSkills.map((skill, idx) => (
            <div className="glass-card skill-box" key={idx}>
              <div className="skill-icon-wrap">
                <span>{skill.icon}</span>
              </div>
              <div className="skill-info">
                <div className="skill-name-row">
                  <span>{skill.name}</span>
                  <span className="skill-pct">{skill.level}%</span>
                </div>
                <div className="skill-bar-track">
                  <div 
                    className="skill-bar-fill" 
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
