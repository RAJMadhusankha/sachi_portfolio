// src/App.jsx
import React from "react";
import Header from "./components/Header.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import { educationData } from "./data/education.js";
import { skillsData } from "./data/skills.js";
import { projects } from "./data/projects.js";
import SocialIcons from "./components/SocialIcons.jsx";
import Contact from "./components/Contact.jsx";



function App() {
  return (
    <div className="portfolio-app">
      <Header />

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero-section">
          <div className="hero-inner">
            <div className="hero-text">
              <p className="hero-tag">Public Relations • Media • Events</p>
              <h1 className="hero-title">
                I help people, brands and ideas communicate clearly.
              </h1>
              <p className="hero-subtitle">
                Public Relations and Media Management undergraduate with hands-on
                experience in event promotion, media coordination and CSR
                communication.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="btn-primary">
                  View My Work
                </a>
                <a href="#education" className="btn-secondary">
                  Academic Background
                </a>
              </div>
            </div>

            <div className="hero-side">
              <div className="hero-card">
                <h3>Focus Areas</h3>
                <ul>
                  <li>Event publicity & media campaigns</li>
                  <li>Stakeholder & guest coordination</li>
                  <li>CSR & community communication</li>
                  <li>Scripts, concepts & content</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="education-section">
          <h2>Academic Background</h2>
          <div className="education-grid">
            {educationData.map((item, index) => (
              <article key={index} className="education-card">
                <div className="card-header">
                  <div>
                    <h3>{item.degree}</h3>
                    <h4>{item.institution}</h4>
                  </div>
                  <span className="years">{item.duration}</span>
                </div>

                <ul className="details-list">
                  {item.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="skills-section">
          <h2>Core PR & Communication Skills</h2>
          <div className="skills-container">
            <div className="skills-column">
              <h3>Strategy & Execution</h3>
              <ul>
                {skillsData.mainSkills.map((skill, index) => (
                  <li key={index}>
                    <strong>{skill.name}</strong>
                    <span
                      className={`skill-level level-${skill.level.toLowerCase()}`}
                    >
                      {skill.level.toUpperCase()}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="projects-section">
          <h2>Communication, PR & Event Projects</h2>
          <p className="section-subtitle">
            A selection of concerts, festivals, CSR projects and workshops I
            have contributed to.
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </main>
       
       <Contact />
      <footer className="footer-theme">
        <p>
          © 2025 Your Name. All rights reserved. | Contact:
          your.email@example.com
        </p>
      </footer>
    </div>
  );
}

export default App;
