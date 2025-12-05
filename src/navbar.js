// ...existing code...
import { useState, useEffect } from "react";

function Navbar() {
  const [activeSection, setActiveSection] = useState("intro");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      const introEl = document.getElementById("intro");
      const aboutEl = document.getElementById("about");
      const projectsEl = document.getElementById("projects");

      if (!introEl || !aboutEl || !projectsEl) return;

      const about = aboutEl.offsetTop;
      const projects = projectsEl.offsetTop;

      if (scrollPosition >= projects - 100) {
        setActiveSection("projects");
      } else if (scrollPosition >= about - 100) {
        setActiveSection("about");
      } else {
        setActiveSection("intro");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="Menu">
      <a href="#intro"
         className={`Menu-link ${activeSection === "intro" ? "active" : ""}`}>
         Home
      </a>

      <a href="#about"
         className={`Menu-link ${activeSection === "about" ? "active" : ""}`}>
         About
      </a>

      <a href="#projects"
         className={`Menu-link ${activeSection === "projects" ? "active" : ""}`}>
         Projects
      </a>
    </div>
  );
}

export default Navbar;