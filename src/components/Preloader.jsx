import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const overlayRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
      )
        .to(logoRef.current, {
          scale: 22,
          opacity: 0,
          duration: 0.85,
          delay: 0.35,
          ease: "power4.inOut",
        })
        .to(
          overlayRef.current,
          {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.35"
        );
    });

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
    >
      <div
        ref={logoRef}
        className="flex h-24 w-24 items-center justify-center rounded-full bg-black text-3xl font-black tracking-tighter text-white shadow-2xl"
      >
        IZ
      </div>
    </div>
  );
}
