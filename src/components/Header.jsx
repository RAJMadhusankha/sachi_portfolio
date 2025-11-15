// src/components/Header.jsx
import React from "react";

const RESUME_PATH = "/my-resume.pdf"; // put your PDF inside /public

const Header = () => {
  return (
    <header className="site-header">
      <div className="logo-block">
        <div className="logo-circle">SK</div>
        <div className="logo-text">
          <h1>H.M.G.S.K. Senevirathna</h1>
          <p>Undergraduate Public Relations & Media Management</p>
        </div>
      </div>

      <nav className="main-nav">
        <a href="#home">Home</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a
          href={RESUME_PATH}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-resume"
          
        >
          Resume
        </a>
      </nav>
    </header>
  );
};

export default Header;
