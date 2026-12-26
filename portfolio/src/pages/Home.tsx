import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaExternalLinkAlt,
} from "react-icons/fa";

import Profile from "../../assets/sonu.png";
import {
  LINKEDIN_URL,
  GITHUB_URL,
  projects,
  jobs,
  skills,
  education,
  achievements,
} from "@/constants/home.constant";

const section = "container mx-auto px-6 py-16 sm:px-10 sm:py-24";
const eyebrow = "text-sm font-medium uppercase tracking-[0.2em] text-[#8C9CF9]";
const title =
  "mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#EEF0F6] sm:text-4xl lg:text-5xl";
const muted = "text-[hsl(var(--muted-foreground))]";
const card =
  "rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]";
const button =
  "inline-flex items-center gap-2 rounded-lg bg-[hsl(var(--primary))] px-6 py-3 font-semibold text-[hsl(var(--primary-foreground))] transition hover:opacity-90";

const Home = () => {
  return (
    <main className="text-[#EEF0F6]">
      {/* Hero Section */}
      <section
        id="home"
        className="container mx-auto flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-10 px-6 py-16 sm:min-h-[calc(100vh-5rem)] sm:gap-12 lg:flex-row lg:gap-20"
      >
        <div className="order-2 max-w-2xl text-center lg:order-1 lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#8C9CF9]/20 bg-[#8C9CF9]/5 px-4 py-2 text-xs font-medium text-[#8C9CF9] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#8C9CF9]" />
            Software Engineer · Full Stack & AI/ML
          </p>

          <p className="text-lg font-medium text-[#A5ABC0]">Hello, I'm</p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Sonu Thapa
            <span className="gradient-text block sm:inline"> Magar</span>
          </h1>

          <h2 className="mt-5 text-xl font-semibold text-[#D9DCE8] sm:mt-6 sm:text-2xl">
            Building useful software with
            <span className="gradient-text"> engineering and AI.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#A5ABC0] sm:mt-6 lg:mx-0">
            I enjoy turning ideas into practical applications, building
            intuitive user experiences, and exploring how machine learning can
            solve real-world problems. My work spans frontend engineering,
            full-stack development, and applied AI/ML.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#8C9CF9] px-6 py-3 font-semibold text-[#0C0E18] transition hover:bg-[#B9C3FC]"
            >
              Explore My Projects
              <FaArrowRight size={14} />
            </Link>

            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 font-semibold text-[#D9DCE8] transition hover:border-[#8C9CF9]/40 hover:bg-white/10"
            >
              Resume
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5 lg:justify-start">
            <span className="text-sm text-[#A5ABC0]">Find me on</span>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-[#A5ABC0] transition hover:text-[#EEF0F6]"
            >
              <FaGithub size={22} />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-[#A5ABC0] transition hover:text-[#8C9CF9]"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-[#8C9CF9]/10 blur-2xl" />
            <div className="relative p-3 shadow-2xl shadow-black/30">
              <img
                src={Profile}
                alt="Sonu Thapa Magar, Software Engineer"
                className="h-[240px] w-[240px] rounded-xl object-cover sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className={section}>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className={eyebrow}>Selected Work</p>
            <h2 className={title}>
              Projects I've <span className="gradient-text">Built</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#A5ABC0]">
              A selection of engineering projects where I explore application
              development, machine learning, and practical AI.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#8C9CF9] transition hover:text-[#B9C3FC]"
          >
            View All Projects
            <FaArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-[#8C9CF9]/30 hover:bg-white/[0.05]"
            >
              <div className="overflow-hidden bg-[#141724]">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-52"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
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
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-[#D9DCE8]"
                    >
                      {tech}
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
      <section id="about" className={section}>
        <p className={eyebrow}>About Me</p>
        <h2 className={title}>
          My technical <span className="text-[#8C9CF9]">toolkit.</span>
        </h2>

        <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-3">
          {skills.map((group) => (
            <article key={group.title} className={`p-6 sm:p-7 ${card}`}>
              <h3 className="text-xl font-semibold">{group.title}</h3>
              <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-6 sm:mt-8 sm:gap-y-7">
                {group.items.map(({ name, icon, whiteBg }) => (
                  <li
                    key={name}
                    className="flex flex-col items-center justify-end gap-3 text-center"
                  >
                    <img
                      src={`/icons/${icon}.svg`}
                      alt={`${name} logo`}
                      className={`h-10 w-10 object-contain ${
                        whiteBg ? "rounded-md bg-white p-1" : ""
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
      <section id="experience" className={section}>
        <div className="max-w-3xl">
          <p className={eyebrow}>Career Journey</p>
          <h2 className={title}>
            Where I've
            <br />
            <span className="text-[#8C9CF9]">built and grown.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#A5ABC0] sm:mt-6">
            My professional experience has been shaped by building user-facing
            products, working with development teams, and turning designs and
            requirements into functional software.
          </p>
        </div>

        <div className="relative mt-12 space-y-14 border-l border-[#2A2E41] pl-7 sm:mt-16 sm:space-y-16 sm:pl-12">
          {jobs.map((job, i) => (
            <article key={job.company} className="relative">
              <span
                className={`absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-[#0C0E18] sm:-left-[53px] ${
                  i === 0 ? "bg-[#8C9CF9]" : "bg-[#6B78C4]"
                }`}
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="flex items-start gap-4 sm:gap-5">
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${job.company} website`}
                    className="flex h-14 w-16 shrink-0 items-center justify-center border border-[#2A2E41] bg-white p-2 transition-colors hover:border-[#6B78C4] sm:h-16 sm:w-20 sm:p-2.5"
                  >
                    <img
                      src={job.logo}
                      alt={`${job.company} logo`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </a>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#8C9CF9]">
                      {job.label}
                    </p>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#EEF0F6] sm:mt-2 sm:text-2xl">
                      {job.role}
                    </h3>
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#D9DCE8] transition-colors hover:text-[#8C9CF9]"
                    >
                      {job.company} <span className="text-xs">↗</span>
                    </a>
                  </div>
                </div>

                <p className="shrink-0 text-sm text-[#A5ABC0] sm:pt-1">
                  {job.dates}
                </p>
              </div>

              <ul className="mt-6 space-y-3 text-sm leading-7 text-[#A5ABC0] sm:ml-[84px] sm:mt-8">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={section}>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className={eyebrow}>Academic Background</p>
            <h2 className={title}>
              The foundation
              <br />
              <span className="text-[#8C9CF9]">of my journey.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-[#A5ABC0] sm:mt-6">
              My academic background introduced me to the foundations of
              information technology and gave me a starting point for exploring
              software engineering.
            </p>
          </div>

          <div className="relative border-l border-[#6B78C4] pl-7 sm:pl-10">
            <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-[#8C9CF9]" />

            <p className="text-sm font-medium uppercase tracking-wider text-[#8C9CF9]">
              {education.years}
            </p>
            <h3 className="mt-4 max-w-xl text-xl font-semibold leading-snug tracking-tight text-[#EEF0F6] sm:mt-5 sm:text-3xl">
              {education.degree}
            </h3>
            <p className="mt-4 text-lg text-[#D9DCE8] sm:mt-5">
              {education.college}
            </p>
            <p className="mt-2 text-sm leading-7 text-[#A5ABC0]">
              {education.affiliation}
            </p>

            <div className="mt-8 flex flex-wrap items-end gap-8 border-t border-[#2A2E41] pt-6 sm:mt-10 sm:gap-10 sm:pt-8">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A5ABC0]">
                  Academic Result
                </p>
                <p className="mt-2 text-3xl font-medium tracking-tight text-[#EEF0F6]">
                  {education.gpa}
                  <span className="ml-2 text-sm text-[#A5ABC0]">GPA</span>
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A5ABC0]">
                  Qualification
                </p>
                <p className="mt-2 text-lg font-medium text-[#EEF0F6]">
                  {education.status}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className={section}>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className={eyebrow}>Recognition & Learning</p>
            <h2 className={title}>
              Moments that
              <br />
              <span className="text-[#8C9CF9]">shaped my journey.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-[#A5ABC0] sm:mt-6">
              Hackathons and technical workshops have given me opportunities to
              collaborate, experiment with new technologies, and build solutions
              around real-world challenges.
            </p>
          </div>

          <div className="space-y-10">
            {achievements.map((item) => (
              <article
                key={item.event}
                className="group grid overflow-hidden border-b border-[#2A2E41] pb-10 sm:grid-cols-[180px_1fr] sm:gap-7"
              >
                <div className="relative mb-5 aspect-[4/3] overflow-hidden sm:mb-0 sm:aspect-auto sm:min-h-[180px]">
                  <img
                    src={item.image}
                    alt={`${item.event} - ${item.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0C0E18]/10 transition-colors duration-300 group-hover:bg-transparent" />
                </div>

                <div className="flex flex-col justify-center">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#8C9CF9]">
                      {item.award}
                    </span>
                    <span className="shrink-0 text-xs text-[#A5ABC0]">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#EEF0F6] transition-colors group-hover:text-[#8C9CF9] sm:text-2xl">
                    {item.event}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#D9DCE8]">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#A5ABC0]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/**Contact */}
      <section id="contact" className={`text-center ${section}`}>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Let's work together
        </h2>
        <p className={`mt-4 ${muted}`}>
          I'm open to software engineering opportunities.
        </p>
        <a
          href={LINKEDIN_URL}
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
