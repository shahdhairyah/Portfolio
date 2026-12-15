import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {projects} from "../src/data/projects.js";
import {hackathons,achievementCategories} from "../src/data/achievements.js";
import {skillGroups} from "../src/data/skills.js";
const checkAsset=(src)=>{if(src?.startsWith("/"))assert(existsSync(new URL("../public"+src,import.meta.url)),"Missing asset: "+src);};
for(const [kind,items] of [["projects",projects],["achievements",hackathons]]){
 assert.equal(new Set(items.map(x=>x.slug)).size,items.length,"Duplicate "+kind+" slugs");
 for(const item of items){assert(item.title&&item.slug,"Missing title or slug");checkAsset(item.image);for(const image of item.gallery||[])checkAsset(image);for(const d of item.diagrams||[])checkAsset(d.src);for(const key of ["demoUrl","githubUrl"]){if(item[key])assert.equal(new URL(item[key]).protocol,"https:");}}
}
assert.equal(projects.filter(p=>p.featured).length,1);assert.equal(projects.find(p=>p.featured).slug,"entrygo");
assert(!hackathons.some(h=>h.slug.toLowerCase().includes("roadshow")));
for(const h of hackathons)assert(achievementCategories.includes(h.category),"Unknown achievement category");
for(const g of skillGroups)for(const slug of g.evidence)assert(projects.some(p=>p.slug===slug),"Unknown project evidence "+slug);
const entrygo=projects.find(p=>p.slug==="entrygo");
assert(entrygo,"Missing EntryGo project");
assert.deepEqual(entrygo.gallery,Array.from({length:23},(_,i)=>"https://photos.shahdhairyah.in/photos/p/entrygo/"+(i+1)+".png"));
assert.equal(entrygo.image,entrygo.gallery[0]);
assert.equal(entrygo.galleryLabels.length,23);
assert.equal(entrygo.conceptImage,false);
const iti=projects.find(p=>p.slug==="iti-skilltrack");
assert(iti,"Missing ITI SkillTrack project");
assert.deepEqual(iti.gallery,Array.from({length:5},(_,i)=>"https://photos.shahdhairyah.in/photos/p/SFIC26/"+(i+8)+".jpeg"));
assert.equal(iti.galleryLabels.length,5);
const sfic=hackathons.find(h=>h.slug==="sfic-2026");
assert(sfic,"Missing SFIC milestone");
assert.equal(sfic.gallery.length,14);
assert.equal(sfic.captions.length,14);
assert.equal(sfic.image,sfic.gallery[0]);
assert.equal(sfic.detailImage,"https://photos.shahdhairyah.in/photos/p/SFIC26/Cre.jpg");
assert.equal(sfic.links.certificate,sfic.detailImage);
assert.equal(sfic.links.certificatePreview,sfic.detailImage);
assert.deepEqual(sfic.gallery,Array.from({length:14},(_,i)=>"https://photos.shahdhairyah.in/photos/p/SFIC26/"+(i+1)+".jpeg"));
const home=readFileSync(new URL("../src/pages/Home.jsx",import.meta.url),"utf8");
for(const section of ["My process","Selected work","INDEPENDENT DIGITAL STUDIO"])assert(!home.includes(section));
const pdf=readFileSync(new URL("../public/Dhairya-Shah-Resume.pdf",import.meta.url),"utf8");assert(pdf.startsWith("%PDF-"));assert(pdf.includes("/Count 1"));
console.log("Portfolio checks passed:",projects.length,"projects,",hackathons.length,"milestones,",skillGroups.length,"skill categories.");
