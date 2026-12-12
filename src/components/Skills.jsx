import { useState } from "react";
import "./Skills.css";
import useDraggable from "../hooks/Draggable";

function Skills({ onClose, onMinimize }) {
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [category, setCategory] = useState("frontend");
  const { position, handleMouseDown } = useDraggable();

  if (minimized) {
    return null;
  }

  const windowStyle =
    position && !maximized
      ? { left: position.x, top: position.y, transform: "none" }
      : undefined;

  const skills = {
    frontend: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 75 },
      { name: "React", level: 70 },
      { name: "Bootstrap", level: 80 },
    ],

    backend: [
      { name: "Java", level: 55 },
      { name: "SQL", level: 65 },
      { name: "Spring Boot", level: 40 },
      { name: "REST API", level: 50 },
    ],

    design: [
      { name: "UI/UX", level: 75 },
      { name: "Figma", level: 70 },
      { name: "Graphics Design", level: 65 },
    ],
  };

  return (
    <div className={`window-overlay ${maximized ? "maximized" : ""}`}>
      <div
        className="skills-window"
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
            SKILLS.exe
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

        <div className="skills-content">

          <div className="skills-top">
            <div>
              <span className="section-number">
                03 / SKILLS
              </span>

              <h2>
                Things I can <span>build.</span>
              </h2>
            </div>

            <p>
              My skills are constantly evolving as I build,
              experiment, and learn new things.
            </p>
          </div>

          {/* CATEGORY BUTTONS */}

          <div className="skill-categories">

            {Object.keys(skills).map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "category active"
                    : "category"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}

          </div>

          {/* SKILLS */}

          <div className="skills-grid">

            {skills[category].map((skill) => (
              <div
                className="skill-card"
                key={skill.name}
              >
                <div className="skill-info">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>

                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    style={{
                      width: `${skill.level}%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}

          </div>

        </div>
      </div>
    </div>
  );
}

export default Skills;