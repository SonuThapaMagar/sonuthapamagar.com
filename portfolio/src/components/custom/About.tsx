import { Link } from "react-router-dom";
import {
  FaCode,
  FaLaptopCode,
  FaBrain,
  FaDatabase,
  FaTools,
  FaPaintBrush,
  FaMusic,
  FaPlane,
  FaGithub,
  FaArrowRight,
} from "react-icons/fa";
import {
  SiTypescript,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiPython,
  SiFastapi,
  SiPytorch,
  SiOpencv,
  SiScikitlearn,
  SiPostgresql,
  SiGit,
  SiFigma,
  SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

import sonu from "../../../assets/sonu.png";

const skillGroups = [
  {
    title: "Frontend Engineering",
    description:
      "Building responsive, accessible, and interactive web experiences.",
    icon: <FaLaptopCode />,
    color: "text-cyan-400",
    skills: [
      { name: "HTML", icon: <SiHtml5 /> },
      { name: "CSS", icon: <SiCss3 /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "React", icon: <SiReact /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Vite", icon: <SiVite /> },
    ],
  },
  {
    title: "Backend & Databases",
    description:
      "Developing APIs, server-side logic, and data-driven applications.",
    icon: <FaDatabase />,
    color: "text-blue-400",
    skills: [
      { name: "Python", icon: <SiPython /> },
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
    ],
  },
  {
    title: "AI & Machine Learning",
    description:
      "Exploring applied machine learning, deep learning, and computer vision.",
    icon: <FaBrain />,
    color: "text-purple-400",
    skills: [
      { name: "PyTorch", icon: <SiPytorch /> },
      { name: "OpenCV", icon: <SiOpencv /> },
      { name: "Scikit-learn", icon: <SiScikitlearn /> },
    ],
  },
  {
    title: "Development Tools",
    description: "Tools I use for development, collaboration, and design.",
    icon: <FaTools />,
    color: "text-emerald-400",
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon: <VscVscode /> },
      { name: "Figma", icon: <SiFigma /> },
    ],
  },
];

const interests = [
  { name: "Singing", icon: <FaMusic /> },
  { name: "Traveling", icon: <FaPlane /> },
  { name: "Drawing", icon: <FaPaintBrush /> },
];

const About = () => {
  return (
    <main className="container mx-auto px-10 pb-24 pt-12 text-white">
      {/* Page Introduction */}
      <section className="mb-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Get to Know Me
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          About <span className="gradient-text">Me</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400">
          My journey, engineering interests, technical foundations, and the
          things that inspire me beyond technology.
        </p>
      </section>

      {/* Professional Introduction */}
      <section className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Profile Image */}
        <div className="flex justify-center">
          <div className="relative max-w-sm">
            <div className="absolute -inset-4 rounded-2xl bg-cyan-400/10 blur-2xl" />

            <img
              src={sonu}
              alt="Sonu Thapa Magar"
              className="relative aspect-[4/5] w-full rounded-2xl border border-white/10 object-cover shadow-2xl shadow-black/30"
            />

            <div className="absolute -bottom-5 -right-4 rounded-xl border border-white/10 bg-[#151923] px-5 py-4 shadow-xl sm:-right-6">
              <p className="text-xs text-gray-400">My Engineering Focus</p>
              <p className="mt-1 font-semibold text-cyan-300">
                Software · AI/ML
              </p>
            </div>
          </div>
        </div>

        {/* About Content */}
        <div>
          <p className="text-lg leading-8 text-gray-300">
            Hello! I'm{" "}
            <span className="font-semibold text-white">Sonu Thapa Magar</span>,
            an engineer passionate about building useful software and exploring
            intelligent technologies.
          </p>

          <p className="mt-5 text-base leading-8 text-gray-400">
            My journey began with frontend development, where I discovered how
            much I enjoy transforming ideas into interactive and user-friendly
            applications. Working with modern web technologies has helped me
            develop a strong foundation in building digital experiences.
          </p>

          <p className="mt-5 text-base leading-8 text-gray-400">
            As I continue growing as an engineer, I've expanded my interests
            into backend development, machine learning, deep learning, and
            computer vision. I enjoy understanding how different technologies
            work together to solve practical problems.
          </p>

          <p className="mt-5 text-base leading-8 text-gray-400">
            My goal is to become a well-rounded engineer who can contribute
            across the software development lifecycle, from designing intuitive
            interfaces to building intelligent, data-driven systems.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#0b0e14] transition hover:bg-cyan-300"
            >
              Explore My Work
              <FaArrowRight size={13} />
            </Link>

            <a
              href="https://github.com/SonuThapaMagar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:border-white/20 hover:bg-white/5 hover:text-white"
            >
              <FaGithub size={16} />
              GitHub Profile
            </a>
          </div>
        </div>
      </section>

      {/* Engineering Focus */}
      <section className="mt-28">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            What I Work With
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            My Engineering <span className="gradient-text">Toolkit</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
            Technologies and tools I've used in projects or am actively
            developing my skills with.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20 hover:bg-white/[0.05] sm:p-8"
            >
              <div className={`text-2xl ${group.color}`}>{group.icon}</div>

              <h3 className="mt-4 text-xl font-semibold text-white">
                {group.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11151d] px-3 py-2 text-sm text-gray-300"
                  >
                    <span className={group.color}>{skill.icon}</span>
                    {skill.name}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Beyond Engineering */}
      <section className="mt-28">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-12">
          <div className="flex items-center gap-3">
            <FaCode className="text-cyan-400" size={22} />

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Beyond Engineering
            </p>
          </div>

          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            Creativity doesn't stop at{" "}
            <span className="gradient-text">code.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400">
            Outside engineering, I enjoy creative activities that help me
            express myself, explore new perspectives, and maintain a balanced
            life. These interests remind me that creativity, curiosity, and
            problem-solving extend beyond technology.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {interests.map((interest) => (
              <span
                key={interest.name}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
              >
                <span className="text-cyan-400">{interest.icon}</span>
                {interest.name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
