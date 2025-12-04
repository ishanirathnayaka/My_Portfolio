import React from 'react';

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image">
              <div className="project-placeholder"></div>
            </div>
            <div className="project-content">
              <h3>E-commerce Dashboard</h3>
              <p>A comprehensive dashboard for e-commerce analytics with real-time data visualization.</p>
              <div className="project-tags">
                <span className="tag">React</span>
                <span className="tag">D3.js</span>
                <span className="tag">Firebase</span>
              </div>
              <div className="project-links">
                <a href="#" className="btn small">Live Demo</a>
                <a href="#" className="btn small secondary">Source Code</a>
              </div>
            </div>
          </div>
          
          <div className="project-card">
            <div className="project-image">
              <div className="project-placeholder"></div>
            </div>
            <div className="project-content">
              <h3>Task Management App</h3>
              <p>A productivity app with drag-and-drop interface and team collaboration features.</p>
              <div className="project-tags">
                <span className="tag">React</span>
                <span className="tag">Redux</span>
                <span className="tag">Socket.io</span>
              </div>
              <div className="project-links">
                <a href="#" className="btn small">Live Demo</a>
                <a href="#" className="btn small secondary">Source Code</a>
              </div>
            </div>
          </div>
          
          <div className="project-card">
            <div className="project-image">
              <div className="project-placeholder"></div>
            </div>
            <div className="project-content">
              <h3>Travel Blog Platform</h3>
              <p>A responsive blog platform for travelers with map integration and photo galleries.</p>
              <div className="project-tags">
                <span className="tag">Next.js</span>
                <span className="tag">Mapbox</span>
                <span className="tag">MongoDB</span>
              </div>
              <div className="project-links">
                <a href="#" className="btn small">Live Demo</a>
                <a href="#" className="btn small secondary">Source Code</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;