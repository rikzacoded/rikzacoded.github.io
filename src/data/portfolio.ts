// All site content lives here. Edit this file to update text, links and projects.

export const site = {
  name: "Rikza Afaf",
  title: "Full-Stack Developer",
  url: "https://portfolio.lehrefishan.com",
  tagline:
    "Building modern web applications with React, Next.js and API integration, backed by professional software development experience..",
  openToWork: true,
  email: "rikzafaf@gmail.com",
  phone: "+92 305 8684301",
  location: "Islamabad, Pakistan",
  linkedin: "https://www.linkedin.com/in/rikzafaf/",
  github: "https://github.com/rikzacoded",
  // Put the resume PDF at public/Rikza-Afaf-Resume.pdf and set this to "/Rikza-Afaf-Resume.pdf".
  // While it is empty, the Download Resume button stays hidden.
  resumeUrl: "/Rikza-Afaf-Resume.pdf",
  // Free key from https://web3forms.com (enter rikzafaf@gmail.com there).
  // While it is empty, the contact form opens her email app instead.
  web3formsKey: "",
};

export const stats = [
  { value: "1", unit: "year", label: "Experience at NAYATEL" },
  { value: "3", unit: "", label: "Projects shipped" },
];

export const about = {
  heading: "Developing intuitive web apps and user-focused digital solutions.",
  paragraphs: [
    "I'm a software developer focused on building web applications that are clear, functional and easy to use. During my time at NAYATEL I built frontend modules for a production streaming platform, turned Figma designs into working interfaces, integrated REST APIs and created reusable components.",
    "I take on frontend and full-stack work: interface development, application features, API integration and database-driven features. I care about clean code, thoughtful design and practical problem-solving.",
  ],
};

export const capabilities = [
  {
    title: "Full-Stack Development",
    icon: "layers",
    text: "Frontend applications in React and Next.js, backed by Node.js and Express.js services and PostgreSQL databases.",
    tags: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL", "SQL", "REST APIs"],
  },
  {
    title: "Frontend Development",
    icon: "code",
    text: "Responsive, accessible interfaces built from Figma designs, with reusable components and smooth motion.",
    tags: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
  },
  {
    title: "API Integration & State",
    icon: "server",
    text: "Connecting interfaces to backend services, managing app state and handling async data fetching.",
    tags: ["Redux Toolkit", "RTK Query", "REST API integration", "Async data fetching", "Postman"],
  },
];

// Icon keys are mapped to logos in components/Skills.tsx
export const tools = [
  "React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS",
  "Tailwind CSS", "shadcn/ui", "Framer Motion", "Redux Toolkit", "Node.js", "Express.js",
  "PostgreSQL", "Postman", "Git", "GitHub", "Vercel", "Figma",
] as const;

export type Project = {
  title: string;
  subtitle?: string;
  context: string;
  years: string;
  tags: string[];
  description: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  // "contain" for logos (shown whole on white), default "cover" for screenshots
  imageFit?: "cover" | "contain";
  nda?: string;
  liveUrl?: string;
  codeUrl?: string;
};

export const projects: Project[] = [
  {
    title: "TVaaS",
    subtitle: "Video Streaming Administration Platform",
    context: "NAYATEL",
    years: "2024 to 2025",
    tags: ["Frontend Engineering", "Production App"],
    description:
      "An admin platform for running Live TV and Video on Demand operations: movie submissions, billing record search, VOD and Live TV content filtering, media navigation and content updates. I built six of its frontend modules from Figma designs, created reusable components and connected them to backend APIs with Redux Toolkit and RTK Query.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "RTK Query", "Shadcn UI", "Vercel"],
    image: "/projects/nayatel.webp",
    imageAlt: "NAYATEL logo",
    imageFit: "contain",
    nda: "Under NDA. Source code, screenshots and links are confidential.",
  },
  {
    title: "Singstruments",
    subtitle: "Music Talent & Audition Platform",
    context: "NAYATEL practice project",
    years: "2025",
    tags: ["Frontend Development", "UI Implementation"],
    description:
      "A music platform for discovering talent and applying for auditions as a vocalist or instrumentalist. I built the interface with an introductory splash screen, carousel sections and audition forms, using a purple visual theme and reusable shadcn/ui components.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vercel"],
    image: "/projects/singstruments.webp",
    imageAlt: "Singstruments home page with a guitarist on stage and audition buttons",
    liveUrl: "https://singstruments-weld.vercel.app/",
    codeUrl: "https://github.com/rikzacoded/singstruments",
  },
  {
    title: "Netflix Clone",
    subtitle: "Full-Stack Movie Discovery App",
    context: "Personal project",
    years: "2024 to 2025",
    tags: ["Full-Stack Development", "API Integration"],
    description:
      "A Netflix-inspired clone built to practise full-stack development. React components handle navigation, genre-based movie carousels and the FAQ section, with movie data fetched from the OMDb API. A Node.js and Express.js backend verifies sign-in credentials against user records stored in PostgreSQL, and there is a forgot-password flow.",
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "OMDb API", "JavaScript", "Framer Motion", "Postman", "Vercel"],
    image: "/projects/netflix-clone.webp",
    imageAlt: "Sign-in page of the Netflix Clone project",
    liveUrl: "https://netflix-9zm6.vercel.app/",
    codeUrl: "",
  },
];

export const experience = [
  {
    role: "Software Development Intern",
    company: "NAYATEL",
    location: "Islamabad",
    period: "Sep 2024 to Jun 2025",
    points: [
      "As a Software Development Intern at NAYATEL, I contributed to TVaaS (TV as a Service), a video streaming administration platform for Live TV and Video on Demand (VOD). Developed six frontend modules, translating Figma designs into functional interfaces with React.js, Next.js, TypeScript, and Tailwind CSS. Built reusable UI components, integrated backend APIs using Redux Toolkit and RTK Query, and refined interfaces through debugging & iteration. Collaborated with backend and UI/UX teams to deliver production-ready features for content operations and core platform workflows.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "RTK Query", "Vercel", "JavaScript"],
  },
];

export const education = [
  {
    degree: "BS Information Engineering Technology",
    school: "Foundation University Islamabad",
    period: "2021 to 2025",
    courses: [
      "Programming Fundamentals", "OOP", "Data Structures & Algorithms", "Web Engineering Technologies",
      "Database Systems", "Software Engineering", "Operating Systems", "Artificial Intelligence",
      "Machine Learning", "Data Science",
    ],
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
