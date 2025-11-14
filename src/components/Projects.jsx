// src/components/Projects.jsx
import React from "react";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/projects.js";

const Projects = () => {
  return (
    <section id="projects">
      <h2>Communication, PR & Event Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
