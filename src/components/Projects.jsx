import React from 'react';
import auctionImage from '../assets/Auction.png';
import ecommerceImage from '../assets/E-Commerce.png';
import movieImage from '../assets/Movie.png';

const Projects = () => {
  const projects = [
    {
      title: "E-commerce Dashboard",
      description: "A comprehensive dashboard for e-commerce analytics with real-time data visualization.",
      tags: ["React",  "Firebase"],
      image: ecommerceImage,
      demoLink: "#",
      codeLink: "https://github.com/ishanirathnayaka/eshop"
    },
    {
      title: "Movie Recommendation App",
      description: "A personalized movie recommendation platform with user ratings and trending algorithms.",
      tags: ["React", "Firebase", "TMDB API"],
      image: movieImage,
      demoLink: "#",
      codeLink: "https://github.com/ishanirathnayaka/movieapp"
    },
    {
      title: "Online Auction Platform",
      description: "A real-time bidding platform with secure payment integration and user authentication.",
      tags: ["React", "Socket.io", "Firebase"],
      image: auctionImage,
      demoLink: "#",
      codeLink: "#"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} className="project-img" />
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.demoLink} className="btn small">Live Demo</a>
                  <a href={project.codeLink} className="btn small secondary">Source Code</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;