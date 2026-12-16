export interface CourseWeek {
  title: string;
  focus: string;
  activity: string;
}

export interface CourseMonth {
  title: string;
  outcome: string;
  weeks: CourseWeek[];
}

export interface Course {
  slug: string;
  title: string;
  subtitle: string;
  brochureUrl?: string;
  banner?: { src: string; alt: string; width: number; height: number };
  duration: string;
  weeks: number;
  trainingHours: number;
  trainingMode: string;
  schedule: string;
  batchSize: string;
  fee: string;
  marketFee: string;
  discount: string;
  summary: string;
  overview: string;
  audience: string[];
  prerequisites: string[];
  months: CourseMonth[];
  projects: { title: string; description: string; stack: string }[];
  learningOutcomes: string[];
  included: string[];
  certificateRequirements: string[];
  scopeNote: string;
  careerNote: string;
}

/** Add future courses here; the header, footer and course pages use this catalog. */
export const COURSE_CATALOG: Course[] = [
  {
    slug: 'python-development',
    brochureUrl: '/brochures/SmartScaleTech_Python_Backend_Development_Brochure.pdf',
    banner: {
      src: '/assets/python-backend-course-banner.webp',
      alt: 'Python Backend Development course illustration',
      width: 1536,
      height: 1024,
    },
    title: 'Python Backend Development',
    subtitle: 'From Python Fundamentals to Real-World Backend Development',
    duration: '3 months',
    weeks: 12,
    trainingHours: 180,
    trainingMode: 'Live instructor-led training',
    schedule: 'Monday to Thursday and Saturday, 6:30 PM–10:00 PM IST, with a 30-minute break. Three instructional hours per session; the break is excluded.',
    batchSize: '10–15 students',
    fee: 'INR 30,000',
    marketFee: 'INR 40,000',
    discount: '25% off',
    summary: 'A 12-week live program focused on Python backend development, FastAPI, REST APIs, MySQL, testing and collaborative software delivery.',
    overview: 'Learn Python from its foundations through backend application development. The program combines live instruction, weekly practice, individual project work and a collaborative team project.',
    audience: [
      'Engineering and degree students',
      'Fresh graduates and programming beginners',
      'People transitioning into IT',
      'Manual software testers and junior developers',
      'Aspiring Python backend developers',
    ],
    prerequisites: [
      'Basic computer knowledge',
      'A laptop or desktop computer and stable internet connection',
      'Willingness to learn and practice consistently',
      'No prior programming experience is required',
    ],
    months: [
      {
        title: 'Month 1: Programming and Database Foundations',
        outcome: 'Write structured Python programs, apply object-oriented principles, use Git and design relational MySQL schemas.',
        weeks: [
          { title: 'Week 1 · Python Fundamentals', focus: 'Python setup, syntax, variables, types, operators, input and output, conditions, loops, strings and problem solving.', activity: 'Employee salary calculator and student management application.' },
          { title: 'Week 2 · Intermediate Python', focus: 'Collections, comprehensions, functions, algorithms, modules, exceptions, files, JSON/CSV, regular expressions, Pandas, virtual environments and pip.', activity: 'Employee attendance and reporting system.' },
          { title: 'Week 3 · Object-Oriented and Advanced Python', focus: 'Classes, methods, inheritance, polymorphism, iterators, generators, decorators, type hints, introductory async, debugging, logging, PEP 8 and Git.', activity: 'Object-oriented banking management system.' },
          { title: 'Week 4 · MySQL Database Development', focus: 'Relational design, SQL CRUD, joins, normalization, indexes, transactions, ER diagrams, Python integration and parameterized queries.', activity: 'Build the individual project database foundation.' },
        ],
      },
      {
        title: 'Month 2: Professional Backend Development',
        outcome: 'Build, document, test and secure a Python REST API with FastAPI and MySQL integration.',
        weeks: [
          { title: 'Week 5 · Web Architecture and REST APIs', focus: 'Client-server architecture, HTTP, REST conventions, FastAPI, Uvicorn, Pydantic, OpenAPI/Swagger and Postman.', activity: 'Build an employee CRUD API.' },
          { title: 'Week 6 · Backend Architecture and Database Integration', focus: 'Router, service and repository layers, SQLAlchemy, sessions and relationships, Alembic migrations, dependency injection, configuration and pagination.', activity: 'Structure and integrate the individual project backend.' },
          { title: 'Week 7 · Authentication, Authorization and Security', focus: 'Password hashing with Argon2, JWT access and refresh tokens, RBAC, protected endpoints, CORS, rate limiting and OWASP API security fundamentals.', activity: 'Add secure authentication and roles to the individual project.' },
          { title: 'Week 8 · Advanced Backend Concepts', focus: 'File and email integration, background tasks, third-party APIs, webhooks, async concepts, caching, Redis, query optimization, logging and introductory Docker/Linux.', activity: 'Extend the individual project with leave approvals and email notifications.' },
        ],
      },
      {
        title: 'Month 3: Industry Workflows and Collaborative Development',
        outcome: 'Collaborate on a shared backend project through requirements, Jira, pull requests, code reviews, QA and a final demonstration.',
        weeks: [
          { title: 'Week 9 · Git, GitHub, Agile and Jira', focus: 'Branches, pull requests, reviews, merge conflicts, Scrum, sprint planning, Jira workflows and Confluence fundamentals.', activity: 'Create a shared repository, Jira sprint and feature pull request.' },
          { title: 'Week 10 · Software Testing and Debugging', focus: 'Unit, integration and regression testing, pytest, unittest, fixtures, mocks, API testing, coverage, debugging and root cause analysis.', activity: 'Test a teammate’s APIs, report Jira bugs and verify fixes.' },
          { title: 'Week 11 · Real-World Team Project', focus: 'Requirements, technical design, API contracts, estimation, sprint planning, feature development, code reviews and integration.', activity: 'Implement assigned capstone features in a shared repository.' },
          { title: 'Week 12 · Project Completion and Career Preparation', focus: 'End-to-end testing, refactoring, documentation, release readiness, introductory deployment demonstrations, system design and mock interviews.', activity: 'Present the capstone and complete a mock technical interview.' },
        ],
      },
    ],
    projects: [
      { title: 'Employee Management System', description: 'An individual project covering employee and department CRUD, search, filtering, pagination, authentication, role-based permissions, leave approvals, email notifications, migrations, API documentation and automated tests.', stack: 'Python · MySQL · FastAPI · SQLAlchemy · JWT · Postman' },
      { title: 'Recruitment Management Platform', description: 'A collaborative team project covering candidate registration, resume uploads, job postings, application tracking, interview scheduling, reporting, sprint tasks, pull requests, reviews and testing.', stack: 'FastAPI · MySQL · SQLAlchemy · Jira · GitHub · Postman · pytest' },
    ],
    learningOutcomes: [
      'Develop structured Python applications and relational database schemas.',
      'Build documented REST APIs with FastAPI and integrate MySQL using SQLAlchemy and migrations.',
      'Implement authentication and role-based authorization.',
      'Test APIs, debug issues and document fixes.',
      'Collaborate using Git, GitHub, Jira and Agile workflows.',
      'Contribute to individual and team projects and explain implementation decisions.',
    ],
    included: [
      'Live instructor-led teaching, assignments and weekly assessments.',
      'Two guided projects, technical reviews, mentorship and collaborative practice.',
      'Course notes, source code and session recordings when available and consented to.',
      'Mock interviews and resume, LinkedIn and GitHub portfolio preparation.',
    ],
    certificateRequirements: [
      'At least 75% attendance',
      'At least 70% assignment completion',
      'At least 60% assessment score',
      'Complete the individual project, participate in the team project and present the final demonstration',
    ],
    scopeNote: 'This program focuses on Python backend development. DevOps, Kubernetes, CI/CD, and cloud deployment are outside the main focus of the program.',
    careerNote: 'Employment or placement is not guaranteed.',
  },
];
