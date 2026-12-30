export const SITE_CONFIG = {
  name: "Priya Kumari Patel",
  shortName: "Priya Patel",
  tagline: "Creating Tomorrow, One Line at a Time.",
  location: "Bhopal, Madhya Pradesh, India",
  phone: "9129836393",
  institution: "Technocrats Institute of Technology & Science, Bhopal",
  degree: "Bachelor of Technology in Computer Science",
  yearLabel: "2023–2027 · CGPA: 8.0/10",
  profileImage: "/priya.jpg",
  // Optional: place your permanent PDF inside public/ and set resumeUrl: "/Priya_Kumari_Patel_Resume.pdf"
  resumeUrl: "",
  socials: {
    github: "https://github.com/Priya-P350",
    linkedin: "https://www.linkedin.com/in/priya-kumari-patel-a2a1272a4",
    email: "priyapatel36306@gmail.com",
  },
  // Optional: Formspree endpoint for direct inbox delivery
  formEndpoint: "",
};

export const HERO_ROLES = [
  "Full Stack Developer",
  "AI Enthusiast",
  "Java & DSA Problem Solver",
];

export const ABOUT_STATS = [
  {
    value: 500,
    suffix: "+",
    label: "CodeChef Problems Solved",
    detail: "Earned the CodeChef Silver Badge through consistent problem solving",
    icon: "code",
  },
  {
    value: 300,
    suffix: "+",
    label: "LeetCode Problems Solved",
    detail: "Data structures, algorithms & interview-ready patterns",
    icon: "terminal",
  },
  {
    label: "Certifications & Cloud",
    customValue: "4+ Certs",
    detail: "Microsoft Azure AZ-900, ServiceNow CIS-DF, SAP & AMD",
    icon: "trophy",
  },
  {
    label: "International Leadership",
    customValue: "Global",
    detail: "5–6 Nepal & Sri Lanka exchanges + 50+ district initiatives",
    icon: "globe",
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Programming",
    icon: "code",
    skills: ["Java (Core)", "JavaScript", "C (Basic)", "C++", "Python"],
  },
  {
    title: "Frontend",
    icon: "layout",
    skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    icon: "server",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Socket.IO"],
  },
  {
    title: "Database & Core CS",
    icon: "database",
    skills: [
      "MongoDB",
      "SQL",
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: "cpu",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Vite", "Linux", "AI/LLM Integration"],
  },
  {
    title: "Soft Skills & Languages",
    icon: "sparkles",
    skills: [
      "Consistent",
      "Time Management",
      "Problem Solving",
      "Adaptability",
      "Documentation",
      "Event Coordination",
      "Team Collaboration",
      "German (Basics)",
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "honeynet",
    number: "01",
    featured: true,
    title: "AI-Driven Deception Honeynet for Smart Homes",
    category: "Cybersecurity · AI · Network Security",
    description:
      "An AI-powered cybersecurity deception honeynet that captures, monitors, and analyzes malicious network traffic for threat detection. Simulates smart-home decoy devices to attract, observe, and log suspicious activities with real-time security insights.",
    highlights: [
      "Implemented AI-driven techniques to identify suspicious activities and improve real-time attack detection",
      "Designed a monitoring system to generate attack logs, attack-path demonstrations, and security insights",
      "Combined smart-home decoy simulation with live event visualization for better network protection",
    ],
    tech: ["Python", "Machine Learning", "Network Security", "AI", "Linux", "React", "Node.js", "MongoDB", "Socket.IO"],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "farming-ai",
    number: "02",
    title: "Farming AI",
    category: "AI Application · Full Stack",
    description:
      "An AI-powered platform that enables farmers to ask agriculture-related questions and receive intelligent recommendations for informed decision-making.",
    highlights: [
      "Built an easy-to-use interface for posting agricultural queries and accessing tailored guidance",
      "Full-stack query flow connecting React frontend with Node.js/Express APIs and MongoDB",
      "Integrated an AI API to deliver contextual, practical farming recommendations",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "AI API"],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "interview-ai",
    number: "03",
    title: "Offline AI Interview Preparation System",
    category: "Local LLM · Full Stack",
    description:
      "An offline AI-based interview platform that analyzes resumes and job descriptions to generate relevant interview questions and conduct intelligent interview sessions using a locally running LLM.",
    highlights: [
      "Resume & job description analysis for targeted questions",
      "Privacy-first interview sessions powered by a local LLaMA model",
      "Persistent full-stack workflow built without cloud dependencies",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "LLaMA"],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "event-management",
    number: "04",
    title: "Event Management System",
    category: "Full Stack · Payments · Automation",
    description:
      "A full-stack event management platform that allows users to manage events, registrations and event-related activities. Includes backend APIs, database integration, email notifications and payment integration.",
    highlights: [
      "Event creation, registrations and activity management workflows",
      "Automated email notifications powered by Nodemailer",
      "Integrated Razorpay payment flow with REST APIs & MongoDB",
    ],
    tech: ["JavaScript", "React", "Node.js", "MongoDB", "Nodemailer", "Razorpay"],
    githubUrl: "https://github.com/Priya-P350/Event-Management",
    liveUrl: "",
  },
  {
    id: "fairmatch",
    number: "05",
    title: "FairMatch – AI-Based Resume & Job Matching",
    category: "Machine Learning · KNN",
    description:
      "An intelligent recruitment platform designed to match candidate resumes with job descriptions using advanced K-Nearest Neighbors (KNN) techniques and AI-assisted analysis, focusing on relevant skills and fair candidate evaluation.",
    highlights: [
      "Skill-focused similarity matching with K-Nearest Neighbors (KNN)",
      "AI-assisted analysis aimed at fair candidate evaluation",
      "Structured comparison between resumes and job requirements",
    ],
    tech: ["AI", "Machine Learning", "KNN", "React", "Python/Backend"],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "vendora",
    number: "06",
    title: "Vendora",
    category: "SAP Hackathon Project",
    description:
      "Built as part of the SAP Hackathon, translating a real-world problem statement into a collaborative software solution under hackathon constraints.",
    highlights: [
      "Designed and developed during the SAP Hackathon",
      "Focused on collaborative team execution and rapid prototyping",
    ],
    tech: ["SAP Hackathon"],
    githubUrl: "",
    liveUrl: "",
  },
];

export const LEADERSHIP_DATA = {
  organization: "Rotaract Club of TIT & Science, Bhopal",
  district: "RID 3040",
  recognition: "Most Active Member / Most Active Performer of the Year 2025–26",
  roles: [
    {
      title: "International Service Director",
      period: "2025–2026",
      focus: "Led international collaborations and partnerships with global Rotaract clubs, strengthening cross-cultural engagement and networking.",
    },
    {
      title: "Joint Vocational Service Director",
      period: "2024–2025",
      focus: "Coordinated joint events, service initiatives, and professional development programs for club members.",
    },
  ],
  responsibilities: [
    "Led international collaborations and partnerships with global Rotaract clubs, including 5–6 exchanges with Nepal and Sri Lanka.",
    "Facilitated 50+ Rotary district-level exchanges across Gujarat, Coimbatore, Delhi and Mumbai.",
    "Worked on Twin Club and Sister Club collaborations and cross-cultural initiatives.",
    "Coordinated joint events, service initiatives, and professional development programs.",
    "Demonstrated leadership, stakeholder management, event coordination, and team collaboration.",
    "Received the “Most Active Member / Most Active Performer of the Year 2025–26” award.",
  ],
  initiatives: [
    {
      title: "Project Anugyaan",
      tag: "Education Initiative",
      description:
        "An educational service initiative supporting underprivileged children through mentorship, learning resources, and sustained community engagement.",
    },
    {
      title: "Harshni Welfare Centre Christmas Donation",
      tag: "Community Care",
      description:
        "Organized a thoughtful donation drive bringing seasonal essentials, warmth, and joy to residents at Harshni Welfare Centre.",
    },
  ],
};

export const ACHIEVEMENTS = [
  {
    period: "Featured National Event",
    title: "TIC Hackathon 2026 – Leadership & Coordination",
    category: "Leadership & Hackathon",
    description:
      "Technocrats Innovation Challenge 2K26 — a 36-hour national hackathon (3–5 April 2026) bringing together 500+ innovators with prizes worth ₹1,00,000+.",
    featured: true,
    badge: "36-Hr National Hackathon",
  },
  {
    period: "2025–26",
    title: "Most Active Member Award",
    category: "Rotaract Recognition",
    description:
      "Awarded Most Active Member / Most Active Performer of the Year 2025–26 at Rotaract Club of TIT & Science, Bhopal (RID 3040).",
    featured: false,
    badge: "Leadership Award",
  },
  {
    period: "Competitive Programming",
    title: "CodeChef Silver Badge & 500+ Problems",
    category: "Problem Solving",
    description:
      "Earned the CodeChef Silver Badge while building strong algorithmic intuition across 500+ solved problems.",
    featured: false,
    badge: "Silver Badge",
  },
  {
    period: "DSA Mastery",
    title: "LeetCode – 300+ DSA Problems Solved",
    category: "Problem Solving",
    description:
      "Practiced core data structures, dynamic programming, graphs, trees, and interview-level patterns across 300+ LeetCode challenges.",
    featured: false,
    badge: "300+ Solved",
  },
  {
    period: "National Hackathon",
    title: "TSM Hackathon – Semifinalist",
    category: "Hackathon",
    description:
      "Selected as a Semifinalist at the TSM Hackathon hosted by Thiagarajar School of Management (TSM), Madurai.",
    featured: false,
    badge: "Semifinalist",
  },
  {
    period: "Hackathon Build",
    title: "SAP Hackathon – Vendora Project",
    category: "Hackathon",
    description:
      "Collaborated under hackathon constraints to design and develop Vendora, translating a practical business workflow into working software.",
    featured: false,
    badge: "Vendora",
  },
  {
    period: "December 2025",
    title: "Mindsprint Hackathon – Top 50 Teams",
    category: "Hackathon",
    description:
      "Secured a place in the Top 50 teams out of approximately 400 competing teams at the Mindsprint Hackathon in December 2025.",
    featured: false,
    badge: "Top 50 / ~400",
  },
  {
    period: "Academic Contribution",
    title: "College Journal – Research Paper Contribution",
    category: "Research",
    description:
      "Contributed a research paper to the college journal, connecting engineering concepts with structured technical inquiry.",
    featured: false,
    badge: "Research",
  },
];

export const EDUCATION_TIMELINE = [
  {
    period: "2023–2027 · CGPA: 8.0/10",
    title: "Bachelor of Technology in Computer Science",
    institution: "Technocrats Institute of Technology & Science, Bhopal",
    location: "Bhopal, Madhya Pradesh, India",
    highlights: [
      "Strong foundation in Full Stack Development, Artificial Intelligence, and Data Structures & Algorithms.",
      "Active builder across cybersecurity deception, Farming AI, offline LLM tools, and full-stack web apps.",
      "Rotaract student leader (RID 3040) and national hackathon coordinator.",
    ],
  },
  {
    period: "CBSE · 78.2%",
    title: "Higher Secondary (Class XII)",
    institution: "Kendriya Vidyalaya No. 2, Rewa",
    location: "Rewa, Madhya Pradesh, India",
    highlights: [
      "Completed senior secondary education under the CBSE board with 78.2% aggregate.",
    ],
  },
  {
    period: "CBSE · 85.6%",
    title: "High School (Class X)",
    institution: "Kendriya Vidyalaya New Cantt, Allahabad",
    location: "Prayagraj, Uttar Pradesh, India",
    highlights: [
      "Completed secondary education under the CBSE board with 85.6% aggregate.",
    ],
  },
];

export const RESEARCH_INTERESTS = [
  {
    title: "Artificial Intelligence",
    description:
      "Designing practical AI-powered workflows, local LLM assistants, and intelligent user experiences grounded in real-world needs.",
    icon: "brain",
  },
  {
    title: "Cybersecurity",
    description:
      "Exploring deception technologies, smart-home honeynets, network monitoring, and proactive defense through behavioral analysis.",
    icon: "shield",
  },
  {
    title: "Full Stack Development",
    description:
      "Engineering resilient end-to-end systems with clean React interfaces, scalable Node.js/Express APIs, real-time sockets, and databases.",
    icon: "layers",
  },
  {
    title: "Machine Learning",
    description:
      "Applying similarity models like KNN, feature representation, and algorithmic evaluation to solve decision-support challenges.",
    icon: "network",
  },
  {
    title: "Intelligent Recruitment Systems",
    description:
      "Investigating skill-centric resume and job matching pipelines focused on relevance, transparency, and fair candidate evaluation.",
    icon: "scale",
  },
  {
    title: "Software Engineering",
    description:
      "Writing maintainable, well-structured, performance-conscious software built to collaborate cleanly across teams.",
    icon: "compass",
  },
];

export const CERTIFICATIONS = [
  {
    id: "cert-servicenow",
    title: "Certified Implementation Specialist – Data Foundations (CMDB & CSDM)",
    issuer: "ServiceNow",
    date: "Verified Credential",
    category: "Certification",
    credentialId: "",
    credentialUrl: "",
    note: "Validated foundational knowledge of ServiceNow Configuration Management Database (CMDB) and Common Service Data Model (CSDM).",
  },
  {
    id: "cert-azure",
    title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    date: "Verified Credential",
    category: "Certification",
    credentialId: "",
    credentialUrl: "",
    note: "Demonstrated core knowledge of cloud concepts, Azure services, security, privacy, compliance, and pricing.",
  },
  {
    id: "cert-sap",
    title: "SAP Certification",
    issuer: "SAP",
    date: "Completed",
    category: "Certification",
    credentialId: "",
    credentialUrl: "",
    note: "Completed SAP certification — you can edit this title anytime in portfolioData.js to include the specific module name or verification link.",
  },
  {
    id: "cert-amd",
    title: "AMD Certification",
    issuer: "AMD",
    date: "Completed",
    category: "Certification",
    credentialId: "",
    credentialUrl: "",
    note: "Completed AMD certification — update portfolioData.js anytime to add the specific badge title or credential URL.",
  },
];

// Structured Resume Data mirroring Priya Kumari Patel's uploaded resume
export const RESUME_DATA = {
  fullName: "PRIYA KUMARI PATEL",
  phone: "9129836393",
  email: "priyapatel36306@gmail.com",
  linkedin: "www.linkedin.com/in/priya-kumari-patel-a2a1272a4",
  linkedinUrl: "https://www.linkedin.com/in/priya-kumari-patel-a2a1272a4",
  github: "https://github.com/Priya-P350",
  summary:
    "Computer Science undergraduate with a strong foundation in Full Stack Development, Artificial Intelligence, and Data Structures & Algorithms. Passionate about developing scalable software solutions and continuously enhancing technical expertise.",
  education: [
    {
      school: "Technocrats Institute of Technology & Science, Bhopal",
      period: "2023–2027",
      detail: "Bachelor of Technology in Computer Science, CGPA: 8.0/10",
    },
    {
      school: "Kendriya Vidyalaya No. 2 Rewa",
      period: "CBSE",
      detail: "Higher Secondary (CBSE), 78.2%",
    },
    {
      school: "Kendriya Vidyalaya New Cantt Allahabad",
      period: "CBSE",
      detail: "High School (CBSE), 85.6%",
    },
  ],
  skills: [
    { label: "Frontend", value: "HTML, CSS, JavaScript, ReactJS, Tailwind CSS" },
    { label: "Backend", value: "NodeJS, ExpressJS" },
    { label: "Programming", value: "C (basic), Java (core)" },
    { label: "Soft Skills", value: "Consistent, Time management, Problem Solving, Adaptability" },
    { label: "Operations & Coordination", value: "Documentation, Event Coordination, Team Collaboration" },
    { label: "Languages", value: "German (Basics)" },
    { label: "Tools & Platforms", value: "Git, GitHub, VS Code, Postman, Figma" },
  ],
  projects: [
    {
      title: "AI-Based Honeynet System",
      summary:
        "Developed an AI-powered Honeynet system to capture, monitor, and analyze malicious network traffic for cybersecurity threat detection.",
      bullets: [
        "Implemented AI-driven techniques to identify suspicious activities and improve real-time attack detection and analysis.",
        "Designed a monitoring system to generate attack logs and security insights for better network protection.",
      ],
      stack: "Python, Machine Learning, Network Security, AI, Linux",
    },
    {
      title: "Farming AI",
      summary:
        "Developed an AI-powered platform that enables farmers to ask agriculture-related questions and receive intelligent recommendations.",
      bullets: [
        "Built an easy-to-use interface for posting queries and accessing farming guidance to support informed decision-making.",
      ],
      stack: "React.js, Node.js, Express.js, MongoDB, AI API",
    },
  ],
  leadership: {
    role: "International Service Director (2025–2026) & Joint Vocational Service Director (2024–2025)",
    org: "Rotaract Club of TIT & Science, Bhopal (RID 3040)",
    bullets: [
      "Led international collaborations and partnerships with global Rotaract clubs, strengthening cross-cultural engagement and networking.",
      "Coordinated joint events, service initiatives, and professional development programs for club members.",
      "Fostered professional, vocational, and cultural exchange opportunities through strategic collaborations and community-driven projects.",
      "Demonstrated leadership, stakeholder management, event coordination, and team collaboration skills through impactful club initiatives.",
    ],
  },
  certifications: [
    "Certified Implementation Specialist – Data Foundations (CMDB & CSDM) – ServiceNow",
    "Microsoft Certified: Azure Fundamentals (AZ-900) – Microsoft",
    "SAP Certification – SAP",
    "AMD Certification – AMD",
  ],
  achievements: [
    "Semifinalist – TSM Hackathon, Thiagarajar School of Management (TSM), Madurai.",
    "Top 50 out of ~400 teams – Mindsprint Hackathon (December 2025).",
    "Solved 300+ DSA problems on LeetCode.",
    "CodeChef Silver Badge (500+ problems solved).",
    "Most Active Member Award – Rotaract Club (2025–26).",
  ],
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Leadership", href: "#leadership" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
