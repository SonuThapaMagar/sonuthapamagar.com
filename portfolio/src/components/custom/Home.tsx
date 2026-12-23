import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { FiDownload } from "react-icons/fi";

import Profile from "../../../assets/sonu.png";
import MovieImg from "../../../assets/Movie recommendation system.png";
import AslImg from "../../../assets/asl.jpg";
import PortfolioImg from "../../../assets/portfolio.png";
import deerImg from "../../../assets/deer.jpg";
import hacksImg from "../../../assets/hacks.jpg";
import kusomImg from "../../../assets/kusom.jpg";
import techImg from "../../../assets/tech.jpg";
import codeedLogo from "../../../assets/codeed-logo.png";
import ubaLogo from "../../../assets/uba-logo.png";

const LINKEDIN = "https://www.linkedin.com/in/sonu-thapa-magar-b281b8275/";
const GITHUB = "https://github.com/SonuThapaMagar";

const section = "container mx-auto scroll-mt-24 px-6 py-24 sm:px-10";
const heading =
  "text-3xl font-semibold tracking-tight text-[hsl(var(--foreground))] sm:text-4xl";
const muted = "text-[hsl(var(--muted-foreground))]";
const primary = "text-[hsl(var(--primary))]";
const card =
  "rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]";
const button =
  "inline-flex items-center gap-2 rounded-lg bg-[hsl(var(--primary))] px-6 py-3 font-semibold text-[hsl(var(--primary-foreground))] transition hover:opacity-90";

const projects = [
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

const jobs = [
  {
    role: "Frontend Developer",
    company: "Codeed Incorporated",
    url: "https://codeedinc.com/",
    logo: codeedLogo,
    dates: "Aug 2025 to Jun 2026",
    points: [
      "Developed responsive interfaces, dashboards, forms, and listing pages using React and TypeScript.",
      "Integrated APIs and managed application state using TanStack Query and Zustand.",
      "Translated Figma designs into reusable UI components and collaborated with the team through Agile sprints.",
      "Participated in debugging, code reviews, and UI performance improvements.",
    ],
  },
  {
    role: "Full Stack Intern",
    company: "UBA Solutions",
    url: "https://uba-solutions.com/",
    logo: ubaLogo,
    dates: "Apr 2025 to Jun 2025",
    points: [
      "Contributed to a font exploration platform with interactive typography controls.",
      "Integrated the Google Fonts API and organized font data for application use.",
      "Assisted with frontend and backend integration, testing, debugging, and feature development.",
    ],
  },
];

// [name, devicon file name]. Entries without an icon show as text only.
const skills = [
  {
    title: "Frontend engineering",
    items: [
      ["React", "react"],
      ["TypeScript", "typescript"],
      ["JavaScript", "javascript"],
      ["Next.js", "nextjs"],
      ["Tailwind CSS", "tailwind"],
      ["Redux Toolkit", "redux"],
    ],
  },
  {
    title: "Backend and data",
    items: [
      ["Python", "python"],
      ["FastAPI", "fastapi"],
      ["PostgreSQL", "postgresql"],
      ["Git", "git"],
      ["Docker", "docker"],
    ],
  },
  {
    title: "AI and machine learning",
    items: [
      ["NumPy", "numpy"],
      ["Pandas", "pandas"],
      ["Scikit-learn", "scikit-learn"],
      ["PyTorch", "pytorch"],
      ["OpenCV", "opencv"],
      ["Pinecone", "pinecone"],
    ],
  },
];

const Home = () => {
  return (
    <main className="text-[#EEF0F6]">
      {/* Hero Section */}
      <section
        id="home"
        className="container mx-auto flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center gap-12 px-6 py-20 lg:flex-row lg:gap-20"
      >
        {/* Hero Content */}
        <div className="order-2 max-w-2xl text-center lg:order-1 lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#8C9CF9]/20 bg-[#8C9CF9]/5 px-4 py-2 text-sm font-medium text-[#8C9CF9]">
            <span className="h-2 w-2 rounded-full bg-[#8C9CF9]" />
            Software Engineer · Full Stack & AI/ML
          </p>

          <p className="text-lg font-medium text-[#A5ABC0]">Hello, I'm</p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Sonu Thapa
            <span className="gradient-text block sm:inline"> Magar</span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-[#D9DCE8] sm:text-2xl">
            Building useful software with
            <span className="gradient-text"> engineering and AI.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#A5ABC0] lg:mx-0">
            I enjoy turning ideas into practical applications, building
            intuitive user experiences, and exploring how machine learning can
            solve real-world problems. My work spans frontend engineering,
            full-stack development, and applied AI/ML.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#8C9CF9] px-6 py-3 font-semibold text-[#0C0E18] transition hover:bg-[#B9C3FC]"
            >
              Explore My Projects
              <FaArrowRight size={14} />
            </Link>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 font-semibold text-[#D9DCE8] transition hover:border-[#8C9CF9]/40 hover:bg-white/10"
            >
              <FiDownload size={16} />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center justify-center gap-5 lg:justify-start">
            <span className="text-sm text-[#A5ABC0]">Find me on</span>

            <a
              href="https://github.com/SonuThapaMagar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-[#A5ABC0] transition hover:text-[#EEF0F6]"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/sonu-thapa-magar-b281b8275/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-[#A5ABC0] transition hover:text-[#8C9CF9]"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>
        {/* Profile Image */}
        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-[#8C9CF9]/10 blur-2xl" />

            <div className="relative  p-3 shadow-2xl shadow-black/30">
              <img
                src={Profile}
                alt="Sonu Thapa Magar, Software Engineer"
                className="h-[280px] w-[280px] rounded-xl object-cover sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section
        id="projects"
        className="container mx-auto scroll-mt-24 px-6 py-24 sm:px-10"
      >
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8C9CF9]">
              Selected Work
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Projects I've <span className="gradient-text">Built</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-[#A5ABC0]">
              A selection of engineering projects where I explore application
              development, machine learning, and practical AI.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#8C9CF9] transition hover:text-[#8C9CF9]"
          >
            View All Projects
            <FaArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-[#8C9CF9]/30 hover:bg-white/[0.05]"
            >
              <div className="overflow-hidden bg-[#141724]">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-[#8C9CF9]">
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-[#EEF0F6]">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#A5ABC0]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-[#D9DCE8]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#EEF0F6] transition hover:text-[#8C9CF9]"
                >
                  {project.label}
                  <FaExternalLinkAlt size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technology Section */}
      <section
        id="about"
        className="container mx-auto scroll-mt-24 px-6 py-24 sm:px-10"
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8C9CF9]">
              About Me
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#EEF0F6] sm:text-5xl">
              My technical
              <span className="text-[#8C9CF9]"> toolkit.</span>
            </h2>
          </div>
        </div>

        {/* Domain Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {skills.map((group) => (
            <article key={group.title} className={`p-7 ${card}`}>
              <h3 className="text-xl font-semibold">{group.title}</h3>
              <ul className="mt-8 grid grid-cols-3 gap-x-3 gap-y-7">
                {group.items.map(([name, icon]) => (
                  <li
                    key={name}
                    className="flex flex-col items-center justify-end gap-3 text-center"
                  >
                    <img
                      src={`/icons/${icon}.svg`}
                      alt={`${name} logo`}
                      className={`h-10 w-10 object-contain ${
                        [
                          "pandas",
                          "scikit-learn",
                          "pinecone",
                          "opencv",
                        ].includes(icon)
                          ? "rounded-md bg-white p-1"
                          : ""
                      }`}
                    />
                    <span className={`text-xs ${muted}`}>{name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="container mx-auto scroll-mt-24 px-6 py-24 sm:px-10"
      >
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8C9CF9]">
            Career Journey
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#EEF0F6] sm:text-5xl">
            Where I've
            <br />
            <span className="text-[#8C9CF9]">built and grown.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#A5ABC0]">
            My professional experience has been shaped by building user-facing
            products, working with development teams, and turning designs and
            requirements into functional software.
          </p>
        </div>

        {/* Career Timeline */}
        <div className="relative mt-16 space-y-16 border-l border-[#2A2E41] pl-7 sm:pl-12">
          {/* Codeed Experience */}
          <article className="relative">
            <span className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-[#8C9CF9] ring-4 ring-[#0C0E18] sm:-left-[53px]" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-5">
                <a
                  href="https://codeedinc.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Codeed Incorporated website"
                  className="flex h-16 w-20 shrink-0 items-center justify-center border border-[#2A2E41] bg-white p-2.5 transition-colors hover:border-[#6B78C4]"
                >
                  <img
                    src={codeedLogo}
                    alt="Codeed Incorporated logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </a>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#8C9CF9]">
                    Professional Experience
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#EEF0F6]">
                    Frontend Developer
                  </h3>

                  <a
                    href="https://codeedinc.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-sm text-[#D9DCE8] transition-colors hover:text-[#8C9CF9]"
                  >
                    Codeed Incorporated
                    <span className="text-xs">↗</span>
                  </a>
                </div>
              </div>

              <p className="shrink-0 text-sm text-[#A5ABC0] sm:pt-1">
                Aug 2025 — Jun 2026
              </p>
            </div>

            <ul className="mt-8 space-y-3 text-sm leading-7 text-[#A5ABC0] sm:ml-[84px]">
              <li>
                Developed responsive interfaces, dashboards, forms, and listing
                pages using React and TypeScript.
              </li>
              <li>
                Integrated APIs and managed application state using TanStack
                Query and Zustand.
              </li>
              <li>
                Translated Figma designs into reusable UI components and
                collaborated with the team through Agile sprints.
              </li>
              <li>
                Participated in debugging, code reviews, and UI performance
                improvements.
              </li>
            </ul>
          </article>

          {/* UBA Experience */}
          <article className="relative">
            <span className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-[#6B78C4] ring-4 ring-[#0C0E18] sm:-left-[53px]" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-5">
                <a
                  href="https://uba-solutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit UBA Solutions website"
                  className="flex h-16 w-20 shrink-0 items-center justify-center border border-[#2A2E41] bg-white p-2.5 transition-colors hover:border-[#6B78C4]"
                >
                  <img
                    src={ubaLogo}
                    alt="UBA Solutions logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </a>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#8C9CF9]">
                    Early Career Experience
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#EEF0F6]">
                    Full Stack Intern
                  </h3>

                  <a
                    href="https://uba-solutions.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-sm text-[#D9DCE8] transition-colors hover:text-[#8C9CF9]"
                  >
                    UBA Solutions
                    <span className="text-xs">↗</span>
                  </a>
                </div>
              </div>

              <p className="shrink-0 text-sm text-[#A5ABC0] sm:pt-1">
                Apr 2025 — Jun 2025
              </p>
            </div>

            <ul className="mt-8 space-y-3 text-sm leading-7 text-[#A5ABC0] sm:ml-[84px]">
              <li>
                Contributed to a font exploration platform with interactive
                typography controls.
              </li>
              <li>
                Integrated the Google Fonts API and organized font data for
                application use.
              </li>
              <li>
                Assisted with frontend and backend integration, testing,
                debugging, and feature development.
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="container mx-auto scroll-mt-24 px-6 py-24 sm:px-10"
      >
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Section Heading */}
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8C9CF9]">
              Academic Background
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#EEF0F6] sm:text-5xl">
              The foundation
              <br />
              <span className="text-[#8C9CF9]">of my journey.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-[#A5ABC0]">
              My academic background introduced me to the foundations of
              information technology and gave me a starting point for exploring
              software engineering.
            </p>
          </div>

          {/* Education Details */}
          <div className="relative border-l border-[#6B78C4] pl-7 sm:pl-10">
            {/* Timeline Marker */}
            <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-[#8C9CF9]" />

            <p className="text-sm font-medium uppercase tracking-wider text-[#8C9CF9]">
              2022 — 2026
            </p>

            <h3 className="mt-5 max-w-xl text-2xl font-semibold leading-snug tracking-tight text-[#EEF0F6] sm:text-3xl">
              Bachelor of Information and Communication Technology
            </h3>

            <p className="mt-5 text-lg text-[#D9DCE8]">
              Virinchi College, Nepal
            </p>

            <p className="mt-2 text-sm leading-7 text-[#A5ABC0]">
              Affiliated with Asia e University, Malaysia
            </p>

            <div className="mt-10 flex flex-wrap items-end gap-10 border-t border-[#2A2E41] pt-8">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A5ABC0]">
                  Academic Result
                </p>

                <p className="mt-2 text-3xl font-medium tracking-tight text-[#EEF0F6]">
                  3.72
                  <span className="ml-2 text-sm text-[#A5ABC0]">GPA</span>
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-[#A5ABC0]">
                  Qualification
                </p>

                <p className="mt-2 text-lg font-medium text-[#EEF0F6]">
                  Graduated · 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section
        id="achievements"
        className="container mx-auto scroll-mt-24 px-6 py-24 sm:px-10"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Section Introduction */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8C9CF9]">
              Recognition & Learning
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#EEF0F6] sm:text-5xl">
              Moments that
              <br />
              <span className="text-[#8C9CF9]">shaped my journey.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-[#A5ABC0]">
              Hackathons and technical workshops have given me opportunities to
              collaborate, experiment with new technologies, and build solutions
              around real-world challenges.
            </p>
          </div>

          {/* Achievement List */}
          <div className="space-y-10">
            {[
              {
                title: "IoT-Based Solid Waste Management",
                event: "Deerhack Hackathon",
                award: "Interactive Technology Track Winner",
                description:
                  "Collaborated on an IoT-based solution addressing solid waste management through interactive technology and practical problem-solving.",
                year: "2024",
                image: deerImg,
              },
              {
                title: "Maatri — Maternal Health Solution",
                event: "Nepal Hacks",
                award: "1st Runner Up · Security Pal",
                description:
                  "Contributed to a maternal health-focused project designed to address healthcare challenges through accessible digital solutions.",
                year: "2024",
                image: hacksImg,
              },
              {
                title: "IoT-Based Waste Management",
                event: "KUSOM IS Hackathon",
                award: "Runner Up",
                description:
                  "Participated in developing an IoT-based waste management concept focused on improving waste handling through technology.",
                year: "2024",
                image: kusomImg,
              },
              {
                title: "Internet of Things & Robotics",
                event: "Girls in Tech Workshop",
                award: "5-Day Technical Workshop",
                description:
                  "Explored robotics, artificial intelligence, electronics, drone simulation, and 3D printing through hands-on technical learning.",
                year: "2024",
                image: techImg,
              },
            ].map((achievement, index) => (
              <article
                key={achievement.event}
                className="group grid overflow-hidden border-b border-[#2A2E41] pb-10 sm:grid-cols-[180px_1fr] sm:gap-7"
              >
                {/* Achievement Image */}
                <div className="relative mb-6 aspect-[4/3] overflow-hidden sm:mb-0 sm:aspect-auto sm:min-h-[180px]">
                  <img
                    src={achievement.image}
                    alt={`${achievement.event} - ${achievement.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[#0C0E18]/10 transition-colors duration-300 group-hover:bg-transparent" />
                </div>

                {/* Achievement Details */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#8C9CF9]">
                      {achievement.award}
                    </span>

                    <span className="shrink-0 text-xs text-[#A5ABC0]">
                      {achievement.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#EEF0F6] transition-colors group-hover:text-[#8C9CF9] sm:text-2xl">
                    {achievement.event}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#D9DCE8]">
                    {achievement.title}
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#A5ABC0]">
                    {achievement.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/**Contact */}
      <section id="contact" className={`text-center ${section}`}>
        <h2 className={heading}>Let's work together</h2>
        <p className={`mt-4 ${muted}`}>
          I'm open to software engineering opportunities.
        </p>
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-8 ${button}`}
        >
          <FaLinkedin /> Message me on LinkedIn
        </a>
      </section>
    </main>
  );
};

export default Home;
