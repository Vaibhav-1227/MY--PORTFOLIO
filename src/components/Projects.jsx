import React, { useState, useEffect } from "react";
import { projects as staticProjects, personalInfo } from "../data/portfolioData";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [githubRepos, setGithubRepos] = useState([]);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [fetchError, setFetchError] = useState(false);

  useEffect(() => {
    // Fetch live repos from GitHub API
    async function fetchUserRepos() {
      setLoadingRepos(true);
      try {
        const response = await fetch("https://api.github.com/users/Vaibhav-1227/repos?sort=updated&per_page=20");
        if (response.ok) {
          const data = await response.json();
          setGithubRepos(data);
        } else {
          setFetchError(true);
        }
      } catch (err) {
        console.error("Error fetching GitHub repos:", err);
        setFetchError(true);
      } finally {
        setLoadingRepos(false);
      }
    }
    fetchUserRepos();
  }, []);

  const categories = ["All", "Full Stack MERN", "Frontend", "College Major Project", "GitHub Feed Live ⚡"];

  const filteredProjects = staticProjects.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "GitHub Feed Live ⚡") return false;
    return project.category === activeFilter;
  });

  return (
    <section id="projects">
      <div className="container">
        <span className="section-tag">03. Featured Portfolio Work</span>
        <h2 className="section-title">Projects & Repositories</h2>
        <p className="section-subtitle">
          Explore my full-stack MERN web applications, frontend projects, and open-source GitHub repositories. Every card features direct code & live demo links.
        </p>

        {/* Filter Bar */}
        <div className="project-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Standard / Featured Projects Grid */}
        {activeFilter !== "GitHub Feed Live ⚡" && (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div className="glass-card project-card" key={project.id}>
                <div className="project-header">
                  <div className="project-emoji-box">
                    <span>{project.emoji || "🚀"}</span>
                  </div>
                  <div className="project-links-top">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-btn"
                        title="View GitHub Code"
                      >
                        ⚡
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-btn"
                        title="Open Live Application"
                        style={{ color: "var(--secondary)" }}
                      >
                        ↗
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span className="tech-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-action-footer">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-btn btn-github"
                    >
                      🔗 Source Code
                    </a>
                  )}
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-btn btn-demo"
                    >
                      🚀 Live App
                    </a>
                  ) : (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-action-btn btn-github"
                      style={{ opacity: 0.7 }}
                    >
                      ⭐ Star Repo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Live GitHub Feed Tab */}
        {activeFilter === "GitHub Feed Live ⚡" && (
          <div>
            {loadingRepos ? (
              <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>
                <p style={{ fontSize: "1.2rem", fontFamily: "var(--font-mono)" }}>⚡ Fetching live repositories from GitHub API...</p>
              </div>
            ) : fetchError || githubRepos.length === 0 ? (
              <div className="glass-card" style={{ padding: "3rem", textAlign: "center" }}>
                <p style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
                  Unable to fetch GitHub API directly or rate limited. View static repositories below:
                </p>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Visit Vaibhav's GitHub Profile ↗
                </a>
              </div>
            ) : (
              <div className="projects-grid">
                {githubRepos.map((repo) => (
                  <div className="glass-card project-card" key={repo.id}>
                    <div className="project-header">
                      <div className="project-emoji-box">
                        <span>📦</span>
                      </div>
                      <div className="project-links-top">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-btn"
                          title="Open GitHub Repository"
                        >
                          ⚡
                        </a>
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-btn"
                            title="Live Demo"
                            style={{ color: "var(--secondary)" }}
                          >
                            ↗
                          </a>
                        )}
                      </div>
                    </div>

                    <h3 className="project-title" style={{ fontFamily: "var(--font-mono)", fontSize: "1.1rem" }}>
                      {repo.name}
                    </h3>
                    <p className="project-desc">
                      {repo.description || "Public repository created by Vaibhav Jaiswal on GitHub."}
                    </p>

                    <div className="project-tags">
                      {repo.language && <span className="tech-tag">🔤 {repo.language}</span>}
                      <span className="tech-tag" style={{ color: "var(--accent)", borderColor: "rgba(255, 0, 127, 0.2)", background: "rgba(255, 0, 127, 0.08)" }}>
                        ⭐ {repo.stargazers_count} stars
                      </span>
                      <span className="tech-tag">🍴 {repo.forks_count} forks</span>
                    </div>

                    <div className="project-action-footer">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-btn btn-github"
                      >
                        🔗 Open GitHub Repo
                      </a>
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-action-btn btn-demo"
                        >
                          🚀 Live Site
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ fontSize: "1rem", padding: "1rem 2.2rem" }}
          >
            ⚡ View All Repositories on GitHub Profile (Vaibhav-1227) ↗
          </a>
        </div>
      </div>
    </section>
  );
}