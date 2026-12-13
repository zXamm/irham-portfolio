import { motion } from "framer-motion";

const skillsData = [
  {
    name: "Python",
    subtitle: "APIs, Scripting & CS50",
    color: "#3776AB",
    badgeBg: "rgba(55, 118, 171, 0.12)",
    percent: 70,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "JavaScript",
    subtitle: "React, Vite & Core Logic",
    color: "#EAB308",
    badgeBg: "rgba(234, 179, 8, 0.14)",
    percent: 70,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "HTML & CSS",
    subtitle: "Tailwind & Responsive UI",
    color: "#E34F26",
    badgeBg: "rgba(227, 79, 38, 0.12)",
    percent: 70,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "C / C++",
    subtitle: "Systems & Arduino",
    color: "#00599C",
    badgeBg: "rgba(0, 89, 156, 0.12)",
    percent: 70,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  {
    name: "C#",
    subtitle: "Microsoft Foundational C#",
    color: "#68217A",
    badgeBg: "rgba(104, 33, 122, 0.12)",
    percent: 70,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  },
  {
    name: "Flutter & Dart",
    subtitle: "Cross-Platform Mobile",
    color: "#02569B",
    badgeBg: "rgba(2, 86, 155, 0.12)",
    percent: 70,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
  },
  {
    name: "SQL & Oracle",
    subtitle: "Relational DB & APEX",
    color: "#F80000",
    badgeBg: "rgba(248, 0, 0, 0.10)",
    percent: 70,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
  },
  {
    name: "Linux & Security",
    subtitle: "Kali Linux & Networking",
    color: "#06B6D4",
    badgeBg: "rgba(6, 182, 212, 0.12)",
    percent: 70,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
];

const RADIUS = 38;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function Skills({ lang }) {
  return (
    <section
      id="skills"
      className="bg-[#f8f9fb] text-neutral-900 px-6 py-28 md:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-6xl space-y-14">
        {/* Heading */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
            {lang === "EN" ? "Tech Stack" : "Teknologi"}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            {lang === "EN" ? "Skills & " : "Kemahiran & "}
            <span className="italic font-normal text-blue-600">
              {lang === "EN" ? "Tools" : "Alatan"}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 max-w-xl">
            {lang === "EN"
              ? "Technologies I leverage to build modern web apps, APIs, and secure systems."
              : "Teknologi yang saya gunakan untuk membina aplikasi web moden, API, dan sistem selamat."}
          </p>
        </div>

        {/* 4-Column Centered Ring Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((skill, index) => {
            const strokeOffset =
              CIRCUMFERENCE - (skill.percent / 100) * CIRCUMFERENCE;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-white px-6 py-9 text-center shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] transition-shadow duration-300"
              >
                {/* Soft Brand-Colored Top Glow on Hover */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${skill.color}26 0%, transparent 65%)`,
                  }}
                />

                {/* Circular Progress Ring + Tech Logo */}
                <div className="relative z-10 flex h-24 w-24 items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 96 96">
                    {/* Background Track */}
                    <circle
                      cx="48"
                      cy="48"
                      r={RADIUS}
                      fill="none"
                      stroke="#f1f5f9"
                      strokeWidth="5"
                    />
                    {/* Animated Colored Ring */}
                    <motion.circle
                      cx="48"
                      cy="48"
                      r={RADIUS}
                      fill="none"
                      stroke={skill.color}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={CIRCUMFERENCE}
                      initial={{ strokeDashoffset: CIRCUMFERENCE }}
                      whileInView={{ strokeDashoffset: strokeOffset }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 1.1,
                        delay: index * 0.06,
                        ease: "easeOut",
                      }}
                    />
                  </svg>

                  {/* Centered Official Logo */}
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="absolute h-10 w-10 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Title & Subtitle */}
                <h3 className="relative z-10 mt-5 text-lg font-bold text-neutral-900">
                  {skill.name}
                </h3>
                <p className="relative z-10 mt-1 text-xs text-neutral-400">
                  {skill.subtitle}
                </p>

                {/* Tinted Intermediate Pill Badge */}
                <span
                  className="relative z-10 mt-5 inline-block rounded-lg px-3.5 py-1 text-xs font-bold tracking-wide"
                  style={{
                    backgroundColor: skill.badgeBg,
                    color: skill.color,
                  }}
                >
                  {lang === "EN" ? "Intermediate" : "Pertengahan"}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
