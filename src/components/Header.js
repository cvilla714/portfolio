import React, { useState } from 'react';
import Typed from 'react-typed';
import { Link } from 'react-scroll';

const Header = () => {
  const [currentSection, setCurrentSection] = useState('front-end');

  const handleFrontEndComplete = () => {
    setCurrentSection('back-end');
  };

  const handleBackEndComplete = () => {
    setCurrentSection('devops');
  };

  const handleDevOpsComplete = () => {
    setCurrentSection('front-end');
  };

  return (
    <div id="home" className="header-wrapper">
      <div className="main-info">
        <h1 className="main-header">Senior Full-Stack Developer</h1>

        {currentSection === 'front-end' && (
          <>
            <h2 className="tech-category">Front-End Technologies</h2>
            <Typed
              className="typed-text"
              strings={['React', 'TypeScript', 'JavaScript', 'Redux', 'RTK Query', 'HTML/CSS']}
              typeSpeed={40}
              backSpeed={60}
              loop={false}
              onComplete={handleFrontEndComplete}
            />
          </>
        )}

        {currentSection === 'back-end' && (
          <>
            <h2 className="tech-category">Back-End Technologies</h2>
            <Typed
              className="typed-text"
              strings={['Python', 'Flask', 'FastAPI', 'Django', 'Ruby on Rails', 'Node.js', 'GraphQL', 'PostgreSQL', 'MongoDB']}
              typeSpeed={40}
              backSpeed={60}
              loop={false}
              onComplete={handleBackEndComplete}
            />
          </>
        )}

        {currentSection === 'devops' && (
          <>
            <h2 className="tech-category">DevOps Tools</h2>
            <Typed className="typed-text" strings={['AWS', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions']} typeSpeed={40} backSpeed={60} loop={false} onComplete={handleDevOpsComplete} />
          </>
        )}

        <Link smooth={true} to="contact" offset={-110} href="#contact" className="btn-main-offer">
          Contact Me
        </Link>
      </div>
    </div>
  );
};

export default Header;
