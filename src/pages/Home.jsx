import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "next-themes";
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Moon, Sun, MapPin, BookOpen, Trophy, Menu, X } from "lucide-react";
import { SEO } from "@/components/SEO";
import { identity, socials } from "@/data/profile";
import { projects } from "@/data/projects";
import { paper } from "@/data/portfolio2026";
import "./home2026.css";

const nav = [
  ["About", "/about"], ["Work", "/projects"], ["Skills", "/skills"],
  ["Achievements", "/achievements"], ["Contact", "/contact"]
];
const picks = [
  { slug: "entrygo", index: "01", mark: "EG", detail: "QR passes and event check-in.", color: "mint" },
  { slug: "adit-cms", index: "02", mark: "CMS", detail: "Role-based institutional content management.", color: "blue" },
  { slug: "bhu-nexa", index: "03", mark: "BN", detail: "Land acquisition and governance prototype.", color: "amber" }
].map(item => ({ ...item, project: projects.find(p => p.slug === item.slug) })).filter(item => item.project);

function HomeNav() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  useEffect(() => {
    if (!open) return undefined;
    const close = e => { if (e.key === "Escape") { setOpen(false); document.getElementById("mini-menu-toggle")?.focus(); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="mini-header">
      <Link to="/" className="mini-brand" aria-label="Shah Dhairya home">SD<span>.</span></Link>
      <nav className={"mini-nav" + (open ? " mini-nav-open" : "")} aria-label="Main navigation" id="mini-navigation">
        {nav.map(([label, path]) => <Link key={path} to={path} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <div className="mini-header-actions">
        <button type="button" className="mini-icon" aria-label={resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          {resolvedTheme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button type="button" className="mini-icon mini-menu-toggle" id="mini-menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mini-navigation" onClick={() => setOpen(v => !v)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </header>
  );
}

function ProjectCard({ item }) {
  const p = item.project;
  return (
    <Link to={"/projects/" + p.slug} className="mini-project">
      <div className="mini-project-top">
        <span className={"mini-project-mark mini-" + item.color} aria-hidden="true">{item.mark}</span>
        <ArrowUpRight size={18} className="mini-arrow" aria-hidden="true" />
      </div>
      <h3>{p.title}</h3>
      <p>{item.detail}</p>
      <div className="mini-project-bottom"><span>{p.status}</span><span>{item.index} / 03</span></div>
    </Link>
  );
}

function HomeFooter() {
  return (
    <footer className="mini-footer">
      <span>© {new Date().getFullYear()} {identity.name}</span>
      <div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}

export function Home() {
  const location = useLocation();
  const github = socials.find(s => s.label === "GitHub")?.href;
  const linkedin = socials.find(s => s.label === "LinkedIn")?.href;
  useEffect(() => {
    const target = location.state?.scrollTo || location.hash.slice(1);
    if (!target) return undefined;
    const timer = setTimeout(() => {
      const element = document.getElementById(target);
      if (element) element.scrollIntoView({ behavior: "auto" });
    }, 60);
    return () => clearTimeout(timer);
  }, [location]);
  return (
    <div className="mini-home" id="top">
      <SEO title="Shah Dhairya | Developer & Researcher" description="Shah Dhairya is a computer engineering student, full-stack developer and student researcher from Anand, Gujarat. Explore selected projects and published research." jsonLd={{"@context":"https://schema.org","@type":"Person",name:identity.name,url:identity.website,image:identity.website+"/passport.webp",jobTitle:"Full-Stack Developer",sameAs:[github,linkedin].filter(Boolean)}} />
      <a className="mini-skip" href="#main-content">Skip to content</a>
      <div className="mini-wrap">
        <HomeNav />
        <main id="main-content">
          <section className="mini-hero" id="about" aria-labelledby="mini-title">
            <div className="mini-intro">
              <div className="mini-eyebrow"><span className="mini-dot" /> DEVELOPER · RESEARCHER</div>
              <h1 id="mini-title">Shah Dhairya<span>.</span></h1>
              <p className="mini-lead">Building useful software for real-world problems.</p>
              <p className="mini-bio">B.Tech Computer Engineering at ADIT, CVM University. Interested in full-stack development, AI and practical innovation.</p>
              <div className="mini-location"><MapPin size={14} /> Anand, Gujarat, India</div>
              <div className="mini-actions">
                <Link to="/projects" className="mini-btn mini-primary">View my work <ArrowUpRight size={16} /></Link>
                <Link to="/resume" className="mini-btn mini-outline">Résumé <ArrowUpRight size={15} /></Link>
              </div>
              <div className="mini-socials" aria-label="Social links">
                {github && <a href={github} aria-label="GitHub"><Github size={18} /></a>}
                {linkedin && <a href={linkedin} aria-label="LinkedIn"><Linkedin size={18} /></a>}
                <a href={"mailto:" + identity.email} aria-label="Email"><Mail size={18} /></a>
                <Link to="/about" className="mini-about-link">More about me <ArrowRight size={14} /></Link>
              </div>
            </div>
            <figure className="mini-portrait">
              <img src="/passport.webp" width="380" height="475" alt="Shah Dhairya" fetchPriority="high" decoding="async" />
              <figcaption><span>SD / 2026</span><span>ANAND, IN</span></figcaption>
            </figure>
          </section>

          <div className="mini-stats" aria-label="Portfolio at a glance">
            <div><strong>{projects.length}</strong><span>Portfolio projects</span></div>
            <div><strong>18</strong><span>Age at first publication</span></div>
            <div><strong>8.00</strong><span>Diploma CGPA</span></div>
          </div>

          <section className="mini-section" id="projects" aria-labelledby="mini-work">
            <div className="mini-section-head"><div><span className="mini-overline">01 / PORTFOLIO</span><h2 id="mini-work">Selected work</h2></div><Link to="/projects" className="mini-text-link">All projects <ArrowUpRight size={15} /></Link></div>
            <div className="mini-project-grid">{picks.map(item => <ProjectCard key={item.slug} item={item} />)}</div>
          </section>

          <section className="mini-section" id="achievements" aria-labelledby="mini-achievements">
            <div className="mini-section-head"><div><span className="mini-overline">02 / HIGHLIGHTS</span><h2 id="mini-achievements">Milestones</h2></div><Link to="/achievements" className="mini-text-link">All achievements <ArrowUpRight size={15} /></Link></div>
            <div className="mini-milestones">
              <div className="mini-milestone" id="research">
                <span className="mini-milestone-icon"><BookOpen size={19} /></span>
                <div><span className="mini-overline">RESEARCH · OCT 2026</span><h3>First research publication at 18</h3><p>Arduino-based waterlogging detection and barrier control · IJRTI</p><a className="mini-inline-link" href={paper.pdf}>Read paper <ArrowUpRight size={13} /></a></div>
              </div>
              <Link className="mini-milestone mini-milestone-link" to="/achievements/sfic-2026">
                <span className="mini-milestone-icon"><Trophy size={19} /></span>
                <div><span className="mini-overline">INNOVATION · DEC 2026</span><h3>SFIC state-level grand finale</h3><p>ITI SkillTrack · Edutech category</p><span className="mini-inline-link">View milestone <ArrowUpRight size={13} /></span></div>
              </Link>
            </div>
          </section>

          <section className="mini-toolkit" id="skills" aria-labelledby="mini-skills">
            <h2 id="mini-skills">My toolkit</h2>
            <div className="mini-tags">{["React", "JavaScript", "PHP", "Python", "MySQL", "Supabase", "Git", "Arduino"].map(skill => <span key={skill}>{skill}</span>)}</div>
            <Link className="mini-text-link" to="/skills">All skills <ArrowUpRight size={14} /></Link>
          </section>

          <section className="mini-contact" id="contact">
            <div><span className="mini-overline">LET'S CONNECT</span><h2>Have something in mind?</h2><p>Open to projects, research and collaborations.</p></div>
            <Link to="/contact" className="mini-btn mini-primary">Get in touch <ArrowUpRight size={16} /></Link>
          </section>
        </main>
        <HomeFooter />
      </div>
    </div>
  );
}
