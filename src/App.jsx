import { useState } from "react";
import SpaceBackground from "./components/SpaceBg";
import Moon from "./components/Moon";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contacts from "./components/Contacts";
import Message from "./components/Message";
import Footer from "./components/Footer";
import "./components/Window.css";

function App() {
  const [activeWindow, setActiveWindow] = useState(null);

  return (
    <div className="portfolio">
      <SpaceBackground />
      <Moon />

      <Navbar />

      <Hero />

      <Navigation
        onAboutClick={() => setActiveWindow("about")}
        onProjectsClick={() => setActiveWindow("projects")}
        onSkillsClick={() => setActiveWindow("skills")}
        onContactClick={() => setActiveWindow("contact")}
        onMessageClick={() => setActiveWindow("message")}
      />

      {activeWindow === "about" && (
        <About onClose={() => setActiveWindow(null)} onMinimize={() => setActiveWindow(null)} />
      )}

      {activeWindow === "projects" && (
        <Projects onClose={() => setActiveWindow(null)} onMinimize={() => setActiveWindow(null)} />
      )}

      {activeWindow === "skills" && (
        <Skills onClose={() => setActiveWindow(null)} onMinimize={() => setActiveWindow(null)} />
      )}

      {activeWindow === "contact" && (
        <Contacts onClose={() => setActiveWindow(null)} onMinimize={() => setActiveWindow(null)} />
      )}

      {activeWindow === "message" && (
        <Message onClose={() => setActiveWindow(null)} onMinimize={() => setActiveWindow(null)} />
      )}

      <Footer />
    </div>
  );
}

export default App;
