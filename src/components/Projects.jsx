import { useState } from "react";
import "./Projects.css";
import useDraggable from "../hooks/Draggable";

function Projects({ onClose, onMinimize }) {
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [category, setCategory] = useState("all");
  const { position, handleMouseDown } = useDraggable();

  if (minimized) {
    return null;
  }

  const windowStyle =
    position && !maximized
      ? { left: position.x, top: position.y, transform: "none" }
      : undefined;

  const projects = [
    {
      title: "Elixyr",
      category: "frontend",
      description: "A modern e-commerce perfume website.",
      stack: ["React", "Tailwind", "Bootstrap"],
    },
    {
      title: "JourniFY",
      category: "frontend",
      description:
        "An adventure recommendation platform for tours in Nepal.",
      stack: ["React", "JavaScript", "CSS"],
    },
    {
      title: "Portfolio",
      category: "design",
      description:
        "A futuristic personal portfolio experience.",
      stack: ["React", "UI/UX", "CSS"],
    },
    {
      title: "Authentication System",
      category: "backend",
      description:
        "A login and signup system using Java.",
      stack: ["Java", "SQL", "Spring Boot"],
    },
  ];

  const filteredProjects =
    category === "all"
      ? projects
      : projects.filter(
          (project) => project.category === category
        );

  return (
    <div className={`window-overlay ${maximized ? "maximized" : ""}`}>
      <div
        className="projects-window"
        style={windowStyle}
      >

        <div
          className="window-header"
          onMouseDown={(e) => {
            if (!maximized) handleMouseDown(e);
          }}
        >

          <div className="window-title">
            <span className="window-dot"></span>
            PROJECTS.exe
          </div>

          <div className="window-controls">

            <button
              onClick={() => {
                setMinimized(true);
                if (onMinimize) onMinimize();
              }}
            >
              —
            </button>

            <button onClick={() => setMaximized(!maximized)}>
              □
            </button>

            <button
              className="close-button"
              onClick={onClose}
            >
              ×
            </button>

          </div>
        </div>

        <div className="projects-content">

          <div className="projects-heading">

            <div>
              <span className="section-number">
                02 / PROJECTS
              </span>

              <h2>
                Things I've <span>created.</span>
              </h2>
            </div>

            <p>
              A collection of projects where I experiment
              with development, design, and ideas.
            </p>

          </div>

          {/* CATEGORY FILTER */}

          <div className="project-categories">

            {["all", "frontend", "backend", "design"].map(
              (item) => (
                <button
                  key={item}
                  className={
                    category === item
                      ? "project-category active"
                      : "project-category"
                  }
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              )
            )}

          </div>

          {/* PROJECTS */}

          <div className="projects-grid">

            {filteredProjects.map((project) => (

              <div
                className="project-card"
                key={project.title}
              >

                <span className="project-type">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>
                  {project.description}
                </p>

                <div className="project-stack">

                  {project.stack.map((tech) => (
                    <span key={tech}>
                      {tech}
                    </span>
                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>
      </div>
    </div>
  );
}

export default Projects;