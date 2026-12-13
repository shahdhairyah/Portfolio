import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowLeft, MapPin, GraduationCap, BookOpen, Code2, Compass, Layers3, Zap, Github, Linkedin } from "lucide-react";
import { SEO } from "@/components/SEO";
import { identity, philosophy, socials } from "@/data/profile";
import { projects } from "@/data/projects";
import { milestones, paper, process } from "@/data/portfolio2026";
import "./home2026.css";
import "./about2026.css";

const description = "Discover Shah Dhairya's story, education, research and engineering principles. B.Tech Computer Engineering at ADIT, CVM University, Anand.";
const site = identity.website.replace(/\/$/, "");
const schema = [
  {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"Home",item:site+"/"},
    {"@type":"ListItem",position:2,name:"About",item:site+"/about"}
  ]},
  {"@context":"https://schema.org","@type":"ProfilePage",mainEntity:{
    "@type":"Person",name:identity.name,alternateName:identity.aka,url:site+"/about",
    image:site+"/passport.webp",jobTitle:"Full-Stack Developer",
    sameAs:socials.filter(s=>["GitHub","LinkedIn"].includes(s.label)).map(s=>s.href)
  }}
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:0,y:18}}
    whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}}
    transition={{duration:reduced?0:.48,delay:reduced?0:delay,ease:[.16,1,.3,1]}}>
    {children}
  </motion.div>;
}

function Label({ number, title, note }) {
  return <div className="sd-label"><span><i aria-hidden="true"/> {number} / {title}</span><span>{note}</span></div>;
}

const principleIcons = [Compass, Layers3, Zap];
const journey = [
  ...milestones.slice(0,1),
  {year:"2023",title:"10th standard completed",type:"Education",text:"Completed the first academic milestone before starting diploma studies."},
  ...milestones.slice(1)
];

const education = [
  {period:"2026 — PRESENT",degree:"B.Tech Computer Engineering",college:"A. D. Patel Institute of Technology",detail:"CVM University · Anand, Gujarat",status:"Lateral entry · Pursuing"},
  {period:"2023 — 2026",degree:"Diploma in Computer Engineering",college:"Bhailalbhai & Bhikhabhai Institute of Technology (BBIT)",detail:"Computer Engineering · Completed",status:"8.00 CGPA"}
];

function AboutHero() {
  return <section className="sd-about-hero" aria-labelledby="about-title">
    <div className="sd-about-meta">
      <Link to="/" className="sd-about-back"><ArrowLeft size={15}/> HOME</Link>
      <span className="sd-kicker">PORTFOLIO / ABOUT ME</span>
    </div>
    <div className="sd-about-watermark" aria-hidden="true">ABOUT.</div>
    <div className="sd-about-hero-grid">
      <Reveal className="sd-about-intro">
        <span className="sd-kicker"><i/> THE PERSON BEHIND THE CODE</span>
        <h1 id="about-title">BEYOND<br/>THE CODE<span>.</span></h1>
        <p className="sd-about-script">Hello, I'm Shah Dhairya.</p>
        <p className="sd-about-summary">Computer engineering student, full-stack developer and student researcher. I enjoy turning complex problems into practical, thoughtful digital products.</p>
        <div className="sd-actions">
          <Link to="/resume" className="sd-btn">View résumé <ArrowUpRight size={17}/></Link>
          <Link to="/contact" className="sd-btn sd-secondary">Let's connect <ArrowUpRight size={17}/></Link>
        </div>
        <div className="sd-about-social">
          {socials.filter(s=>["GitHub","LinkedIn"].includes(s.label)).map(s=><a key={s.label} href={s.href}>{s.label==="GitHub"?<Github size={16}/>:<Linkedin size={16}/>} {s.label} <ArrowUpRight size={12}/></a>)}
        </div>
      </Reveal>
      <Reveal className="sd-about-photo-col" delay={.1}>
        <figure className="sd-about-photo-frame">
          <img src="/passport.webp" width="380" height="475" alt="Portrait of Shah Dhairya" fetchPriority="high" decoding="async"/>
          <figcaption><span>SD / 2026</span><span><MapPin size={13}/> ANAND, INDIA</span></figcaption>
        </figure>
      </Reveal>
    </div>
    <div className="sd-about-metrics" aria-label="Profile statistics">
      {[{value:projects.length,label:"Portfolio projects"},{value:"18",label:"Age at first publication"},{value:"8.00",label:"Diploma CGPA"},{value:"01",label:"Research paper"}].map(m=>
        <div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>
      )}
    </div>
  </section>;
}

export function About() {
  return <main className="sd-home sd-about-page" id="top">
    <SEO title="About Shah Dhairya | Developer · Researcher · Builder" description={description} path="/about" jsonLd={schema}/>
    <AboutHero/>
    <section className="sd-section" id="profile">
      <Label number="01" title="Who I am" note="CURIOSITY / CRAFT / IMPACT"/>
      <Reveal>
        <h2>Engineering with<br/><em>intention.</em></h2>
        <div className="sd-about-grid">
          <div className="sd-about-copy">
            <p>{identity.statement}</p>
            <p>Currently pursuing B.Tech in Computer Engineering at ADIT, CVM University after completing my diploma. My work spans responsive web applications, databases, computer vision prototypes and embedded systems.</p>
            <p>Through hackathons and research, I aim to build solutions that are clear, usable and grounded in real needs.</p>
          </div>
          <div className="sd-facts sd-about-facts">
            <div><span>LOCATION</span><b>Anand, Gujarat, India</b></div>
            <div><span>CURRENT STUDY</span><b>B.Tech · Computer Engineering</b></div>
            <div><span>CORE INTERESTS</span><b>Full-stack · AI · IoT</b></div>
            <div><span>LEADERSHIP</span><b>3Skill Campus Coordinator</b></div>
          </div>
        </div>
      </Reveal>
    </section>
    <section className="sd-section" id="education">
      <Label number="02" title="Education" note="THE FOUNDATION"/>
      <Reveal><h2>Always<br/><em>learning.</em></h2></Reveal>
      <div className="sd-about-education">
        {education.map((item,i)=><Reveal key={item.degree} delay={i*.08}>
          <article className="sd-about-card sd-about-edu">
            <span className="sd-about-icon"><GraduationCap size={23}/></span>
            <div><span className="sd-kicker">{item.period}</span><h3>{item.degree}</h3><p>{item.college}</p><p>{item.detail}</p><span className="sd-about-status">{item.status}</span></div>
          </article>
        </Reveal>)}
      </div>
    </section>
    <section className="sd-section" id="philosophy">
      <Label number="03" title="How I work" note="PRINCIPLES BEHIND EVERY BUILD"/>
      <Reveal><h2>Think clearly.<br/><em>Build carefully.</em></h2></Reveal>
      <div className="sd-about-principles">
        {philosophy.map((item,i)=>{const Icon=principleIcons[i]||Code2;return <Reveal key={item.num} delay={i*.07}>
          <article className="sd-about-card sd-about-principle">
            <div className="sd-about-card-top"><span className="sd-about-icon"><Icon size={21}/></span><span className="sd-kicker">{item.num}</span></div>
            <h3>{item.title}</h3><p>{item.text}</p>
          </article>
        </Reveal>;})}
      </div>
      <div className="sd-about-process" aria-label="Development process">
        {process.map(item=><div key={item.word}><span className="sd-kicker">{item.label}</span><h3>{item.word}<span>.</span></h3><p>{item.text}</p></div>)}
      </div>
    </section>
    <section className="sd-section" id="journey">
      <Label number="04" title="My journey" note="EDUCATION / LEADERSHIP / INNOVATION"/>
      <Reveal><h2>Every step<br/><em>counts.</em></h2></Reveal>
      <ol className="sd-about-journey">
        {journey.map((item,i)=><li key={item.title}><Reveal delay={Math.min(i*.035,.15)} className="sd-about-journey-row">
          <div className="sd-about-year">{item.year}</div><div className="sd-about-event">
            <span className="sd-kicker">{item.type}</span><h3>{item.title}</h3><p>{item.text}</p>
          </div>
        </Reveal></li>)}
      </ol>
      <div className="sd-about-cert"><BookOpen size={20}/><div><span className="sd-kicker">CERTIFICATION / 2026</span><h3>Introduction to Model Context Protocol</h3><p>Anthropic Education · Skilljar</p></div></div>
    </section>
    <section className="sd-section" id="research">
      <Label number="05" title="Research" note="FROM IDEAS TO EVIDENCE"/>
      <Reveal>
        <article className="sd-research">
          <div><span className="sd-kicker"><BookOpen size={18}/> IJRTI · PUBLISHED AT AGE 18</span><h3>{paper.title}</h3><p>{paper.date} · DOI: {paper.doi}</p><div className="sd-actions"><a href={paper.pdf} className="sd-btn">Read publication <ArrowUpRight size={16}/></a><a href={paper.url} className="sd-btn sd-secondary">DOI</a></div></div>
          <img src="/images/achievement/ijrti-paper-2026-cover.webp" alt="Cover of the research publication" loading="lazy" width="600" height="450"/>
        </article>
      </Reveal>
    </section>
    <section className="sd-section sd-about-closing">
      <Reveal className="sd-about-close-panel">
        <div><span className="sd-kicker">THE NEXT CHAPTER</span><h2>Let's build<br/><em>something useful.</em></h2><p>Open to interesting projects, research and meaningful collaborations.</p></div>
        <div className="sd-actions"><Link to="/contact" className="sd-btn">Get in touch <ArrowUpRight size={17}/></Link><Link to="/projects" className="sd-btn sd-secondary">Explore work <ArrowUpRight size={17}/></Link></div>
      </Reveal>
    </section>
  </main>;
}

export default About;
