// src/components/Education.jsx
import React from "react";
import { educationData } from "../data/education";

const Education = () => {
  return (
    <section id="education" className="education-section">
      <h2>🎓 Academic Background</h2>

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
  );
};

export default Education;
