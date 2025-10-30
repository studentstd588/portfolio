import React, { useState, useEffect } from "react";
import "./App.css";
import profilePic from "./assets/team-1.jpg";
import project1 from "./assets/team-1.jpg";
import project2 from "./assets/team-1.jpg";
import about1 from "./assets/team-1.jpg";
import about2 from "./assets/team-1.jpg";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [typingText, setTypingText] = useState("");
  const roles = ["Web Developer", "Hardware Tester", "Designer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  // Typing animation
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (charIndex < roles[roleIndex].length) {
        setTypingText((prev) => prev + roles[roleIndex][charIndex]);
        setCharIndex(charIndex + 1);
      } else {
        setTimeout(() => {
          setTypingText("");
          setCharIndex(0);
          setRoleIndex((roleIndex + 1) % roles.length);
        }, 1500);
      }
    }, 150);
    return () => clearTimeout(timeout);
  }, [charIndex, roleIndex, roles]);

  return (
    <div className={darkMode ? "App dark" : "App"}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">MMDI Dev</div>
        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li><a href="#Home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#About" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#Projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
          <li><a href="#Skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
          <li><a href="#Contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <button className="dark-mode-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light" : "Dark"}
        </button>
      </nav>

      {/* Hero Section */}
      <section id="Home" className="hero">
        <div className="hero-overlay">
          <h1>Hello, I’m MMDI</h1>
          <h2>{typingText}</h2>
          <p>Creating innovative websites, testing hardware, and designing visuals.</p>
        </div>
        <img src={profilePic} alt="profile" className="hero-profile" />
      </section>

      {/* About Section */}
      <section id="About" className="about">
        <h2>About Me</h2>
        <div className="about-container">
          <p>
            I’m a multifaceted professional: <b>web developer</b>, <b>hardware tester</b>, and <b>designer</b>. 
            I combine creativity and technical skills to deliver visually stunning and functional solutions.
          </p>
          <div className="about-images">
            <img src={about1} alt="About 1" />
            <img src={about2} alt="About 2" />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="Projects" className="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          {[project1, project2].map((img, idx) => (
            <div className="project-card" key={idx}>
              <img src={img} alt={`Project ${idx + 1}`} />
              <div className="overlay">
                <h3>Project {idx + 1}</h3>
                <p>Interactive project with modern design</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="Skills" className="skills">
        <h2>Skills</h2>
        <div className="skills-container">
          {["HTML/CSS/JS", "React", "Hardware Testing", "UI/UX Design"].map((skill, idx) => (
            <div className="skill" key={idx}>
              <span>{skill}</span>
              <div className="skill-bar">
                <div className="skill-fill" style={{width:`${80 + idx*5}%`}}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="Contact" className="contact">
        <h2>Contact Me</h2>
        <form>
          <input type="text" placeholder="Name" required/>
          <input type="email" placeholder="Email" required/>
          <textarea placeholder="Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      <footer>
        <p>&copy; 2025 MMDI Developer. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
