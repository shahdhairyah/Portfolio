# Portfolio 2026 refresh

An original midnight / mint editorial home page inspired by the supplied portfolio guide. The existing route structure, resume, research files, image assets, chatbot, contact page and hosting configuration are retained.

## Run

- npm ci
- npm run dev
- npm run build (regenerates the sitemap)
- npm run preview

## Content

- src/data/profile.js — profile and education
- src/data/projects.js and newProjects.js — project records and development status
- src/data/achievements.js — milestone records and photo galleries
- src/data/portfolio2026.js — homepage process, timeline, research, toolkit
- src/data/chatContext.js — local FAQ, project and milestone answers

New projects without supplied screenshots use clearly labeled illustrations. No event photograph is fabricated. Replace those illustrations with actual media when available. The existing downloadable resume and social preview image are retained and should be reviewed before publication. The contact form opens the visitor's email client; it does not submit to a server. The home page process story uses explicit tabs rather than scroll-jacking, and the timeline is horizontally scrollable. Three.js uses the existing passport photo with an ordinary-photo fallback. Existing inner pages retain their design and routing.

The tracked dist directory and htdocs.zip are legacy output; regenerate them for manual hosting if needed. Vercel should build from source. No new dependencies are required.

## Compact home refresh

The homepage now has a small static portrait, compact route-aware navigation, three selected project cards, two milestones, a short skills strip and a concise contact section. The full project catalog, research, photo galleries, skills, resume and contact pages remain accessible through existing routes. The long-form homepage, particle renderer and other prior features remain in Git history or reusable components; the particle renderer is not loaded by the compact homepage. The homepage does not use the welcome overlay, large shared footer or cursor effect. Other routes retain their original chrome.
