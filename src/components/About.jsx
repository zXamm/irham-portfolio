import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  MapPin,
  Briefcase,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

export default function About({ lang }) {
  const details = [
    {
      icon: GraduationCap,
      label: lang === "EN" ? "Role" : "Peranan",
      value:
        lang === "EN"
          ? "Computer Science majoring in Computing Infrastructure"
          : "Pelajar Sains Komputer dalam Infrastruktur Pengkomputeran",
    },
    {
      icon: MapPin,
      label: lang === "EN" ? "Location" : "Lokasi",
      value: "Parit Buntar, Perak / USM Penang",
    },
    {
      icon: Briefcase,
      label: lang === "EN" ? "Status" : "Status",
      value:
        lang === "EN"
          ? "Internship Available (15 Feb – 1 Aug 2027)"
          : "Tersedia untuk Latihan Industri (15 Feb – 1 Ogos 2027)",
      highlight: true,
    },
    {
      icon: ShieldCheck,
      label: lang === "EN" ? "Focus" : "Fokus",
      value: "Cybersecurity, web development, and software engineering",
    },
  ];

  const bioEN = [
    "I am a Computer Science student at Universiti Sains Malaysia, driven by a deep curiosity about how complex digital systems communicate and stay secure. My academic journey began with a Foundation in Engineering, which gave me a structured, analytical approach to problem-solving before I fully committed to software and networking.",
    "I enjoy bridging the gap between hardware and software. My technical toolkit includes programming in Python, C++, C#, C, and HTML. I enjoy applying these foundational languages to hands-on projects, such as designing and building an automated Arduino system. To broaden my analytical capabilities, I also completed a CS50 Python Certificate and explored data visualization through the Microsoft AI TEACH program using Power BI.",
    "Currently, I am focusing my career path on cybersecurity, with a specific interest in network security. I thrive in collaborative team environments where I can use my debugging skills to identify system vulnerabilities and design resilient infrastructures. I am highly adaptable and always eager to learn new technologies, and I am actively looking to connect with professionals, internships, and opportunities in the IT and security fields.",
  ];

  const bioBM = [
    "Saya merupakan pelajar Sains Komputer di Universiti Sains Malaysia yang didorong oleh rasa ingin tahu mendalam tentang bagaimana sistem digital kompleks berkomunikasi dan kekal selamat. Perjalanan akademik saya bermula dengan Asasi Kejuruteraan, yang membentuk pendekatan penyelesaian masalah yang berstruktur dan analitikal sebelum saya menumpukan sepenuh perhatian kepada perisian dan rangkaian.",
    "Saya gemar menghubungkan perkakasan dan perisian. Kemahiran teknikal saya merangkumi pengaturcaraan dalam Python, C++, C#, C, dan HTML. Saya suka mengaplikasikan bahasa asas ini dalam projek praktikal seperti mereka bentuk dan membina sistem Arduino automatik. Untuk memperluas keupayaan analitikal, saya turut menamatkan Sijil CS50 Python serta meneroka visualisasi data menggunakan Power BI melalui program Microsoft AI TEACH.",
    "Kini, saya memfokuskan hala tuju kerjaya saya dalam bidang keselamatan siber, dengan minat khusus terhadap keselamatan rangkaian. Saya selesa bekerja dalam persekitaran berpasukan untuk menggunakan kemahiran penyahpepijatan bagi mengenal pasti kerentanan sistem dan membina infrastruktur yang berdaya tahan. Saya mudah menyesuaikan diri, sentiasa bersedia mempelajari teknologi baharu, dan aktif mencari peluang jaringan, latihan industri, serta kerjaya dalam bidang IT dan keselamatan.",
  ];

  const paragraphs = lang === "EN" ? bioEN : bioBM;

  return (
    <section
      id="about"
      className="relative bg-[#0a0a0a] text-white px-6 py-28 md:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Section Tag */}
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          {lang === "EN" ? "About Me" : "Tentang Saya"}
        </div>

        {/* Big Editorial Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight max-w-4xl"
        >
          {lang === "EN" ? (
            <>
              I am Irham, building systems that are secure, scalable, &{" "}
              <span className="italic font-normal text-blue-400">
                effortless to use.
              </span>
            </>
          ) : (
            <>
              Saya Irham, membina sistem yang selamat, berskala, &{" "}
              <span className="italic font-normal text-blue-400">
                mudah digunakan.
              </span>
            </>
          )}
        </motion.h2>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Bio & Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-neutral-400">
              {paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-neutral-200 transition"
              >
                {lang === "EN" ? "View projects" : "Lihat projek"}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="mailto:irhamzainal9@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-6 py-3 text-sm font-semibold text-white hover:border-white transition"
              >
                {lang === "EN" ? "Contact me" : "Hubungi saya"}
              </a>
              <a
                href="/Resume_Intern_Irham.pdf"
                download="Resume_Intern_Irham.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
              >
                <Download className="h-4 w-4" />
                {lang === "EN" ? "Download CV" : "Muat Turun CV"}
              </a>
            </div>
          </motion.div>

          {/* Right Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8 space-y-6"
          >
            {details.map(({ icon: Icon, label, value, highlight }) => (
              <div
                key={label}
                className="flex items-start gap-4 border-b border-neutral-800/80 pb-5 last:border-none last:pb-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-800 text-blue-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                    {label}
                  </p>
                  <p
                    className={`mt-1 text-sm sm:text-base font-medium ${
                      highlight ? "text-emerald-400" : "text-neutral-100"
                    }`}
                  >
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
