import React from "react";
import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import { personalInfo } from "./data/portfolioData";

function App() {
  return (
    <div className="portfolio-app">
      <div className="bg-grid-overlay" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer>
        <div className="container">
          <p>
            Designed & Engineered with ❤️ by{" "}
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
              {personalInfo.name}
            </a>{" "}
            • B.Tech CSE (AI) Graduate • UIET Kanpur © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
