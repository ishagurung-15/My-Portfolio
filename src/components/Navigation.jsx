import aboutIcon from "../assets/icons/about.svg";
import projectsIcon from "../assets/icons/projects.svg";
import skillsIcon from "../assets/icons/skills.svg";
import contactsIcon from "../assets/icons/contacts.svg";
import messageIcon from "../assets/icons/message.svg";

function Navigation({ onAboutClick, onProjectsClick, onSkillsClick, onContactClick, onMessageClick }) {
  return (
    <nav className="main-navigation">

      <button
        className="navigation-item"
        onClick={onAboutClick}
      >
        <img src={aboutIcon} alt="About" />
        <span className="navigation-label">A b o u t</span>
      </button>

      <button
        className="navigation-item"
        onClick={onProjectsClick}
      >
        <img src={projectsIcon} alt="Projects" />
        <span className="navigation-label">P r o j e c t s</span>
      </button>

      <button
        className="navigation-item"
        onClick={onSkillsClick}
      >
        <img src={skillsIcon} alt="Skills" />
        <span className="navigation-label">S k i l l s</span>
      </button>

      <button
        className="navigation-item"
        onClick={onContactClick}
      >
        <img src={contactsIcon} alt="Contacts" />
        <span className="navigation-label">C o n t a c t s</span>
      </button>
      <button
        className="navigation-item"
        onClick={onMessageClick}
      >
        <img src={messageIcon} alt="Message" />
        <span className="navigation-label">M e s s a g e</span>
      </button>
    </nav>
  );
}

export default Navigation;