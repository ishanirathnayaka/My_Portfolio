import React from 'react';

const Hero = ({ scrollToSection }) => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="typewriter">Hi, I'm Alex Morgan</span>
          </h1>
          <p className="hero-subtitle">Frontend Developer & UI/UX Designer</p>
          <p className="hero-description">
            I create beautiful, responsive websites and applications with modern technologies.
            Passionate about crafting intuitive user experiences.
          </p>
          <div className="hero-buttons">
            <a href="/resume.pdf" className="btn primary" download>
              Download Resume
            </a>
            <button className="btn secondary" onClick={() => scrollToSection('contact')}>
              Contact Me
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-placeholder">
            <div className="profile-image"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;