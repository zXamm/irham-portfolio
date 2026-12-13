import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const LINKEDIN_CERTS_URL =
  "https://www.linkedin.com/in/irham-zainal/details/certifications/";

const certificates = [
  {
    title: "Assets, Threats, and Vulnerabilities",
    issuer: "Google",
    date: "Dec 2026",
    credentialId: "RRINI7UD7KCA",
    category: "Cybersecurity",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "HackTheWeb CTF 2026 — Web Security Capture The Flag",
    issuer: "Peshawar Pentesters",
    date: "Dec 2026",
    credentialId: "HTW26-EDXJ-WETU",
    category: "Cybersecurity",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Tools of the Trade: Linux and SQL",
    issuer: "Google",
    date: "Dec 2026",
    credentialId: "10VV0D5XKCDN",
    category: "Cybersecurity",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "AI for App Deployment",
    issuer: "Google",
    date: "Nov 2026",
    credentialId: "2Z7X5E91C4MY",
    category: "AI & Cloud",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Google AI for App Deployment",
    issuer: "Coursera",
    date: "Nov 2026",
    credentialId: "",
    category: "AI & Cloud",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "AI Fundamentals",
    issuer: "Google",
    date: "Nov 2026",
    credentialId: "L5E14IA1S97E",
    category: "AI & Cloud",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Connect and Protect: Networks and Network Security",
    issuer: "Google",
    date: "Oct 2026",
    credentialId: "5BJ9TYKUDU2N",
    category: "Cybersecurity",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Play It Safe: Manage Security Risks",
    issuer: "Google",
    date: "Oct 2026",
    credentialId: "AO2RQRTUL6EH",
    category: "Cybersecurity",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    date: "Oct 2026",
    credentialId: "17SFC69B4S6L",
    category: "Cybersecurity",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Cybersecurity for Everyone",
    issuer: "University of Maryland",
    date: "Oct 2026",
    credentialId: "O6U4F9LCW0E5",
    category: "Cybersecurity",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Google Cloud Computing Foundations: Infrastructure in Google Cloud",
    issuer: "Google",
    date: "Sep 2026",
    credentialId: "28154733",
    category: "AI & Cloud",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Google Cloud Computing Foundations: Cloud Computing Fundamentals",
    issuer: "Google",
    date: "Sep 2026",
    credentialId: "28108583",
    category: "AI & Cloud",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Gemini Certification for Students (K12)",
    issuer: "Google",
    date: "Sep 2026",
    credentialId: "479946225",
    category: "AI & Cloud",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Scrum Certification + Scrum Master + Agile Scrum Training",
    issuer: "EC-Council",
    date: "Sep 2026",
    credentialId: "",
    category: "Other",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Understanding Digital Transformation",
    issuer: "MyDIGITAL Corporation",
    date: "Sep 2026",
    credentialId: "4XT2K3SLGXBM",
    category: "Other",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Microsoft AI TECH",
    issuer: "Microsoft",
    date: "Dec 2025",
    credentialId: "",
    category: "AI & Cloud",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Technical Presentation Workshop",
    issuer: "Universiti Sains Malaysia",
    date: "Dec 2025",
    credentialId: "",
    category: "Other",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "CS50 Python Certificate",
    issuer: "CS50",
    date: "Sep 2025",
    credentialId: "",
    category: "Programming",
    link: LINKEDIN_CERTS_URL,
  },
  {
    title: "Foundational C# with Microsoft",
    issuer: "freeCodeCamp",
    date: "Mar 2025",
    credentialId: "zxamm-fcswm",
    category: "Programming",
    link: LINKEDIN_CERTS_URL,
  },
];

const categories = ["All", "Cybersecurity", "AI & Cloud", "Programming", "Other"];

export default function Certificates({ lang }) {
  const [selected, setSelected] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    selected === "All"
      ? certificates
      : certificates.filter((c) => c.category === selected);

  const visibleCerts =
    selected === "All" && !showAll ? filtered.slice(0, 6) : filtered;

  return (
    <section
      id="certificates"
      className="bg-[#0a0a0a] text-white px-6 py-28 md:px-12 lg:py-36 border-t border-neutral-900"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Heading Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
              {lang === "EN"
                ? `Proof of Learning (${certificates.length})`
                : `Bukti Pembelajaran (${certificates.length})`}
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              {lang === "EN" ? "Licenses & " : "Lesen & "}
              <span className="italic font-normal text-blue-400">
                {lang === "EN" ? "Certifications" : "Pensijilan"}
              </span>
            </h2>
          </div>

          <a
            href={LINKEDIN_CERTS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-neutral-700 px-5 py-2.5 text-sm font-semibold text-white hover:border-white transition"
          >
            {lang === "EN" ? "View on LinkedIn" : "Lihat di LinkedIn"}
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelected(cat);
                setShowAll(false);
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                selected === cat
                  ? "bg-white text-black"
                  : "border border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-600 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Column Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCerts.map((cert, index) => (
            <motion.div
              key={`${cert.title}-${cert.issuer}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: (index % 6) * 0.04 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 hover:border-blue-500/50 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-neutral-800 px-3 py-1 text-[11px] font-semibold text-neutral-300">
                    {cert.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-400">
                    {cert.issuer} •{" "}
                    <span className="text-neutral-500">{cert.date}</span>
                  </p>
                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-[11px] text-neutral-500">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-800">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition"
                >
                  {lang === "EN" ? "Show credential" : "Lihat kelayakan"}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show All / Show Less Toggle (when on "All") */}
        {selected === "All" && filtered.length > 6 && (
          <div className="flex justify-center pt-2">
            <button
              onClick={() => setShowAll(!showAll)}
              className="rounded-full border border-neutral-700 px-6 py-2.5 text-sm font-semibold text-white hover:border-white hover:bg-white/5 transition"
            >
              {showAll
                ? lang === "EN"
                  ? "Show Less"
                  : "Tunjuk Sedikit"
                : lang === "EN"
                ? `Show All ${filtered.length} Certifications`
                : `Tunjuk Semua ${filtered.length} Sijil`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
