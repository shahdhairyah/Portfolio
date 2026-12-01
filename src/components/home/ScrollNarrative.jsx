import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CHAPTERS = [
  { id: "hero", num: "01", label: "Identity" },
  { id: "about", num: "02", label: "Philosophy" },
  { id: "work", num: "03", label: "Selected Work" },
  { id: "stack", num: "04", label: "Capabilities" },
  { id: "contact", num: "05", label: "Connect" },
];

export function ScrollNarrative() {
  const [activeChapter, setActiveChapter] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -40% 0px",
        threshold: 0,
      }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      aria-label="Page scroll narrative"
      className="fixed left-5 xl:left-8 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col gap-3.5 select-none"
    >
      <div className="flex flex-col gap-3 relative py-2">
        {/* Subtle connecting vertical hairline */}
        <div className="absolute left-[9px] top-2 bottom-2 w-px bg-white/10" />

        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollTo(ch.id)}
              className="group flex items-center gap-3 text-left transition-all duration-200 cursor-pointer outline-none"
            >
              {/* Indicator Node */}
              <div className="relative flex items-center justify-center w-[19px] h-[19px] shrink-0 z-10">
                {isActive ? (
                  <motion.div
                    layoutId="narrative-active"
                    className="w-2.5 h-2.5 rounded-full bg-[#06b6d4] shadow-[0_0_12px_#06b6d4]"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                ) : (
                  <div className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-white/70 group-hover:scale-125 transition-all" />
                )}
              </div>

              {/* Chapter Tag & Label */}
              <div
                className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-200 ${
                  isActive
                    ? "text-[#38bdf8] opacity-100 translate-x-0"
                    : "text-white/30 opacity-60 hover:opacity-100 group-hover:translate-x-1"
                }`}
              >
                <span className="font-semibold">{ch.num}</span>
                <span className="hidden group-hover:inline xl:inline font-sans capitalize tracking-normal text-xs text-white/80">
                  {ch.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
