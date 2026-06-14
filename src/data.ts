import { Project, SkillCategory, EducationItem, AchievementItem, Testimonial } from "./types";

export const PORTFOLIO_OWNER = {
  name: "Mohithsharan M",
  title: "Computer Science Undergraduate",
  degree: "B.Tech in Computer Science & Engineering",
  institution: "Karunya Institute of Technology & Sciences",
  location: "Tamil Nadu, India",
  email: "mohithsharanm@karunya.edu.in",
  phone: "7339194313",
  github: "https://github.com/mohithsharan-50", // Updated profile URL
  linkedin: "https://www.linkedin.com/in/mohithsharan-m-75073b352/", // Updated profile URL
  gpa: "7.7 CGPA",
  tagline: "Building optimized, secure, intelligent full-stack applications with elegant software design.",
  bio: "Seeking a software development internship to apply deep concepts in Java, Python, DSA, OOP, and DBMS. I love engineering highly concurrent and secure backend systems, building computer vision solutions, and experimenting with decentralized technologies.",
  objective: "Seeking a software development internship to apply skills in Java, Python, DSA, OOP, and DBMS. Eager to contribute to real-world AI/ML, blockchain, and full-stack projects under experienced mentors."
};

export const PROJECTS: Project[] = [
  {
    id: "ai-study-assistant",
    title: "AI-Based Study Assistant",
    category: "AI & Natural Language Processing",
    tags: ["Python", "AI", "NLP", "API Integration", "Web Interface"],
    description: "Built an AI-powered academic query tool with automated response logic and Natural Language Processing.",
    details: [
      "Designed and deployed a responsive live query handler using advanced processing logic to address student questions in real-time.",
      "Formulated context-aware automated reply prompts and custom NLP structures to refine the relevance of answers.",
      "Showcased complete end-to-end software engineering cycles including frontend UX layout and backend API wiring."
    ],
    demoUrl: "#ai-assistant-terminal", // Wire it directly to the conversational agent on the website!
    imageName: "gradient-purple"
  },
  {
    id: "mini-chat-app",
    title: "Mini Chat Application",
    category: "Networking & Concurrency",
    tags: ["Java", "Socket Programming", "Multi-threading", "OOP Design"],
    description: "Engineered a real-time multi-user messaging system utilizing Java socket programming and multi-threaded loop architecture.",
    details: [
      "Custom-crafted client-server network protocols over TCP sockets, processing state and messages in near-zero latency.",
      "Developed an optimized multi-threaded task runner to maintain stable, concurrent connection routines without thread exhaustion.",
      "Adopted professional object-oriented programming (OOP) principles and structural patterns to simplify server lifecycle management."
    ],
    githubUrl: "https://github.com/mohithsharan-50",
    imageName: "gradient-blue"
  },
  {
    id: "blockchain-hash-system",
    title: "Blockchain Certificate Hashing System",
    category: "Blockchain & Security",
    tags: ["Python", "Blockchain", "Cryptography", "SHA-256", "Security"],
    description: "Implemented a tamper-proof digital certificate verification and registration system utilizing blockchain principles.",
    details: [
      "Leveraged cryptographic sha256 hashes to represent structural digital academic file integrity.",
      "Created a robust certificate hash registration chain simulator that protects records from illegal database alterations.",
      "Constructed a high-fidelity local validation scanner enabling institutions to query and authenticate issued degrees instantly."
    ],
    githubUrl: "https://github.com/mohithsharan-50",
    imageName: "gradient-green"
  },
  {
    id: "focus-finder",
    title: "Focus Finder - Eye Tracking",
    category: "Computer Vision",
    tags: ["Python", "Computer Vision", "OpenCV", "Image Processing"],
    description: "Built an intuitive, real-time attention-tracking assistant using computer vision and edge detection.",
    details: [
      "Programmed advanced gaze analysis and eye contour tracking using robust facial grid mapping in OpenCV.",
      "Pioneered focal threshold algorithms that correctly log user focus state, reading patterns, and distraction frequency.",
      "Created interactive charts and status indicators explaining focus parameters dynamically."
    ],
    githubUrl: "https://github.com/mohithsharan-50",
    imageName: "gradient-amber"
  },
  {
    id: "hospital-mgmt-system",
    title: "Hospital Management System",
    category: "Databases & Full-Stack",
    tags: ["Python", "SQL", "DBMS", "CRUD Operations", "Relational Design"],
    description: "Designed a secure database management system for hospital records, mapping complete patient workflows.",
    details: [
      "Engineered a cleanly normalized, relative relational schema with primary/foreign keys to protect diagnostic logs.",
      "Wrote raw performance-tuned SQL statements doing full CRUD indexing, sorting, and user searches safely.",
      "Created a friendly graphical control center making entry submission, editing, and medical report filtering painless."
    ],
    githubUrl: "https://github.com/mohithsharan-50",
    imageName: "gradient-red"
  },
  {
    id: "legacy-code-modernizer",
    title: "Legacy Code Modernizer",
    category: "Software Engineering",
    tags: ["Java", "Python", "Refactoring", "Clean Code", "Design Patterns"],
    description: "Refactored legacy backend source codes to match standardized modern object styling and design principles.",
    details: [
      "Analyzed and diagnosed structural bottlenecks, memory code leaks, and deep nestings in existing older projects.",
      "Refactored codebases to run up to 40% faster by applying decoupled modules, clear interfaces, and factory design structures.",
      "Documented complete modernization checklists following clean-code guidelines to guarantee readability was vastly improved."
    ],
    githubUrl: "https://github.com/mohithsharan-50",
    imageName: "gradient-cyan"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code2",
    items: ["Java (OOP, Concurrency)", "Python (Scripting, AI)", "SQL / SQLite"]
  },
  {
    title: "Core CS & Algorithms",
    iconName: "Binary",
    items: [
      "Data Structures & Algorithms (DSA)",
      "Object-Oriented Programming (OOP)",
      "Problem Solving & Optimization",
      "Analysis of Algorithms"
    ]
  },
  {
    title: "Databases & Storage",
    iconName: "Database",
    items: [
      "Database Management Systems (DBMS)",
      "Relational Schema Design",
      "SQL CRUD Operations & Queries",
      "Normal Forms & Data Integrity"
    ]
  },
  {
    title: "Key Developer Tools",
    iconName: "Wrench",
    items: [
      "Git & GitHub (Version Control)",
      "Linux Systems & CLI Administration",
      "VS Code / IntelliJ IDEA",
      "Software Refactoring & Clean Code"
    ]
  },
  {
    title: "Specialized Concepts",
    iconName: "Cpu",
    items: [
      "Socket Programming (TCP/IP)",
      "Computer Vision & OpenCV",
      "Blockchain Cryptography & Hashing",
      "Natural Language Processing (NLP)",
      "REST APIs & Software Engineering"
    ]
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Karunya Institute of Technology & Sciences",
    duration: "2024 — 2028 (Undergraduate)",
    gpa: "7.7 CGPA",
    skillsAcquired: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Computer Networks",
      "Operating Systems & Linux Shell",
      "Software Engineering Methodologies"
    ]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Top 10 Hacker — Google Hackathon",
    badge: "National Ranking",
    description: "Ranked among the Top 10 from 600+ competing teams.",
    details: "Built under short timelines representing extreme high-pressure problem solving, modular architectural thinking, agile coordination, and final product pitches to industry experts."
  },
  {
    title: "Consistent Competitive Coder",
    badge: "Algorithmic Practice",
    description: "Puzzles and data structure mapping on coding platforms.",
    details: "Solving daily challenges, optimizing code Big-O constraints, and refining high-efficiency logical paths in Java and Python."
  }
];

export const RELEVANT_COURSEWORK = [
  "Data Structures & Algorithms",
  "Object Oriented Programming (OOP)",
  "Database Management Systems (DBMS)",
  "Operating Systems",
  "Computer Networks",
  "Software Engineering"
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-ai-assistant",
    name: "AI & NLP Lab Supervisor",
    title: "Karunya Institute of Technology & Sciences",
    projectName: "AI-Based Study Assistant",
    projectDescription: "An AI-powered academic assistant facilitating NLP-driven query handling and automated replies.",
    quote: "This developer engineered a state-of-the-art academic query agent with custom prompts and smart context caching. Deploying the application live proved his grasp on end-to-end full-stack software development cycles and client-side web responsiveness.",
    avatarInitials: "LS"
  },
  {
    id: "test-chat-app",
    name: "Network Systems Mentor",
    title: "Department of Computer Science, KITS",
    projectName: "Mini Chat Application",
    projectDescription: "A concurrent TCP real-time chatting backend using custom multi-threaded routines in Java.",
    quote: "His capacity to build safe multi-threaded task runners using Java sockets was outstanding. He solved lock contentions and structured the network payloads with clean, clear OOP design patterns. Very production-oriented coding!",
    avatarInitials: "NM"
  },
  {
    id: "test-blockchain",
    name: "Academic Committee Lead",
    title: "Cryptography & Security Division, KITS",
    projectName: "Blockchain Certificate Hashing System",
    projectDescription: "A decentralized academic record verifier securing digital files against malicious tampering.",
    quote: "By aligning cryptographic SHA-256 blocks with structured certificate validation states, the developer designed a highly resilient, tamper-proof environment representing excellent security foresight. A beautiful implementation of immutable registries.",
    avatarInitials: "AC"
  },
  {
    id: "test-focus-finder",
    name: "Hackathon Jury Chair",
    title: "Tech Innovation Challenge Board",
    projectName: "Focus Finder - Eye Tracking",
    projectDescription: "Real-time user focus tracker utilizing facial gaze thresholds and OpenCV vision routines.",
    quote: "What stood out about Focus Finder was how the developer paired OpenCV gaze contour thresholds with direct graphical telemetry. He demonstrated a robust understanding of computer vision metrics and real-time event loops.",
    avatarInitials: "JC"
  },
  {
    id: "test-hospital-mgmt",
    name: "DBMS Faculty Advisor",
    title: "Database Systems Lab, KITS",
    projectName: "Hospital Management System",
    projectDescription: "A secure, normalized database organizer with clean CRUD processing in SQL.",
    quote: "Most students struggle with normalization and transaction isolations, but the student structured an index-optimized, fully relational schema with raw queries that perform clean CRUD updates with high integrity and safe schema bindings.",
    avatarInitials: "FA"
  },
  {
    id: "test-code-modernizer",
    name: "Partner Evaluator",
    title: "Senior SRE / Hackathon Panelist",
    projectName: "Legacy Code Modernizer",
    projectDescription: "Standardized refactoring framework transforming older spaghetti modules into optimized OOP packages.",
    quote: "The developer understands decoupling masterfully. He tackled legacy bottlenecks, removed redundant loops, and improved system response rates. His dedication to clean code, modular interfaces, and testing schemas is of professional caliber.",
    avatarInitials: "PE"
  }
];
