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
      <section className="container mx-auto flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center gap-12 px-6 py-20 lg:flex-row lg:gap-20">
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

            <div className="relative rounded-2xl border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/30">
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
      <section className="container mx-auto px-6 py-24">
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

      {/* About Preview */}
      <section className="container mx-auto px-6 pb-24">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-12 text-center sm:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            A Little About Me
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Curious Engineer.
            <span className="gradient-text"> Continuous Learner.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400">
            From building interactive web applications to exploring machine
            learning and intelligent systems, I'm continuously expanding my
            engineering skills and looking for meaningful problems to solve.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 px-5 py-3 font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
          >
            More About Me
            <FaArrowRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
