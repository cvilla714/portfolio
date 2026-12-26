import React from 'react';
import author from '../me.jpg';
import resume from '../images/cosmelresume.pdf';

const AboutMe = () => {
  return (
    <div id="about" className="container py-5">
      <div className="row">
        <div className="col-lg-6 col-xm-12">
          <div className="photo-wrap mb-5">
            <img className="profile-img" src={author} alt="Cosmel Villalobos" />
          </div>
        </div>
        <div className="col-lg-6 col-xm-12">
          <h1 className="about-heading">About Me</h1>
          <p>
            Hello, my name is Cosmel. I'm a senior full-stack developer with over 15 years of experience, taking features
            from database design to production UI.
          </p>
          <p>
            I build web applications and APIs with Python, React and Ruby on Rails, most recently on a healthcare platform
            that reprices prescription claims. I have also managed remote teams for more than 10 years, so I communicate
            clearly and enjoy mentoring.
          </p>
          <h2>Front-End Technologies</h2>
          <p>TypeScript, JavaScript, React, Redux, RTK Query, HTML/CSS, Sass, Bootstrap, jQuery, Webpack, Phaser</p>

          <h2>Back-End Technologies</h2>
          <p>
            Python (Flask, FastAPI, Django), SQLAlchemy, Ruby on Rails, Node.js, Express, GraphQL, REST APIs, PostgreSQL,
            Amazon Redshift, Snowflake, Oracle, MongoDB, Mongoose
          </p>

          <h2>Cloud and Testing</h2>
          <p>
            AWS (Lambda, Batch, S3, EC2, EKS), Terraform, Docker, Kubernetes, GitHub Actions, Git, pytest, Playwright, RSpec,
            Jest
          </p>

          <a className="btn btn-info" href={resume} download="Cosmel_Villalobos_Resume.pdf">
            Get my Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
