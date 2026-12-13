import { motion } from "framer-motion";

const timeline = [
  {
    period: "Oct 2024 – Oct 2028",
    role: "B.Sc. Computer Science (Computing Infrastructure)",
    org: "Universiti Sains Malaysia (USM)",
    noteEN: "CGPA 3.35 • Focusing on network infrastructure, full-stack systems, and cybersecurity.",
    noteBM: "PNGK 3.35 • Fokus kepada infrastruktur rangkaian, sistem full-stack, dan keselamatan siber.",
  },
  {
    period: "Oct 2026",
    role: "NEXSEC CTF Participant",
    org: "RE:HACK & MCMC",
    noteEN: "Competed in national cybersecurity capture-the-flag challenges covering web & network security.",
    noteBM: "Menyertai cabaran CTF keselamatan siber kebangsaan merangkumi keselamatan web & rangkaian.",
  },
  {
    period: "Mar 2026",
    role: "Varsity Hackathon (VHACK) Participant",
    org: "Universiti Sains Malaysia",
    noteEN: "Engineered a real-time Fraud Risk API & Anomaly Engine under hackathon deadlines.",
    noteBM: "Membangunkan API Risiko Penipuan & Enjin Anomali masa nyata semasa hackathon.",
  },
  {
    period: "Dec 2025",
    role: "Microsoft AI TEACH: Data Analytics Program",
    org: "Microsoft Malaysia",
    noteEN: "Hands-on training in Power BI dashboards, data modeling, and applied AI workflows.",
    noteBM: "Latihan praktikal papan pemuka Power BI, pemodelan data, dan aliran kerja AI.",
  },
  {
    period: "Oct 2023 – Jul 2024",
    role: "Foundation in Engineering",
    org: "Universiti Teknologi MARA (UiTM)",
    noteEN: "Built a strong analytical foundation in mathematics, computing, and engineering principles.",
    noteBM: "Membina asas kukuh dalam matematik, pengkomputeran, dan prinsip kejuruteraan.",
  },
  {
    period: "May 2023",
    role: "Part-Time Staff",
    org: "Cooperative School SK Sri Kerian",
    noteEN: "Managed daily inventory, point-of-sale operations, and customer support.",
    noteBM: "Mengurus inventori harian, operasi jualan, dan khidmat pelanggan.",
  },
];

export default function Experience({ lang }) {
  return (
    <section
      id="experience"
      className="bg-[#0a0a0a] text-white px-6 py-28 md:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-4xl space-y-16">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
            {lang === "EN" ? "Milestones" : "Pencapaian"}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            {lang === "EN" ? "Career " : "Perjalanan "}
            <span className="italic font-normal text-blue-400">
              {lang === "EN" ? "Journey" : "Kerjaya"}
            </span>
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-neutral-800 pl-8 space-y-12">
          {timeline.map((item, index) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="relative"
            >
              {/* Glowing Blue Dot */}
              <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6]" />

              <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                {item.period}
              </p>
              <h3 className="mt-1 text-xl font-bold text-white">{item.role}</h3>
              <p className="text-sm font-medium text-neutral-400">{item.org}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {lang === "EN" ? item.noteEN : item.noteBM}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
