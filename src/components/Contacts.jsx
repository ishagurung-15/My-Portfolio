import { useState } from "react";
import "./Contacts.css";
import useDraggable from "../hooks/Draggable";

function Contacts({ onClose, onMinimize }) {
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
        className="contact-window"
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
            CONTACT.exe
          </div>

          <div className="window-controls">
            <button
              onClick={() => {
                setMinimized(true);
                if (onMinimize) onMinimize();
              }}
              aria-label="Minimize"
            >
              —
            </button>

            <button
              onClick={() => setMaximized(!maximized)}
              aria-label="Maximize"
            >
              □
            </button>

            <button
              className="close-button"
              onClick={onClose}
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="contact-content">

          <div className="contact-intro">
            <span className="section-number">
              04 / CONTACT
            </span>

            <h2>
              Let's create <span>something.</span>
            </h2>

            <p>
              Have an idea, a project, or just want to say hello?
              My inbox is always open.
            </p>
          </div>

          <div className="contact-details">

            <a
              href="mailto:ishagurung787@email.com"
              className="contact-row"
            >
              <span>EMAIL</span>
              <strong>ishagurung787@email.com</strong>
              <span className="arrow">↗</span>
            </a>

            <a
              href="https://github.com/ishagurung-15"
              target="_blank"
              rel="noreferrer"
              className="contact-row"
            >
              <span>GITHUB</span>
              <strong>View profile</strong>
              <span className="arrow">↗</span>
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="contact-row"
            >
              <span>LINKEDIN</span>
              <strong>Let's connect</strong>
              <span className="arrow">↗</span>
            </a>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Contacts;