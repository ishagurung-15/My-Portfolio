import { useState } from "react";
import emailjs from "@emailjs/browser";
import useDraggable from "../hooks/Draggable";
import "./Message.css";

function Message({ onClose }) {
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const { position, handleMouseDown } = useDraggable();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError("Email service is not configured yet.");
      return;
    }

    setSending(true);
    setError("");

    try {
      await emailjs.send(serviceId, templateId, formData, { publicKey });
      setSent(true);
    } catch {
      setError("Your message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (minimized) {
    return (
      <div
        className="minimized-window"
        onClick={() => setMinimized(false)}
      >
        MESSAGE
      </div>
    );
  }

  return (
    <div className={`window-overlay ${maximized ? "maximized" : ""}`}>

      <div
        className="message-window"
        style={
          position && !maximized
            ? {
                left: `${position.x}px`,
                top: `${position.y}px`,
                transform: "none",
              }
            : undefined
        }
      >

        {/* TITLE BAR */}

        <div
          className="window-header"
          onMouseDown={
            maximized ? undefined : handleMouseDown
          }
        >
          <div className="window-title">
            <span className="window-dot"></span>
            MESSAGE.exe
          </div>

          <div className="window-controls">

            <button
              onClick={() => setMinimized(true)}
            >
              —
            </button>

            <button
              onClick={() => setMaximized(!maximized)}
            >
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


        {/* CONTENT */}

        <div className="message-content">

          <div className="message-intro">

            <span className="section-number">
              05 / MESSAGE
            </span>

            <h2>
              Let's work <span>together.</span>
            </h2>

            <p>
              Have a project in mind? Tell me a little
              about it and I'll get back to you.
            </p>

          </div>


          {sent ? (

            <div className="message-success">

              <span>✓</span>

              <h3>MESSAGE SENT</h3>

              <p>
                Thank you. I'll get back to you soon.
              </p>

              <button
                onClick={() => {
                  setSent(false);
                  setFormData({
                    name: "",
                    email: "",
                    subject: "",
                    message: "",
                  });
                  setError("");
                }}
              >
                SEND ANOTHER
              </button>

            </div>

          ) : (

            <form
              className="message-form"
              onSubmit={handleSubmit}
            >

              <div className="form-row">

                <div className="form-field">
                  <label>YOUR NAME</label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Isha"
                    required
                  />
                </div>


                <div className="form-field">
                  <label>YOUR EMAIL</label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>

              </div>


              <div className="form-field">
                <label>SUBJECT</label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project / Hiring / Collaboration"
                  required
                />
              </div>


              <div className="form-field">
                <label>MESSAGE</label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows="5"
                  required
                />
              </div>


              <button
                type="submit"
                className="send-button"
                disabled={sending}
              >
                {sending ? "SENDING..." : "SEND MESSAGE ↗"}
              </button>

              {error && <p className="message-error">{error}</p>}

            </form>

          )}

        </div>

      </div>
    </div>
  );
}

export default Message;