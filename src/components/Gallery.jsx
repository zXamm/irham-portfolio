import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

const slides = [
  {
    title: "BusSejiwa Mobile UI",
    subtitle: "Flutter • Real-Time Telemetry",
    color: "from-emerald-600 via-teal-500 to-cyan-400",
    image: "/gallery-bussejiwa.png",
    videoUrl: "", 
  },
  {
    title: "ChiProtector — Fraud Risk API",
    subtitle: "VHACK USM 2026 • Real-Time AML Scoring",
    color: "from-indigo-600 via-blue-500 to-cyan-400",
    image: "/gallery-fraud.png",
    videoUrl: "https://www.youtube.com/watch?v=sTlUyjiBP9k", 
  },
  {
    title: "MusicTrendy Storefront",
    subtitle: "Full-Stack E-Commerce Application",
    color: "from-green-600 via-emerald-500 to-teal-400",
    image: "/gallery-musictrendy.png",
    videoUrl: "https://www.youtube.com/watch?v=xOVP31OSSTU", 
  },
  {
    title: "HR & Payroll Database System",
    subtitle: "Oracle APEX • Workforce Analytics",
    color: "from-blue-700 via-cyan-600 to-teal-500",
    image: "/gallery-hr.png",
    videoUrl: "",
  },
  {
    title: "CS50 Python Flashcard App",
    subtitle: "Python CLI • Active Recall & Stats",
    color: "from-amber-500 via-orange-500 to-rose-400",
    image: "/gallery-flashcard.png",
    videoUrl: "https://www.youtube.com/watch?v=ecmEznwifro", 
  },
  {
    title: "Arduino Automatic Cat Feeder",
    subtitle: "Arduino UNO • Embedded Hardware",
    color: "from-rose-500 via-pink-500 to-orange-400",
    image: "/gallery-arduino.jpg",
    videoUrl: "",
  },
  {
    title: "NEXSEC 2026 CTF",
    subtitle: "RE:HACK & MCMC • MITEC Kuala Lumpur",
    color: "from-sky-600 via-blue-600 to-indigo-600",
    image: "/gallery-nexsec.jpg",
    videoUrl: "",
  },
];

const CARD_GAP = 470;

export default function Gallery({ lang }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);

  const scrollRef = useRef({
    current: 0,
    target: 0,
    isDragging: false,
    startX: 0,
    startTarget: 0,
    dragMoved: false,
  });

  useEffect(() => {
    let animId;
    const total = slides.length;

    const animate = () => {
      const s = scrollRef.current;
      s.current += (s.target - s.current) * 0.095;

      const wrappedIndex = ((Math.round(s.current) % total) + total) % total;
      setActiveIndex((prev) => (prev !== wrappedIndex ? wrappedIndex : prev));

      const gap = window.innerWidth < 640 ? 290 : CARD_GAP;

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let offset = i - s.current;
        offset = ((((offset + total / 2) % total) + total) % total) - total / 2;

        const absOffset = Math.abs(offset);
        const x = offset * gap;
        const y = absOffset * absOffset * 22;
        const rotateZ = offset * 4.5;
        const rotateY = offset * -18;
        const scale = Math.max(0.82, 1 - absOffset * 0.08);
        const opacity = absOffset > 2.3 ? 0 : Math.max(0.4, 1 - absOffset * 0.22);
        const zIndex = Math.round(30 - absOffset * 10);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) perspective(1100px) rotateY(${rotateY.toFixed(
          2
        )}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = zIndex;
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointerDown = (e) => {
    const s = scrollRef.current;
    s.isDragging = true;
    s.dragMoved = false;
    s.startX = e.clientX;
    s.startTarget = s.target;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const s = scrollRef.current;
    if (!s.isDragging) return;
    const dx = e.clientX - s.startX;
    if (Math.abs(dx) > 6) s.dragMoved = true;
    const gap = window.innerWidth < 640 ? 290 : CARD_GAP;
    s.target = s.startTarget - dx / (gap * 0.85);
  };

  const handlePointerUp = (e) => {
    const s = scrollRef.current;
    if (!s.isDragging) return;
    s.isDragging = false;
    s.target = Math.round(s.target);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const goStep = (dir) => {
    scrollRef.current.target = Math.round(scrollRef.current.target) + dir;
  };

  const handleCardClick = (index) => {
    if (scrollRef.current.dragMoved) return;
    const total = slides.length;
    let diff =
      index - (((Math.round(scrollRef.current.target) % total) + total) % total);
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    scrollRef.current.target = Math.round(scrollRef.current.target) + diff;
  };

  const activeSlide = slides[activeIndex];

  return (
    <section
      id="gallery"
      className="overflow-hidden bg-white text-neutral-900 py-28 lg:py-36 select-none"
    >
      {/* Header */}
      <div className="mx-auto max-w-6xl px-6 md:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-3">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            {lang === "EN" ? "Visual " : "Galeri "}
            <span className="italic font-normal text-blue-600">
              {lang === "EN" ? "Gallery" : "Visual"}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 max-w-md">
            {lang === "EN"
              ? "Curated project visuals, UI experiments, and behind-the-scenes moments. Drag or click to explore."
              : "Paparan projek terpilih, eksperimen UI, dan detik pembangunan. Seret atau klik untuk meneroka."}
          </p>
        </div>

        {/* Prev / Next Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => goStep(-1)}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 hover:bg-black hover:text-white transition"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => goStep(1)}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 hover:bg-black hover:text-white transition"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Full-Width Draggable Curved Strip */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: "pan-y" }}
        className="relative mt-14 flex h-[320px] sm:h-[380px] w-full items-center justify-center cursor-grab active:cursor-grabbing"
      >
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            ref={(el) => (cardRefs.current[index] = el)}
            onClick={() => handleCardClick(index)}
            className="absolute w-[260px] sm:w-[440px] aspect-[16/10] overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] will-change-transform cursor-pointer"
          >
            <div
              className={`relative h-full w-full bg-gradient-to-br ${slide.color}`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                draggable={false}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="h-full w-full object-cover"
              />

              {/* Subtle Video Badge on Cards That Have a Demo Video */}
              {slide.videoUrl && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  <Play className="h-3 w-3 fill-white" />
                  Demo
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Centered Caption, Counter & Watch Demo Button */}
      <div className="mt-8 text-center space-y-1.5 px-6">
        <h3 className="text-base sm:text-lg font-bold text-neutral-900">
          {activeSlide.title}
        </h3>
        <p className="text-xs sm:text-sm text-neutral-500">
          {activeSlide.subtitle}
        </p>
        <p className="pt-0.5 text-xs font-mono text-neutral-400">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(slides.length).padStart(2, "0")}
        </p>

        {activeSlide.videoUrl && (
          <div className="pt-3">
            <a
              href={activeSlide.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-600 transition"
            >
              <Play className="h-3.5 w-3.5 fill-white" />
              {lang === "EN" ? "Watch Demo Video" : "Tonton Video Demo"}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
