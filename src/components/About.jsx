import { useState } from "react";
import "./About.css";
import useDraggable from "../hooks/Draggable";

function About({ onClose, onMinimize }) {
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const { position, handleMouseDown } = useDraggable();

  if (minimized) {
    return null;
  }

  const windowStyle =
    position && !maximized
      ? { left: position.x, top: position.y, transform: "none" }
      : undefined;

  return (
    <div className={`window-overlay ${maximized ? "maximized" : ""}`}>
      <div
        className="about-window"
        style={windowStyle}
      >

        {/* TITLE BAR */}
        <div
          className="window-header"
          onMouseDown={(e) => {
            if (!maximized) handleMouseDown(e);
          }}
        >

          <div className="window-title">
            <span className="window-dot"></span>
            ABOUT.exe
          </div>

          <div className="window-controls">

            {/* Minimize */}
            <button
              onClick={() => {
                setMinimized(true);
                if (onMinimize) onMinimize();
              }}
              aria-label="Minimize"
            >
              —
            </button>

            {/* Maximize */}
            <button
              onClick={() => setMaximized(!maximized)}
              aria-label="Maximize"
            >
              □
            </button>

            {/* Close */}
            <button
              className="close-button"
              onClick={onClose}
              aria-label="Close"
            >
              ×
            </button>

          </div>

        </div>

        {/* WINDOW CONTENT */}
        <div className="window-content">

          <div className="about-intro">

            <span className="section-number">
              01 / ABOUT
            </span>

            <h2>
              Hello, I'm <span>Isha.</span>
            </h2>

            <p>
              I'm a creative web developer who enjoys turning ideas into
              immersive digital experiences.
            </p>

            <p>
              I love experimenting with design, interaction, and technology
              to create websites that feel unique and memorable.
            </p>

          </div>

          <div className="about-info">

            <div className="info-item">
              <span>ROLE</span>
              <p>Web Developer</p>
            </div>

            <div className="info-item">
              <span>INTERESTS</span>
              <p>Design · Creative Coding · UI</p>
            </div>

            <div className="info-item">
              <span>STATUS</span>
              <p className="status-online">
                ● Available for new ideas
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default About;