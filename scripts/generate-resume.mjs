import {writeFileSync} from "node:fs";
import {resumeData as r} from "../src/data/resumeData.js";
export function makePDF(r){
const cmds=[];let y=794;
const escape=s=>String(s).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)");
const line=(s,size=10,font="F1",gap=14)=>{cmds.push("BT /"+font+" "+size+" Tf 42 "+y+" Td ("+escape(s)+") Tj ET");y-=gap;};
line(r.name,21,"F2",25);line(r.subtitle,10,"F2",15);line(r.contact,9,"F1",13);line(r.links,9,"F1",20);
for(const s of r.sections){line(s.title,11,"F2",15);for(const l of s.lines)line(l);y-=7;}
if(y<35)throw Error("Resume exceeds one page");
const stream=cmds.join("\n")+"\n",objects=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>","<< /Length "+Buffer.byteLength(stream)+" >>\nstream\n"+stream+"endstream"];
let pdf="%PDF-1.4\n",offsets=[0];objects.forEach((obj,i)=>{offsets.push(Buffer.byteLength(pdf));pdf+=(i+1)+" 0 obj\n"+obj+"\nendobj\n";});const xref=Buffer.byteLength(pdf);pdf+="xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+offsets.slice(1).map(x=>String(x).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n";return pdf;
}
writeFileSync(new URL("../public/Dhairya-Shah-Resume.pdf",import.meta.url),makePDF(r));