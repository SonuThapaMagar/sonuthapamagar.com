import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

import portfolioImg from "../../../assets/portfolio.png";
import weatherImg from "../../../assets/weather.png";
import zestImg from "../../../assets/zest.png";
import rideImg from "../../../assets/ride.png";
import movieImg from "../../../assets/Movie recommendation system.png";
import aslImg from "../../../assets/asl.jpg";

type ProjectItem = {
  id: number;
  title: string;
  description: string;
  category: string;
  technologies?: string[];
  github?: string;
  liveDemo?: string;
  image: string;
};

const webProjects: ProjectItem[] = [
  {
    id: 1,
    title: "Personal Portfolio",
    category: "Frontend Engineering",
    description:
      "A responsive portfolio website showcasing my engineering journey, projects, technical skills, and achievements.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/SonuThapaMagar/Portfolio",
    image: portfolioImg,
  },
  {
    id: 2,
    title: "Weather App",
    category: "Web Application",
    description:
      "A weather application providing location-based weather information through a clean and intuitive interface.",
    github: "https://github.com/SonuThapaMagar/weatherApp",
    image: weatherImg,
  },
  {
    id: 3,
    title: "Zest Fitness",
    category: "Fitness Application",
    description:
      "A fitness application designed to help users track progress, set personal goals, and maintain healthy routines.",
    github: "https://github.com/SonuThapaMagar/Zest-Fitness",
    image: zestImg,
  },
  {
    id: 4,
    title: "Ride Rental",
    category: "Rental Application",
    description:
      "A vehicle rental application that allows users to rent bikes and scooters for convenient personal transportation.",
    github: "https://github.com/SonuThapaMagar/RideRental",
    image: rideImg,
  },
];

const aiMlProjects: ProjectItem[] = [
  {
    id: 5,
    title: "WatchNext — Movie Recommendation System",
    category: "Full Stack · Recommendation System",
    description:
      "A movie discovery platform using TF-IDF feature extraction and cosine similarity to generate content-based movie recommendations.",
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Scikit-learn",
    ],
    liveDemo: "https://movie-recommendation-system-topaz.vercel.app/",
    image: movieImg,
  },
  {
    id: 6,
    title: "YOLO Detection & ASL Classification",
    category: "Computer Vision · Deep Learning",
    description:
      "A computer vision project combining YOLO-based hand detection with deep learning classification to recognize American Sign Language alphabet gestures.",
    technologies: ["Python", "PyTorch", "YOLO", "OpenCV"],
    github: "https://github.com/SonuThapaMagar/asl-classification",
    image: aslImg,
  },
];

const ProjectCard = ({ project }: { project: ProjectItem }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.05]">
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          loading="lazy"
          className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-cyan-400">
          {project.category}
        </p>

        <h3 className="text-xl font-semibold leading-snug text-white">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
          {project.description}
        </p>

        {project.technologies && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-gray-300"
              >
                {technology}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-400"
            >
              <FaGithub />
              GitHub
            </a>
          )}

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-medium text-gray-950 transition-colors hover:bg-cyan-300"
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const ProjectSection = ({
  title,
  subtitle,
  projects,
}: {
  title: string;
  subtitle: string;
  projects: ProjectItem[];
}) => {
  return (
    <section className="mt-16">
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-white sm:text-3xl">
          {title}
        </h3>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

const Project = () => {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
      <header className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
          Selected Work
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Projects & Engineering
        </h2>

        <p className="mt-5 text-base leading-8 text-gray-400 sm:text-lg">
          A collection of applications and experiments showcasing my work across
          frontend engineering, full-stack development, and applied AI/ML.
        </p>
      </header>

      <ProjectSection
        title="Web & Full Stack Development"
        subtitle="Applications focused on building responsive interfaces, useful features, and practical user experiences."
        projects={webProjects}
      />

      <ProjectSection
        title="AI & Machine Learning"
        subtitle="Projects exploring recommendation systems, deep learning, and computer vision through practical applications."
        projects={aiMlProjects}
      />
    </main>
  );
};

export default Project;
