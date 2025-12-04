import React from 'react';

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Frontend</h3>
            <div className="skill-list">
              <div className="skill-item">
                <span>React</span>
                <div className="skill-bar">
                  <div className="skill-level" style={{width: '90%'}}></div>
                </div>
              </div>
              <div className="skill-item">
                <span>TypeScript</span>
                <div className="skill-bar">
                  <div className="skill-level" style={{width: '85%'}}></div>
                </div>
              </div>
              <div className="skill-item">
                <span>JavaScript</span>
                <div className="skill-bar">
                  <div className="skill-level" style={{width: '95%'}}></div>
                </div>
              </div>
              <div className="skill-item">
                <span>HTML/CSS</span>
                <div className="skill-bar">
                  <div className="skill-level" style={{width: '90%'}}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="skill-category">
            <h3>Tools & Others</h3>
            <div className="skill-list">
              <div className="skill-item">
                <span>Git</span>
                <div className="skill-bar">
                  <div className="skill-level" style={{width: '80%'}}></div>
                </div>
              </div>
              <div className="skill-item">
                <span>Node.js</span>
                <div className="skill-bar">
                  <div className="skill-level" style={{width: '75%'}}></div>
                </div>
              </div>
              <div className="skill-item">
                <span>Figma</span>
                <div className="skill-bar">
                  <div className="skill-level" style={{width: '85%'}}></div>
                </div>
              </div>
              <div className="skill-item">
                <span>Webpack</span>
                <div className="skill-bar">
                  <div className="skill-level" style={{width: '70%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;