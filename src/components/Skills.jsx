// src/components/Skills.jsx
import React from "react";
import { skillsData } from "../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <h2>🎯 Core PR & Communication Skills</h2>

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
  );
};

export default Skills;
