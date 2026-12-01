import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PropTypes from "prop-types";

const WelcomeScreen = ({ onWelcomeComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const completed = useRef(false);

  useEffect(() => {
    // Immediate bypass for web crawlers & bots
    if (
      typeof navigator !== "undefined" &&
      /bot|crawler|spider|crawling|googlebot|bingbot|duckduckbot|baiduspider|yandexbot/i.test(
        navigator.userAgent || ""
      )
    ) {
      onWelcomeComplete();
    }
  }, [onWelcomeComplete]);

  const handleFinish = useCallback(() => {
    if (completed.current) return;
    completed.current = true;
    setIsFading(true);
    setTimeout(() => {
      onWelcomeComplete();
    }, 500);
  }, [onWelcomeComplete]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleFinish();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleFinish]);

  useEffect(() => {
    const start = performance.now();
    const duration = 900; // Fast, elegant load

    const frame = (now) => {
      const elapsed = now - start;
      const p = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(p);

      if (p < 100) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(handleFinish, 200);
      }
    };

    const animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, [handleFinish]);

  return (
    <AnimatePresence>
      {!isFading && (
        <motion.div
          key="welcome"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-between bg-[#06080f] px-6 py-12 text-[#f2f5fa]"
        >
          {/* Top Bar: Location & Skip */}
          <div className="flex w-full max-w-5xl items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#94a3b8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4] animate-ping" />
              <span>Gujarat, India · Digital Experience</span>
            </div>

            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-mono text-[#94a3b8] transition-colors hover:border-[#06b6d4]/40 hover:text-white"
            >
              <span>Skip</span>
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/50">ESC</kbd>
            </button>
          </div>

          {/* Centerpiece: Architectural Monogram & Headline */}
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#0d111c] shadow-[0_0_30px_rgba(6,182,212,0.2)]">
              <span className="font-syne text-xl font-extrabold text-[#f2f5fa]">SD</span>
              <span className="absolute -inset-1 rounded-2xl border border-[#06b6d4]/30" />
            </div>

            <h1 className="font-syne text-3xl font-bold tracking-tight text-[#f2f5fa] sm:text-5xl">
              SHAH DHAIRYA
            </h1>

            <p className="mt-3 text-xs font-mono uppercase tracking-[0.25em] text-[#06b6d4]">
              Computer Engineer · Developer · Researcher · Innovator
            </p>
          </div>

          {/* Bottom Bar: Precision Counter & Line */}
          <div className="w-full max-w-sm space-y-3">
            <div className="flex justify-between text-xs font-mono text-[#94a3b8]">
              <span>System Initialization</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#06b6d4] to-[#22d3ee] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

WelcomeScreen.propTypes = {
  onWelcomeComplete: PropTypes.func.isRequired,
};

export default WelcomeScreen;
