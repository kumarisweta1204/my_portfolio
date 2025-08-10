import React from "react";
import "./Projects.css";

const projects = [
  {
    id: 1,
    title: "E-commerce UI",
    image: "/assets/project1.png", // Replace with your image path
    github: "https://github.com/your-username/project1",
  },
  {
    id: 2,
    title: "Node.js API",
    image: "/assets/project2.png",
    github: "https://github.com/your-username/project2",
  },
  {
    id: 3,
    title: "MongoDB Dashboard",
    image: "/assets/project3.png",
    github: "https://github.com/your-username/project3",
  },
];

const Projects = () => {
  return (
    <section className="projects-section">
      <h2>Works & Projects</h2>
      <p>
        Check out some of my design projects, meticulously crafted with love and
        dedication, each one reflecting the passion and soul I poured into every detail.
      </p>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />
            <div className="overlay">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-button"
              >
                View on GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
