import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNode, FaJava, FaPython, FaDatabase, FaGitAlt } from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiMongodb, SiFirebase } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML", icon: <FaHtml5 color="#E34F26" /> },
        { name: "CSS", icon: <FaCss3Alt color="#1572B6" /> },
        { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
        { name: "React", icon: <FaReact color="#61DAFB" /> }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNode color="#339933" /> },
        { name: "Spring Boot", icon: <SiSpringboot color="#6DB33F" /> }
      ]
    },
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", icon: <FaJava color="#ED8B00" /> },
        { name: "Python", icon: <FaPython color="#3776AB" /> }
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "MySQL", icon: <SiMysql color="#4479A1" /> },
        { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
        { name: "Firebase", icon: <SiFirebase color="#FFCA28" /> }
      ]
    },
    {
      title: "Version Control",
      skills: [
        { name: "Git", icon: <FaGitAlt color="#F05032" /> }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-bento-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className={`skill-card card-${index}`}>
              <h3>{category.title}</h3>
              <div className="skill-items">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item-modern">
                    <div className="skill-icon-container">
                      <div className="skill-icon">{skill.icon}</div>
                    </div>
                    <span className="skill-name-modern">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;