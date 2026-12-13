import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, GraduationCap, BookOpen, Trophy, Code2, Users, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { milestones, paper } from "@/data/portfolio2026";
import "./journey2026.css";

const entries=[
  {...milestones[0],icon:Code2},
  {year:"2023",title:"10th standard completed",type:"Education",text:"Completed school studies before beginning the diploma.",icon:GraduationCap},
  ...milestones.slice(1).map(item=>({...item,icon:item.type==="Education"?GraduationCap:item.type==="Research"?BookOpen:item.type==="Leadership"?Users:Trophy}))
];
function JourneyTimeline(){
  const rail=useRef(null);
  const [active,setActive]=useState(0);
  const [canBack,setCanBack]=useState(false);
  const [canForward,setCanForward]=useState(true);
  const read=()=>{
    const el=rail.current;if(!el)return;
    const cards=[...el.querySelectorAll("[data-chapter]")];
    let closest=0,distance=Infinity;
    const left=el.getBoundingClientRect().left;
    cards.forEach((card,i)=>{const d=Math.abs(card.getBoundingClientRect().left-left);if(d<distance){distance=d;closest=i;}});
    setActive(closest);setCanBack(el.scrollLeft>3);setCanForward(el.scrollLeft<el.scrollWidth-el.clientWidth-3);
  };
  useEffect(()=>{const el=rail.current;if(!el)return;const observer=new ResizeObserver(read);observer.observe(el);read();return()=>observer.disconnect();},[]);
  const go=i=>{const el=rail.current;if(!el)return;const card=el.querySelector('[data-chapter="'+Math.max(0,Math.min(i,entries.length-1))+'"]');if(card){const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;el.scrollTo({left:el.scrollLeft+card.getBoundingClientRect().left-el.getBoundingClientRect().left,behavior:reduce?"auto":"smooth"});}};
  return <section className="sd-journey2026" aria-labelledby="journey-title">
    <div className="sd-journey2026-inner">
      <div className="sd-journey2026-head"><div><span className="sd-journey2026-kicker"><Sparkles size={14}/> THE JOURNEY</span><h2 id="journey-title">How I <em>got here.</em></h2><p>From first lines of code to education, leadership, research and innovation.</p></div>
      <div className="sd-journey2026-controls"><button type="button" disabled={!canBack} onClick={()=>go(active-1)} aria-label="Previous chapter"><ArrowLeft size={20}/></button><button type="button" disabled={!canForward} onClick={()=>go(active+1)} aria-label="Next chapter"><ArrowRight size={20}/></button></div></div>
      <div ref={rail} className="sd-journey2026-rail" onScroll={read} tabIndex={0} aria-label="Career timeline, scroll horizontally" onKeyDown={e=>{if(e.target!==rail.current)return;if(e.key==="ArrowRight"){e.preventDefault();go(active+1);}if(e.key==="ArrowLeft"){e.preventDefault();go(active-1);}}}>
        {entries.map((item,i)=>{const Icon=item.icon;return <article key={item.title} data-chapter={i} className="sd-journey2026-card"><div className="sd-journey2026-top"><span>{item.year}</span><span>{String(i+1).padStart(2,"0")} / {String(entries.length).padStart(2,"0")}</span></div><div className="sd-journey2026-icon"><Icon size={23}/></div><small>{item.type}</small><h3>{item.title}</h3><p>{item.text}</p>{item.type==="Research"&&<a href={paper.pdf}>Read publication <ArrowUpRight size={13}/></a>}{item.type==="Innovation"&&<Link to="/projects/iti-skilltrack">View ITI SkillTrack <ArrowUpRight size={13}/></Link>}</article>;})}
      </div>
      <div className="sd-journey2026-pagination"><span aria-live="polite">CHAPTER {String(active+1).padStart(2,"0")} / {String(entries.length).padStart(2,"0")}</span><div>{entries.map((item,i)=><button type="button" key={item.title} aria-label={"Go to "+item.title} aria-current={i===active?"step":undefined} onClick={()=>go(i)}><i/></button>)}</div></div>
      <div className="sd-journey2026-next"><div><small>NEXT CHAPTER / NOW</small><h3>Still building. Still learning.</h3></div><Link to="/projects">Explore projects <ArrowUpRight size={16}/></Link></div>
    </div>
  </section>;
}
export default JourneyTimeline;
