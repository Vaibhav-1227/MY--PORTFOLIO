import React, { useState } from "react";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact">
      <div className="container">
        <span className="section-tag">05. Get In Touch</span>
        <h2 className="section-title">Let's Build Something Together</h2>
        <p className="section-subtitle">
          I am currently open to full-time engineering roles, AI/ML projects, and web development opportunities. Feel free to reach out via message or social media!
        </p>

        <div className="contact-grid">
          {/* Left Info Box */}
          <div className="glass-card contact-card-box">
            <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginBottom: "1rem" }}>
              Contact Information
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.7", marginBottom: "2rem" }}>
              Whether you have a job opportunity, a project proposal, or just want to connect, my inbox is always open.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div className="project-emoji-box" style={{ width: "42px", height: "42px", fontSize: "1.2rem" }}>
                  ✉️
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                    Email Address
                  </div>
                  <div style={{ fontSize: "0.95rem", fontWeight: "600", color: "var(--text-main)" }}>
                    {personalInfo.email}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div className="project-emoji-box" style={{ width: "42px", height: "42px", fontSize: "1.2rem" }}>
                  📞
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                    Phone Number
                  </div>
                  <div style={{ fontSize: "0.95rem", fontWeight: "600", color: "var(--text-main)" }}>
                    {personalInfo.phone}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div className="project-emoji-box" style={{ width: "42px", height: "42px", fontSize: "1.2rem" }}>
                  📍
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                    Location
                  </div>
                  <div style={{ fontSize: "0.95rem", fontWeight: "600", color: "var(--text-main)" }}>
                    {personalInfo.location}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <button onClick={copyEmail} className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                {copied ? "✅ Copied to Clipboard!" : "📋 Copy Email Address"}
              </button>
            </div>

            <div className="social-links-grid">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-card-item">
                <span style={{ fontSize: "1.2rem" }}>⚡</span>
                <span style={{ fontWeight: "600", fontSize: "0.9rem" }}>GitHub</span>
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-card-item">
                <span style={{ fontSize: "1.2rem" }}>💼</span>
                <span style={{ fontWeight: "600", fontSize: "0.9rem" }}>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Form Box */}
          <div className="glass-card contact-card-box">
            <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginBottom: "1.5rem" }}>
              Send Me a Direct Message
            </h3>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Your Email *</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  placeholder="Project inquiry / Job opportunity"
                  className="form-input"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea
                  required
                  placeholder="Write your message here..."
                  className="form-input"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ justifyContent: "center", marginTop: "0.5rem" }}>
                🚀 Send Message
              </button>

              {submitted && (
                <div className="toast-msg">
                  <span>🎉 Message sent successfully! I will reply as soon as possible.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
