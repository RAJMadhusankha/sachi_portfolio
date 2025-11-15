// src/components/ProjectCard.jsx
import React, { useState, useEffect } from "react";

const ProjectCard = ({ project }) => {
  const images = project.image.gallery || [project.image.main];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto Rotate Images
  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [images]);

  const displayImageSrc = images[currentImageIndex];

  return (
    <article className="project-card">
      <div className="project-image-container">
        <img
          src={displayImageSrc}
          alt={project.title}
          className="project-image rotating-image"
        />
      </div>

      <div className="project-details">
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>

        {/* {project.accomplishment && (
          <p className="project-accomplishment">
            <strong>Impact:</strong> {project.accomplishment}
          </p>
        )} */}
      </div>

      {/* {project.liveUrl || project.githubUrl ? (
        <div className="project-links">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="primary-link">
              View Project
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="secondary-link">
              More Details
            </a>
          )}
        </div>
      ) : null} */}
    </article>
  );
};

export default ProjectCard;
