import {useState} from "react";
import {Link} from "react-router-dom";
import {Search,ArrowUpRight,X} from "lucide-react";
import {SEO} from "@/components/SEO";
import {projects,projectCategories} from "@/data/projects";
import "./professional.css";
const priority=["entrygo","iti-skilltrack","bhu-nexa","virasat-atlas","adit-cms","agritech"];
const sorted=[...priority.map(s=>projects.find(p=>p.slug===s)).filter(Boolean),...projects.filter(p=>!priority.includes(p.slug))];
const featured=projects.find(p=>p.slug==="entrygo");
export function Projects(){
 const [query,setQuery]=useState(""),[category,setCategory]=useState("All"),[status,setStatus]=useState("All");
 const filtered=sorted.filter(p=>(category==="All"||p.category===category)&&(status==="All"||p.status===status)&&[p.title,p.tagline,p.category,...p.stack].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
 return <main className="pro-page"><SEO title="Projects | Shah Dhairya" description="Explore software, AI and engineering case studies." path="/projects"/>
 <header className="pro-heading"><span className="pro-kicker">PORTFOLIO / PROJECTS</span><h1>CASE <em>STUDIES.</em></h1><p>From problems to practical prototypes and digital products.</p></header>
 {featured&&<section className="pro-featured" aria-labelledby="featured-title"><Link className="pro-featured-visual" to="/projects/entrygo"><img src={featured.image} alt="EntryGo system concept illustration" width="960" height="540"/><span className="pro-cover-label">SYSTEM CONCEPT</span></Link><div className="pro-featured-copy"><span className="pro-kicker">FEATURED BUILD / 01</span><h2 id="featured-title">EntryGo<em>.</em></h2><p>Smart event entry management — organize events, import attendee lists, generate QR passes and simplify gate check-in.</p><div className="pro-tags"><span>{featured.status}</span>{featured.stack.map(t=><span key={t}>{t}</span>)}</div><div className="pro-links"><Link className="pro-button" to="/projects/entrygo">Explore case study <ArrowUpRight size={16}/></Link><a href={featured.demoUrl}>Visit EntryGo <ArrowUpRight size={15}/></a><a href={featured.githubUrl}>GitHub <ArrowUpRight size={15}/></a></div></div></section>}
 <div className="pro-toolbar"><label className="pro-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects, technologies…" aria-label="Search projects"/>{query&&<button onClick={()=>setQuery("")} aria-label="Clear search"><X size={16}/></button>}</label><label className="pro-select">Status <select value={status} onChange={e=>setStatus(e.target.value)}>{["All",...new Set(projects.map(p=>p.status))].map(s=><option key={s}>{s}</option>)}</select></label></div>
 <div className="pro-filters" aria-label="Project categories">{projectCategories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
 <p className="pro-results" aria-live="polite">{filtered.length} of {projects.length} projects</p>
 <div className="pro-grid">{filtered.map(p=><article className="pro-card" key={p.slug}><Link to={"/projects/"+p.slug} className="pro-cover"><img src={p.image} alt={p.title+(p.conceptImage?" concept illustration":" project visual")} loading="lazy" width="960" height="540"/><span className="pro-cover-label">{p.conceptImage?"CONCEPT":"PROJECT VISUAL"}</span></Link><div className="pro-card-body"><div className="pro-meta"><span className="pro-status">{p.status}</span><span>{p.category} · {p.year}</span></div><h2><Link to={"/projects/"+p.slug}>{p.title}</Link></h2><p>{p.tagline}</p><div className="pro-tags">{p.stack.slice(0,4).map(s=><span key={s}>{s}</span>)}</div><div className="pro-links"><Link to={"/projects/"+p.slug}>Case study <ArrowUpRight size={15}/></Link>{p.demoUrl&&<a href={p.demoUrl}>Demo <ArrowUpRight size={14}/></a>}{p.githubUrl&&<a href={p.githubUrl}>GitHub <ArrowUpRight size={14}/></a>}</div></div></article>)}</div>
 {!filtered.length&&<div className="pro-empty"><h2>No matching projects</h2><p>Try another search or clear filters.</p><button className="pro-button" onClick={()=>{setQuery("");setCategory("All");setStatus("All");}}>Reset filters</button></div>}</main>;
}
export default Projects;
