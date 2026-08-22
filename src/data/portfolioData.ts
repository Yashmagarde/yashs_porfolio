export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string; icon?: string; badge?: string }[];
}

export interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  cgpa: string;
  twelfthPercentage: string;
  tenthPercentage: string;
  year: string;
}

export const PERSONAL_INFO = {
  name: "Yash Magarde",
  shortName: "YASH.",
  badge: "Computer Science Engineer • Developer • Creator",
  tagline: "Building digital experiences that are simple, useful, and memorable.",
  bio: "I'm Yash, a Computer Science Engineering student and developer passionate about building modern web applications, AI-powered products, and beautiful digital experiences.",
  detailedAbout: [
    "I am a Computer Science Engineering student with a deep passion for modern web technologies, AI engineering, and visual interaction design.",
    "My focus lies at the intersection of robust backend architectures and delightful frontend motion. I thrive on translating complex ideas into clean, intuitive, and performant digital products.",
    "Whether it's integrating generative AI APIs into career platforms or crafting high-performance user interfaces, I am constantly learning, refining my craft, and pushing visual boundaries."
  ],
  status: "Available for opportunities",
  email: "yashmagarde@gmail.com",
  location: "Bhopal, India",
  socials: {
    github: "https://github.com/yashmagarde",
    linkedin: "https://linkedin.com/in/yashmagarde",
    instagram: "https://instagram.com/yashmagarde",
  },
  stats: [
    { label: "CGPA", value: "7.06+", note: "SIT RGPV Bhopal" },
    { label: "Projects", value: "5+", note: "AI & Fullstack" },
    { label: "Technologies", value: "15+", note: "Languages & Frameworks" },
    { label: "Commitment", value: "100%", note: "Continuous Learning" }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming",
    description: "Core algorithms and language foundations",
    skills: [
      { name: "C++", badge: "Core" },
      { name: "JavaScript", badge: "ES6+" },
      { name: "TypeScript", badge: "Strict" },
    ],
  },
  {
    category: "Frontend",
    description: "Building responsive, animated web interfaces",
    skills: [
      { name: "HTML", badge: "Semantic" },
      { name: "CSS", badge: "Modern" },
      { name: "React", badge: "v18+" },
      { name: "Next.js", badge: "App Router" },
      { name: "Tailwind CSS", badge: "v4" },
    ],
  },
  {
    category: "Backend / Database",
    description: "API design, database modeling, and server runtime",
    skills: [
      { name: "Node.js", badge: "Runtime" },
      { name: "API Development", badge: "REST" },
      { name: "PostgreSQL", badge: "Relational" },
      { name: "Neon", badge: "Serverless Postgres" },
      { name: "Prisma", badge: "ORM" },
    ],
  },
  {
    category: "AI / Tools",
    description: "Generative AI APIs, version control, and deployment",
    skills: [
      { name: "Gemini API", badge: "Generative AI" },
      { name: "Git", badge: "VCS" },
      { name: "GitHub", badge: "CI/CD" },
      { name: "Vercel", badge: "Deployment" },
      { name: "Figma", badge: "UI Design" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "sensai",
    title: "SENSAI — AI Career Coach",
    subtitle: "AI Career Coach",
    description:
      "An AI-powered career platform that helps professionals understand job-market trends, discover relevant skills, build resumes, prepare for interviews, and make better career decisions.",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Prisma",
      "NeonDB",
      "Clerk",
      "Inngest",
      "Gemini API",
      "Vercel",
    ],
    liveUrl: "https://sensai-demo.vercel.app",
    githubUrl: "https://github.com/yashmagarde/sensai-ai-career-coach",
    image: "/projects/sensai.jpg",
    featured: true,
  },
  {
    id: "ai-quiz-generator",
    title: "AI Quiz Generator",
    subtitle: "Smart Knowledge Assessor",
    description:
      "An automated quiz engine that transforms raw text and topics into interactive assessments, real-time accuracy scoring, and dynamic difficulty scaling.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Gemini API", "TypeScript"],
    liveUrl: "https://ai-quiz-gen.vercel.app",
    githubUrl: "https://github.com/yashmagarde/ai-quiz-generator",
    image: "/projects/quiz.jpg",
    featured: false,
  },
  {
    id: "emotion-music",
    title: "Emotion-Based Music Recommendation",
    subtitle: "Contextual Audio Engine",
    description:
      "An intelligent music recommendation engine that maps user emotion states to personalized playlists, dynamic visualizers, and ambient soundscapes.",
    technologies: ["React", "Node.js", "Tailwind CSS", "Web Audio API", "Express"],
    liveUrl: "https://emotion-music.vercel.app",
    githubUrl: "https://github.com/yashmagarde/emotion-music-recommendation",
    image: "/projects/emotion_music.jpg",
    featured: false,
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio",
    subtitle: "Creative Developer Showcase",
    description:
      "A modern, ultra-minimal portfolio website engineered with Next.js App Router, Framer Motion, Tailwind CSS, and subtle micro-interactions.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://yashmagarde.com",
    githubUrl: "https://github.com/yashmagarde/portfolio",
    image: "/projects/sensai.jpg",
    featured: false,
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2026",
    title: "Web Development & AI Projects",
    subtitle: "Advanced Fullstack & Motion Design",
    description:
      "Focussed on constructing high-performance Next.js applications, custom micro-interactions, LLM integrations, and robust database architectures.",
    tags: ["Next.js", "Generative AI", "Framer Motion", "TypeScript"],
  },
  {
    year: "2025",
    title: "Major Project — SENSAI AI Career Coach",
    subtitle: "End-to-End Product Architecture",
    description:
      "Designed and built SENSAI, leveraging Gemini API, NeonDB, Prisma ORM, Clerk authentication, and background event queues for automated career counseling.",
    tags: ["SENSAI", "Gemini API", "Prisma", "NeonDB", "Clerk"],
  },
  {
    year: "2024",
    title: "Started Web Development & Programming Journey",
    subtitle: "Foundations & Core Algorithms",
    description:
      "Mastered C++ data structures and algorithms while building responsive user interfaces, exploring modern JavaScript, and mastering component-driven design.",
    tags: ["C++", "JavaScript", "HTML/CSS", "Git"],
  },
];

export const EDUCATION_DATA: Education = {
  degree: "B.Tech — Computer Science Engineering",
  institution: "School of Information Technology",
  location: "RGPV, Bhopal",
  cgpa: "7.06",
  twelfthPercentage: "93.6%",
  tenthPercentage: "91.6%",
  year: "2022 — 2026",
};

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Web Development",
    description:
      "Building high-performance, scalable, and visually polished full-stack web applications using Next.js, React, and modern TypeScript.",
    iconName: "Code2",
  },
  {
    id: "ai-apps",
    title: "AI Applications",
    description:
      "Integrating cutting-edge LLMs, generative APIs, and intelligent workflows into production-grade user experiences.",
    iconName: "Sparkles",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Crafting pixel-perfect, accessible, and highly responsive web components with clean visual hierarchy and semantic HTML.",
    iconName: "Layout",
  },
  {
    id: "creative-dev",
    title: "UI/UX & Creative Development",
    description:
      "Designing silky smooth animations, fluid micro-interactions, and refined layouts inspired by industry leaders like Framer & Vercel.",
    iconName: "Palette",
  },
];
