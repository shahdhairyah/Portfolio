import EvidenceGallery from "@/components/EvidenceGallery";
import "./professional.css";
import "./restored2027.css";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderGit2, CheckCircle2, Cpu, Code2, LayoutGrid, Lock } from "lucide-react";
import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { SEO } from "@/components/SEO";
import PageCTA from "@/components/shared/PageCTA";
import ClickSpark from "@/components/reactbits/ClickSpark";
import DotGrid from "@/components/reactbits/DotGrid";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { projects, nextProject, isPrivateProject } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay, ease: EASE },
});

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

GithubIcon.propTypes = { size: PropTypes.number };

const SectionTitle = ({ kicker, children }) => (
  <div className="flex items-baseline gap-3 mb-6">
    <span className="w-1.5 h-6 bg-gradient-to-b from-[#06b6d4] to-[#1d4ed8] rounded-full" />
    <div>
      <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#38bdf8]">
        {kicker}
      </div>
      <h2 className="mt-1 text-xl sm:text-2xl font-display font-bold text-white uppercase tracking-widest">
        {children}
      </h2>
    </div>
  </div>
);

SectionTitle.propTypes = {
  kicker: PropTypes.string,
  children: PropTypes.node.isRequired,
};

const StatTile = ({ stat }) => (
  <SpotlightCard className="px-4 py-5">
    <div className="font-display text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] to-[#1d4ed8]">
      {stat.value}
    </div>
    <div className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/50">
      {stat.label}
    </div>
  </SpotlightCard>
);

StatTile.propTypes = {
  stat: PropTypes.object.isRequired,
};

export const ProjectCaseStudy = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const upcoming = nextProject(project.slug);

  return (
    <ClickSpark color="#38bdf8" count={10} size={14} radius={34} className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-[#06080f] px-[4vw] py-[4vh] pb-40 font-sans text-white">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:54px_54px] pointer-events-none" />
      <DotGrid className="opacity-20" dotSize={1.5} gap={32} radius={150} activeColor="#38bdf8" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(#06b6d4_0%,transparent_70%)] blur-[140px] opacity-10 pointer-events-none" />

      <SEO
        title={`${project.title} – Case Study by Shah Dhairya`}
        description={project.tagline}
        path={`/projects/${project.slug}`}
        image={project.image}
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <motion.div {...reveal()}>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50 hover:text-[#38bdf8] transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Projects
          </Link>
        </motion.div>

        <motion.div
          {...reveal(0.1)}
          className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md"
        >
          <div className="h-1 bg-gradient-to-r from-[#06b6d4] via-amber-500 to-[#1d4ed8]" />

          <div className="p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#06b6d4]/10 border border-[#06b6d4]/30 text-[11px] font-bold text-[#38bdf8]">
                {project.category}
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/50 font-mono">
                {project.year} · {project.role}
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-400/10 border border-emerald-400/30 text-cyan-400 text-[11px] font-bold">
                {project.status}
              </span>
            </div>

            <h1 className="mt-7 font-display text-3xl sm:text-4xl md:text-[3.4rem] text-white leading-[1.05]">
              {project.title}
            </h1>

            <p className="mt-6 max-w-3xl text-white/60 leading-relaxed text-base md:text-lg">
              {project.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-[12px] font-mono text-white/60 hover:text-[#38bdf8] hover:border-[#06b6d4]/50 transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#06b6d4] to-[#1d4ed8] hover:from-[#22d3ee] hover:to-[#1e3a8a] text-sm font-semibold text-white transition-all duration-300 shadow-[0_0_18px_rgba(6,182,212,0.35)]"
                >
                  Open Live App <ArrowUpRight size={15} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-sm font-semibold text-white/70 hover:text-[#38bdf8] hover:border-[#06b6d4]/50 transition-all duration-300"
                >
                  <GithubIcon size={16} />
                  GitHub Repository
                </a>
              )}
              {!project.demoUrl && (
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-sm font-semibold text-white/50 select-none">
                  Demo coming soon
                </span>
              )}
              {isPrivateProject(project) && (
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-sm font-semibold text-white/50 select-none">
                  <Lock size={14} />
                  Private / institutional project
                </span>
              )}
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.stats.map((stat) => (
                <StatTile key={stat.label} stat={stat} />
              ))}
            </div>

            {project.caseStudy && (
              <section className="mt-10 space-y-5">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                  <img src={project.image} alt={project.title + " product cover"} className="block w-full h-auto object-contain" fetchPriority="high" />
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-white/10">
                    <span className="text-xs text-white/60">{project.title} · Product showcase</span>
                    <a href="#project-gallery" className="text-xs font-semibold text-[#38bdf8] hover:text-white">Explore all {project.gallery.length} images</a>
                  </div>
                </div>
                <div className="rounded-2xl border border-[#06b6d4]/25 bg-[#06b6d4]/[0.04] p-5 sm:p-7">
                  <p className="font-mono text-[10px] tracking-widest text-[#38bdf8]">{project.caseStudy.eyebrow}</p>
                  <h2 className="mt-3 font-display text-xl sm:text-3xl text-white">{project.caseStudy.headline}</h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/65">{project.caseStudy.overview}</p>
                  <nav aria-label="Case study sections" className="mt-5 flex flex-wrap gap-2">
                    {[[ "project-workflow", "How it works" ],["project-features","Features"],["project-gallery","Gallery"],["project-architecture","Architecture"],["project-security","Security"]].map(([id,label]) => <a key={id} href={"#"+id} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-white/75 hover:text-[#38bdf8] hover:border-[#06b6d4]/50">{label}</a>)}
                  </nav>
                </div>
              </section>
            )}
            <div className="mt-14 space-y-14">
              <motion.div {...reveal(0.12)}>
                <SectionTitle kicker="01">Problem Statement</SectionTitle>
                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-3">
                  {project.problemTitle}
                </h3>
                <p className="text-white/60 leading-relaxed text-base md:text-lg">
                  {project.problem}
                </p>
              </motion.div>

              <motion.div {...reveal(0.16)}>
                <SectionTitle kicker="02">Engineering Solution</SectionTitle>
                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-3">
                  {project.solutionTitle}
                </h3>
                <p className="text-white/60 leading-relaxed text-base md:text-lg">
                  {project.solutionIntro}
                </p>
                <ul className="mt-6 space-y-3">
                  {project.solutionPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-white/70 leading-relaxed"
                    >
                      <CheckCircle2 size={16} className="text-[#06b6d4] mt-1 shrink-0" />
                      <span className="text-[14px] md:text-[15px]">{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {project.caseStudy && (
                <section id="project-workflow" className="scroll-mt-28 space-y-6">
                  <SectionTitle kicker="02A">Product Experience</SectionTitle>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {project.caseStudy.workspaces.map(item => <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"><span className="font-mono text-[10px] text-[#38bdf8]">{item.access}</span><h3 className="mt-3 font-display text-lg text-white">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-white/60">{item.detail}</p></div>)}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">From registration to admission</h3>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {project.caseStudy.workflow.map((item,i) => <div key={item.title} className="rounded-xl border border-white/10 bg-black/20 p-4"><span className="text-xs font-mono text-[#38bdf8]">{String(i+1).padStart(2,"0")}</span><h4 className="mt-2 font-semibold text-white">{item.title}</h4><p className="mt-2 text-sm leading-relaxed text-white/60">{item.detail}</p></div>)}
                  </div>
                </section>
              )}
              <motion.div {...reveal(0.2)} id="project-features" className="scroll-mt-28">
                <SectionTitle kicker="03">Capabilities</SectionTitle>
                {project.caseStudy && <div className="mb-8 grid gap-4 sm:grid-cols-2">{project.caseStudy.modules.map(item => <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"><h3 className="font-display text-base font-bold text-[#38bdf8]">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-white/65">{item.detail}</p></div>)}</div>}
                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-6">
                  System Features &amp; Modules
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {project.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#06b6d4]/40 hover:bg-white/[0.04] transition-all duration-300"
                    >
                      <Code2 size={15} className="text-[#06b6d4] shrink-0" />
                      <span className="text-[13px] text-white/75">{cap}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {!project.caseStudy && <motion.div {...reveal(0.24)}>
                <SectionTitle kicker="04">Visual Interface</SectionTitle>
                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-6">
                  Project Visuals &amp; User Flow
                </h3>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                  <img
                    src={project.image}
                    alt={project.title+(project.conceptImage?" concept illustration":" project visual")}
                    className="w-full h-auto object-cover"
                  />
                  <div className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-black/40">
                    <LayoutGrid size={13} className="text-[#06b6d4]" />
                    <span className="text-[11px] uppercase tracking-widest text-white/45 font-mono">
                      {project.title} — {project.conceptImage ? "Concept illustration, not a screenshot" : "Project visual"}
                    </span>
                  </div>
                </div>
              </motion.div>}

              {project.gallery?.length>0 && <motion.div {...reveal(0.25)} id="project-gallery" className="scroll-mt-28"><SectionTitle kicker="04A">{project.slug==="iti-skilltrack" ? "SFIC26 Project Gallery" : project.caseStudy ? "Product Gallery" : "Gallery"}</SectionTitle>{project.caseStudy && <p className="mb-5 text-sm leading-relaxed text-white/60">Explore the {project.gallery.length} supplied product images. Select any image to open the full-screen viewer.</p>}<EvidenceGallery label={project.title+" photo gallery"} items={project.gallery.map((src,i)=>({src,label:project.galleryLabels?.[i] || project.title+" — project visual"}))}/></motion.div>}
              <motion.div {...reveal(0.26)} id="project-architecture" className="scroll-mt-28"><SectionTitle kicker="04B">System Design</SectionTitle><p className="text-sm text-white/55 mb-4">{project.caseStudy ? "Architecture and principal data relationships documented in the EntryGo repository; not an independent audit." : "Conceptual architecture and data relationships, not an audited implementation."}</p><div className="grid sm:grid-cols-2 gap-4">{[[ "System flow", project.flow ],["Data relationships",project.db]].map(([label,items])=><div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"><h3 className="font-semibold text-[#38bdf8] mb-3">{label}</h3>{items?.length?items.map((item,i)=><div className="rounded-lg border border-white/10 p-3 mb-2 text-sm text-white/75" key={item}>{i+1}. {item}</div>):<p className="text-sm text-white/55">No persistent database documented.</p>}</div>)}</div>{project.diagrams?.length>0&&<EvidenceGallery items={project.diagrams} label="Repository architecture diagrams"/>}</motion.div>
              <motion.div {...reveal(0.28)}>
                <SectionTitle kicker="05">Implementation Details</SectionTitle>
                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-6">
                  Technical Challenges &amp; Solutions
                </h3>
                <div className="space-y-4">
                  {project.challenges.map((challenge, i) => (
                    <div
                      key={challenge.title}
                      className="flex gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#06b6d4]/40 transition-all duration-300"
                    >
                      <span className="font-mono text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#38bdf8] to-[#1d4ed8] shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <Cpu size={14} className="text-[#06b6d4]" />
                          <h4 className="text-white font-semibold">{challenge.title}</h4>
                        </div>
                        <p className="text-white/55 leading-relaxed text-[14px]">
                          {challenge.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {project.caseStudy && (
                <section id="project-security" className="scroll-mt-28">
                  <SectionTitle kicker="05A">Security &amp; Validation</SectionTitle>
                  <div className="grid gap-4 sm:grid-cols-2">{project.caseStudy.security.map(item => <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"><h3 className="font-semibold text-[#38bdf8]">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-white/65">{item.detail}</p></div>)}</div>
                  <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-5"><h3 className="font-semibold text-white">Implementation status</h3><p className="mt-2 text-sm leading-relaxed text-white/60">{project.caseStudy.validation}</p><a href={project.caseStudy.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-[#38bdf8] hover:text-white">Read source documentation <ArrowUpRight size={14}/></a></div>
                </section>
              )}
              {project.roadmap?.length>0&&<motion.div {...reveal(0.30)}><SectionTitle kicker="06">Proposed Roadmap</SectionTitle><ul className="space-y-3">{project.roadmap.map(item=><li key={item} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-white/70">{item}</li>)}</ul></motion.div>}
              <motion.div {...reveal(0.32)} className="flex flex-wrap gap-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#06b6d4] to-[#1d4ed8] hover:from-[#22d3ee] hover:to-[#1e3a8a] text-sm font-semibold text-white transition-all duration-300 shadow-[0_0_18px_rgba(6,182,212,0.35)]"
                >
                  <ArrowLeft size={15} />
                  All Projects
                </Link>
                <a
                  href="mailto:admin@shahdhairyah.in"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-sm font-semibold text-white/70 hover:text-[#38bdf8] hover:border-[#06b6d4]/50 transition-all duration-300"
                >
                  Contact Me
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {upcoming && (
          <motion.div {...reveal(0.18)} className="mt-14">
            <Link
              to={`/projects/${upcoming.slug}`}
              className="group relative flex flex-col gap-6 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 hover:border-[#06b6d4]/50 hover:bg-white/[0.05] sm:flex-row sm:items-center sm:justify-between md:p-9"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(#06b6d4,transparent)] opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-30" />
              <div className="relative min-w-0">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#38bdf8]">
                  <ArrowRight size={12} />
                  Next Project
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white transition-colors duration-300 group-hover:text-[#38bdf8] md:text-3xl">
                  {upcoming.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-white/60 line-clamp-2">
                  {upcoming.tagline}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {upcoming.stack.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono text-white/60"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <span className="relative inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white/70 transition-all duration-300 group-hover:border-[#06b6d4]/50 group-hover:text-white sm:self-center">
                Read Case Study
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>
          </motion.div>
        )}

        <motion.div
          {...reveal(0.2)}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {projects
            .filter((p) => p.slug !== project.slug && p.slug !== upcoming?.slug)
            .slice(0, 4)
            .map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-4 hover:border-[#06b6d4]/50 hover:bg-white/[0.04] transition-all duration-300"
              >
                <FolderGit2 size={16} className="text-[#06b6d4] mb-2.5" />
                <div className="text-[13px] font-semibold text-white/80 group-hover:text-white leading-snug">
                  {p.title}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-widest text-white/50">
                  {p.category}
                </div>
              </Link>
            ))}
        </motion.div>
      </div>

      <PageCTA
        eyebrow="BUILD SOMETHING SIMILAR"
        title="Have a system that needs"
        accent="this level of care?"
        description="Every case study started as a messy problem. Share yours and let's map the cleanest path to production."
        secondaryLabel="All Projects"
        secondaryTo="/projects"
      />
    </ClickSpark>
  );
};

export default ProjectCaseStudy;
