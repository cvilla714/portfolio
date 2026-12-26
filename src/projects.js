import nodeImages from './images/nodeimages.png';
import djangoImages from './images/djangoimages.png';
import tracker from './images/trackerexpensesapp.png';
import contact from './images/contactkeeper.png';
import article from './images/lifestylearticle.jpg';
import profile from './images/githubprofilefinder.png';
import weather from './images/weatherapp.png';
import game from './images/game.png';
import todolist from './images/todolist.png';
import restaurant from './images/restaurant.jpg';
import linter from './images/linter.png';

const github = 'https://github.com/cvilla714';

export const fullStackProjects = [
  {
    title: 'Node.js Image Upload',
    image: nodeImages,
    description:
      'People register, log in and upload images that only they can see. The GraphQL API checks each file, stores the images in private cloud storage and opens them through signed links that expire after an hour.',
    technologies: ['Node.js', 'Express', 'GraphQL', 'Apollo', 'PostgreSQL', 'React', 'JWT'],
    demo: 'https://cosmel-node-images.vercel.app/',
    code: `${github}/aws-graphql-project`,
  },
  {
    title: 'Django Image Upload',
    image: djangoImages,
    description:
      'A private image gallery with a Python back end. People create an account, sign in and upload images through a GraphQL API built with Django and Graphene.',
    technologies: ['Python', 'Django', 'GraphQL', 'Graphene', 'PostgreSQL', 'React', 'Apollo Client', 'JWT'],
    demo: 'https://cosmel-django-images.vercel.app/',
    code: `${github}/django-project`,
  },
  {
    title: 'Expenses Tracker',
    image: tracker,
    description:
      'Tracks daily expenses, adds them up by month and filters them by year, with a chart of the totals. A Rails API handles the back end, and the front end uses React and RTK Query.',
    technologies: ['Ruby on Rails', 'PostgreSQL', 'React', 'RTK Query', 'React Router', 'Chart.js', 'Jest'],
    demo: 'https://upbeat-montalcini-94dc0b.netlify.app/',
    code: `${github}/tracker-expenses-app`,
  },
  {
    title: 'Contact Keeper',
    image: contact,
    description:
      'A full MERN app where people log in to save their contacts, search them and separate them into personal and professional.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'Context API', 'JWT'],
    demo: 'https://cosmel-contact-keeper.vercel.app/',
    code: `${github}/contact-keeper-mern-project`,
  },
  {
    title: 'Sports Articles',
    image: article,
    description:
      'A Rails app where people read, write and like sports articles in several categories. The main page features the article with the most likes and the most recent article in each category.',
    technologies: ['Ruby', 'Ruby on Rails', 'PostgreSQL', 'Bootstrap', 'RSpec'],
    demo: 'https://cosmel-sports-articles.vercel.app/',
    code: `${github}/rails-capstone`,
  },
];

export const otherProjects = [
  {
    title: 'GitHub Profile Finder',
    image: profile,
    description:
      'Searches GitHub users by name or username. Each profile shows the bio, the latest repositories and whether the person is available for hire.',
    technologies: ['React', 'Redux', 'GitHub API'],
    demo: 'https://determined-agnesi-a54f26.netlify.app/',
    code: `${github}/react-redux-capstone`,
  },
  {
    title: 'Weather App',
    image: weather,
    description:
      'Shows the current weather, forecast and time zone of any city. A toggle switches between Celsius and Fahrenheit, and the card changes with day and night.',
    technologies: ['JavaScript', 'Webpack', 'Bootstrap', 'Jest'],
    demo: 'https://cvilla714.github.io/weather-app/dist/',
    code: `${github}/weather-app`,
  },
  {
    title: 'Endless Runner Game',
    image: game,
    description: 'A browser game built with Phaser, where the player runs and jumps between platforms for as long as possible.',
    technologies: ['JavaScript', 'Phaser', 'Webpack', 'Jest'],
    demo: 'https://frosty-fermat-dca644.netlify.app/',
    code: `${github}/javascriptcapstone`,
  },
  {
    title: 'To-do List',
    image: todolist,
    description: 'Creates to-dos and organizes them into projects.',
    technologies: ['JavaScript', 'Webpack', 'Bootstrap', 'Jest'],
    demo: 'https://cvilla714.github.io/list/dist/',
    code: `${github}/list`,
  },
  {
    title: 'Restaurant Page',
    image: restaurant,
    description: 'A restaurant website with tabs, where JavaScript creates all the content from a single HTML element.',
    technologies: ['JavaScript', 'Sass', 'Webpack', 'Jest'],
    demo: 'https://cvilla714.github.io/restaurant-page/',
    code: `${github}/restaurant-page`,
  },
  {
    title: 'CSS Linter',
    image: linter,
    description:
      'A command-line tool that checks CSS files for comments, missing semicolons and class names without the initial period.',
    technologies: ['Ruby', 'RSpec', 'Colorize'],
    code: `${github}/linterproject`,
  },
];
