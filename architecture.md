# architecture.md — Frontend Architecture

```
src/
├── App.jsx                  # Root router, ThemeProvider, Helmet, code-split routes
├── main.jsx                 # Vite entry point
├── index.css                # Tailwind 4 CSS theme tokens & base layers
├── components/
│   ├── ArchitecturalScene3D.jsx # Three.js WebGL 3D interactive sculpture (hero & ambient)
│   ├── Navbar.jsx           # Floating navigation bar with Dark/Light theme switcher
│   ├── Footer.jsx           # Architectural closing footer with verified social links
│   ├── PageHeader.jsx       # Standardized header with ambient 3D and Aurora glow
│   ├── WelcomeScreen.jsx    # Architectural monogram preloader
│   ├── ChatbotWidget.jsx    # Knowledge-base powered interactive portfolio bot
│   ├── CursorAccent.jsx     # Smooth pointer follower (fine-pointer only)
│   ├── ErrorBoundary.jsx    # React error catcher
│   ├── SEO.jsx              # OpenGraph, Twitter, and Schema.org structured data
│   ├── home/                # Homepage ease, effects, and card modules
│   ├── reactbits/           # Selective interactive micro-effects
│   └── ui/                  # Radix-backed toast notifications
├── pages/                   # Lazy-loaded route components (Home, Projects, About, Skills, etc.)
└── data/                    # Authoritative verified content (profile, projects, achievements)
```
