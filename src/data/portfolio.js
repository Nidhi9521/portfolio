// ===== Portfolio Data — Nidhi Gokani =====

export const personalInfo = {
  name: "Nidhi Gokani",
  title: "Senior Full Stack Developer",
  email: "gokaninidhi9521@gmail.com",
  phone: "+91 7600096432",
  location: "Ahmedabad, Gujarat, India",
  linkedin: "https://www.linkedin.com/in/nidhi-gokani-07294a193/",
  resumeFile: "/Nidhi_Gokani_Resume.pdf",
};

export const heroData = {
  greeting: "Hello, I'm",
  tagline: "I build robust, enterprise-grade applications that scale. Specializing in high-performance backends and seamless cross-platform experiences.",
  badge: "Available for high-impact projects",
};

export const aboutData = {
  paragraphs: [
    "I'm a <strong>Senior Full Stack Developer</strong> with a 4+ year track record of turning complex business requirements into high-performance digital products. My expertise lies in architecting scalable backend systems and crafting fluid, intuitive user experiences that users love.",
    "Driven by a <strong>product-first mindset</strong>, I don't just write code; I build solutions. Whether it's integrating complex ERP systems like SAP, managing multi-cloud marketplaces with Microsoft & Google, or engineering custom plugin ecosystems for MedusaJS, I focus on delivering tangible business value through technical excellence.",
    "When I'm not architecting systems at <strong>The Special Character</strong>, I'm usually exploring new patterns in distributed systems, contributing to open-source plugins, or mentoring the next generation of developers to build cleaner, more maintainable software.",
  ],
  stats: [
    { number: "4+", label: "Years Experience", icon: "💼" },
    { number: "8+", label: "Projects Delivered", icon: "🚀" },
    { number: "3", label: "NPM Plugins Published", icon: "📦" },
    { number: "2", label: "Companies Worked", icon: "🏢" },
  ],
  info: [
    { icon: "📍", label: "Location", value: "Ahmedabad, India" },
    { icon: "💼", label: "Experience", value: "4+ Years" },
    { icon: "🎓", label: "Degree", value: "B.E. in CS" },
    { icon: "🌐", label: "Languages", value: "English, Hindi, Gujarati" },
  ],
};

export const skills = [
  { name: "Node.js", category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "TypeScript", category: "Language", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", category: "Language", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Flutter", category: "Mobile", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
  { name: "Dart", category: "Language", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },
  { name: "PostgreSQL", category: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "MongoDB", category: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "MySQL", category: "Database", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Firebase", category: "Cloud", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "Git", category: "Tools", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "MedusaJS", category: "Framework", icon: "https://s3.us-east-1.amazonaws.com/medusajs.cloud-control-use1-20241212070827367900000001/cloud-assets/logo_high_res.jpg" },
];

export const experience = [
  {
    role: "Senior Software Engineer",
    company: "The Special Character (TSC)",
    location: "Ahmedabad",
    date: "Nov 2024 — Present",
    description: [
      "Lead development and optimization of high-performance e-commerce applications using Node.js, Flutter, React, and MedusaJS",
      "Architect scalable solutions and build robust RESTful APIs with advanced data validation techniques",
      "Develop and publish reusable NPM plugins for MedusaJS ecosystem (authentication, AMC, quotes)",
      "Mentor junior engineers, conduct code reviews, and drive best practices across the team",
      "Collaborate with product managers and designers to translate complex requirements into efficient features",
    ],
  },
  {
    role: "Software Engineer",
    company: "Radixweb",
    location: "Ahmedabad",
    date: "Feb 2022 — Oct 2024",
    description: [
      "Progressed from Associate Software Engineer to Software Engineer through consistent performance",
      "Designed and implemented RESTful APIs using Node.js, enabling seamless data integration for front-end applications",
      "Crafted innovative database solutions that enhanced query efficiency and optimized system performance",
      "Led small project teams and mentored junior developers on best practices",
      "Collaborated with designers and product managers to convert requirements into user-friendly features",
    ],
  },
];

export const projects = [
  {
    title: "Redington CloudQuarks 2.0",
    role: "Backend Developer",
    domain: "Cloud Marketplace",
    tech: ["Node.js", "TypeScript", "Express.js", "PostgreSQL", "Nx Monorepo", "AWS", "Docker"],
    description: "A multi-cloud B2B/B2C eCommerce marketplace platform for Redington Gulf FZE, enabling businesses to browse, purchase, and manage cloud services from Microsoft Azure, Google Workspace, Google Cloud, and AWS. Built backend microservices handling company onboarding, multi-vendor tenant management, Microsoft Partner Center integration, SAP credit limit sync, DocuSign workflows, and BullMQ-based job processing across multiple regions.",
    icon: "☁️",
    link: null,
  },
  {
    title: "Vendelligent",
    role: "Full-Stack Lead",
    domain: "B2B Marketplace",
    tech: ["Medusa.js", "Node.js", "TypeScript", "PostgreSQL", "Flutter", "Stripe", "Docker"],
    description: "Architected a high-scale multi-vendor marketplace featuring a highly customized Medusa.js core. Led the development of a complex vendor orchestration system, a responsive Next.js storefront, and a high-performance Flutter app integrating real-time 3D product previews and localized Stripe payment flows.",
    icon: "🛒",
    link: null,
  },
  {
    title: "TreadCommand",
    role: "Core Developer",
    domain: "On-Demand Logistics",
    tech: ["Medusa.js", "Node.js", "TypeScript", "PostgreSQL", "Nylas", "Twilio", "Routific"],
    description: "Built the 'Uber for tire services' — a complex logistics engine that manages real-time technician dispatching, automated route optimization via Routific, and seamless calendar synchronization using Nylas. Engineered a custom geo-fencing system for dynamic service pricing based on technician proximity.",
    icon: "🚗",
    link: "https://app.treadcommand.com/",
  },
  {
    title: "Vessel-Reporting",
    role: "Backend Developer",
    domain: "Shipping",
    tech: ["Node.js", "Fastify", "PostgreSQL", "AWS", "Docker", "ReactJS"],
    description: "An integrated reporting system for the shipping industry that streamlines daily workflows, validates data on board vessels, reduces manual effort, and enables seamless data sharing across the supply chain for financial and sustainability goals.",
    icon: "🚢",
    link: "https://zeronorth.com/",
  },
  {
    title: "Form Depot",
    role: "Full-Stack Developer",
    domain: "Form Management",
    tech: ["Flutter", "Node.js", "Express", "MySQL", "Sequelize"],
    description: "A desktop application for streamlined form creation, storage, and team sharing via intranet. Features auto-filling, backup/restore, CSV import, and a subscription model for monetizing advanced features.",
    icon: "📝",
    link: "https://formdepot.app/",
  },
  {
    title: "Travelsy",
    role: "Full-Stack Developer",
    domain: "TravelTech",
    tech: ["Flutter", "Firebase", "Node.js", "MongoDB"],
    description: "Developing a seamless travel ecosystem that bridges the gap between travelers and local guides. Implemented real-time booking engines, interactive tour mapping, and a secure payment gateway, focusing on offline-first capabilities for remote travel locations.",
    icon: "✈️",
    link: null,
  },
];

export const plugins = [
  {
    name: "MedusaJS Authentication Plugin",
    package: "@tsc_tech/medusa-plugin-auth-passkey",
    date: "Feb 2025",
    description: "Architected dual authentication flow supporting OTP-based registration and WebAuthn passkey login. Integrated @simplewebauthn/server libraries for secure passkey generation, validation, and storage with environment-based configuration.",
    link: "https://www.npmjs.com/package/@tsc_tech/medusa-plugin-auth-passkey",
  },
  {
    name: "MedusaJS Plugin — AMC",
    package: "@tsc_tech/medusa-plugin-amc",
    date: "Feb 2025",
    description: "Custom MedusaJS plugin to manage Annual Maintenance Contract workflows for e-commerce platforms. Features configurable AMC durations, auto-expiry, and contract metadata linked to orders and products.",
    link: "https://www.npmjs.com/package/@tsc_tech/medusa-plugin-amc",
  },
  {
    name: "MedusaJS Plugin — Quotes",
    package: "@tsc_tech/medusa-plugin-quotes",
    date: "Mar 2025",
    description: "A quote-request workflow plugin supporting the complete lifecycle from request to acceptance/rejection. Features discount calculations, tax handling, status transitions, and seamless integration with Medusa's admin UI.",
    link: "https://www.npmjs.com/package/@tsc_tech/medusa-plugin-quotes",
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science",
    school: "B. H. Gardi College of Engineering & Technology",
    date: "Jun 2019 — May 2022",
    gpa: "8.88 CGPA",
    icon: "🎓",
  },
  {
    degree: "Diploma",
    field: "Computer Engineering",
    school: "Government Polytechnic, Jamnagar",
    date: "Jun 2016 — May 2019",
    gpa: "9.24 CGPA",
    icon: "📚",
  },
];

export const awards = [
  {
    title: "ASME Efx Hackathon",
    date: "Aug 2019",
    badge: "Runner-up",
    icon: "🏆",
  },
  {
    title: "TechnoGeekz — TechBugs",
    date: "Sep 2021",
    badge: "Runner-up",
    icon: "🥈",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Plugins", href: "#plugins" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
