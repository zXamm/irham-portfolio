import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Lenis from "lenis";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import FluidCursor from "./components/FluidCursor";
import Gallery from "./components/Gallery";
import LanyardCard from "./components/LanyardCard";
import Certificates from "./components/Certificates";




const navItems = ["Home", "About", "Skills", "Projects", "Gallery", "Experience", "Certificates"];


export default function App() {
  const [active, setActive] = useState("Home");
  const [lang, setLang] = useState("EN");

  // 1. Track active section for navbar pill
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActive(id.charAt(0).toUpperCase() + id.slice(1));
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // 2. Lenis smooth scrolling  <-- ADDED HERE
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-blue-500 selection:text-white">
      {/* Preloader & Fluid Cursor  <-- ADDED HERE */}
      <Preloader />
      <FluidCursor />

      {/* Top Bar */}
      <header className="fixed top-6 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12">
        {/* Monogram Logo */}
        <a
          href="#home"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-black text-white"
        >
          IZ
        </a>

        {/* Floating Pill Navbar */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-black/90 p-1.5 backdrop-blur-md shadow-lg">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setActive(item)}
              className={`relative px-4 py-1.5 text-sm font-medium transition-colors ${active === item
                ? "text-black"
                : "text-neutral-300 hover:text-white"
                }`}
            >
              {active === item && (
                <motion.span
                  layoutId="activePill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-white -z-10"
                />
              )}
              {item}
            </a>
          ))}
        </nav>

        {/* Right Controls: Language Toggle + Contact */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "EN" ? "BM" : "EN")}
            className="rounded-full bg-black px-3.5 py-2 text-xs font-semibold text-white hover:bg-neutral-800 transition"
          >
            {lang === "EN" ? "EN | BM" : "BM | EN"}
          </button>
          <a
            href="mailto:irhamzainal9@gmail.com"
            className="flex items-center gap-1 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800 transition"
          >
            {lang === "EN" ? "Contact me" : "Hubungi saya"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Mobile Bottom Floating Dock (Android & iPhone safe-area aware) */}
      <nav
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex md:hidden max-w-[92vw] items-center gap-1 overflow-x-auto rounded-full bg-black/90 px-2 py-1.5 backdrop-blur-md shadow-xl border border-white/10"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setActive(item)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${active === item
                ? "bg-white text-black"
                : "text-neutral-300 hover:text-white"
              }`}
          >
            {item}
          </a>
        ))}
      </nav>


      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden px-5 pt-24 pb-20 md:pb-8 md:px-12"
      >
        {/* Hanging Interactive Lanyard Card (scaled cleanly for phones) */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-30 origin-top scale-[0.72] sm:scale-[0.86] md:scale-100">
          <LanyardCard />
        </div>

        {/* Desktop Left Bio & Right Vertical Text */}
        <div className="pointer-events-none hidden md:flex absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 items-center justify-between px-12">
          <div className="max-w-xs space-y-4">
            <div className="h-0.5 w-8 bg-black" />
            <p className="text-2xl font-medium leading-snug text-neutral-500">
              <span className="font-bold text-black">
                {lang === "EN"
                  ? "Computing Infrastructure student"
                  : "Pelajar Infrastruktur Pengkomputeran"}
              </span>{" "}
              {lang === "EN"
                ? "crafting modern web apps, secure APIs, & real-time systems."
                : "membina aplikasi web moden, API selamat, & sistem masa nyata."}
            </p>
          </div>

          <p
            className="text-xs font-semibold tracking-[0.35em] text-neutral-400 uppercase"
            style={{ writingMode: "vertical-rl" }}
          >
            USM • PENANG • MALAYSIA
          </p>
        </div>

        {/* Mobile-Only Bio (sits neatly below lanyard without overlapping) */}
        <div className="relative z-20 mx-auto mb-4 max-w-xs text-center md:hidden">
          <p className="text-sm font-medium leading-relaxed text-neutral-500">
            <span className="font-bold text-black">
              {lang === "EN"
                ? "Computing Infrastructure student"
                : "Pelajar Infrastruktur Pengkomputeran"}
            </span>{" "}
            {lang === "EN"
              ? "crafting modern web apps, secure APIs, & real-time systems."
              : "membina aplikasi web moden, API selamat, & sistem masa nyata."}
          </p>
        </div>

        {/* Giant Background Name */}
        <h1 className="relative z-0 select-none text-center text-[23vw] md:text-[22vw] font-black leading-[0.82] tracking-tighter text-black">
          IRHAM
        </h1>
      </section>



      <About lang={lang} />
      <Skills lang={lang} />
      <Projects lang={lang} />
      <Gallery lang={lang} />
      <Experience lang={lang} />
      <Certificates lang={lang} />
      <Footer lang={lang} />
    </div>
  );
}
