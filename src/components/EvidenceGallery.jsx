import {useEffect,useRef,useState} from "react";
import {ArrowLeft,ArrowRight,X} from "lucide-react";
export default function EvidenceGallery({items=[],label="Evidence gallery"}){
 const [index,setIndex]=useState(null);const dialog=useRef(null),previous=useRef(null);
 useEffect(()=>{const el=dialog.current;if(index!==null&&!el.open){previous.current=document.activeElement;el.showModal();}if(index===null&&el.open){el.close();previous.current?.focus();}},[index]);
 const shift=n=>setIndex(i=>(i+n+items.length)%items.length);
 return <><div className="pro-gallery">{items.map((item,i)=><button key={item.src+i} onClick={()=>setIndex(i)}><img src={item.src} alt={item.label} loading="lazy" width="640" height="420"/><span>{item.label}</span></button>)}</div><dialog className="pro-dialog" ref={dialog} aria-label={label} onCancel={e=>{e.preventDefault();setIndex(null);}} onClick={e=>{if(e.target===dialog.current)setIndex(null);}} onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();shift(-1);}if(e.key==="ArrowRight"){e.preventDefault();shift(1);}}}>{index!==null&&items[index]&&<div><button className="pro-close" onClick={()=>setIndex(null)} aria-label="Close gallery"><X/></button><img src={items[index].src} alt={items[index].label}/><div className="pro-gallery-nav"><button onClick={()=>shift(-1)} disabled={items.length<2} aria-label="Previous image"><ArrowLeft/></button><span>{items[index].label} · {index+1}/{items.length}</span><button onClick={()=>shift(1)} disabled={items.length<2} aria-label="Next image"><ArrowRight/></button></div></div>}</dialog></>;
}
