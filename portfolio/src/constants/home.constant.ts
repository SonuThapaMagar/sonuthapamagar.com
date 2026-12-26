import MovieImg from "../../assets/Movie recommendation system.png";
import AslImg from "../../assets/asl.jpg";
import PortfolioImg from "../../assets/portfolio.png";
import deerImg from "../../assets/deer.jpg";
import hacksImg from "../../assets/hacks.jpg";
import kusomImg from "../../assets/kusom.jpg";
import techImg from "../../assets/tech.jpg";
import codeedLogo from "../../assets/codeed-logo.png";
import ubaLogo from "../../assets/uba-logo.png";

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/sonu-thapa-magar-b281b8275/";
export const GITHUB_URL = "https://github.com/SonuThapaMagar";

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
  label: string;
}

export interface Job {
  label: string;
  role: string;
  company: string;
  url: string;
  logo: string;
  dates: string;
  points: string[];
}

export interface SkillItem {
  name: string;
  icon: string;
  whiteBg?: boolean;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export interface Achievement {
  event: string;
  title: string;
  award: string;
  description: string;
  year: string;
  image: string;
}

export const projects: Project[] = [
  {
    title: "WatchNext",
    category: "Full stack recommendation system",
    description:
      "A movie recommendation platform using content-based filtering and TF-IDF to help users discover movies tailored to their interests.",
    image: MovieImg,
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    link: "https://movie-recommendation-system-topaz.vercel.app/",
    label: "Live demo",
  },
  {
    title: "ASL Classification",
    category: "Computer vision",
    description:
      "A computer vision project combining hand detection and deep learning models to recognize American Sign Language alphabet gestures.",
    image: AslImg,
    tech: ["Python", "PyTorch", "YOLO", "OpenCV"],
    link: "https://github.com/SonuThapaMagar/asl-classification",
    label: "GitHub",
  },
  {
    title: "Portfolio RAG Assistant",
    category: "Generative AI",
    description:
      "A retrieval-augmented chatbot that helps visitors explore my background, engineering skills, and projects through a knowledge-based assistant.",
    image: PortfolioImg,
    tech: ["React", "TypeScript", "Gemini", "Pinecone"],
    link: "https://www.sonutmagar.com.np/",
    label: "Explore portfolio",
  },
];

export const jobs: Job[] = [
  {
    label: "Professional Experience",
    role: "Frontend Developer",
    company: "Codeed Incorporated",
    url: "https://codeedinc.com/",
    logo: codeedLogo,
    dates: "Aug 2025 — Jun 2026",
    points: [
      "Developed responsive interfaces, dashboards, forms, and listing pages using React and TypeScript.",
      "Integrated APIs and managed application state using TanStack Query and Zustand.",
      "Translated Figma designs into reusable UI components and collaborated with the team through Agile sprints.",
      "Participated in debugging, code reviews, and UI performance improvements.",
    ],
  },
  {
    label: "Early Career Experience",
    role: "Full Stack Intern",
    company: "UBA Solutions",
    url: "https://uba-solutions.com/",
    logo: ubaLogo,
    dates: "Apr 2025 — Jun 2025",
    points: [
      "Contributed to a font exploration platform with interactive typography controls.",
      "Integrated the Google Fonts API and organized font data for application use.",
      "Assisted with frontend and backend integration, testing, debugging, and feature development.",
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    title: "Frontend engineering",
    items: [
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Redux Toolkit", icon: "redux" },
    ],
  },
  {
    title: "Backend and data",
    items: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Git", icon: "git" },
      { name: "Docker", icon: "docker" },
    ],
  },
  {
    title: "AI and machine learning",
    items: [
      { name: "NumPy", icon: "numpy" },
      { name: "Pandas", icon: "pandas", whiteBg: true },
      { name: "Scikit-learn", icon: "scikit-learn", whiteBg: true },
      { name: "PyTorch", icon: "pytorch" },
      { name: "OpenCV", icon: "opencv", whiteBg: true },
      { name: "Pinecone", icon: "pinecone", whiteBg: true },
    ],
  },
];

export const education = {
  years: "2022 — 2026",
  degree: "Bachelor of Information and Communication Technology",
  college: "Virinchi College, Nepal",
  affiliation: "Affiliated with Asia e University, Malaysia",
  gpa: "3.72",
  status: "Graduated · 2026",
};

export const achievements: Achievement[] = [
  {
    event: "Deerhack Hackathon",
    title: "IoT-Based Solid Waste Management",
    award: "Interactive Technology Track Winner",
    description:
      "Collaborated on an IoT-based solution addressing solid waste management through interactive technology and practical problem-solving.",
    year: "2024",
    image: deerImg,
  },
  {
    event: "Nepal Hacks",
    title: "Maatri — Maternal Health Solution",
    award: "1st Runner Up · Security Pal",
    description:
      "Contributed to a maternal health-focused project designed to address healthcare challenges through accessible digital solutions.",
    year: "2024",
    image: hacksImg,
  },
  {
    event: "KUSOM IS Hackathon",
    title: "IoT-Based Waste Management",
    award: "Runner Up",
    description:
      "Participated in developing an IoT-based waste management concept focused on improving waste handling through technology.",
    year: "2024",
    image: kusomImg,
  },
  {
    event: "Girls in Tech Workshop",
    title: "Internet of Things & Robotics",
    award: "5-Day Technical Workshop",
    description:
      "Explored robotics, artificial intelligence, electronics, drone simulation, and 3D printing through hands-on technical learning.",
    year: "2024",
    image: techImg,
  },
];
