import React from 'react';

const jobs = [
  {
    title: 'Senior Developer 2, Full Stack',
    company: 'CAPDEV (client: Judi Health, formerly Capital Rx)',
    dates: 'May 2025 – Present',
    points: [
      'Build full-stack features in Python, React/TypeScript and AWS for a platform that reprices prescription claims and forecasts costs.',
      'Built an AWS Lambda service that prepares claims data and starts 13 report jobs.',
      'Built a visual React tool that lets analysts define drug-classification rules themselves.',
    ],
  },
  {
    title: 'Senior Software Engineer',
    company: 'Svitla Systems, Inc.',
    dates: 'Feb 2025 – Apr 2025',
    points: ['Implemented and reviewed features in Ruby on Rails and React, and strengthened the automated tests.'],
  },
  {
    title: 'Full-Stack Developer',
    company: 'IDo.Agency',
    dates: 'Jul 2021 – Jan 2025',
    points: [
      'Led the upgrade of two key applications from Python 2.7 to 3.10.',
      'Managed deployments on AWS EC2 and on Kubernetes clusters with Amazon EKS.',
      'Guided the team in building full CRUD features with Ruby on Rails.',
    ],
  },
  {
    title: 'Manager (hands-on web development)',
    company: 'BigBuzzz',
    dates: 'Nov 2008 – Feb 2019',
    points: ['Built and maintained customer websites, and coordinated remote teams.'],
  },
];

const Experience = () => (
  <div id="experience" className="experience">
    <div className="container py-5">
      <h1 className="text-uppercase text-center pb-4">Experience</h1>
      {jobs.map(({ title, company, dates, points }) => (
        <div key={company} className="experience-job">
          <div className="experience-heading">
            <h2>{title}</h2>
            <span className="experience-dates">{dates}</span>
          </div>
          <p className="experience-company">{company}, Remote</p>
          <ul>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
);

export default Experience;
