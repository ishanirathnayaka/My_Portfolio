import React, { useState, useEffect } from 'react';

const Hero = ({ scrollToSection }) => {
  const texts = ["Hi, I'm Alex Morgan", "I'm a Frontend Developer", "UI/UX Designer"];
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % texts.length;
      const fullText = texts[i];

      if (isDeleting) {
        // Deleting text
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(100);
      } else {
        // Typing text
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(150);
      }

      // Check if text is completely typed
      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } 
      // Check if text is completely deleted
      else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, loopNum, texts, typingSpeed]);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="typewriter">{currentText}</span>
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