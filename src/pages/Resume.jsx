import {Download,Printer} from "lucide-react";
import {SEO} from "@/components/SEO";
import {identity} from "@/data/profile";
import {resumeData as r} from "@/data/resumeData";
import "./professional.css";
import "./skillsResume.css";
export function Resume(){return <main className="pro-page pro-resume-page"><SEO title="Resume | Shah Dhairya" description="One-page resume, selected projects, education and research." path="/resume"/><header className="pro-heading"><span className="pro-kicker">PORTFOLIO / RESUME</span><h1>MY <em>RESUME.</em></h1><p>One-page text-based résumé designed for recruiter review and ATS parsing.</p><div className="pro-links"><a className="pro-button" href={identity.resume} download><Download size={16}/> Download PDF</a><button className="pro-button pro-outline" onClick={()=>window.print()}><Printer size={16}/> Print résumé</button></div></header><article className="pro-resume"><h2>{r.name}</h2><p>{r.subtitle}</p><p>{r.contact}</p><p>{r.links}</p>{r.sections.map(s=><section key={s.title}><h3>{s.title}</h3>{s.lines.map((l,i)=><p key={i}>{l}</p>)}</section>)}</article><details className="pro-panel pro-pdf-preview"><summary>Open actual PDF preview</summary><iframe src={identity.resume} title="Downloadable resume PDF" loading="lazy"/><a href={identity.resume}>Open PDF directly</a></details></main>;}
export default Resume;