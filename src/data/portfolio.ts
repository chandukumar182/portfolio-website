export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  metricLabel: string;
  metricValue: string;
  summary: string;
}

export type SkillCategory = 'all' | 'languages' | 'tools';

export interface SkillItem {
  index: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  discipline: string;
  description: string;
}

export interface ProjectItem {
  id: 'expense-tracker' | 'todo-list';
  title: string;
  meta: string;
  summary: string;
  details: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  actionLabel: string;
}

export const PROFILE = {
  name: 'Chandu S',
  title: 'B.Tech AIML Student',
  institution: 'REVA University',
  intro:
    'A motivated Artificial Intelligence and Machine Learning student who enjoys building simple, useful projects with Python and web technologies.',
  aboutExtended:
    'Currently pursuing a Bachelor of Technology in Artificial Intelligence and Machine Learning at REVA University, I focus on strengthening core programming fundamentals and translating ideas into reliable software. Whether structuring command-line utilities in Python or crafting responsive interfaces with HTML and CSS, I value clarity, maintainability, and steady iteration.',
  resumeFile: 'Chandu_S_Resume.pdf',
  heroImage: '/src/assets/images/hero_aiml_studio_1796315796361.jpg',
  heroImageAlt:
    'Minimalist dark studio workstation displaying neural network structures and Python code',
};

export const HERO_METRICS = [
  {
    value: '8.6',
    label: 'B.Tech AIML CGPA',
    context: 'REVA University',
  },
  {
    value: '05',
    label: 'Core Technologies',
    context: 'Python, HTML, CSS, Git, GitHub',
  },
  {
    value: '02',
    label: 'Featured Projects',
    context: 'CLI Utility & Full-CRUD Web App',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'btech',
    degree: 'B.Tech in Artificial Intelligence & Machine Learning',
    institution: 'REVA University',
    metricLabel: 'CGPA',
    metricValue: '8.6',
    summary:
      'Undergraduate coursework centered on algorithms, Python programming, data structures, and foundational machine learning concepts.',
  },
  {
    id: 'class-12',
    degree: 'Class XII (Higher Secondary)',
    institution: 'Pre-University Education',
    metricLabel: 'Score',
    metricValue: '75%',
    summary:
      'Completed higher secondary studies with core concentration in mathematics, physics, and analytical problem solving.',
  },
  {
    id: 'class-10',
    degree: 'Class X (Secondary School)',
    institution: 'Secondary Education',
    metricLabel: 'Score',
    metricValue: '82%',
    summary:
      'Built a strong academic foundation in mathematics, science, and structured logical reasoning.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    index: '01',
    name: 'Python',
    category: 'languages',
    discipline: 'Programming Language',
    description:
      'Writing clean scripts, command-line utilities, data handling logic, and foundational AI/ML coursework.',
  },
  {
    index: '02',
    name: 'HTML',
    category: 'languages',
    discipline: 'Semantic Markup',
    description:
      'Structuring accessible, well-organized web documents with semantic landmarks and clear content hierarchy.',
  },
  {
    index: '03',
    name: 'CSS',
    category: 'languages',
    discipline: 'Styling & Responsive Layout',
    description:
      'Designing modern dark-themed layouts, Flexbox/Grid compositions, smooth hover transitions, and mobile responsiveness.',
  },
  {
    index: '04',
    name: 'Git',
    category: 'tools',
    discipline: 'Version Control',
    description:
      'Tracking incremental code changes, managing local branches, and maintaining clean commit histories.',
  },
  {
    index: '05',
    name: 'GitHub',
    category: 'tools',
    discipline: 'Code Hosting & Collaboration',
    description:
      'Publishing open repositories, documenting project workflows, and maintaining accessible source code.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    meta: 'Python · Command-Line Application',
    summary:
      'A Python command-line app to add expenses and see the total.',
    details:
      'Designed to make personal expense logging straightforward inside the terminal. Users can record new expense entries with descriptions and amounts, review logged items, and compute their cumulative spending total immediately.',
    highlights: [
      'Interactive terminal menu for adding and reviewing expenses',
      'Accurate running total calculation across all recorded entries',
      'Clean, readable Python structure hosted on GitHub',
    ],
    image: '/src/assets/images/project_expense_cli_1796315796730.jpg',
    imageAlt:
      'Matte dark widescreen monitor displaying a clean command-line expense tracker ledger',
    githubUrl: 'https://github.com/chandukumar182/expense-tracker',
    actionLabel: 'Interactive CLI Preview',
  },
  {
    id: 'todo-list',
    title: 'To-Do List',
    meta: 'Web Application · Full CRUD · Google AI Studio',
    summary:
      'A web app with full CRUD operations built using Google AI Studio.',
    details:
      'A focused productivity web application supporting complete Create, Read, Update, and Delete task operations. Built using Google AI Studio with an intuitive interface for organizing daily priorities and tracking completion.',
    highlights: [
      'Create new tasks and organize active priorities cleanly',
      'Update task text and toggle completion state seamlessly',
      'Delete completed or obsolete tasks with immediate feedback',
    ],
    image: '/src/assets/images/project_todo_webapp_1796315797541.jpg',
    imageAlt:
      'Frameless dark monitor displaying a clean task management web application interface',
    actionLabel: 'Interactive CRUD Preview',
  },
];

export const CONTACT_LINKS = {
  email: 'schandukumar82@gmail.com',
  github: 'https://github.com/chandukumar182',
  githubHandle: 'github.com/chandukumar182',
  linkedin: 'https://www.linkedin.com/in/s-chandu-kumar-8530573b4',
  linkedinHandle: 'linkedin.com/in/s-chandu-kumar-8530573b4',
};
