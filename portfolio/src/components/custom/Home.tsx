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

const featuredProjects = [
  {
    title: "WatchNext",
    category: "Full Stack · Recommendation System",
    description:
      "A movie recommendation platform using content-based filtering and TF-IDF to help users discover movies tailored to their interests.",
    image: MovieImg,
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    demo: "https://movie-recommendation-system-topaz.vercel.app/",
    linkLabel: "Live Demo",
  },
  {
    title: "ASL Classification",
    category: "AI/ML · Computer Vision",
    description:
      "A computer vision project combining hand detection and deep learning models to recognize American Sign Language alphabet gestures.",
    image: AslImg,
    tech: ["Python", "PyTorch", "YOLO", "OpenCV"],
    demo: "https://github.com/SonuThapaMagar/asl-classification",
    linkLabel: "GitHub",
  },
  {
    title: "Portfolio RAG Assistant",
    category: "AI Engineering · Generative AI",
    description:
      "A retrieval-augmented chatbot that helps visitors explore my background, engineering skills, and projects through a knowledge-based assistant.",
    image: PortfolioImg,
    tech: ["React", "TypeScript", "Gemini", "Pinecone"],
    demo: "https://www.sonutmagar.com.np/",
    linkLabel: "Explore Portfolio",
  },
];

const Home = () => {
  return (
    <main className="text-white">
      {/* Hero Section */}
      <section
        id="home"
        className="container mx-auto flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center gap-12 px-6 py-20 lg:flex-row lg:gap-20"
      >
        {/* Hero Content */}
        <div className="order-2 max-w-2xl text-center lg:order-1 lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm font-medium text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Software Engineer · Full Stack & AI/ML
          </p>

          <p className="text-lg font-medium text-gray-400">Hello, I'm</p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Sonu Thapa
            <span className="gradient-text block sm:inline"> Magar</span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-gray-200 sm:text-2xl">
            Building useful software with
            <span className="gradient-text"> engineering and AI.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 lg:mx-0">
            I enjoy turning ideas into practical applications, building
            intuitive user experiences, and exploring how machine learning can
            solve real-world problems. My work spans frontend engineering,
            full-stack development, and applied AI/ML.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-[#0b0e14] transition hover:bg-cyan-300"
            >
              Explore My Projects
              <FaArrowRight size={14} />
            </Link>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 font-semibold text-gray-200 transition hover:border-cyan-400/40 hover:bg-white/10"
            >
              <FiDownload size={16} />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center justify-center gap-5 lg:justify-start">
            <span className="text-sm text-gray-500">Find me on</span>

            <a
              href="https://github.com/SonuThapaMagar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-gray-400 transition hover:text-white"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/sonu-thapa-magar-b281b8275/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-gray-400 transition hover:text-cyan-400"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>
        {/* Profile Image */}
        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-cyan-400/10 blur-2xl" />

            <div className="relative  p-3 shadow-2xl shadow-black/30">
              <img
                src={Profile}
                alt="Sonu Thapa Magar, Software Engineer"
                className="h-[280px] w-[280px] rounded-xl object-cover sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]"
              />
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/10 bg-[#151923] px-5 py-3 shadow-xl sm:block">
              <p className="text-xs text-gray-400">Focus Areas</p>
              <p className="mt-1 text-sm font-semibold text-cyan-300">
                Full Stack · AI/ML
              </p>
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
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Selected Work
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Projects I've <span className="gradient-text">Built</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
              A selection of engineering projects where I explore application
              development, machine learning, and practical AI.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
          >
            View All Projects
            <FaArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.05]"
            >
              <div className="overflow-hidden bg-[#11151d]">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-cyan-400">
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-white">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-cyan-400"
                >
                  {project.linkLabel}
                  <FaExternalLinkAlt size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      {/* About Section */}
      <section
        id="about"
        className="container mx-auto scroll-mt-24 px-6 py-24 sm:px-10"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              About Me
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Frontend Engineer.
              <span className="gradient-text block">
                Exploring Full Stack & AI.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-400">
              I'm an engineer with professional experience in frontend
              development, building responsive interfaces, reusable components,
              and user-focused web applications using React and TypeScript.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-400">
              Alongside web engineering, I'm expanding my knowledge of backend
              development, machine learning, deep learning, and computer vision
              through hands-on projects and training. My goal is to build
              practical software that solves meaningful problems.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-xl font-semibold">Technical Skills</h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "React",
                "TypeScript",
                "JavaScript",
                "Next.js",
                "Tailwind CSS",
                "Redux Toolkit",
                "TanStack Query",
                "REST APIs",
                "Python",
                "PyTorch",
                "OpenCV",
                "Scikit-learn",
                "FastAPI",
                "PostgreSQL",
                "Git",
                "Docker",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="container mx-auto scroll-mt-24 px-6 py-24 sm:px-10"
      >
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#A7BFA9]">
            Career Journey
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#E8E5D9] sm:text-5xl">
            Where I've
            <br />
            <span className="text-[#A7BFA9]">built and grown.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#929B93]">
            My professional experience has been shaped by building user-facing
            products, working with development teams, and turning designs and
            requirements into functional software.
          </p>
        </div>

        {/* Career Timeline */}
        <div className="relative mt-16 space-y-16 border-l border-[#2B382E] pl-7 sm:pl-12">
          {/* Codeed Experience */}
          <article className="relative">
            <span className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-[#A7BFA9] ring-4 ring-[#101713] sm:-left-[53px]" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-5">
                <a
                  href="https://codeedinc.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Codeed Incorporated website"
                  className="flex h-16 w-20 shrink-0 items-center justify-center border border-[#2B382E] bg-white p-2.5 transition-colors hover:border-[#527A61]"
                >
                  <img
                    src={codeedLogo}
                    alt="Codeed Incorporated logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </a>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#A7BFA9]">
                    Professional Experience
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#E8E5D9]">
                    Frontend Developer
                  </h3>

                  <a
                    href="https://codeedinc.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-sm text-[#C8D2C6] transition-colors hover:text-[#A7BFA9]"
                  >
                    Codeed Incorporated
                    <span className="text-xs">↗</span>
                  </a>
                </div>
              </div>

              <p className="shrink-0 text-sm text-[#929B93] sm:pt-1">
                Aug 2025 — Jun 2026
              </p>
            </div>

            <ul className="mt-8 space-y-3 text-sm leading-7 text-[#929B93] sm:ml-[84px]">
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
            <span className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-[#527A61] ring-4 ring-[#101713] sm:-left-[53px]" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-5">
                <a
                  href="https://uba-solutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit UBA Solutions website"
                  className="flex h-16 w-20 shrink-0 items-center justify-center border border-[#2B382E] bg-white p-2.5 transition-colors hover:border-[#527A61]"
                >
                  <img
                    src={ubaLogo}
                    alt="UBA Solutions logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </a>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#A7BFA9]">
                    Early Career Experience
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#E8E5D9]">
                    Full Stack Intern
                  </h3>

                  <a
                    href="https://uba-solutions.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-sm text-[#C8D2C6] transition-colors hover:text-[#A7BFA9]"
                  >
                    UBA Solutions
                    <span className="text-xs">↗</span>
                  </a>
                </div>
              </div>

              <p className="shrink-0 text-sm text-[#929B93] sm:pt-1">
                Apr 2025 — Jun 2025
              </p>
            </div>

            <ul className="mt-8 space-y-3 text-sm leading-7 text-[#929B93] sm:ml-[84px]">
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
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#A7BFA9]">
              Academic Background
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#E8E5D9] sm:text-5xl">
              The foundation
              <br />
              <span className="text-[#A7BFA9]">of my journey.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-[#929B93]">
              My academic background introduced me to the foundations of
              information technology and gave me a starting point for exploring
              software engineering.
            </p>
          </div>

          {/* Education Details */}
          <div className="relative border-l border-[#527A61] pl-7 sm:pl-10">
            {/* Timeline Marker */}
            <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-[#A7BFA9]" />

            <p className="text-sm font-medium uppercase tracking-wider text-[#A7BFA9]">
              2022 — 2026
            </p>

            <h3 className="mt-5 max-w-xl text-2xl font-semibold leading-snug tracking-tight text-[#E8E5D9] sm:text-3xl">
              Bachelor of Information and Communication Technology
            </h3>

            <p className="mt-5 text-lg text-[#C8D2C6]">
              Virinchi College, Nepal
            </p>

            <p className="mt-2 text-sm leading-7 text-[#929B93]">
              Affiliated with Asia e University, Malaysia
            </p>

            <div className="mt-10 flex flex-wrap items-end gap-10 border-t border-[#2B382E] pt-8">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#929B93]">
                  Academic Result
                </p>

                <p className="mt-2 text-3xl font-medium tracking-tight text-[#E8E5D9]">
                  3.72
                  <span className="ml-2 text-sm text-[#929B93]">GPA</span>
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-[#929B93]">
                  Qualification
                </p>

                <p className="mt-2 text-lg font-medium text-[#E8E5D9]">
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
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#A7BFA9]">
              Recognition & Learning
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#E8E5D9] sm:text-5xl">
              Moments that
              <br />
              <span className="text-[#A7BFA9]">shaped my journey.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-[#929B93]">
              Hackathons and technical workshops have given me opportunities to
              collaborate, experiment with new technologies, and build solutions
              around real-world challenges.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <span className="text-4xl font-light text-[#E8E5D9]">04</span>
              <div>
                <p className="text-sm text-[#E8E5D9]">
                  Experiences & recognitions
                </p>
                <p className="text-xs text-[#929B93]">Hackathons · Workshops</p>
              </div>
            </div>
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
                className="group grid overflow-hidden border-b border-[#2B382E] pb-10 sm:grid-cols-[180px_1fr] sm:gap-7"
              >
                {/* Achievement Image */}
                <div className="relative mb-6 aspect-[4/3] overflow-hidden sm:mb-0 sm:aspect-auto sm:min-h-[180px]">
                  <img
                    src={achievement.image}
                    alt={`${achievement.event} - ${achievement.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[#101713]/10 transition-colors duration-300 group-hover:bg-transparent" />
                </div>

                {/* Achievement Details */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#A7BFA9]">
                      {achievement.award}
                    </span>

                    <span className="shrink-0 text-xs text-[#929B93]">
                      {achievement.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#E8E5D9] transition-colors group-hover:text-[#A7BFA9] sm:text-2xl">
                    {achievement.event}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#C8D2C6]">
                    {achievement.title}
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#929B93]">
                    {achievement.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
