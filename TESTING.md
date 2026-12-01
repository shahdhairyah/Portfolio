# TESTING.md — Verification & Quality Assurance Report

## 1. Automated Verification
- **ESLint**:
  ```bash
  npm run lint
  # Exit Code: 0 (0 errors, 0 warnings)
  ```
- **Sitemap Generation**:
  ```bash
  npm run sitemap
  # Output: [sitemap] wrote 20 high-level SEO URLs to public/sitemap.xml
  ```
- **Production Build**:
  ```bash
  npm run build
  # Exit Code: 0 (Built cleanly in ~5 seconds)
  ```

## 2. Route Integrity Checklist
- `/` (Home): Verified hero, 3D WebGL scene, stats, selected projects, and CTA.
- `/about`: Verified biographical timeline, philosophy, and education.
- `/projects`: Verified project gallery and status filters.
- `/projects/adit-cms`: Verified case study content, stack, and demo links.
- `/skills`: Verified skill matrix and technology tiers.
- `/achievements`: Verified hackathon winners (SSIP 2023, Creato 2024) and published research.
- `/resume`: Verified PDF download link (`/Dhairya-Shah-Resume.pdf`) and preview.
- `/contact`: Verified form inputs, email, WhatsApp, and social links.
- `/privacy` & `/terms`: Verified policy pages.
- `*` (NotFound): Verified 404 page and return home CTA.

## 3. Performance & Accessibility
- Respects `prefers-reduced-motion` across Three.js and Framer Motion.
- Fallback provided when WebGL is unsupported or disabled.
- Full keyboard escape handling on preloader, chatbot, and mobile navigation drawer.
