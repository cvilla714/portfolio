import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FaGithub } from 'react-icons/fa';
import { RiVidicon2Fill } from 'react-icons/ri';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearchPlus } from '@fortawesome/free-solid-svg-icons';
import { fullStackProjects, otherProjects } from '../projects';

const ProjectGrid = ({ projects, onOpen }) => (
  <div className="row justify-content-center">
    {projects.map((project) => (
      <button
        key={project.title}
        type="button"
        className="portfolio-image-box"
        onClick={() => onOpen(project)}
      >
        <span className="portfolio-image-frame">
          <img className="portfolio-image" src={project.image} alt="" loading="lazy" />
          <span className="overflow"></span>
          <FontAwesomeIcon className="portfolio-icon" icon={faSearchPlus} />
        </span>
        <span className="portfolio-title">{project.title}</span>
      </button>
    ))}
  </div>
);

const Porftolio = () => {
  const [project, setProject] = useState(null);
  const [show, setShow] = useState(false);

  const openProject = (selected) => {
    setProject(selected);
    setShow(true);
  };

  return (
    <div id="portfolio" className="portfolio-wrapper">
      <div className="container">
        <h1 className="text-uppercase text-center pt-5">portfolio</h1>
        <h2 className="portfolio-group">Full-stack apps</h2>
        <ProjectGrid projects={fullStackProjects} onOpen={openProject} />
        <h2 className="portfolio-group">Front-end and smaller projects</h2>
        <ProjectGrid projects={otherProjects} onOpen={openProject} />
      </div>

      <Modal
        show={show}
        onHide={() => setShow(false)}
        size="lg"
        scrollable
        aria-labelledby="project-title"
      >
        {project && (
          <>
            <Modal.Header closeButton>
              <Modal.Title id="project-title">{project.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img className="project-image" src={project.image} alt={`Screenshot of ${project.title}`} />
              <p>{project.description}</p>
              <p className="mb-1">Technologies used:</p>
              <ul className="project-technologies">
                {project.technologies.map((technology) => (
                  <li key={technology} className="badge badge-success">{technology}</li>
                ))}
              </ul>
            </Modal.Body>
            <Modal.Footer className="justify-content-start">
              {project.demo && (
                <a className="btn btn-info" href={project.demo} target="_blank" rel="noopener noreferrer">
                  <RiVidicon2Fill /> Live demo
                </a>
              )}
              <a className="btn btn-dark" href={project.code} target="_blank" rel="noopener noreferrer">
                <FaGithub /> GitHub code
              </a>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </div>
  );
};

export default Porftolio;
