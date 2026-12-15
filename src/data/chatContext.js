import { projects } from "./projects.js";
import { hackathons } from "./achievements.js";
export const OWNER = {
  name: "Shah Dhairya",
  aka: "Dhairya Shah",
  title: "Full-Stack Developer & Digital Architect",
  role: "Digital Architect",
  email: "admin@shahdhairyah.in",
  phone: "+91 70692 76736",
  location: "Gujarat, India · Anand",
  website: "https://shahdhairyah.in",
  resume: "/Dhairya-Shah-Resume.pdf",
  github: "https://github.com/shahdhairyah",
  linkedin: "https://www.linkedin.com/in/shahdhairyah/",
  instagram: "https://www.instagram.com/shahdhairyah",
  leetcode: "https://leetcode.com/shahdhairyah",
  statement:
    "I craft digital experiences at the intersection of engineering and design — where every pixel, interaction, and line of code serves a purpose.",
};

export const QUICK_TOPICS = [
  { id: "about", label: "About 👤" },
  { id: "skills", label: "Skills 🛠️" },
  { id: "projects", label: "Projects 💼" },
  { id: "achievements", label: "Awards 🏆" },
  { id: "experience", label: "Journey 📈" },
  { id: "contact", label: "Contact 📬" },
  { id: "resume", label: "Resume 📄" },
];

export const KB = [
  {
    id: "about",
    keywords: ["who is", "about", "yourself", "tell me about", "background", "bio", "introduce", "name", "shah", "dhairya", "introduction", "profile"],
    title: "Shah Dhairya",
    body: `Also known as **Dhairya Shah** — a **Full-Stack Developer & Digital Architect** based in **Gujarat, India · Anand**.`,
    bullets: [
      "Pursuing **B.Tech in Computer Engineering** at ADIT, CVM University",
      "Completed **Diploma in Computer Engineering** (8.00 CGPA) at BBIT, CVM University",
      "Published **first peer-reviewed research paper at age 18** in IJRTI (ISSN: 2456-3315, DOI: 10.56975/ijrti.v11i10.301844)",
      "Specializes in **React, PHP, Python, Node.js**",
      "Milestones include research, SFIC state-level finale selection and hackathon participation",
    ],
    followUp: ["Skills", "Projects", "Achievements", "Contact"],
  },
  {
    id: "skills",
    keywords: ["skill", "stack", "technology", "tech", "language", "tools", "know", "expertise", "frontend", "backend", "what can you do", "proficient", "abilities"],
    title: "Technology Stack",
    sections: [
      { label: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React 18", "Bootstrap 5", "Tailwind CSS", "Framer Motion"] },
      { label: "Backend", items: ["PHP 8", "MySQL", "Python", "Node.js", "REST APIs", "JWT Auth"] },
      { label: "Tools", items: ["Git", "GitHub", "VS Code", "XAMPP", "npm", "Vite", "Arduino IDE"] },
    ],
    bullets: [
      "**Frontend:** React 18, Vite, Tailwind CSS, Bootstrap 5, Framer Motion",
      "**Backend:** PHP 8, MySQL, Python, Node.js, REST APIs, JWT Auth",
      "**Tools:** Git, GitHub, VS Code, XAMPP, npm, Vite, Arduino IDE",
    ],
    followUp: ["Projects", "About", "Contact"],
  },
  {
    id: "projects",
    keywords: ["project", "work", "portfolio", "built", "made", "build", "creation", "case study", "demo", "what have you built", "applications"],
    title: "Projects",
    body: "I've shipped **5 projects** across web apps, IoT, and more:",
    cards: [
      { name: "ADIT CMS Platform", tech: "React, PHP, MySQL, Bootstrap", desc: "Full-stack CMS with role-based admin panel for dynamic content management. **Live** at adit.shahdhairyah.in." },
      { name: "Centralized Dashboard", tech: "PHP, MySQL, Bootstrap, jQuery", desc: "Institutional analytics & management dashboard with real-time reports." },
      { name: "Smart Home System", tech: "Arduino, C++, ESP8266, IoT", desc: "WiFi-connected home automation controlling 4+ appliances." },
      { name: "Weather Application", tech: "HTML, CSS, JavaScript, REST API", desc: "Real-time weather with 5-day forecast & clean UI." },
      { name: "FoodZip", tech: "React, Node.js, MongoDB, REST API", desc: "Fast, modern food ordering platform. **Live** at foodzip.shahdhairyah.in." },
    ],
    followUp: ["Tell me about FoodZip", "ADIT CMS", "Tech stack"],
  },
  {
    id: "foodzip",
    keywords: ["foodzip", "food zip", "food ordering", "delivery", "restaurant", "order"],
    title: "FoodZip",
    body: "A fast, modern **food ordering platform** with streamlined browsing, ordering, and delivery tracking.",
    bullets: [
      "Clean, mobile-first interface for browsing and ordering",
      "Streamlined checkout that reduces abandonment",
      "Real-time order status tracking",
      "Responsive across all devices",
    ],
    tags: ["React", "Node.js", "MongoDB", "REST API"],
    link: { label: "Open Live App", url: "https://foodzip.shahdhairyah.in/" },
    status: "Live",
    followUp: ["More projects", "Skills", "About"],
  },
  {
    id: "adit",
    keywords: ["adit", "cms", "content management"],
    title: "ADIT CMS Platform",
    body: "A **full-stack content management system** for ADIT with a role-based admin panel.",
    bullets: [
      "Role-based access for admins and department heads",
      "Dynamic sections: events, notices, gallery, placements",
      "React frontend + PHP REST API + MySQL",
    ],
    tags: ["React", "PHP", "MySQL", "Bootstrap"],
    link: { label: "Open Live App", url: "https://adit.shahdhairyah.in/" },
    github: "https://github.com/shahdhairyah/ADITCMS",
    status: "Live",
    followUp: ["More projects", "Skills", "About"],
  },
  {
    id: "dashboard",
    keywords: ["dashboard", "hod", "centralized", "institutional", "analytics", "department", "reports"],
    title: "Centralized Dashboard",
    body: "A unified web application for managing sub-departments and visualizing institutional data.",
    bullets: [
      "Real-time analytics & visual reports",
      "User management & role-based access",
      "Sub-department oversight in one interface",
    ],
    tags: ["PHP", "MySQL", "Bootstrap", "jQuery"],
    status: "Live",
    followUp: ["More projects", "Smart Home", "Skills"],
  },
  {
    id: "smart-home",
    keywords: ["smart home", "iot", "arduino", "esp8266", "home automation", "appliance", "wifi"],
    title: "Smart Home System",
    body: "A low-cost **IoT home automation** project that controls home appliances remotely via WiFi.",
    bullets: [
      "Remote appliance control via ESP8266 WiFi module",
      "Affordable and expandable architecture",
      "Controls 4+ appliances simultaneously",
    ],
    tags: ["Arduino", "C++", "ESP8266", "IoT"],
    followUp: ["More projects", "Weather App", "Experience"],
  },
  {
    id: "weather",
    keywords: ["weather", "forecast", "application", "api", "temperature", "climate"],
    title: "Weather Application",
    body: "A real-time weather application with current conditions and extended forecasts.",
    bullets: [
      "Real-time weather data from third-party API",
      "5-day weather forecast",
      "Clean, minimal, intuitive interface",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "REST API"],
    followUp: ["All projects", "Skills", "About"],
  },
  {
    id: "achievements",
    keywords: ["achievement", "hackathon", "win", "award", "accomplish", "milestone", "competition", "rank", "place", "honour", "honor", "trophy", "recogni"],
    title: "Achievements & Honours",
    body: "Recognition that reflects dedication and technical capability:",
    cards: [
      { name: "First Research Paper Published at Age 18 — IJRTI", desc: "Published peer-reviewed paper 'An Arduino-Based Waterlogging Detection and Barrier-Control Prototype for Subterranean Infrastructure' in **IJRTI (Volume 11, Issue 10, October 2026, DOI: 10.56975/ijrti.v11i10.301844)**." },
      { name: "SSIP Hackathon — 4th Place My Sector", desc: "Competed against **2062 teams (10,449 participants)** across Gujarat; 181 selected for finals. Secured **4th place in my sector**. (2023-24)" },
      { name: "Creato 2024 — Best Innovative Project (Team CO17)", desc: "Won Best Innovative Project at a **state-level event** held 18 April 2024, organised by BBIT, Anand." },
      { name: "CVMU Hackathon 2025 — Top 181 Selection", desc: "**36+ hours** live code; selected among the **top 181 teams** of CVMU Hackathon 2025." },
      { name: "Gujarat Gaurav Award 2026", desc: "Honoured for the **Smart Gujarat Government Water Logging** project, presented **31 May 2026**." },
    ],
    stats: [
      { value: "5", label: "Projects" },
      { value: "5", label: "Honours" },
      { value: "1", label: "Research Paper" },
      { value: "15+", label: "Technologies" },
    ],
    followUp: ["Research Paper", "Journey", "Projects", "Skills"],
  },
  {
    id: "research",
    keywords: ["paper", "research", "publication", "ijrti", "waterlogging", "published", "journal", "doi", "barrier", "subterranean", "paper link", "certificate", "confirmation"],
    title: "Published Research Paper (IJRTI · Age 18)",
    body: "At age 18, Dhairya published his first peer-reviewed research paper in the **International Journal of Research Trends and Innovation (IJRTI)**, Volume 11, Issue 10, October 2026 (ISSN: 2456-3315).",
    bullets: [
      "**Paper Title:** An Arduino-Based Waterlogging Detection and Barrier-Control Prototype for Subterranean Infrastructure",
      "**Author:** Shah Dhairya (Student Researcher, Dept. of Computer Engineering, ADIT, CVM University)",
      "**DOI:** https://doi.org/10.56975/ijrti.v11i10.301844",
      "**Paper PDF:** https://ijrti.org/papers/IJRTI2610697.pdf",
      "**Certificate:** https://ijrti.org/certificatemanager.php?a_rid=301844",
      "**Confirmation Letter:** https://ijrti.org/confirmationlettermanager.php?a_rid=301844",
    ],
    followUp: ["Achievements", "Projects", "Skills"],
  },
  {
    id: "experience",
    keywords: ["experience", "journey", "background", "timeline", "history", "career", "story", "start", "began", "education", "study", "college", "school"],
    title: "My Journey",
    body: "From a single line of C to full-stack applications — here's how it unfolded:",
    timeline: [
      { year: "2021", event: "Started Coding Journey — curiosity ignited" },
      { year: "2023", event: "10th Completed" },
      { year: "2023", event: "Diploma in Computer Engineering at BBIT, CVM University" },
      { year: "2026", event: "Diploma Completed — 8.00 CGPA" },
      { year: "2026", event: "B.Tech Computer Engineering at ADIT, CVM — started" },
      { year: "2026", event: "Published First Research Paper at Age 18 in IJRTI (DOI: 10.56975/ijrti.v11i10.301844)" },
    ],
    body2: "Today I'm pursuing **B.Tech in Computer Engineering** at ADIT while building full-stack applications and exploring AI.",
    followUp: ["Philosophy", "Skills", "Achievements"],
  },
  {
    id: "philosophy",
    keywords: ["philosophy", "approach", "design", "principle", "methodology", "process", "values", "how you work", "mindset", "belief"],
    title: "Design Philosophy",
    body: "I build by three core principles that guide every decision:",
    cards: [
      { name: "Precision", desc: "Every detail is intentional. Interfaces built like blueprints — measured, deliberate, defensible." },
      { name: "Clarity", desc: "Complexity is invisible. The best products hide their engineering behind effortless experiences." },
      { name: "Performance", desc: "Speed is a foundation, not a feature. Every millisecond matters." },
    ],
    body2: "**Less, but better.** I remove until only the essential remains, then polish that until it shines.",
    followUp: ["About me", "Experience", "Skills"],
  },
  {
    id: "contact",
    keywords: ["contact", "hire", "email", "reach", "connect", "message", "get in touch", "freelance", "available", "phone", "call", "meet"],
    title: "Let's Connect",
    body: "I'm always open to discussing new projects, creative ideas, or opportunities:",
    contacts: [
      { label: "Email", value: OWNER.email, href: `mailto:${OWNER.email}` },
      { label: "Phone", value: OWNER.phone, href: `tel:${OWNER.phone.replace(/\s/g, "")}` },
      { label: "Website", value: OWNER.website, href: OWNER.website },
      { label: "Location", value: OWNER.location },
    ],
    socials: [
      { label: "GitHub", url: OWNER.github },
      { label: "LinkedIn", url: OWNER.linkedin },
      { label: "Instagram", url: OWNER.instagram },
      { label: "LeetCode", url: OWNER.leetcode },
    ],
    followUp: ["Resume", "Projects", "Skills"],
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "download", "pdf", "hire me", "curriculum"],
    title: "Resume",
    body: "You can download my complete resume with full details of my experience, education, and skills:",
    link: { label: "Download Resume (PDF)", url: OWNER.resume },
    followUp: ["Contact me", "Skills", "Projects"],
  },
  {
    id: "social",
    keywords: ["social", "github", "linkedin", "instagram", "leetcode", "profile", "follow", "connect with me"],
    title: "Social Profiles",
    body: "Find me on these platforms:",
    socials: [
      { label: "GitHub", url: OWNER.github },
      { label: "LinkedIn", url: OWNER.linkedin },
      { label: "Instagram", url: OWNER.instagram },
      { label: "LeetCode", url: OWNER.leetcode },
    ],
    followUp: ["About me", "Contact", "Projects"],
  },
];

export const FALLBACK = {
  title: "I don't have info on that",
  body: "But here's how I can help:",
  bullets: [
    `📧 Email: **${OWNER.email}**`,
    "📂 Browse the **Projects** section",
    "📄 Download my **Resume**",
    "🏆 View **Achievements**",
  ],
  followUp: ["About", "Skills", "Projects", "Contact"],
};

// Keep the guide grounded in the same project and achievement records as the site.
const projectTopic=KB.find(x=>x.id==="projects");
projectTopic.body="Explore "+projects.length+" portfolio projects, including prototypes and live applications.";
projectTopic.cards=projects.map(p=>({name:p.title,tech:p.stack.join(", "),desc:p.tagline+" Status: "+p.status+"."}));
const achievementTopic=KB.find(x=>x.id==="achievements");
achievementTopic.body="Explore research, hackathons, nominations, certifications and leadership. Evidence availability varies by milestone.";
achievementTopic.cards=hackathons.map(h=>({name:h.title,desc:h.text}));
achievementTopic.stats=[{value:String(projects.length),label:"Projects"},{value:String(hackathons.length),label:"Milestones"},{value:"1",label:"Research paper"}];
for(const p of projects.filter(p=>p.id>=6)) KB.unshift({id:p.slug,keywords:[p.slug,p.title.toLowerCase()],title:p.title,body:p.tagline,tags:p.stack,status:p.status,...(p.githubUrl?{github:p.githubUrl}:{}),...(p.demoUrl?{link:{label:"Project website",url:p.demoUrl}}:{})});
