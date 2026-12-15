import { useEffect, useState, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowLeft,
  X,
  BookOpen,
  FileText,
  Code2,
  Send,
  Sparkles,
  Globe,
  Rocket,
  Briefcase,
  ArrowRight,
  Command,
  MapPin,
} from "lucide-react";
import {
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiMysql,
  SiTailwindcss,
  SiVite,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { SEO } from "@/components/SEO";
import { identity, socials } from "@/data/profile";
import { projects } from "@/data/projects";
import { EASE } from "@/components/home/ease";
import { GithubIcon, LinkedinIcon } from "@/components/home/effects";
import { TerminalCard } from "@/components/home/cards";
import Aurora from "@/components/reactbits/Aurora";
import BlurText from "@/components/reactbits/BlurText";
import DecryptedText from "@/components/reactbits/DecryptedText";
import ShinyText from "@/components/reactbits/ShinyText";
import GradientText from "@/components/reactbits/GradientText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import Magnet from "@/components/reactbits/Magnet";
import StarBorder from "@/components/reactbits/StarBorder";
import CountUp from "@/components/reactbits/CountUp";
import DotGrid from "@/components/reactbits/DotGrid";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { HolographicPortrait } from "@/components/home/HolographicPortrait";
import { ScrollNarrative } from "@/components/home/ScrollNarrative";
import { hackathons } from "@/data/achievements";
import { paper } from "@/data/portfolio2026";
import "./home2026.css";

const TICKER = [
  "React", "PHP", "Python", "Node.js", "MySQL",
  "Tailwind CSS", "REST APIs", "Git", "GitHub", "Vite",
];

const STACK = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "Python", icon: SiPython, color: "#FFD43B" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#E6EDF3" },
];

const floatingIcons = [
  { icon: Code2, pos: "top-[18%] left-[2%]", anim: "4.2s", size: 20 },
  { icon: Globe, pos: "bottom-[30%] left-[2%]", anim: "5.1s", size: 18 },
  { icon: Rocket, pos: "top-[22%] right-[2%]", anim: "3.9s", size: 20 },
  { icon: Sparkles, pos: "bottom-[34%] right-[2%]", anim: "4.7s", size: 18 },
];

const statNumber = (value) => parseInt(String(value), 10) || 0;
const statSuffix = (value) => String(value).replace(/^\d+/, "");

const personJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shah Dhairya",
    alternateName: ["Dhairya Shah", "shahdhairyah"],
    url: "https://shahdhairyah.in/",
    image: "https://shahdhairyah.in/og-image.png",
    jobTitle: "Full-Stack Developer & Digital Architect",
    sameAs: [
      "https://github.com/shahdhairyah",
      "https://www.linkedin.com/in/shahdhairyah/",
      "https://leetcode.com/shahdhairyah",
      "https://www.instagram.com/shahdhairyah",
    ],
    knowsAbout: [
      "React",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "PHP",
      "Python",
      "MySQL",
      "Tailwind CSS",
      "REST APIs",
      "Full-Stack Web Development",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "A.D. Patel Institute of Technology (ADIT), CVM University",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Shah Dhairya Portfolio",
    url: "https://shahdhairyah.in/",
    author: {
      "@type": "Person",
      name: "Shah Dhairya",
    },
  },
];

const highlightedSlugs=["sfic-2026","ijrti-research-paper-2026","hackout-26","bbit-creato-2024","SSIP-2023"];
const honors=highlightedSlugs.map(slug=>hackathons.find(h=>h.slug===slug)).filter(Boolean);

function Modal({item,onClose}){const ref=useRef(null),[index,setIndex]=useState(0);const gallery=item?.data.gallery||[];useEffect(()=>setIndex(0),[item]);useEffect(()=>{const dialog=ref.current;if(!item||!dialog)return;const prev=document.activeElement,overflow=document.body.style.overflow;dialog.showModal();document.body.style.overflow="hidden";return()=>{dialog.close();document.body.style.overflow=overflow;prev?.focus?.();};},[Boolean(item)]);if(!item)return null;const p=item.data;const shift=delta=>setIndex(i=>(i+delta+gallery.length)%gallery.length);return <dialog ref={ref} className="sd-dialog" aria-labelledby="sd-dialog-title" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===ref.current)onClose();}} onKeyDown={e=>{if(gallery.length>1&&e.key==="ArrowLeft")shift(-1);if(gallery.length>1&&e.key==="ArrowRight")shift(1);}}><div className="sd-dialog-body"><button className="sd-close" aria-label="Close dialog" onClick={onClose}><X/></button><span className="sd-kicker">{p.badge||p.status} / {p.year}</span><h2 id="sd-dialog-title">{p.title}</h2><><p>{p.text}</p>{gallery.length>0&&<><img className="sd-gallery-img" src={gallery[index]} alt={p.captions?.[index]||p.title+" photo "+(index+1)}/><div className="sd-gallery-controls"><button aria-label="Previous photo" onClick={()=>shift(-1)} disabled={gallery.length<2}><ArrowLeft/></button><span>{index+1} / {gallery.length}</span><button aria-label="Next photo" onClick={()=>shift(1)} disabled={gallery.length<2}><ArrowRight/></button></div><p>{p.captions?.[index]}</p></>}<Link className="sd-btn" to={"/achievements/"+p.slug} onClick={onClose}>Details & evidence <ArrowUpRight size={17}/></Link></></div></dialog>;}

const Home = () => {
  const location = useLocation();
  const github = socials.find((s) => s.label === "GitHub")?.href;
  const linkedin = socials.find((s) => s.label === "LinkedIn")?.href;
  const [modal,setModal]=useState(null);
  const stats=[{value:String(projects.length),label:"Projects"},{value:String(hackathons.length),label:"Milestones"},{value:"1",label:"Research paper"},{value:"18",label:"First published"}];

  useEffect(() => {
    if (location.state?.scrollTo) {
      const el = document.getElementById(location.state.scrollTo);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.state]);

  return (
    <ClickSpark color="#38bdf8" count={12} size={16} radius={36} className="w-full overflow-hidden bg-[#06080f]">
      <SEO
        title="Shah Dhairya – Full-Stack Developer & Digital Architect"
        description="Portfolio of Shah Dhairya, a full-stack developer building fast, modern web applications with React, Node.js, Python, and PHP. Explore selected projects, technical stack, and achievements."
        path="/"
        keywords="Shah Dhairya, Dhairya Shah, full-stack developer, React developer, PHP developer, web developer, software engineer, portfolio, Gujarat India"
        jsonLd={personJsonLd}
      />

      <ScrollNarrative />

      {/* HERO */}
      <section id="hero" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
        <Aurora
          className="absolute inset-0"
          colorStops={["#06b6d4", "#22d3ee", "#1e3a8a", "#38bdf8"]}
          speed={0.55}
          amplitude={1.15}
          opacity={0.85}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,#06080f_78%)]" />
        <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:58px_58px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]" />

        {floatingIcons.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.6 + i * 0.1 }}
              className={`absolute hidden xl:block ${item.pos} z-20 rounded-xl border border-[#06b6d4]/25 bg-white/[0.04] p-3 text-[#38bdf8]/80 backdrop-blur-md animate-bounce`}
              style={{ animationDuration: item.anim }}
            >
              <Icon size={item.size} />
            </motion.div>
          );
        })}

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-32">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px] xl:gap-14">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <ShinyText
                  text="Available for freelance & collaborations"
                  color="#8f8f8f"
                  shineColor="#ffffff"
                  speed={4}
                  className="text-[10px] font-medium uppercase tracking-[0.2em]"
                />
              </div>

              <h1 className="mt-8 select-none font-display font-extrabold leading-[0.82] tracking-[-0.05em]">
                <BlurText
                  as="span"
                  text="Shah"
                  trigger="load"
                  delay={110}
                  className="block text-[clamp(4rem,15vw,9.5rem)] text-white"
                />
                <GradientText
                  className="mt-1 block text-[clamp(2.5rem,13.5vw,8.7rem)] leading-[0.85] lg:text-[clamp(3.3rem,8vw,6.5rem)]"
                  colors={["#06b6d4", "#22d3ee", "#ffb26b", "#38bdf8", "#06b6d4"]}
                  speed={7}
                  glow={0.45}
                >
                  Dhairya
                </GradientText>
              </h1>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-white/45 lg:justify-start">
                <span className="h-px w-9 bg-gradient-to-r from-[#06b6d4] to-transparent" />
                <DecryptedText
                  text="Full-Stack Developer"
                  animateOn="view"
                  className="font-medium text-white/80"
                />
                <span className="text-[#06b6d4]">/</span>
                <span className="font-semibold text-[#38bdf8]">Digital Architect</span>
              </div>

              <p className="mx-auto mt-7 max-w-lg text-sm font-light leading-relaxed text-white/60 sm:text-base lg:mx-0">
                I turn real-world problems into useful digital products — from full-stack platforms to AI and embedded prototypes.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <Magnet className="inline-block" maxOffset={10} strength={0.2}>
                  <StarBorder
                    as={Link}
                    to="/projects"
                    color="#38bdf8"
                    backgroundColor="#1a0d08"
                    textColor="#ffffff"
                    speed={4.5}
                    radius={14}
                  >
                    <ArrowUpRight size={16} />
                    View Work
                  </StarBorder>
                </Magnet>
                <Magnet className="inline-block" maxOffset={8} strength={0.16}>
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-white/60 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:text-white"
                  >
                    <FileText size={15} />
                    Resume
                  </Link>
                </Magnet>
              </div>

              <div className="mt-9 flex items-center justify-center gap-4 lg:justify-start">
                <Magnet className="inline-block" maxOffset={8} strength={0.35}>
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white/60 transition-colors hover:border-[#06b6d4]/50 hover:text-white"
                  >
                    <GithubIcon size={17} />
                  </a>
                </Magnet>
                <Magnet className="inline-block" maxOffset={8} strength={0.35}>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white/60 transition-colors hover:border-[#06b6d4]/50 hover:text-white"
                  >
                    <LinkedinIcon size={17} />
                  </a>
                </Magnet>
                <span className="h-px w-8 bg-white/10" />
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-white/40">
                  <MapPin size={11} className="text-[#06b6d4]" />
                  Gujarat, India
                </span>
              </div>
            </div>

            {/* Right side interactive 3D holographic portrait */}
            <HolographicPortrait stats={stats} />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 xl:flex"
        >
          <span className="text-[9px] uppercase tracking-[0.25em] text-white/35">Scroll</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-px bg-gradient-to-b from-white/25 to-transparent"
          />
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/[0.05] bg-black/30 py-3 backdrop-blur-sm [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee-left gap-10">
            {[...TICKER, ...TICKER].map((word, i) => (
              <span
                key={i}
                className="flex items-center gap-10 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em]"
              >
                <span className="text-white/20">{word}</span>
                <span className="text-[#06b6d4]/40">◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO — BENTO */}
      <section id="about" className="relative w-full px-6 py-24 md:py-32">
        <div className="pointer-events-none absolute left-1/4 top-1/3 h-[400px] w-[600px] bg-[radial-gradient(#06b6d4_0%,transparent_70%)] opacity-10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#67e8f9]">
            <Sparkles size={12} />
            The Approach
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tighter text-white sm:text-5xl lg:text-[52px]">
              <BlurText text="Designing and engineering" className="block" delay={55} />
              <GradientText className="mt-1 block" speed={9}>
                digital experiences.
              </GradientText>
            </h2>
            <p className="max-w-md text-sm font-light leading-relaxed text-white/55 sm:text-base lg:justify-self-end">
              I'm Shah Dhairya, a B.Tech Computer Engineering student at ADIT, CVM University. I build practical applications and explore software, AI and embedded systems.
            </p>
          </div>

          <div className="mt-14 grid auto-rows-auto grid-cols-1 gap-5 md:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="md:col-span-7"
            >
              <SpotlightCard className="h-full p-8 md:p-10">
                <span className="mb-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/45">
                  <Command size={13} className="text-[#06b6d4]" />
                  Full lifecycle
                </span>
                <p className="text-sm font-light leading-relaxed text-white/55 sm:text-base">
                  From custom applications and management portals to modernizing
                  legacy systems, I work across the full development lifecycle. My
                  expertise includes{" "}
                  <strong className="font-medium text-white/80">
                    React, PHP, Python, MySQL, Node.js, and Tailwind CSS
                  </strong>{" "}
                  — building software designed not just to work, but to scale.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.06] pt-6 sm:grid-cols-4">
                  {[["8.00","Diploma CGPA"],["ADIT","Education"],["Anand","Based in"],["3Skill","Campus coordinator"]].map(([value,label])=><div key={label} className="text-center"><div className="font-display text-lg font-extrabold text-[#38bdf8]">{value}</div><div className="mt-1 text-[9px] uppercase tracking-[0.16em] text-white/40">{label}</div></div>)}

                </div>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="md:col-span-5"
            >
              <TerminalCard />
            </motion.div>


          </div>
        </div>
      </section>

      {/* TRACK RECORD — current data, original visual language */}
      <section id="achievements" className="relative w-full px-6 py-24 md:py-32">
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#67e8f9]"><Sparkles size={12}/> Track Record</div>
          <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl"><BlurText text="Ideas into impact." className="block"/></h2><Link to="/achievements" className="gold-link">View all achievements <ArrowRight size={14}/></Link></div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{honors.map(h=><button type="button" key={h.slug} onClick={()=>setModal({kind:"achievement",data:h})} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left transition-colors hover:border-[#06b6d4]/50"><div className="aspect-video overflow-hidden bg-black/30"><img src={h.image} alt={h.title} loading="lazy" width="960" height="540" className="h-full w-full object-contain"/></div><div className="p-5"><span className="text-[10px] uppercase tracking-widest text-[#38bdf8]">{h.badge||h.rank} · {h.year}</span><h3 className="mt-2 font-display text-lg font-bold text-white">{h.title}</h3><p className="mt-2 text-xs text-white/50">{h.org}</p><span className="mt-3 inline-flex items-center gap-2 text-xs text-[#38bdf8]">{h.gallery?.length ? `View ${h.gallery.length} photos` : "View milestone"} <ArrowUpRight size={13}/></span></div></button>)}</div>
        </div>
      </section>
      <section id="research" className="relative w-full px-6 py-20 md:py-24"><div className="mx-auto max-w-6xl"><SpotlightCard className="p-7 md:p-10"><div className="grid items-center gap-8 md:grid-cols-2"><div><span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#38bdf8]"><BookOpen size={14}/> Published research</span><h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">{paper.title}</h2><p className="mt-4 text-sm text-white/55">{paper.date} · DOI: {paper.doi}</p><div className="mt-6 flex flex-wrap gap-4"><a className="gold-link" href={paper.pdf}>Read paper <ArrowUpRight size={14}/></a><a className="gold-link" href={paper.url}>DOI <ArrowUpRight size={14}/></a></div></div><img src="/images/achievement/ijrti-paper-2026-cover.webp" alt="Research publication cover" loading="lazy" className="w-full rounded-xl border border-white/10 object-contain"/></div></SpotlightCard></div></section>
      {/* TECH STACK */}
      <section id="skills" className="relative w-full overflow-hidden px-6 py-24 md:py-28">
        <DotGrid className="opacity-50" dotSize={1.6} gap={30} radius={170} activeColor="#38bdf8" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#06080f_72%)]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <ShinyText
              text="TECH STACK"
              color="#8b8b8b"
              shineColor="#38bdf8"
              speed={5}
              className="text-[10px] font-semibold uppercase tracking-[0.26em]"
            />
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              <BlurText text="Tools I build with" className="inline-block" />
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm font-light leading-relaxed text-white/45">
              A focused stack for full-stack development, AI, hardware and deployment.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {STACK.map((tech) => {
              const Icon = tech.icon;
              return (
                <Magnet key={tech.name} maxOffset={10} strength={0.22} padding={60}>
                  <div className="group flex flex-col items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-3 py-5 backdrop-blur-sm transition-all duration-300 hover:border-[#06b6d4]/35 hover:bg-white/[0.04]">
                    <Icon
                      size={26}
                      style={{ color: tech.color }}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                    <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/45 transition-colors group-hover:text-white/75">
                      {tech.name}
                    </span>
                  </div>
                </Magnet>
              );
            })}
          </div>

          <div className="mt-8 text-center"><Link className="gold-link" to="/skills">Explore all skills <ArrowRight size={14}/></Link></div>
          <div className="mt-14 overflow-hidden border-y border-white/[0.04] py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex w-max animate-marquee-left gap-8">
              {[...TICKER, ...TICKER, ...TICKER].map((word, i) => (
                <span
                  key={i}
                  className="flex items-center gap-8 whitespace-nowrap text-sm font-bold uppercase tracking-wider"
                >
                  <span className="text-white/10 transition-colors hover:text-[#06b6d4]">{word}</span>
                  <span className="text-[#06b6d4]/20">•</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-2 overflow-hidden border-b border-white/[0.04] py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex w-max animate-marquee-right gap-8">
              {[...TICKER, ...TICKER, ...TICKER].map((word, i) => (
                <span
                  key={i}
                  className="flex items-center gap-8 whitespace-nowrap text-sm font-bold uppercase tracking-wider"
                >
                  <span className="text-white/10 transition-colors hover:text-[#06b6d4]">{word}</span>
                  <span className="text-[#06b6d4]/20">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="sd-home"><Modal item={modal} onClose={()=>setModal(null)}/></div>
    </ClickSpark>
  );
};

export { Home };
export default Home;
