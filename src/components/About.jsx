import React from 'react';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate frontend developer with 5 years of experience creating modern web applications.
              I specialize in React, TypeScript, and creating responsive designs that work seamlessly across all devices.
            </p>
            <p>
              My approach combines technical expertise with an eye for design, ensuring that every project I work on
              is not only functional but also visually appealing and user-friendly.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects,
              or hiking in the mountains.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <h3>5+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-card">
              <h3>50+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-card">
              <h3>20+</h3>
              <p>Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;