// src/components/ProjectCard.jsx
import React from "react";

const ProjectCard = ({ project }) => {
  return (
    <article className="project-card">
      <img
        src={project.image.main}
        alt={project.title}
        className="project-image"
      />

      <div className="project-details">
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {project.accomplishment && (
          <p className="project-accomplishment">
            <strong>Impact:</strong> {project.accomplishment}
          </p>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
