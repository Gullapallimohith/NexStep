import type { StudentProfile, Job, CareerChallenge, CampusChallenge, LeaderboardStudent, Achievement } from '../types';

export const initialStudentData: StudentProfile = {
  name: 'Mohith',
  email: 'mohith@example.com',
  education: 'B.Tech Computer Science',
  targetCareer: 'Full-Stack Developer',
  readinessScore: 48,
  atsScore: 84,
  careerXP: 780,
  challengesCompleted: 6,
  streakWeeks: 4,
  campusRank: 3,
  skillEvidence: {
    'React': ['Portfolio Project', 'Skill Assessment', 'Career Challenge'],
    'JavaScript': ['Portfolio Project', 'Skill Assessment'],
    'SQL': ['Skill Assessment', 'Database Project'],
    'Node.js': ['Portfolio Project', 'Career Challenge'],
    'REST API Design': ['Backend Project', 'Career Challenge'],
  },
  skills: [
    { id: 's1', name: 'React', category: 'Frontend', progress: 82, impact: 'LOW IMPACT', estimatedTime: 0, isVerified: true },
    { id: 's2', name: 'JavaScript', category: 'Frontend', progress: 76, impact: 'LOW IMPACT', estimatedTime: 0, isVerified: true },
    { id: 's3', name: 'SQL', category: 'Database', progress: 71, impact: 'LOW IMPACT', estimatedTime: 0, isVerified: true },
    { id: 's4', name: 'Node.js', category: 'Backend', progress: 68, impact: 'LOW IMPACT', estimatedTime: 0, isVerified: true },
    { id: 's5', name: 'REST API Design', category: 'Backend', progress: 20, impact: 'HIGH IMPACT', estimatedTime: 35, isVerified: false },
    { id: 's6', name: 'Testing', category: 'Testing', progress: 30, impact: 'HIGH IMPACT', estimatedTime: 45, isVerified: false },
    { id: 's7', name: 'Docker', category: 'DevOps', progress: 45, impact: 'MEDIUM IMPACT', estimatedTime: 30, isVerified: false },
    { id: 's8', name: 'System Design', category: 'Backend', progress: 35, impact: 'HIGH IMPACT', estimatedTime: 60, isVerified: false },
  ],
  projects: [
    { id: 'p1', title: 'Student Expense Tracker', technologies: ['React', 'Node.js', 'PostgreSQL'], status: 'Completed', description: 'A full-stack expense management application with transaction visualization and budget reporting.' },
    { id: 'p2', title: 'Career Recommendation App', technologies: ['React', 'Tailwind', 'Vite'], status: 'Completed', description: 'A responsive frontend application that analyzes student skill gaps and provides career roadmaps.' },
    { id: 'p3', title: 'Task Management API', technologies: ['Node.js', 'Express', 'MongoDB'], status: 'Completed', description: 'RESTful API with JWT authentication, rate limiting, and CRUD operations for team task tracking.' },
  ],
  certifications: ['AWS Cloud Practitioner'],
};

export const mockJobs: Job[] = [
  {
    id: 'j1',
    title: 'Full-Stack Developer Intern',
    company: 'TechNova',
    location: 'Hyderabad / Remote',
    type: 'Internship',
    description: 'Join our team as a Full-Stack intern and work on exciting web applications.',
    requiredSkills: ['React', 'JavaScript', 'Node.js', 'SQL', 'REST API', 'Git'],
    matchPercentage: 82,
  },
  {
    id: 'j2',
    title: 'Frontend Intern',
    company: 'PixelWorks',
    location: 'Remote',
    type: 'Internship',
    description: 'Looking for a passionate frontend developer to build stunning UIs.',
    requiredSkills: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind'],
    matchPercentage: 88,
  },
  {
    id: 'j3',
    title: 'Backend Developer Intern',
    company: 'CodeLabs',
    location: 'Bangalore',
    type: 'Internship',
    description: 'Help us scale our backend systems.',
    requiredSkills: ['Node.js', 'SQL', 'REST API', 'Docker'],
    matchPercentage: 76,
  },
  {
    id: 'j4',
    title: 'Data Analyst Intern',
    company: 'DataWorks',
    location: 'Hyderabad',
    type: 'Internship',
    description: 'Analyze data and generate insights for our clients.',
    requiredSkills: ['Python', 'SQL', 'Excel', 'Data Visualization'],
    matchPercentage: 74,
  },
  {
    id: 'j5',
    title: 'Junior React Developer',
    company: 'StartupInc',
    location: 'Pune / Remote',
    type: 'Full-time',
    description: 'Looking for a fresher with strong React skills.',
    requiredSkills: ['React', 'JavaScript', 'Redux', 'Tailwind'],
    matchPercentage: 80,
  }
];

export const mockInterviewQuestions = [
  "Tell me about a project where you used React.",
  "How do you handle state management in a large React application?",
  "Can you explain the difference between SQL and NoSQL databases?",
  "What is a REST API and what are its key principles?",
  "Describe a time you faced a difficult technical challenge and how you overcame it.",
  "What is the purpose of Docker?",
  "How would you optimize a slow-loading web page?",
  "Why do you want to work as a Full-Stack Developer?"
];

export const mockCareers = [
  {
    title: 'Full-Stack Developer',
    match: 91,
    why: 'Matches your interest in building websites and working with data.',
    existingSkills: ['React', 'JavaScript', 'Node.js', 'SQL'],
    missingSkills: ['REST API', 'Docker', 'Testing']
  },
  {
    title: 'Frontend Developer',
    match: 87,
    why: 'Strong match for your UI and React skills.',
    existingSkills: ['React', 'JavaScript', 'Tailwind'],
    missingSkills: ['Testing', 'Accessibility']
  },
  {
    title: 'Data Analyst',
    match: 88,
    why: 'Good match if you enjoy working with data and SQL.',
    existingSkills: ['SQL'],
    missingSkills: ['Python', 'Data Visualization']
  },
  {
    title: 'DevOps Engineer',
    match: 86,
    why: 'Requires learning cloud and CI/CD pipelines.',
    existingSkills: ['Git', 'Linux basics'],
    missingSkills: ['Docker', 'AWS', 'Kubernetes']
  }
];

export const mockCourses = [
  { id: 'c1', title: 'REST API Design Patterns', instructor: 'Sarah Jenkins', time: '2.5 hrs', skillImpact: 'REST API Design +15%', level: 'Intermediate', image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=800&q=80' },
  { id: 'c2', title: 'Advanced React Testing', instructor: 'Michael Chen', time: '4 hrs', skillImpact: 'Testing +20%', level: 'Advanced', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80' },
  { id: 'c3', title: 'Docker for Beginners', instructor: 'Alex Rivera', time: '1.5 hrs', skillImpact: 'Docker +10%', level: 'Beginner', image: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&w=800&q=80' },
];

export const mockChallenges = [
  { id: 'ch1', title: 'Build a rate-limited API', difficulty: 'Hard', type: 'Coding Challenge', skill: 'REST API Design', time: '45 min' },
  { id: 'ch2', title: 'Fix the failing Jest tests', difficulty: 'Medium', type: 'Debugging', skill: 'Testing', time: '30 min' },
  { id: 'ch3', title: 'Containerize a Node app', difficulty: 'Medium', type: 'Project', skill: 'Docker', time: '60 min' },
];

export const initialCareerChallenges: CareerChallenge[] = [
  {
    id: 'cc-1',
    title: 'Build a Student Management REST API',
    category: 'Technical',
    difficulty: 'Intermediate',
    duration: '7 Days',
    durationDays: 7,
    skills: ['Node.js', 'Express', 'REST API', 'MongoDB'],
    rewardXP: 150,
    readinessBoost: 4,
    status: 'in_progress',
    progress: 71,
    deadline: '2 days remaining',
    isWeeklyFeatured: true,
    whyItMatters: 'REST API development is one of the core skills expected in entry-level Full-Stack Developer roles.',
    careerImpact: 'Increases backend engineering proficiency and unlocks verified REST API evidence.',
    proofDescription: 'Architected and developed a full RESTful Student Management API featuring JWT authentication, role-based access, MongoDB schemas, and complete CRUD endpoints with error handling.',
    skillsImproved: [
      { name: 'REST API', boost: 8 },
      { name: 'Node.js', boost: 5 },
      { name: 'Backend Development', boost: 4 }
    ],
    steps: [
      { id: 1, day: 1, title: 'Project Initialization', description: 'Initialize Node.js package, configure TypeScript, ESLint, and Express boilerplate structure.', completed: true },
      { id: 2, day: 2, title: 'CRUD API Endpoints', description: 'Define restful routes for student profiles, course enrollments, and academic grades.', completed: true },
      { id: 3, day: 3, title: 'Database Integration', description: 'Connect MongoDB Atlas, design Mongoose schemas with indexed lookup fields.', completed: true },
      { id: 4, day: 4, title: 'Request Validation', description: 'Implement middleware schema validation with Joi/Zod to sanitize payload inputs.', completed: true },
      { id: 5, day: 5, title: 'Authentication & Security', description: 'Add JWT bearer token authentication, bcrypt password hashing, and CORS protection.', completed: true },
      { id: 6, day: 6, title: 'Automated Testing', description: 'Write unit tests and route integration tests using Jest and Supertest.', completed: false },
      { id: 7, day: 7, title: 'Documentation & Review', description: 'Generate interactive Swagger / Postman collection documentation and finalize README.', completed: false }
    ]
  },
  {
    id: 'cc-2',
    title: 'Build a Personal Portfolio Website',
    category: 'Technical',
    difficulty: 'Beginner',
    duration: '5 Days',
    durationDays: 5,
    skills: ['React', 'Tailwind CSS', 'Vite', 'Responsive Design'],
    rewardXP: 120,
    readinessBoost: 3,
    status: 'completed',
    progress: 100,
    deadline: 'Completed',
    whyItMatters: 'A live portfolio is your personal digital storefront. Hiring managers spend an average of 45 seconds reviewing candidates portfolios.',
    careerImpact: 'Provides public URL proof of frontend proficiency, component hierarchy, and design execution.',
    proofDescription: 'Built and deployed a responsive personal portfolio website with interactive project showcases, dark mode, contact form, and lighthouse performance score of 98+.',
    skillsImproved: [
      { name: 'React', boost: 6 },
      { name: 'Tailwind CSS', boost: 7 },
      { name: 'Frontend', boost: 5 }
    ],
    steps: [
      { id: 1, day: 1, title: 'Information Architecture', description: 'Wireframe hero section, project cards, skill badges, and contact drawer.', completed: true },
      { id: 2, day: 2, title: 'Component Scaffolding', description: 'Build reusable UI card components with dark-mode color tokens.', completed: true },
      { id: 3, day: 3, title: 'Project Showcase Section', description: 'Integrate dynamic project cards with live links and repository buttons.', completed: true },
      { id: 4, day: 4, title: 'Responsive Polish', description: 'Test and optimize viewport breakpoints across mobile, tablet, and widescreen monitors.', completed: true },
      { id: 5, day: 5, title: 'Production Deployment', description: 'Deploy to Vercel/Netlify with custom domain routing and SEO meta tags.', completed: true }
    ]
  },
  {
    id: 'cc-3',
    title: 'Improve Your Resume for ATS & Tech Roles',
    category: 'Resume',
    difficulty: 'Beginner',
    duration: '3 Days',
    durationDays: 3,
    skills: ['ATS Optimization', 'Action Verbs', 'Technical Writing'],
    rewardXP: 100,
    readinessBoost: 4,
    status: 'not_started',
    progress: 0,
    deadline: '4 days remaining',
    whyItMatters: 'Over 75% of tech resumes are filtered by ATS software before reaching human recruiters.',
    careerImpact: 'Boosts your application pass rate by ensuring critical keywords and quantifiable impact statements are present.',
    proofDescription: 'Optimized technical resume achieving 90+ ATS score with STAR-method bullet points and keyword alignment for full-stack developer positions.',
    skillsImproved: [
      { name: 'Resume Optimization', boost: 10 },
      { name: 'Communication', boost: 5 }
    ],
    steps: [
      { id: 1, day: 1, title: 'ATS Keyword Scan', description: 'Audit current resume against target Full-Stack Developer job descriptions for keyword density.', completed: false },
      { id: 2, day: 2, title: 'Rewrite Bullet Points', description: 'Refactor bullets using Action Verb + Context + Quantifiable Metric framework.', completed: false },
      { id: 3, day: 3, title: 'Verify Parsing & Format', description: 'Ensure single-column layout, standard headings, and clean export without parsing artifacts.', completed: false }
    ]
  },
  {
    id: 'cc-4',
    title: 'Complete a Technical Mock Interview',
    category: 'Interview',
    difficulty: 'Intermediate',
    duration: '3 Days',
    durationDays: 3,
    skills: ['Data Structures', 'System Architecture', 'Behavioral STAR'],
    rewardXP: 140,
    readinessBoost: 5,
    status: 'not_started',
    progress: 0,
    deadline: '5 days remaining',
    whyItMatters: 'Simulating real interview pressure builds muscle memory for explaining technical trade-offs clearly.',
    careerImpact: 'Dramatically reduces interview anxiety and improves communication clarity under time constraints.',
    proofDescription: 'Completed comprehensive technical mock interview covering JavaScript event loop, RESTful design patterns, and behavioral teamwork scenarios.',
    skillsImproved: [
      { name: 'Interview Readiness', boost: 9 },
      { name: 'Communication', boost: 6 }
    ],
    steps: [
      { id: 1, day: 1, title: 'Core CS Concept Review', description: 'Revisit async JavaScript, promises, closures, and REST status codes.', completed: false },
      { id: 2, day: 2, title: 'STAR Behavioral Preparation', description: 'Prepare 3 concise stories detailing a technical challenge, conflict, and debugging triumph.', completed: false },
      { id: 3, day: 3, title: 'Simulated Timed Session', description: 'Complete a 45-minute timed mock interview session with automated evaluation.', completed: false }
    ]
  },
  {
    id: 'cc-5',
    title: 'Write 3 Strong Project Resume Bullets',
    category: 'Resume',
    difficulty: 'Beginner',
    duration: '2 Days',
    durationDays: 2,
    skills: ['Impact Quantification', 'STAR Method', 'Tech Keywords'],
    rewardXP: 80,
    readinessBoost: 2,
    status: 'not_started',
    progress: 0,
    deadline: '3 days remaining',
    whyItMatters: 'Recruiters scan bullet points in seconds. High-impact metrics prove you deliver tangible results.',
    careerImpact: 'Transforms generic task descriptions into compelling evidence of high engineering performance.',
    proofDescription: 'Authored 3 quantifiable STAR-method bullet points highlighting API throughput, UI load-time reductions, and database query optimization.',
    skillsImproved: [
      { name: 'Technical Writing', boost: 6 },
      { name: 'Resume Optimization', boost: 5 }
    ],
    steps: [
      { id: 1, day: 1, title: 'Metric Identification', description: 'Identify percentage improvements, request volumes, or hours saved in your previous projects.', completed: false },
      { id: 2, day: 2, title: 'Polish & Validate', description: 'Structure bullets starting with strong past-tense verbs and review keyword alignment.', completed: false }
    ]
  },
  {
    id: 'cc-6',
    title: 'Build a SQL Analytics Dashboard',
    category: 'Technical',
    difficulty: 'Intermediate',
    duration: '7 Days',
    durationDays: 7,
    skills: ['SQL', 'PostgreSQL', 'Data Modeling', 'Chart.js'],
    rewardXP: 160,
    readinessBoost: 4,
    status: 'not_started',
    progress: 0,
    deadline: '7 days remaining',
    whyItMatters: 'Data fluency separates junior developers from engineers who can derive business insights from raw data.',
    careerImpact: 'Proves your ability to write complex aggregation queries, indexes, and visualize metrics for stakeholders.',
    proofDescription: 'Constructed an interactive SQL analytics dashboard with PostgreSQL aggregations, monthly recurring revenue tracking, and cohort retention charts.',
    skillsImproved: [
      { name: 'SQL', boost: 9 },
      { name: 'Database', boost: 6 },
      { name: 'Data Visualization', boost: 5 }
    ],
    steps: [
      { id: 1, day: 1, title: 'Database Schema Design', description: 'Design normalized tables for users, orders, subscriptions, and events with relational foreign keys.', completed: false },
      { id: 2, day: 2, title: 'Seed Realistic Data', description: 'Generate 10,000+ mock transaction records with edge cases and varying date ranges.', completed: false },
      { id: 3, day: 3, title: 'Aggregation Queries', description: 'Write GROUP BY, window functions, and CTE queries to calculate daily active users and churn.', completed: false },
      { id: 4, day: 4, title: 'Index Optimization', description: 'Analyze query execution plans with EXPLAIN ANALYZE and add composite indexes.', completed: false },
      { id: 5, day: 5, title: 'API Integration', description: 'Build backend endpoints that serve sanitized aggregation metrics to frontend consumers.', completed: false },
      { id: 6, day: 6, title: 'Interactive Charting', description: 'Render responsive bar, line, and breakdown charts with interactive tooltips.', completed: false },
      { id: 7, day: 7, title: 'Review & Deployment', description: 'Package project with docker-compose and write a clear analytical summary report.', completed: false }
    ]
  },
  {
    id: 'cc-7',
    title: 'Prepare for a Full-Stack Technical Interview',
    category: 'Interview',
    difficulty: 'Advanced',
    duration: '5 Days',
    durationDays: 5,
    skills: ['REST APIs', 'React State', 'Database Indexing', 'System Design'],
    rewardXP: 150,
    readinessBoost: 5,
    status: 'not_started',
    progress: 0,
    deadline: '6 days remaining',
    whyItMatters: 'Senior engineering interviewers test holistic knowledge of the entire web application stack.',
    careerImpact: 'Prepares you to ace multi-round technical screening, live coding, and architectural whiteboard sessions.',
    proofDescription: 'Mastered end-to-end full-stack interview curriculum encompassing frontend caching, API security headers, SQL vs NoSQL trade-offs, and microservice basics.',
    skillsImproved: [
      { name: 'System Design', boost: 8 },
      { name: 'React', boost: 4 },
      { name: 'Node.js', boost: 4 }
    ],
    steps: [
      { id: 1, day: 1, title: 'Frontend Deep Dive', description: 'React fiber architecture, useMemo/useCallback optimization, and hydration mechanics.', completed: false },
      { id: 2, day: 2, title: 'Backend Architectural Patterns', description: 'Microservices vs monoliths, API gateway routing, and idempotency keys.', completed: false },
      { id: 3, day: 3, title: 'Database & Caching Trade-offs', description: 'ACID vs BASE properties, B-Tree indexes, and Redis cache invalidation strategies.', completed: false },
      { id: 4, day: 4, title: 'Security & Auth Deep Dive', description: 'OAuth2 flows, CSRF protection, rate limiting, and SQL injection sanitization.', completed: false },
      { id: 5, day: 5, title: 'Live Coding Practice', description: 'Solve 3 algorithmic full-stack problem simulations with timing constraints.', completed: false }
    ]
  },
  {
    id: 'cc-8',
    title: 'Create a Production-Ready GitHub README',
    category: 'Career',
    difficulty: 'Beginner',
    duration: '2 Days',
    durationDays: 2,
    skills: ['Documentation', 'Markdown', 'Git', 'Open Source'],
    rewardXP: 75,
    readinessBoost: 2,
    status: 'completed',
    progress: 100,
    deadline: 'Completed',
    whyItMatters: 'A clear README with demo links and setup instructions signals professional software craftsmanship.',
    careerImpact: 'Allows recruiters and hiring managers to quickly run and evaluate your project without setup friction.',
    proofDescription: 'Authored comprehensive GitHub repository README with architectural diagrams, live demo links, environment variables guide, and API documentation.',
    skillsImproved: [
      { name: 'Git', boost: 6 },
      { name: 'Documentation', boost: 8 }
    ],
    steps: [
      { id: 1, day: 1, title: 'Structure & Badges', description: 'Add build status, tech stack badges, live demo preview GIF, and project overview.', completed: true },
      { id: 2, day: 2, title: 'Setup & API Documentation', description: 'Document prerequisites, environment variables, step-by-step installation, and license.', completed: true }
    ]
  },
  {
    id: 'cc-9',
    title: 'Complete a Frontend Accessibility Audit',
    category: 'Technical',
    difficulty: 'Intermediate',
    duration: '4 Days',
    durationDays: 4,
    skills: ['WCAG 2.1', 'Semantic HTML', 'ARIA Attributes', 'Keyboard Nav'],
    rewardXP: 110,
    readinessBoost: 3,
    status: 'not_started',
    progress: 0,
    deadline: '5 days remaining',
    whyItMatters: 'Modern enterprise applications require adherence to accessibility guidelines (WCAG) by law and good ethics.',
    careerImpact: 'Demonstrates attention to inclusive design, browser compatibility, and professional engineering standards.',
    proofDescription: 'Audited and refactored a web interface to achieve 100% WCAG AA compliance with full keyboard navigation, screen reader ARIA labels, and color contrast verification.',
    skillsImproved: [
      { name: 'Accessibility', boost: 9 },
      { name: 'Frontend', boost: 5 }
    ],
    steps: [
      { id: 1, day: 1, title: 'Automated Axe & Lighthouse Audit', description: 'Run automated accessibility checks and identify contrast and missing label violations.', completed: false },
      { id: 2, day: 2, title: 'Semantic HTML Refactor', description: 'Replace generic div containers with proper header, main, nav, section, and button elements.', completed: false },
      { id: 3, day: 3, title: 'Keyboard Navigation & Focus Traps', description: 'Verify tab order, visual focus rings, and trap focus inside interactive modal dialogues.', completed: false },
      { id: 4, day: 4, title: 'Screen Reader Testing', description: 'Test interface using NVDA/VoiceOver screen readers and verify ARIA live-region announcements.', completed: false }
    ]
  },
  {
    id: 'cc-10',
    title: 'Prepare an Internship Application Package',
    category: 'Career',
    difficulty: 'Intermediate',
    duration: '4 Days',
    durationDays: 4,
    skills: ['Cold Outreach', 'Tailored Resume', 'Cover Letter', 'Portfolio Presentation'],
    rewardXP: 130,
    readinessBoost: 4,
    status: 'not_started',
    progress: 0,
    deadline: '4 days remaining',
    whyItMatters: 'Applying with a tailored package increases interview callback rates by more than 300%.',
    careerImpact: 'Prepares you for the upcoming hiring cycle with customized assets for high-growth tech companies.',
    proofDescription: 'Prepared targeted internship application kit including customized ATS resumes, personalized outreach templates, and project demo links for 10 target companies.',
    skillsImproved: [
      { name: 'Job Application Strategy', boost: 10 },
      { name: 'Communication', boost: 6 }
    ],
    steps: [
      { id: 1, day: 1, title: 'Target Company Shortlist', description: 'Identify 10 high-growth companies hiring junior full-stack developers and map required tech stacks.', completed: false },
      { id: 2, day: 2, title: 'Customized Resume Variations', description: 'Create 2 tailored resume variations emphasizing backend APIs versus frontend UI design.', completed: false },
      { id: 3, day: 3, title: 'Personalized Value Proposition', description: 'Draft concise cold email and LinkedIn message drafts showing genuine project relevance.', completed: false },
      { id: 4, day: 4, title: 'Application Tracking Pipeline', description: 'Organize application spreadsheet or tracker with follow-up dates and referral connections.', completed: false }
    ]
  }
];

export const initialCampusChallenges: CampusChallenge[] = [
  {
    id: 'camp-1',
    title: 'Build a Student Productivity App',
    category: 'Projects',
    description: 'Design and build a task, study schedule, or habit tracking web app for college students.',
    participantsCount: 128,
    daysRemaining: 6,
    rewardXP: 500,
    skills: ['React', 'State Management', 'Tailwind CSS', 'LocalStorage'],
    joined: false,
    difficulty: 'Intermediate',
    isCurrentFeatured: true
  },
  {
    id: 'camp-2',
    title: 'Build a REST API with Authentication',
    category: 'Coding',
    description: 'Implement a secure backend API with JWT authentication, CRUD routes, and database models.',
    participantsCount: 94,
    daysRemaining: 4,
    rewardXP: 350,
    skills: ['Node.js', 'Express', 'JWT', 'MongoDB'],
    joined: true,
    difficulty: 'Intermediate'
  },
  {
    id: 'camp-3',
    title: 'Create an ATS-Friendly Resume',
    category: 'Resume',
    description: 'Build a high-scoring resume in Resume Studio that achieves 85+ on automated ATS screening.',
    participantsCount: 156,
    daysRemaining: 3,
    rewardXP: 250,
    skills: ['Resume Optimization', 'Action Verbs', 'Technical Writing'],
    joined: true,
    difficulty: 'Beginner'
  },
  {
    id: 'camp-4',
    title: 'Complete 10 Technical Interview Questions',
    category: 'Interview',
    description: 'Answer 10 core computer science and web development questions in the AI interview prep module.',
    participantsCount: 82,
    daysRemaining: 5,
    rewardXP: 300,
    skills: ['Data Structures', 'JavaScript', 'System Architecture'],
    joined: false,
    difficulty: 'Intermediate'
  },
  {
    id: 'camp-5',
    title: 'Complete React Skill Assessment',
    category: 'Skills',
    description: 'Score 80%+ on the comprehensive React and modern frontend engineering skill assessment.',
    participantsCount: 110,
    daysRemaining: 7,
    rewardXP: 200,
    skills: ['React', 'Hooks', 'Component Design', 'Virtual DOM'],
    joined: false,
    difficulty: 'Beginner'
  },
  {
    id: 'camp-6',
    title: 'Complete Internship Readiness Checklist',
    category: 'Career Preparation',
    description: 'Verify 5 core skills, attach 2 proof projects, and prepare targeted application documents.',
    participantsCount: 76,
    daysRemaining: 8,
    rewardXP: 400,
    skills: ['Portfolio', 'Resume', 'Interview Prep', 'Career GPS'],
    joined: false,
    difficulty: 'Intermediate'
  }
];

export const mockLeaderboardStudents: LeaderboardStudent[] = [
  {
    id: 'lead-1',
    rank: 1,
    name: 'Rahul',
    xp: 920,
    challenges: 8,
    skills: 12,
    avatarText: 'R',
    streak: 5,
    weeklyXp: 320,
    monthlyXp: 740,
    allTimeXp: 920
  },
  {
    id: 'lead-2',
    rank: 2,
    name: 'Ananya',
    xp: 850,
    challenges: 7,
    skills: 10,
    avatarText: 'A',
    streak: 4,
    weeklyXp: 280,
    monthlyXp: 690,
    allTimeXp: 850
  },
  {
    id: 'lead-3',
    rank: 3,
    name: 'Mohith (You)',
    xp: 780,
    challenges: 6,
    skills: 9,
    isCurrentUser: true,
    avatarText: 'M',
    streak: 4,
    weeklyXp: 240,
    monthlyXp: 620,
    allTimeXp: 780
  },
  {
    id: 'lead-4',
    rank: 4,
    name: 'Arjun',
    xp: 740,
    challenges: 6,
    skills: 8,
    avatarText: 'A',
    streak: 3,
    weeklyXp: 210,
    monthlyXp: 580,
    allTimeXp: 740
  },
  {
    id: 'lead-5',
    rank: 5,
    name: 'Priya',
    xp: 690,
    challenges: 5,
    skills: 8,
    avatarText: 'P',
    streak: 3,
    weeklyXp: 180,
    monthlyXp: 540,
    allTimeXp: 690
  },
  {
    id: 'lead-6',
    rank: 6,
    name: 'Karthik',
    xp: 640,
    challenges: 5,
    skills: 7,
    avatarText: 'K',
    streak: 2,
    weeklyXp: 160,
    monthlyXp: 490,
    allTimeXp: 640
  },
  {
    id: 'lead-7',
    rank: 7,
    name: 'Sneha',
    xp: 610,
    challenges: 4,
    skills: 7,
    avatarText: 'S',
    streak: 2,
    weeklyXp: 140,
    monthlyXp: 460,
    allTimeXp: 610
  }
];

export const initialAchievements: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Challenge Starter',
    description: 'Complete your first career challenge and verify your skills.',
    icon: '🏆',
    unlocked: true,
    progressText: '1/1 completed',
    xpReward: 50
  },
  {
    id: 'ach-2',
    title: 'Challenge Streak',
    description: 'Complete challenges for 3 consecutive weeks.',
    icon: '🔥',
    unlocked: true,
    progressText: '4/3 weeks active',
    xpReward: 100
  },
  {
    id: 'ach-3',
    title: 'Career Builder',
    description: 'Complete 10 real-world career challenges.',
    icon: '🚀',
    unlocked: false,
    progressText: '6/10 completed',
    xpReward: 200
  },
  {
    id: 'ach-4',
    title: 'Top Performer',
    description: 'Reach Top 10 on the campus leaderboard.',
    icon: '⭐',
    unlocked: true,
    progressText: 'Currently #3 on Campus',
    xpReward: 150
  }
];

