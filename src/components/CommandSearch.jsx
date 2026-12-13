import {useEffect,useRef,useState} from "react";
import {NavLink,Link,useLocation,useNavigate} from "react-router-dom";
import {useTheme} from "next-themes";
import {Search,Menu,X,Sun,Moon,ArrowUpRight} from "lucide-react";
import {projects} from "@/data/projects";
import {hackathons} from "@/data/achievements";
import {skillGroups} from "@/data/skills";
import "./chrome2027.css";
const nav=[["Home","/"],["About","/about"],["Projects","/projects"],["Skills","/skills"],["Achievements","/achievements"],["Contact","/contact"],["Resume","/resume"]];
const items=[...nav.map(([name,path])=>({name,path,type:"Page"})),...projects.map(p=>({name:p.title,path:"/projects/"+p.slug,type:"Project",keywords:p.stack.join(" ")})),...hackathons.map(h=>({name:h.title,path:"/achievements/"+h.slug,type:h.category})),...skillGroups.flatMap(g=>g.tools.map(name=>({name,path:"/skills",type:g.category})))];
export function CommandSearch(){const [q,setQ]=useState("");const dialog=useRef(null),input=useRef(null),prev=useRef(null);const loc=useLocation(),navigate=useNavigate();
const show=()=>{if(!dialog.current?.open){prev.current=document.activeElement;setQ("");dialog.current.showModal();input.current?.focus();}};const close=()=>{if(dialog.current?.open){dialog.current.close();prev.current?.focus();}};
useEffect(()=>{close();},[loc.pathname]);useEffect(()=>{const key=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();show();}};window.addEventListener("keydown",key);window.addEventListener("sd-open-search",show);return()=>{window.removeEventListener("keydown",key);window.removeEventListener("sd-open-search",show);};},[]);
const results=items.filter(x=>[x.name,x.type,x.keywords].join(" ").toLowerCase().includes(q.trim().toLowerCase())).slice(0,12);
return <dialog className="sd-command" ref={dialog} aria-label="Search portfolio" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}}><div className="sd-command-input"><Search size={18}/><input ref={input} value={q} onChange={e=>setQ(e.target.value)} placeholder="Search pages, projects, skills…" aria-label="Search portfolio" onKeyDown={e=>{if(e.key==="Enter"&&results[0]){navigate(results[0].path);close();}}}/><button onClick={close} aria-label="Close search"><X size={18}/></button></div><div className="sd-command-results">{results.map((x,i)=><button key={x.name+i} onClick={()=>{navigate(x.path);close();}}><span>{x.name}<small>{x.type}</small></span><ArrowUpRight size={14}/></button>)}{!results.length&&<p>No results.</p>}</div><small>Enter to open first result · Esc to close</small></dialog>;}
