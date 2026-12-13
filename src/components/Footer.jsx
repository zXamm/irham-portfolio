import { ArrowUpRight, ArrowUp } from "lucide-react";

export default function Footer({ lang }) {
  return (
    <footer className="bg-[#050505] text-white px-6 pt-24 pb-24 md:pb-10 md:px-12 border-t border-neutral-900 overflow-hidden">
      <div className="mx-auto max-w-6xl space-y-20">
        {/* Top CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight max-w-xl leading-tight">
            {lang === "EN" ? (
              <>
                Have a project or internship in mind?{" "}
                <span className="italic font-normal text-blue-400">
                  Let&apos;s talk.
                </span>
              </>
            ) : (
              <>
                Ada projek atau peluang latihan industri?{" "}
                <span className="italic font-normal text-blue-400">
                  Mari berbincang.
                </span>
              </>
            )}
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:irhamzainal9@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-neutral-200 transition"
            >
              irhamzainal9@gmail.com
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-800 px-5 py-3 text-sm font-semibold text-neutral-300 hover:border-white hover:text-white transition"
            >
              {lang === "EN" ? "Back to top" : "Ke atas"}
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* 3-Column Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 border-t border-neutral-900 pt-12 text-sm">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Menu
            </p>
            <ul className="space-y-2 text-neutral-300">
              {["Home", "About", "Skills", "Projects", "Experience"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-white transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Social
            </p>
            <ul className="space-y-2 text-neutral-300">
              <li>
                <a
                  href="https://www.linkedin.com/in/irham-zainal"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/zXamm"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  GitHub ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Status
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {lang === "EN" ? "Open for Internship (2027)" : "Terbuka untuk Latihan Industri"}
            </div>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Muhammad Irham bin Zainal. All rights reserved.</p>
          <p>Universiti Sains Malaysia • Computing Infrastructure</p>
        </div>

      </div>
    </footer>
  );
}
