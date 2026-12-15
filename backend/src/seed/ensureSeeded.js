import Admin from '../models/Admin.js';
import Portfolio from '../models/Portfolio.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Education from '../models/Education.js';
import Certification from '../models/Certification.js';
import Experience from '../models/Experience.js';
import ContactMessage from '../models/ContactMessage.js';

export const samplePortfolio = {
  fullName: 'Alex Mercer',
  title: 'Senior Full-Stack Software Engineer',
  typingTitles: [
    'Full-Stack Software Engineer',
    'React & Node.js Architect',
    'UI/UX Systems Designer',
    'Cloud & DevOps Enthusiast',
  ],
  tagline: 'Crafting resilient web platforms, intuitive interfaces, and scalable backend architectures.',
  shortBio:
    'Full-stack engineer specializing in React, Node.js, TypeScript/JavaScript, and cloud-native MongoDB systems. Passionate about shipping fast, accessible, and beautifully engineered software.',
  aboutBio:
    'I am a Full-Stack Software Engineer with hands-on experience designing and shipping production web applications from database schema to pixel-perfect UI. My work bridges modern frontend craftsmanship with robust RESTful APIs, automated testing, and clean cloud deployments.\n\nOver the past few years, I have built SaaS dashboards, real-time collaboration tools, and e-commerce engines—always focusing on performance, maintainability, and exceptional user experience.',
  careerObjective:
    'To architect high-impact, scalable web products alongside ambitious engineering teams while continuously advancing expertise in distributed systems, modern frontend performance, and developer experience.',
  interests: [
    'Open Source Tooling',
    'Design Systems & Micro-interactions',
    'Distributed Backend Architecture',
    'Developer Productivity',
    'Tech Mentoring & Hackathons',
  ],
  email: 'alex.mercer@portfolio.dev',
  phone: '+1 (555) 234-8910',
  location: 'San Francisco, CA (Remote Friendly)',
  availabilityText: 'Open to Full-Time & Senior Engineering Roles',
  profileImage: '/images/profile-avatar.svg',
  resumeUrl: '/resume.pdf',
  stats: {
    yearsExperience: 3,
    projectsCompleted: 4,
    certificationsCount: 8,
    technologiesMastered: 18,
  },
  socials: {
    github: 'https://github.com/naveenexpress',
    linkedin: 'https://linkedin.com/in/alexmercer-dev',
    twitter: 'https://x.com/alexmercer_dev',
    website: 'https://alexmercer.dev',
    youtube: '',
    instagram: '',
  },
  seo: {
    metaTitle: 'Alex Mercer | Full-Stack Software Engineer Portfolio',
    metaDescription:
      'Personal portfolio of Alex Mercer — Full-Stack Software Engineer specializing in React, Node.js, Express, and MongoDB.',
  },
};

export const sampleProjects = [
  {
    title: 'AI-Based Equipment Failure Prediction System',
    description:
      'End-to-end industrial condition monitoring and predictive maintenance platform ingesting multi-channel sensor telemetry, computing deterministic equipment health scores (0-100), and running a Scikit-Learn Random Forest Classifier to forecast failure risk and prescribe preventive maintenance.',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'Scikit-Learn',
      'SQLite',
      'Recharts',
    ],
    category: 'AI/ML',
    imageUrl: '/images/project-ai-failure.jpg',
    githubUrl: 'https://github.com/naveenexpress/AI-FAILURE-PREDICTION',
    liveUrl: '',
    featured: true,
    order: 1,
  },
  {
    title: 'ORCA — Ocean Reasoning with Collaborative Agents',
    description:
      'Agentic AI marine intelligence platform integrating INCOIS-inspired sea surface temperature and chlorophyll-a telemetry, interactive Leaflet GIS maps, multilingual AI assistance across 6 Indian languages, autonomous agent allocation, and maritime SOS SAR coordination.',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Zustand',
      'Leaflet',
      'Recharts',
      'Framer Motion',
      'i18next',
    ],
    category: 'AI/ML',
    imageUrl: '/images/project-orca.jpg',
    githubUrl: 'https://github.com/naveenexpress/ORCA',
    liveUrl: '',
    featured: true,
    order: 2,
  },
  {
    title: 'CloudPilot AI — Enterprise Governance & Telemetry',
    description:
      'Offline-capable enterprise operational governance SPA featuring simulated Azure infrastructure telemetry, portfolio delivery metrics, cost intelligence CSV exports, interactive Azure architecture blueprints, and a deterministic local AI Enterprise Copilot.',
    technologies: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Recharts',
      'Lucide Icons',
      'Azure Architecture',
    ],
    category: 'Frontend',
    imageUrl: '/images/project-cloudpilot.jpg',
    githubUrl: 'https://github.com/naveenexpress/Cloudpilot-AI',
    liveUrl: '',
    featured: true,
    order: 3,
  },
  {
    title: 'RecipeMaster — Smart Pantry & Recipe Platform',
    description:
      'Modern full-stack recipe and pantry inventory management web application tracking ingredient freshness indicators, "What Can I Cook?" smart recipe matching, and automated restock shopping lists powered by Express and MongoDB.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'REST API'],
    category: 'Full-Stack',
    imageUrl: '/images/project-recipemaster.jpg',
    githubUrl: 'https://github.com/naveenexpress/RECEPIMASTER',
    liveUrl: '',
    featured: true,
    order: 4,
  },
];

export const sampleSkills = [
  // Programming Languages
  { name: 'JavaScript (ES2024)', category: 'Programming Languages', proficiency: 95, order: 1 },
  { name: 'TypeScript', category: 'Programming Languages', proficiency: 88, order: 2 },
  { name: 'Python', category: 'Programming Languages', proficiency: 82, order: 3 },
  { name: 'SQL', category: 'Programming Languages', proficiency: 84, order: 4 },

  // Frontend Development
  { name: 'React.js', category: 'Frontend Development', proficiency: 94, order: 1 },
  { name: 'Tailwind CSS', category: 'Frontend Development', proficiency: 93, order: 2 },
  { name: 'Framer Motion', category: 'Frontend Development', proficiency: 86, order: 3 },
  { name: 'HTML5 & Modern CSS3', category: 'Frontend Development', proficiency: 96, order: 4 },
  { name: 'Vite & Responsive UI', category: 'Frontend Development', proficiency: 90, order: 5 },

  // Backend Development
  { name: 'Node.js', category: 'Backend Development', proficiency: 92, order: 1 },
  { name: 'Express.js', category: 'Backend Development', proficiency: 93, order: 2 },
  { name: 'RESTful API Design', category: 'Backend Development', proficiency: 94, order: 3 },
  { name: 'JWT & OAuth2 Security', category: 'Backend Development', proficiency: 88, order: 4 },

  // Database Management
  { name: 'MongoDB', category: 'Database Management', proficiency: 91, order: 1 },
  { name: 'Mongoose ODM', category: 'Database Management', proficiency: 92, order: 2 },
  { name: 'PostgreSQL', category: 'Database Management', proficiency: 80, order: 3 },
  { name: 'Redis Caching', category: 'Database Management', proficiency: 76, order: 4 },

  // Tools and Technologies
  { name: 'Git & GitHub Actions', category: 'Tools and Technologies', proficiency: 91, order: 1 },
  { name: 'Docker & Containers', category: 'Tools and Technologies', proficiency: 81, order: 2 },
  { name: 'Vercel & Render Deployment', category: 'Tools and Technologies', proficiency: 90, order: 3 },
  { name: 'Postman & API Testing', category: 'Tools and Technologies', proficiency: 89, order: 4 },
];

export const sampleEducation = [
  {
    institution: 'Pacific Institute of Technology',
    degree: 'Bachelor of Technology (B.Tech)',
    department: 'Computer Science and Engineering',
    startYear: '2020',
    endYear: '2024',
    grade: '8.9 / 10.0 CGPA (First Class with Distinction)',
    location: 'San Jose, CA',
    description:
      'Focused on software engineering, data structures & algorithms, database management systems, operating systems, and cloud computing.',
    highlights: [
      'Lead Organizer of the Annual Full-Stack Hackathon (350+ participants)',
      'Published capstone thesis on scalable event-driven microservices',
      'Dean’s Merit List for 6 consecutive semesters',
    ],
    order: 1,
  },
  {
    institution: 'Westside Senior Secondary Academy',
    degree: 'Higher Secondary Certificate (Class XII)',
    department: 'Mathematics, Physics & Computer Science',
    startYear: '2018',
    endYear: '2020',
    grade: '94.6%',
    location: 'San Francisco, CA',
    description:
      'Completed STEM track with distinction in Computer Science, algorithmic problem solving, and applied mathematics.',
    highlights: [
      '1st Place in Regional Coding Olympiad 2019',
      'President of the High School Computing & Robotics Club',
    ],
    order: 2,
  },
];

export const sampleCertifications = [
  {
    title: 'Internship Certificate — NLP with Python',
    organization: 'ROBOMATIIC (A Division of CADD Technologies), Coimbatore',
    issueDate: '05 January 2026',
    credentialId: '',
    credentialUrl: 'https://www.robomatiic.com',
    certificateImage: '/images/certs/cert-robomatiic-nlp.png',
    description:
      'Successfully completed internship training program on "NLP with Python" from 21.12.2025 to 03.01.2026.',
    skills: ['NLP', 'Python', 'Natural Language Processing'],
    order: 1,
  },
  {
    title: 'Cloud Technology & Real-Time Website Deployment in AWS',
    organization: 'Elevance Skills',
    issueDate: '12 December 2025',
    credentialId: '',
    credentialUrl: '',
    certificateImage: '/images/certs/cert-elevance-aws.png',
    description:
      'Completed online training on Cloud Technology and real-time project training on "Learn To Deploy Real Time Website in AWS".',
    skills: ['AWS', 'Cloud Technology', 'Web Deployment'],
    order: 2,
  },
  {
    title: 'Digital Application Fundamentals (STEM)',
    organization: 'FutureSkills Prime / IT-ITeS SSC Nasscom',
    issueDate: '20 September 2025',
    credentialId: '25200966184',
    credentialUrl: '',
    certificateImage: '/images/certs/cert-nasscom-digital.jpg',
    description:
      'Completed Digital Application Fundamentals (STEM), aligned to competency standards developed by IT-ITeS Sector Skills Council Nasscom.',
    skills: ['STEM', 'Digital Fundamentals', 'Nasscom'],
    order: 3,
  },
  {
    title: 'Introduction to Generative AI',
    organization: 'IBM SkillsBuild',
    issueDate: '15 September 2025',
    credentialId: 'MDL-208',
    credentialUrl: '',
    certificateImage: '/images/certs/cert-ibm-genai.png',
    description:
      'Earned IBM SkillsBuild completion certificate for Introduction to Generative AI (1 hr 30 mins learning hours).',
    skills: ['Generative AI', 'AI Fundamentals', 'IBM SkillsBuild'],
    order: 4,
  },
  {
    title: '30 Days MasterClass in Data Analytics',
    organization: 'NoviTech R&D Private Limited',
    issueDate: '01 September 2025',
    credentialId: 'NT_B27DA377',
    credentialUrl: '',
    certificateImage: '/images/certs/cert-novitech-analytics.jpg',
    description:
      'Successfully completed the 30 Days MasterClass in Data Analytics conducted from July 28 to September 01, 2025.',
    skills: ['Data Analytics', 'Data Visualization', 'Insights'],
    order: 5,
  },
  {
    title: 'Internship Certificate — Web App Development',
    organization: 'ROBOMATIIC (A Division of CADD Technologies), Coimbatore',
    issueDate: '01 September 2025',
    credentialId: '',
    credentialUrl: 'https://www.robomatiic.com',
    certificateImage: '/images/certs/cert-robomatiic-webapp.jpg',
    description:
      'Successfully completed internship training program on "Web App Development" from 11.08.2025 to 26.08.2025.',
    skills: ['Web App Development', 'Frontend', 'Backend'],
    order: 6,
  },
  {
    title: 'MongoDB Basics for Students',
    organization: 'MongoDB, Inc.',
    issueDate: '20 August 2025',
    credentialId: 'c4ef0800-2fbb-4ed4-a506-7f0abd9d4199',
    credentialUrl: 'https://www.credly.com/badges/c4ef0800-2fbb-4ed4-a506-7f0abd9d4199',
    certificateImage: '/images/certs/cert-mongodb-basics.jpg',
    description:
      'Earned MongoDB Skill proof of completion for MongoDB Basics for Students, covering document databases and core MongoDB operations.',
    skills: ['MongoDB', 'NoSQL', 'Database Basics'],
    order: 7,
  },
  {
    title: 'Official IAENG Membership',
    organization: 'International Association of Engineers (IAENG)',
    issueDate: '06 August 2025',
    credentialId: '527606',
    credentialUrl: 'http://www.iaeng.org/membership.html',
    certificateImage: '/images/certs/cert-iaeng-membership.jpg',
    description:
      'Official member of the International Association of Engineers (IAENG), an international non-profit association for engineers and computer scientists.',
    skills: ['Engineering Community', 'Computer Science', 'IAENG'],
    order: 8,
  },
];

export const sampleExperiences = [
  {
    role: 'Full-Stack Software Engineer',
    company: 'NovaStack Technologies',
    employmentType: 'Full-Time',
    location: 'San Francisco, CA (Hybrid)',
    startDate: 'June 2024',
    endDate: 'Present',
    current: true,
    description:
      'Architecting customer-facing SaaS dashboards and scalable Node.js/MongoDB backend services.',
    responsibilities: [
      'Engineered modular React + Tailwind design system components, reducing frontend feature delivery time by 35%.',
      'Designed RESTful Express APIs with JWT authentication, input validation, and MongoDB indexing handling 50k+ daily requests.',
      'Improved Core Web Vitals and API P95 latency by 40% via query optimization and code splitting.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Docker'],
    order: 1,
  },
  {
    role: 'Software Engineering Intern (MERN Stack)',
    company: 'BrightPath Digital Labs',
    employmentType: 'Internship',
    location: 'Remote',
    startDate: 'January 2024',
    endDate: 'May 2024',
    current: false,
    description:
      'Collaborated with senior product engineers to build internal admin portals and client analytics workflows.',
    responsibilities: [
      'Built end-to-end CRUD workflows for project and user administration with Express.js and Mongoose.',
      'Implemented responsive mobile-first layouts and dark/light theme support using Tailwind CSS and Framer Motion.',
      'Wrote API integration checks and documented endpoints in Postman collections for QA handoff.',
    ],
    technologies: ['JavaScript', 'React', 'Express.js', 'MongoDB', 'Git'],
    order: 2,
  },
  {
    role: 'Frontend Web Developer Intern',
    company: 'PixelCraft Studio',
    employmentType: 'Internship',
    location: 'San Jose, CA',
    startDate: 'May 2023',
    endDate: 'August 2023',
    current: false,
    description:
      'Developed high-converting SaaS landing pages and interactive product showcases for startup clients.',
    responsibilities: [
      'Translated Figma prototypes into responsive React interfaces with smooth scroll and micro-animations.',
      'Integrated contact forms and newsletter workflows with backend REST services.',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Figma'],
    order: 3,
  },
];

export const sampleMessages = [
  {
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@techventures.io',
    subject: 'Senior Full-Stack Role Inquiry',
    message:
      'Hi Alex, we reviewed your CloudPulse project and loved your attention to UI polish and backend structure. Would you be open to a quick chat this week about an engineering role?',
    status: 'unread',
  },
  {
    name: 'Daniel Park',
    email: 'dpark@openbuild.org',
    subject: 'Collaboration on Open Source Dashboard',
    message:
      'Hey Alex! Your DevFlow architecture is super clean. Reaching out to see if you would like to collaborate on an open-source developer analytics tool.',
    status: 'read',
  },
];

export async function ensureSeeded({ forceReset = false } = {}) {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@portfolio.dev').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';
  const adminName = process.env.ADMIN_NAME || 'Alex Mercer';

  if (forceReset) {
    await Promise.all([
      Admin.deleteMany({}),
      Portfolio.deleteMany({}),
      Project.deleteMany({}),
      Skill.deleteMany({}),
      Education.deleteMany({}),
      Certification.deleteMany({}),
      Experience.deleteMany({}),
      ContactMessage.deleteMany({}),
    ]);
  }

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await Admin.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'superadmin',
    });
  }

  const portfolioCount = await Portfolio.countDocuments();
  if (portfolioCount === 0) {
    await Portfolio.create(samplePortfolio);
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(sampleProjects);
  }

  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    await Skill.insertMany(sampleSkills);
  }

  const educationCount = await Education.countDocuments();
  if (educationCount === 0) {
    await Education.insertMany(sampleEducation);
  }

  const certCount = await Certification.countDocuments();
  if (certCount === 0) {
    await Certification.insertMany(sampleCertifications);
  }

  const expCount = await Experience.countDocuments();
  if (expCount === 0) {
    await Experience.insertMany(sampleExperiences);
  }

  const msgCount = await ContactMessage.countDocuments();
  if (msgCount === 0) {
    await ContactMessage.insertMany(sampleMessages);
  }
}
