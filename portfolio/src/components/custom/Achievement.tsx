import { FaTrophy, FaExternalLinkAlt } from "react-icons/fa";

import deerImg from "../../../assets/deer.jpg";
import hacksImg from "../../../assets/hacks.jpg";
import kusomImg from "../../../assets/kusom.jpg";
import techImg from "../../../assets/tech.jpg";

type AchievementItem = {
  id: number;
  title: string;
  event: string;
  recognition: string;
  description: string;
  year: string;
  image: string;
  link?: string;
};

const achievements: AchievementItem[] = [
  {
    id: 1,
    title: "IoT-Based Solid Waste Management",
    event: "Deerhack Hackathon",
    recognition: "Interactive Technology Track Winner",
    description:
      "Collaborated on an IoT-based solution addressing solid waste management through interactive technology and practical problem-solving.",
    year: "2024",
    image: deerImg,
    link: "https://www.linkedin.com/",
  },
  {
    id: 2,
    title: "Maatri — Maternal Health Solution",
    event: "Nepal Hacks",
    recognition: "1st Runner Up · Security Pal",
    description:
      "Contributed to a maternal health-focused project designed to address healthcare challenges through technology and accessible digital solutions.",
    year: "2024",
    image: hacksImg,
    link: "https://www.linkedin.com/",
  },
  {
    id: 3,
    title: "IoT-Based Waste Management",
    event: "KUSOM IS Hackathon",
    recognition: "Runner Up",
    description:
      "Participated in developing an IoT-based waste management concept focused on improving waste handling through technology.",
    year: "2024",
    image: kusomImg,
    link: "https://www.linkedin.com/",
  },
  {
    id: 4,
    title: "Internet of Things & Robotics Workshop",
    event: "Girls in Tech",
    recognition: "5-Day Technical Workshop",
    description:
      "Participated in hands-on learning across robotics, artificial intelligence, electronics, drone simulation, and 3D printing, hosted by Miss Tech and Robotics Association of Nepal.",
    year: "2024",
    image: techImg,
  },
];

const AchievementCard = ({ achievement }: { achievement: AchievementItem }) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40">
      <div className="relative overflow-hidden">
        <img
          src={achievement.image}
          alt={`${achievement.event} achievement`}
          loading="lazy"
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-sm text-gray-200 backdrop-blur-md">
          {achievement.year}
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-start gap-3">
          <div className="mt-1 rounded-lg bg-cyan-400/10 p-2 text-cyan-400">
            <FaTrophy />
          </div>

          <div>
            <p className="text-sm font-medium text-cyan-400">
              {achievement.recognition}
            </p>

            <h3 className="mt-2 text-xl font-semibold text-white">
              {achievement.event}
            </h3>
          </div>
        </div>

        <h4 className="mt-5 text-base font-medium text-gray-200">
          {achievement.title}
        </h4>

        <p className="mt-3 text-sm leading-7 text-gray-400">
          {achievement.description}
        </p>

        {achievement.link && (
          <a
            href={achievement.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
          >
            View Achievement
            <FaExternalLinkAlt />
          </a>
        )}
      </div>
    </article>
  );
};

const Achievement = () => {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
      <header className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
          Recognition & Learning
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Achievements & Experiences
        </h2>

        <p className="mt-5 text-base leading-8 text-gray-400 sm:text-lg">
          Hackathons and technical learning experiences that shaped my
          engineering journey through collaboration, experimentation, and
          solving practical problems with technology.
        </p>
      </header>

      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </section>
    </main>
  );
};

export default Achievement;
