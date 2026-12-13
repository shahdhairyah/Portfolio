import { Trophy, Award, Medal, BookOpen } from "lucide-react";

export const achievementCategories = ["All","Hackathons","Research","Awards","Certifications","Leadership"];

export const hackathons = [
  {
    slug: "SSIP-2023",
    icon: Trophy,
    rank: "4th",
    category: "State & National",
    badge: "State Finalist · 4th Place",
    featured: true,
    title: "SSIP Hackathon — 4th Place My Sector",
    org: "SSIP Gujarat · State Level",
    year: "2023",
    period: "2023-2024",
    image: "/images/achievement/ssip-2023-cover.webp",
    text: "Competed against 2062 teams (10449 participants) across Gujarat. Our team was among 181 selected for the final round and secured 4th place in my sector.",
    story: "2062 teams. 10,449 participants. One weekend that redefined how far we could push ourselves. What started as a rough idea scribbled on a whiteboard turned into a live, working product presented to state-level judges — and all of it happened inside a single high-pressure hackathon. Walking away with 4th place in my sector, we didn't just earn a rank; we proved that ideas only truly come alive the moment a team decides to commit, code, and ship.",
    stats: [
      { value: "2062", label: "Teams (10449 participants)" },
      { value: "181", label: "Teams selected" },
      { value: "4th", label: "Place in my sector" },
    ],
    details: [
      "2062 teams · 10449 participants registered across Gujarat",
      "181 teams shortlisted for the final round",
      "Built and demoed a live working product to state-level judges",
      "Secured 4th place in my sector",
      "Learned to ship a product under real deadline pressure",
      "An unforgettable lesson in teamwork, stamina and problem-solving",
    ],
    captions: [
      "Live prototype demo to state judges — presenting our working solution mechanism",
      "The arena is set — teams across Gujarat gather for the weekend",
      "Whiteboard first: turning a rough idea into a plan of attack",
      "The demo table — when the product has to speak for itself",
      "Deep in the build, every line of code pulling us closer to the deadline",
      "On stage, live — presenting our solution to the state-level judges",
      "That walk away from the stage after securing 4th place in our sector",
    ],
    gallery: [
      "/images/achievement/ssip-2023-cover.webp",
      "/images/achievement/ssip-2023-01.webp",
      "/images/achievement/ssip-2023-02.webp",
      "/images/achievement/ssip-2023-03.webp",
      "/images/achievement/ssip-2023-04.webp",
      "/images/achievement/ssip-2023-05.webp",
      "/images/achievement/ssip-2023-06.webp",
    ],
    role: "Core Developer & Pitch Presenter",
  },
  {
    slug: "bbit-creato-2024",
    icon: Medal,
    rank: "CO17",
    category: "Winners & Awards",
    badge: "Best Innovative Project",
    featured: true,
    title: "Creato 2024 — Best Innovative Project (Team CO17)",
    org: "Creato 2024 · State Level Event",
    year: "2024",
    date: "18 April 2024",
    image: "/images/achievement/creo-2024-cover.webp",
    gallery: [
      "/images/achievement/creo-2024-01.webp",
      "/images/achievement/creo-2024-02.webp",
      "/images/achievement/creo-2024-03.webp",
      "/images/achievement/creo-2024-04.webp",
    ],
    text: "Won Best Innovative Project at Creato 2024, a state-level event held on 18 April 2024, organised by Bhailalbhai & Bhikhabhai Institute of Polytechnic (BBIT), Anand. Our official team ID was CO17.",
    story: "Building something that genuinely solves a real-world problem is one thing — standing in front of a state-level panel and proving it works is another. At Creato 2024, our team CO17 walked in as participants and walked out with the Best Innovative Project award. The judges didn't just see a demo; they saw months of curiosity, failed attempts, refines and late nights distilled into a product that earned us recognition beyond our own college walls.",
    stats: [
      { value: "CO17", label: "Team ID · Best Innovative Project" },
      { value: "State", label: "Level Event" },
      { value: "18 Apr", label: "Held in 2024" },
    ],
    details: [
      "Won Best Innovative Project at Creato 2024 State Level Event",
      "Our official team ID was CO17",
      "State-level event held on 18 April 2024",
      "Organised by Bhailalbhai & Bhikhabhai Institute of Polytechnic (BBIT), Anand",
      "Special thanks to BBIT for providing the right direction, proper guidance, and recognition",
      "Also special thanks to Darshan Desai Sir, Rakesh Verma Sir, Hardik Sir, and full college team of BBIT",
    ],
    captions: [
      "Team CO17 at Creato 2024 — ready to present our project",
      "The exhibition floor, where our product got its first real audience",
      "Explaining the idea live to the state-level judges",
      "With the Best Innovative Project recognition in hand",
    ],
    role: "Team CO17 Lead Developer",
  },
  {
    slug: "CVMU-2025",
    icon: Award,
    rank: "181",
    category: "36h Sprints",
    badge: "Top 181 Teams · 36h Sprint",
    featured: false,
    title: "CVMU Hackathon 2025 — Top 181 Selection",
    org: "CVMU Hackathon 2025 · Top 181 Teams",
    year: "2025",
    image: "/images/achievement/cvmu-2025-cover.webp",
    gallery: [
      "/images/achievement/cvmu-2025-round1-01.webp",
      "/images/achievement/cvmu-2025-round1-02.webp",
      "/images/achievement/cvmu-2025-round1-03.webp",
      "/images/achievement/cvmu-2025-round2-01.webp",
      "/images/achievement/cvmu-2025-01.webp",
      "/images/achievement/cvmu-2025-02.webp",
      "/images/achievement/cvmu-2025-03.webp",
      "/images/achievement/cvmu-2025-04.webp",
    ],
    text: "Selected among the top 181 teams of CVMU Hackathon 2025 — a 36+ hour live coding sprint.",
    stats: [
      { value: "181", label: "Top 181 Teams" },
      { value: "36+", label: "Hours live code" },
      { value: "2025", label: "Hackathon year" },
    ],
    details: [
      "36+ hours of continuous live coding",
      "Selected among the top 181 teams of the hackathon",
      "Presented a live solution demo to the judges",
    ],
    team: [
      { name: "Shah Dhairya", role: "Team Leader · Full Stack Developer" },
      { name: "Patel Nand", role: "Backend + Q/A" },
      { name: "Rajkotiya Zeel", role: "Documentation + Presentation + Testing" },
    ],
    role: "Team Leader · Full Stack Developer",
  },
  {
    slug: "gujarat-gaurav-2026",
    icon: Trophy,
    rank: "2026",
    category: "Winners & Awards",
    badge: "Gujarat Gaurav State Award",
    featured: true,
    title: "Gujarat Gaurav Award 2026 — Water Logging Project",
    org: "Gujarat Gaurav Award · Smart Gujarat Government",
    year: "2026",
    date: "31 May 2026",
    image: "/images/achievement/gga-2026-cover.webp",
    gallery: ["/images/achievement/gga-2026-01.webp", "/images/achievement/gga-2026-02.webp"],
    text: "Honoured with the Gujarat Gaurav Award 2026 for the Smart Gujarat Government Water Logging project, presented on 31 May 2026. Organised by Ankit Bhatmani and Mital Shah.",
    stats: [
      { value: "2026", label: "Gujarat Gaurav Award" },
      { value: "31/05/26", label: "Award Date" },
      { value: "Govt.", label: "Smart Gujarat Project" },
    ],
    details: [
      "Received the Gujarat Gaurav Award 2026 for the Smart Gujarat Government Water Logging project",
      "Award presented on 31st May 2026",
      "Organised by Ankit Bhatmani and Mital Shah",
      "Sincere thanks to Ankit Bhatmani and Mital Shah for this opportunity and the award",
    ],
    role: "Full-Stack & IoT Architecture",
  },
  {
    slug: "ijrti-research-paper-2026",
    icon: BookOpen,
    rank: "Age 18",
    category: "Research & Publications",
    badge: "Published Research Paper · Age 18",
    featured: true,
    title: "First Research Paper Published at Age 18 — IJRTI",
    paperTitle:
      "An Arduino-Based Waterlogging Detection and Barrier-Control Prototype for Subterranean Infrastructure",
    org: "IJRTI · International Journal (ISSN: 2456-3315)",
    year: "2026",
    date: "October 2026",
    image: "/images/achievement/ijrti-paper-2026-cover.webp",
    gallery: [
      "/images/achievement/ijrti-paper-2026-cover.webp",
      "/images/achievement/ijrti-paper-2026-prototype.webp",
      "/images/achievement/ijrti-paper-2026-architecture.webp",
    ],
    text: "Published first peer-reviewed research paper at age 18 in the International Journal of Research Trends and Innovation (IJRTI, Volume 11, Issue 10, October 2026). The paper documents the system architecture, ultrasonic depth estimation, and experimental validation framework for an Arduino-based waterlogging detection and barrier-control prototype designed for subterranean infrastructure.",
    story: "Publishing a first research paper at age 18 marked an exhilarating transition from building raw prototypes to contributing structured engineering knowledge. Subterranean infrastructure like underpasses and tunnels faces critical risks when water levels rise without warning. This work formalizes a bench-scale system using Arduino Uno, HC-SR04 ultrasonic ranging, I²C LCD telemetry, and servo barrier control, accompanied by a repeatable measurement protocol and architectural analysis.",
    stats: [
      { value: "Age 18", label: "First Research Paper" },
      { value: "Vol 11", label: "IJRTI Issue 10 · 2026" },
      { value: "10.56975", label: "Crossref DOI Indexed" },
    ],
    details: [
      "Paper Title: An Arduino-Based Waterlogging Detection and Barrier-Control Prototype for Subterranean Infrastructure",
      "Published in International Journal of Research Trends and Innovation (IJRTI) — Volume 11, Issue 10, October 2026",
      "Official Identifiers: ISSN 2456-3315 · DOI: 10.56975/ijrti.v11i10.301844 · Paper ID: IJRTI2610697",
      "Affiliation: Student Researcher, Department of Computer Engineering, A. D. Patel Institute of Technology (ADIT), CVM University",
      "System Architecture: Arduino Uno (ATmega328P), HC-SR04 ultrasonic sensor, 20x4 I²C LCD, and servo-actuated physical barrier",
      "Establishes a reproducible evaluation framework, threshold state logic, and experimental validation baseline",
    ],
    links: {
      paper: "https://ijrti.org/papers/IJRTI2610697.pdf",
      paperPreview: "/images/achievement/ijrti-paper-2026-cover.webp",
      doi: "https://doi.org/10.56975/ijrti.v11i10.301844",
      doiPreview: "/images/achievement/ijrti-paper-2026-architecture.webp",
      certificate: "https://ijrti.org/certificatemanager.php?a_rid=301844",
      certificatePreview: "/images/achievement/ijrti-certificate-preview.webp",
      certificateLabel: "Publication Certificate",
      certificateSubtext: "Verified IJRTI Certificate",
      confirmationLetter: "https://ijrti.org/confirmationlettermanager.php?a_rid=301844",
      confirmationLetterPreview: "/images/achievement/ijrti-confirmation-preview.webp",
      confirmationLetterLabel: "Confirmation Letter",
      confirmationLetterSubtext: "Official Acceptance Letter",
    },
    documents: [
      {
        id: "paper",
        badge: "01 · Paper PDF",
        title: "Research Paper (Full Text)",
        subtitle: "Original Published PDF Article",
        type: "pdf",
        pdfUrl: "/papers/IJRTI2610697.pdf",
        externalUrl: "https://ijrti.org/papers/IJRTI2610697.pdf",
        coverImage: "/images/achievement/ijrti-paper-2026-cover.webp",
        meta: "8 Pages · 1.1 MB · ISSN: 2456-3315",
        desc: "Full peer-reviewed scientific paper documenting the bench-scale prototype, ultrasonic depth estimation, and evaluation methodology.",
      },
      {
        id: "certificate",
        badge: "02 · Certificate",
        title: "Publication Certificate",
        subtitle: "Official Author Credential",
        type: "image",
        imageUrl: "/images/achievement/ijrti-certificate-preview.webp",
        externalUrl: "https://ijrti.org/certificatemanager.php?a_rid=301844",
        coverImage: "/images/achievement/ijrti-certificate-preview.webp",
        meta: "Verified Author Certificate · IJRTI",
        desc: "Official Certificate of Publication awarded by the International Journal of Research Trends and Innovation.",
      },
      {
        id: "acceptance",
        badge: "03 · Acceptance Letter",
        title: "Acceptance & Confirmation Letter",
        subtitle: "Editorial Board Review Verification",
        type: "image",
        imageUrl: "/images/achievement/ijrti-confirmation-preview.webp",
        externalUrl: "https://ijrti.org/confirmationlettermanager.php?a_rid=301844",
        coverImage: "/images/achievement/ijrti-confirmation-preview.webp",
        meta: "Official Letter of Acceptance · Oct 2026",
        desc: "Official acceptance and review confirmation issued by the IJRTI Editorial Board confirming journal publication.",
      },
    ],
    captions: [
      "Published research paper title page in IJRTI (Volume 11, Issue 10, October 2026)",
      "Supplied physical prototype scale model showing channel structure, sensor mount, and live team demonstration",
      "System architecture block diagram illustrating ultrasonic sensing, Arduino controller, display, and barrier actuation",
    ],
    role: "Author & Lead Researcher",
  },
  {
    slug: "hackout-26",
    icon: Medal,
    rank: "Top 5%",
    category: "State & National",
    badge: "Top 5% Placement · National",
    featured: false,
    title: "Hackout 26 — National Hackathon",
    org: "DAU & DAIICT · National Arena",
    year: "2026",
    image: "/images/achievement/hackout-26-certificate.webp",
    text: "Selected among the top 5% of teams at Hackout 26, a national-level hackathon organized by DAU and DAIICT.",
    story: "Competed against 200+ teams from across the country in a 36-hour sprint to build a full-stack solution addressing real-world challenges. The project focused on high-performance full-stack architecture and earned a top-5% placement, showcasing strong problem-solving and teamwork under pressure.",
    stats: [
      { value: "Top 5%", label: "Team Ranking" },
      { value: "36", label: "Hours Build" },
      { value: "2026", label: "Hackathon Year" },
    ],
    details: [
      "Placed in the top 5% of 200+ participating teams",
      "Developed a full-stack solution within a 36-hour timebox",
      "Presented to a judging panel of industry professionals",
      "Official certificate of participation and top ranking verified on Unstop",
    ],
    links: {
      certificate: "https://unstop.com/certificate-preview/abfbdc93-0725-4a52-ab8e-a27180ad1a7d",
      certificatePreview: "/images/achievement/hackout-26-certificate.webp",
      certificateLabel: "Official Certificate",
      certificateSubtext: "Verified on Unstop",
    },
    gallery: [
      "/images/achievement/hackout-26-certificate.webp",
    ],
    role: "Full-Stack Developer",
  },
];

// New milestones; no event photos are claimed until supplied.
hackathons.push(...[
  {
    "slug": "sfic-2026",
    "rank": "Finalist",
    "category": "State & National",
    "badge": "State-level grand finale selection",
    "title": "Seva First Innovation Challenge 2026",
    "org": "SSIP Gujarat · Edutech",
    "year": "2026",
    "date": "2 December 2026",
    "text": "ITI SkillTrack selected for the state-level grand finale in the Edutech category.",
    "role": "Developer",
    "details": [
      "ITI SkillTrack project",
      "Edutech category",
      "State-level grand finale selection"
    ],
    "stats": [
      {
        "value": "State",
        "label": "Level"
      },
      {
        "value": "2026",
        "label": "Year"
      }
    ],
    "featured": false,
    "image": "/images/achievement/milestone-cover.svg",
    "gallery": [],
    "captions": [],
    "story": "ITI SkillTrack selected for the state-level grand finale in the Edutech category."
  }
].map(item => ({ ...item, icon: Award })));

/* Conservative public descriptions: assets and links are evidence, not independent verification. */
const revisions = {
 "SSIP-2023": {category:"Hackathons",rank:"Participant",badge:"State-level participation",title:"SSIP Hackathon 2023",text:"Participated in the SSIP Gujarat state-level hackathon. Event photographs are preserved below.",story:"A team engineering and problem-solving experience.",stats:[{value:"2023",label:"Year"}],details:["State-level hackathon experience"],verification:"Portfolio photographs; placement not independently verified."},
 "bbit-creato-2024": {category:"Awards",rank:"Recognition",badge:"Innovation showcase",title:"Creato 2024 — Innovation showcase",text:"Presented a project at Creato 2024 with team CO17. Award placement is not independently verified.",story:"Presented a student engineering project at the innovation event.",stats:[{value:"2024",label:"Year"}],details:["Team CO17","Innovation project presentation"],verification:"Portfolio photographs; award evidence requires confirmation."},
 "CVMU-2025": {category:"Hackathons",rank:"Participant",badge:"Hackathon participation",title:"CVMU Hackathon 2025",text:"Participated in CVMU Hackathon 2025.",story:"A collaborative student hackathon experience.",stats:[{value:"2025",label:"Year"}],details:["Hackathon participation"],verification:"Portfolio photographs; ranking not independently verified."},
 "gujarat-gaurav-2026": {category:"Awards",rank:"Nominee",badge:"Award nominee",title:"Gujarat Gaurav Award 2026 — Waterlogging Project",text:"Selected nominee for the Gujarat Gaurav Award 2026 for the waterlogging project.",story:"Nomination for an engineering prototype addressing waterlogging.",stats:[{value:"2026",label:"Year"},{value:"Nominee",label:"Recognition"}],details:["Waterlogging prototype","Award nomination; no winner claim"],verification:"Portfolio photographs; nomination is self-reported."},
 "ijrti-research-paper-2026": {category:"Research",verification:"Publisher PDF, DOI and certificate links provided."},
 "hackout-26": {category:"Hackathons",rank:"Participant",badge:"Offline round selection",title:"HackOut 26 — Hackathon",text:"Selected for offline participation at HackOut 26 with team TechX.",story:"Developed a renewable intelligence prototype with the team.",stats:[{value:"2026",label:"Year"}],details:["Offline participation","Team TechX"],verification:"Certificate link provided; numerical ranking not asserted."},
 "sfic-2026": {category:"Hackathons",verification:"State-level finale selection reported in portfolio; certificate not supplied."}
};
for (const h of hackathons) {
  const r=revisions[h.slug];
  if(r) Object.assign(h,r);
  if(h.slug==="hackout-26"&&h.links) Object.assign(h.links,{certificateLabel:"Participation certificate",certificateSubtext:"Certificate link supplied"});
  if(["SSIP-2023","bbit-creato-2024","CVMU-2025","gujarat-gaurav-2026","hackout-26"].includes(h.slug)) h.captions=(h.gallery||[]).map((_,i)=>"Event evidence / "+(i+1));
}
hackathons.push(
 {slug:"mcp-certification-2026",icon:BookOpen,category:"Certifications",rank:"Completed",badge:"Course completion",title:"Introduction to Model Context Protocol",org:"Anthropic Education · Skilljar",year:"2026",date:"23 June 2026",text:"Completed the Introduction to Model Context Protocol course.",story:"Explored MCP fundamentals.",stats:[{value:"2026",label:"Year"}],details:["MCP fundamentals"],role:"Learner",image:"/images/achievement/milestone-cover.svg",gallery:[],captions:[],verification:"Completion reported; certificate not supplied."},
 {slug:"3skill-campus-coordinator",icon:Award,category:"Leadership",rank:"Coordinator",badge:"Campus leadership",title:"3Skill Campus Coordinator",org:"3Skill · ADIT",year:"2026",date:"October 2026",text:"Campus coordinator at A. D. Patel Institute of Technology.",story:"Student community and campus coordination.",stats:[{value:"2026",label:"Year"}],details:["Campus coordination"],role:"Campus Coordinator",image:"/images/achievement/milestone-cover.svg",gallery:[],captions:[],verification:"Role reported; appointment evidence not supplied."}
);
