export const PROFILE = {
  name: "Prayag Bhimani",
  role: "Senior Frontend & MERN Stack Developer",
  taglineRoles: [
    "Senior React Developer",
    "MERN Stack Engineer",
    "Next.js 15 Specialist",
    "UI Systems Craftsman",
  ],
  location: "Gujarat, India",
  email: "prayagbhimani79@gmail.com",
  phone: "+91 6353374682",
  experienceSummary: {
    frontendYears: 3.5,
    mernYears: 1.5,
  },
  socials: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/prayag-b-2b56001b7",
    leetcode: "https://leetcode.com/",
    email: "mailto:prayagbhimani79@gmail.com",
  },
  resumeUrl: "/resume.pdf",
} as const;

export type SkillCategory = "Frontend" | "Backend" | "Database" | "Tools";

export interface Skill {
  name: string;
  category: SkillCategory;
  level: number; // 0-100, used for progress + orbit visualizations
}

export const SKILLS: Skill[] = [
  { name: "JavaScript", category: "Frontend", level: 95 },
  { name: "TypeScript", category: "Frontend", level: 88 },
  { name: "React.js", category: "Frontend", level: 96 },
  { name: "Next.js 15", category: "Frontend", level: 90 },
  { name: "Redux Toolkit", category: "Frontend", level: 85 },
  { name: "React Query", category: "Frontend", level: 82 },
  { name: "Tailwind CSS", category: "Frontend", level: 94 },
  { name: "Material UI", category: "Frontend", level: 86 },
  { name: "Bootstrap", category: "Frontend", level: 80 },
  { name: "HTML5", category: "Frontend", level: 98 },
  { name: "CSS3", category: "Frontend", level: 96 },
  { name: "Node.js", category: "Backend", level: 82 },
  { name: "Express.js", category: "Backend", level: 80 },
  { name: "REST APIs", category: "Backend", level: 86 },
  { name: "JWT Authentication", category: "Backend", level: 78 },
  { name: "MongoDB", category: "Database", level: 80 },
  { name: "Git", category: "Tools", level: 92 },
  { name: "GitHub", category: "Tools", level: 92 },
  { name: "VS Code", category: "Tools", level: 95 },
  { name: "Vercel", category: "Tools", level: 88 },
  { name: "Netlify", category: "Tools", level: 84 },
];

export interface ExperienceEntry {
  company: string;
  location: string;
  role: string;
  duration: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Regenesys Education",
    location: "Remote — South Africa",
    role: "React.js Developer",
    duration: "Dec 2024 — Apr 2026",
    highlights: [
      "Built and maintained a Student Management System used across the institution",
      "Shipped an enterprise dashboard with reusable, accessible component patterns",
      "Owned performance optimization passes across critical rendering paths",
    ],
    stack: ["React", "Next.js", "Material UI", "Performance Optimization"],
  },
  {
    company: "Qtonz Infosoft",
    location: "Rajkot, India",
    role: "MERN Stack Developer",
    duration: "May 2024 — Dec 2024",
    highlights: [
      "Developed a CRM and admin panel end-to-end on the MERN stack",
      "Designed REST APIs and authentication flows with MongoDB and Express",
      "Collaborated directly with stakeholders to translate requirements into shipped features",
    ],
    stack: ["MongoDB", "Node.js", "Express.js", "React", "REST APIs"],
  },
  {
    company: "Bonzark Technologies",
    location: "Rajkot, India",
    role: "Junior Web Developer",
    duration: "Jul 2022 — May 2024",
    highlights: [
      "Built company websites and landing pages for a range of clients",
      "Focused on responsive, cross-device UI from first principles",
      "Formed the foundation of a frontend-first engineering discipline",
    ],
    stack: ["HTML", "CSS", "JavaScript", "React"],
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  tags: string[];
  category: "Full-Stack" | "Dashboard" | "Web";
}

export const PROJECTS: Project[] = [
  {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    description:
      "A full storefront experience covering catalog browsing, cart, and checkout flows built for speed and clarity.",
    longDescription:
      "A full-stack storefront built to feel instant: server-rendered product listings, optimistic cart updates, and a checkout flow with minimal friction. The backend exposes REST APIs for catalog, cart, and order state, backed by MongoDB.",
    features: [
      "Server-rendered catalog with filtering and search",
      "Optimistic cart state with instant UI feedback",
      "Order and checkout flow backed by REST APIs",
    ],
    tags: ["React", "Node.js", "MongoDB", "REST APIs"],
    category: "Full-Stack",
  },
  {
    id: "student-management-system",
    title: "Student Management System",
    description:
      "An enterprise-grade system for managing student records, built with reusable components and strict access patterns.",
    longDescription:
      "Built during my time at Regenesys Education, this system manages student records at institutional scale. The focus was reusability — a shared component library and consistent data patterns that let new views ship quickly without re-solving the same problems.",
    features: [
      "Reusable component library shared across every view",
      "Role-based access patterns for staff and administrators",
      "Built for Next.js performance from the ground up",
    ],
    tags: ["React", "Next.js", "Material UI"],
    category: "Dashboard",
  },
  {
    id: "crm-system",
    title: "CRM System",
    description:
      "A customer relationship platform with an admin panel, authentication, and real-time-feeling data views.",
    longDescription:
      "An end-to-end CRM built on the MERN stack at Qtonz Infosoft, covering lead tracking, an admin panel, and JWT-based authentication. Designed the REST API surface alongside the UI that consumes it.",
    features: [
      "JWT authentication and protected admin routes",
      "REST API designed and built alongside the UI",
      "Data views tuned to feel responsive without polling overhead",
    ],
    tags: ["MERN", "JWT", "Express.js"],
    category: "Dashboard",
  },
  {
    id: "enterprise-dashboard",
    title: "Enterprise Dashboard",
    description:
      "A performance-tuned analytics dashboard with reusable visualization components and role-based views.",
    longDescription:
      "An analytics dashboard where the brief was speed: every chart and table component was profiled and optimized so the dashboard stays responsive even as data volume grows.",
    features: [
      "Reusable visualization components across dashboards",
      "Profiled render paths for large data sets",
      "Role-based views for different stakeholder needs",
    ],
    tags: ["React", "Next.js", "Performance"],
    category: "Dashboard",
  },
  {
    id: "business-websites",
    title: "Business Websites & Landing Pages",
    description:
      "A collection of marketing sites and landing pages engineered for conversion and pixel-perfect responsiveness.",
    longDescription:
      "A body of work from earlier in my career at Bonzark Technologies — client marketing sites and landing pages where every breakpoint mattered and load time directly affected conversion.",
    features: [
      "Pixel-perfect responsive layouts across every breakpoint",
      "Hand-tuned for fast first paint and low bundle weight",
      "Built for a range of clients and industries",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "React"],
    category: "Web",
  },
];

export interface Service {
  title: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: Service[] = [
  {
    title: "Frontend Engineering",
    description:
      "Production React and Next.js applications — from architecture to pixel-level polish.",
    deliverables: ["Component architecture", "State management", "Performance tuning"],
  },
  {
    title: "MERN Full-Stack Builds",
    description:
      "End-to-end features across MongoDB, Express, React, and Node — API design included.",
    deliverables: ["REST API design", "Authentication (JWT)", "Database modeling"],
  },
  {
    title: "UI Systems & Design Implementation",
    description:
      "Turning designs into reusable, accessible component systems that scale across a product.",
    deliverables: ["Design-to-code", "Accessibility passes", "Reusable component libraries"],
  },
  {
    title: "Performance Optimization",
    description:
      "Auditing and fixing what makes an app feel slow — render paths, bundle size, load time.",
    deliverables: ["Lighthouse audits", "Bundle analysis", "Code splitting strategy"],
  },
];

export interface Achievement {
  label: string;
  value: number;
  suffix?: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { label: "Years of frontend experience", value: 3.5, suffix: "+" },
  { label: "Years of MERN experience", value: 1.5, suffix: "+" },
  { label: "Production projects shipped", value: 12, suffix: "+" },
  { label: "Companies worked with", value: 3 },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Prayag turns ambiguous requirements into clean, working UI faster than anyone else on the team. His components are the ones everyone else reuses.",
    name: "Engineering Lead",
    role: "Regenesys Education",
  },
  {
    quote:
      "He owned our CRM's frontend and API layer end-to-end and never needed hand-holding. Reliable, fast, and detail-oriented.",
    name: "Project Manager",
    role: "Qtonz Infosoft",
  },
  {
    quote:
      "Every landing page he built converted better than the last. He treats performance as a feature, not an afterthought.",
    name: "Team Lead",
    role: "Bonzark Technologies",
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Mainly React and Next.js frontends, and full MERN-stack builds where I own both the UI and the API layer. Dashboards, CRMs, and marketing sites are all in my regular range.",
  },
  {
    question: "Are you open to full-time roles or freelance work?",
    answer:
      "Both. I'm currently open to new opportunities — reach out via the contact form and we can figure out what fits.",
  },
  {
    question: "Do you work with existing design systems?",
    answer:
      "Yes. I'm comfortable implementing an existing design system exactly as specified, or building one from scratch when there isn't one yet.",
  },
  {
    question: "How do you approach performance?",
    answer:
      "As a requirement, not a nice-to-have. That means auditing bundle size, lazy loading what shouldn't ship on first paint, and profiling render paths before they become a problem.",
  },
];

export const TECH_MARQUEE = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Redux Toolkit",
  "Tailwind CSS",
  "Material UI",
  "Git",
  "REST APIs",
] as const;
