import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
    {
        title: "BusSejiwa",
        image: "/gallery-1.png",
        descEN: "Malaysia real-time bus safety, live tracking, and telemetry mobile app.",
        descBM: "Aplikasi mudah alih keselamatan, penjejakan langsung, dan telemetri bas Malaysia.",
        tags: ["Flutter", "Dart", "Firebase", "GTFS-RT"],
        gradient: "from-blue-600/20 via-cyan-500/10 to-neutral-900/5",
        link: "https://github.com/naqqib/busSejiwa.git",
    },
    {
        title: "Fraud Risk API & Anomaly Engine",
        image: "/gallery-2.png",
        descEN: "Real-time transaction risk scoring and anomaly detection API built for VHACK USM 2026.",
        descBM: "API pemarkahan risiko transaksi masa nyata dan pengesanan anomali untuk VHACK USM 2026.",
        tags: ["Python", "REST API", "Security", "VHACK 2026"],
        gradient: "from-indigo-600/20 via-blue-500/10 to-neutral-900/5",
        link: "https://github.com/hahafizu05/vhack_project.git",
    },
    {
        title: "MusicTrendy",
        image: "/gallery-3.png",
        descEN: "Full-stack e-commerce storefront for premium musical instruments and gear.",
        descBM: "Kedai e-dagang full-stack untuk alat muzik premium dan aksesori.",
        tags: ["Full-Stack", "JavaScript", "HTML/CSS"],
        gradient: "from-violet-600/20 via-purple-500/10 to-neutral-900/5",
        link: "https://github.com/zXamm/MusicTrendy.git",
    },
    {
        title: "HR & Payroll Database System",
        image: "/gallery-4.png",
        descEN: "Centralized relational database automating employee records and payroll workflows.",
        descBM: "Pangkalan data berpusat yang mengautomasikan rekod pekerja dan aliran kerja gaji.",
        tags: ["Oracle APEX", "SQL", "Database Design"],
        gradient: "from-emerald-600/20 via-teal-500/10 to-neutral-900/5",
        link: "https://github.com/",
    },
    {
        title: "Flashcard Study App",
        image: "/gallery-5.png",
        descEN: "Interactive flashcard application for active recall, quiz practice, and faster exam revision.",
        descBM: "Aplikasi kad imbas interaktif untuk latihan kuiz dan ulang kaji peperiksaan yang lebih pantas.",
        tags: ["Python", "CLI", "CS50", "Study Tool"],
        gradient: "from-amber-500/20 via-orange-500/10 to-neutral-900/5",
        link: "https://github.com/zXamm/cs50.git",
    },

];

export default function Projects({ lang }) {
    return (
        <section
            id="projects"
            className="bg-white text-neutral-900 px-6 py-28 md:px-12 lg:py-36"
        >
            <div className="mx-auto max-w-6xl space-y-14">
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
                            {lang === "EN" ? "Selected Work" : "Karya Terpilih"}
                        </p>
                        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
                            {lang === "EN" ? "My Latest " : "Projek "}
                            <span className="italic font-normal text-blue-600">
                                {lang === "EN" ? "Projects" : "Terkini"}
                            </span>
                        </h2>
                    </div>

                    <a
                        href="https://www.linkedin.com/in/irham-zainal"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 transition"
                    >
                        {lang === "EN" ? "View All Projects" : "Lihat Semua Projek"}
                        <ArrowUpRight className="h-4 w-4" />
                    </a>
                </div>

                {/* 2-Column Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            className="group flex flex-col justify-between rounded-3xl border border-neutral-200 bg-[#fafafa] p-5 hover:border-blue-500/40 hover:shadow-lg transition-all"
                        >
                            {/* 16:10 Preview Box (replace with <img> later) */}
                            <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient} border border-neutral-200/70 flex items-center justify-center`}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <span className="text-sm font-semibold tracking-wider uppercase text-neutral-500">
                                    {project.title} Preview
                                </span>
                            </div>


                            {/* Tags + Details */}
                            <div className="mt-6 flex items-end justify-between gap-4">
                                <div className="space-y-3">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full bg-white border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-xl font-bold">{project.title}</h3>
                                    <p className="text-sm text-neutral-500 leading-relaxed">
                                        {lang === "EN" ? project.descEN : project.descBM}
                                    </p>
                                </div>

                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Open ${project.title}`}
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-white group-hover:bg-blue-600 transition-colors"
                                >
                                    <ArrowUpRight className="h-5 w-5" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
