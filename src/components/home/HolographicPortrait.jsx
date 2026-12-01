import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CircleDot, Code2 } from "lucide-react";
import PropTypes from "prop-types";
import CountUp from "@/components/reactbits/CountUp";

const statNumber = (value) => parseInt(String(value), 10) || 0;
const statSuffix = (value) => String(value).replace(/^[0-9]+/, "");

export function HolographicPortrait({ stats = [] }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Raw mouse offset normalized from -1 to 1
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth physics springs
  const springConfig = { damping: 25, stiffness: 220, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [14, -14]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-16, 16]), springConfig);
  const glareX = useTransform(x, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(y, [-0.5, 0.5], [0, 100]);

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(nx);
    y.set(ny);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{ perspective: 1200 }}
      className="relative mx-auto mt-6 w-full max-w-[410px] lg:mt-0"
    >
      {/* Ambient cyan depth aura */}
      <div className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-to-br from-[#06b6d4]/25 via-[#22d3ee]/15 to-transparent blur-[85px]" />

      <motion.div
        ref={cardRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative overflow-hidden rounded-[2.2rem] border border-white/15 bg-gradient-to-b from-[#0d111c]/95 via-[#0a0e1a]/95 to-[#04060b]/98 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(6,182,212,0.22)] backdrop-blur-2xl ring-1 ring-white/10 transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(0,0,0,0.9),0_0_55px_rgba(6,182,212,0.35)]"
      >
        {/* Dynamic Holographic Glare Reflection */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-30 rounded-[2.2rem] opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0.35 : 0,
            background: `radial-gradient(400px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.4), transparent 70%)`,
          }}
        />

        {/* Holographic scanning laser hairline */}
        <div className="pointer-events-none absolute inset-x-0 z-20 h-24 bg-gradient-to-b from-transparent via-[#06b6d4]/20 to-transparent animate-pulse opacity-60 [animation-duration:3.5s]" />

        {/* ── Inner Photo Container ───────────────────────────────────────── */}
        <div
          style={{ transform: "translateZ(30px)" }}
          className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#06080f]"
        >
          <picture>
            <source srcSet="/passport.webp" type="image/webp" />
            <img
              src="/passport.png"
              alt="Shah Dhairya"
              width="380"
              height="475"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-top filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 hover:scale-[1.03]"
            />
          </picture>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080f] via-[#06080f]/30 to-transparent" />

          {/* Floating Parallax Badge: Open to Work */}
          <div
            style={{ transform: "translateZ(50px)" }}
            className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-black/60 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-300 shadow-lg backdrop-blur-md"
          >
            <CircleDot size={10} className="text-cyan-400 animate-pulse" />
            Open to work
          </div>

          {/* Floating Parallax Badge: Full-Stack */}
          <div
            style={{ transform: "translateZ(45px)" }}
            className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#06b6d4]/35 bg-[#06b6d4]/20 px-2.5 py-1 text-[9px] font-semibold tracking-wider text-[#38bdf8] backdrop-blur-md"
          >
            <Code2 size={11} />
            <span>Full-Stack</span>
          </div>

          {/* Bottom Identity Overlay */}
          <div
            style={{ transform: "translateZ(40px)" }}
            className="absolute inset-x-0 bottom-0 p-5"
          >
            <div className="inline-flex items-center gap-1.5 rounded-md border border-[#06b6d4]/30 bg-[#06b6d4]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
              Digital Architect
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-md">
              Shah Dhairya
            </h2>
            <p className="mt-1 text-xs font-medium leading-relaxed text-white/80">
              Computer Engineering, ADIT (CVM University), Anand
            </p>
          </div>
        </div>

        {/* ── Metric Statistics Strip ─────────────────────────────────────── */}
        <div
          style={{ transform: "translateZ(20px)" }}
          className="grid grid-cols-4 gap-1.5 p-3"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-1.5 py-3 text-center transition-colors hover:border-[#06b6d4]/40 hover:bg-white/[0.05]"
            >
              <div className="font-display text-lg font-extrabold text-white">
                <CountUp to={statNumber(stat.value)} suffix={statSuffix(stat.value)} />
              </div>
              <div className="mt-0.5 text-[7px] uppercase tracking-[0.12em] text-white/50">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

HolographicPortrait.propTypes = {
  stats: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string,
      label: PropTypes.string,
    })
  ),
};
