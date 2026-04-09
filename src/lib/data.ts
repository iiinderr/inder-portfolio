import type { Project, SkillCategory, SocialLink } from "./types";
import project1Img from "@/assets/project1.jpg";
import project2Img from "@/assets/project2.jpg";
import { withBase } from "./site";

/* ── Personal Info ── */
export const personalInfo = {
  name: "Inder Pal Singh",
  title: "Python Developer",
  tagline: "Building scalable backend systems using Python, SQL, and data-driven solutions.",
  email: "gaggisingh5678@gmail.com",
  resumeUrl: withBase("/resume.pdf"),
  profileImage: withBase("/assets/images/profile.png"),
  yearsOfExperience: 1,
  bio: "MCA graduate with hands-on experience in Python, SQL, and data analysis. Skilled in building data-driven applications, handling large datasets, and creating efficient backend workflows. Experience with Excel and SAP for real-world data operations. Currently focused on backend development, APIs, and scalable systems.",
  education: "MCA — Lovely Professional University (2023–2025) · BCA — MG DAV College, Bathinda (2017–2021)",
  certifications: ["MCA", "BCA"],
};

/* ── Social Links ── */
export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/iiinderr", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/iiinderr", icon: "linkedin" },
  { name: "Email", url: "mailto:gaggisingh5678@gmail.com", icon: "mail" },
];

/* ── Projects ── */
export const projects: Project[] = [
  {
    id: "1",
    title: "Personal Data Vault",
    description: "A secure REST API for storing encrypted notes, documents, and credential hints. Features AES-128 field-level encryption, JWT authentication with RBAC, and an audit logging engine capturing user actions, timestamps, and IP metadata. Designed for production readiness with a modular codebase and scalable schema.",
    techStack: ["Python", "FastAPI", "SQLAlchemy", "AES", "JWT"],
    liveUrl: "#",
    githubUrl: "https://github.com/iiinderr/personal-data-vault",
    image: project1Img,
  },
  {
    id: "2",
    title: "PulseBoard — Real-Time Dashboard",
    description: "A real-time intelligence dashboard aggregating live data from 4 external APIs (weather, crypto, stock, news). Built with an in-memory caching layer, fallback logic for API failures, and a responsive browser dashboard with dynamic live-data refresh.",
    techStack: ["Python", "APIs", "JavaScript", "Bootstrap"],
    liveUrl: "#",
    githubUrl: "https://github.com/iiinderr/pulseboard",
    image: project2Img,
  },
];

/* ── Skills ── */
export const skillCategories: SkillCategory[] = [
  {
    name: "Programming & Backend",
    skills: [
      { name: "Python" },
      { name: "Django" },
      { name: "FastAPI" },
      { name: "REST APIs" },
    ],
  },
  {
    name: "Databases & Data",
    skills: [
      { name: "MySQL" },
      { name: "SQLAlchemy" },
      { name: "SQLite" },
      { name: "Pandas" },
      { name: "Excel" },
      { name: "Data Analysis" },
    ],
  },
  {
    name: "Tools & Platforms",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "SAP" },
    ],
  },
];

/* ── Nav Links ── */
export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
