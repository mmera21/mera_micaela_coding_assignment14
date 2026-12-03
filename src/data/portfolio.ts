// All the text of the portfolio lives here, so the pages only handle layout.

export interface Project {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  link: string;
  techList: string[];
}

export interface Resource {
  title: string;
  icon: string;
  summary: string;
  link: string;
}

export interface SetupItem {
  name: string;
  detail: string;
}

export const basicInfo = {
  name: 'Micaela Mera',
  nickname: 'Mika',
  tagline:
    'Web Development student at RRC Polytech, focused on backend and databases',
  about:
    'I study Full Stack Web Development in Winnipeg, Manitoba, and I graduate in April 2027. I enjoy designing databases, building secure backends and turning them into friendly web apps.',
  email: 'r.micaela.mera@gmail.com',
  linkedin: 'https://www.linkedin.com/in/micaela-mera/',
  github: 'https://github.com/mmera21',
};

export const projects: Project[] = [
  {
    title: 'The Heritage Kitchen',
    description:
      'A digital family cookbook that keeps recipes, stories and family lineages from getting lost. It has role-based access (visitor, member, admin), search with filters and pagination, image uploads, comment moderation with a CAPTCHA and secure authentication.',
    image: '/images/heritage-kitchen.jpg',
    imageAlt: 'Home page of The Heritage Kitchen',
    link: 'https://github.com/mmera21/heritage-kitchen',
    techList: ['PHP 8', 'MySQL', 'PDO', 'Bootstrap 5', 'Apache'],
  },
  {
    title: 'UI Component Library',
    description:
      'A reusable React and TypeScript component library with 14 components documented in Storybook. It has code quality checks (Prettier, ESLint and Husky), a GitHub Actions CI pipeline and a Docker production build.',
    image: '/images/component-library.svg',
    imageAlt: 'Pixel drawing of a window with buttons, a card and a table',
    link: 'https://github.com/mmera21/mera_micaela_ui_assigment13',
    techList: [
      'React',
      'TypeScript',
      'styled-components',
      'Storybook',
      'Docker',
    ],
  },
];

export const skills = {
  description:
    'Passionate about clean code, SOLID principles and system architecture. Always learning new patterns, database optimization and API integration.',
  languages: [
    'JavaScript',
    'TypeScript',
    'React',
    'PHP',
    'Ruby',
    'Python',
    'HTML',
    'CSS',
    'Bootstrap',
    'Tailwind',
  ],
  tools: [
    'MySQL',
    'PostgreSQL',
    'Docker',
    'Git',
    'GitHub',
    'Postman',
    'VS Code',
  ],
};

export const resources: Resource[] = [
  {
    title: 'MDN Web Docs',
    icon: '/images/icon-book.svg',
    summary:
      'My go-to reference for HTML, CSS and JavaScript, with clear examples and browser support tables.',
    link: 'https://developer.mozilla.org/',
  },
  {
    title: 'React Docs',
    icon: '/images/icon-puzzle.svg',
    summary:
      'The official guide to components, props, state and hooks, with interactive examples.',
    link: 'https://react.dev/',
  },
  {
    title: 'Storybook Docs',
    icon: '/images/icon-palette.svg',
    summary:
      'How to write stories, use controls and document a component library.',
    link: 'https://storybook.js.org/docs',
  },
  {
    title: 'Docker Docs',
    icon: '/images/icon-box.svg',
    summary:
      'Guides for writing Dockerfiles, multi-stage builds and running containers.',
    link: 'https://docs.docker.com/',
  },
];

export const developerSetup = {
  vscode: [
    { name: 'Prettier', detail: 'Formats my code every time I save' },
    { name: 'ESLint', detail: 'Finds errors and bad patterns while I type' },
    { name: 'Docker', detail: 'Manages my images and containers' },
    { name: 'GitLens', detail: 'Shows the Git history of each line' },
    { name: 'Format on save', detail: 'Turned on, with a tab size of 2' },
  ] as SetupItem[],
  terminal: [
    { name: 'Windows PowerShell', detail: 'My main terminal on Windows' },
    { name: 'Git', detail: 'Version control for every project' },
    { name: 'Node.js and npm', detail: 'Run scripts, tests and builds' },
    { name: 'Docker Desktop', detail: 'Build and run containers locally' },
  ] as SetupItem[],
  font: {
    name: 'Consolas',
    size: '14px',
    reason:
      'A clean monospaced font that comes with Windows. It gives my editor (and this site) a cozy, retro game feel.',
  },
};
