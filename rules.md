# rules.md — Engineering & Design Governance Rules

1. **Authenticity Only**: Never fabricate projects, work experience, hackathon rankings, or research publications. All claims must derive from verified repository data in `src/data/`.
2. **Anti-Generic AI Design**: Strictly avoid purple-blue generic SaaS gradients, cliché terminal hero templates with fake typing, unmotivated glassmorphism, and excessive glow borders.
3. **Accessibility (WCAG 2.2 AA)**: Maintain high color contrast, accessible button names, keyboard escape support for modals/overlays, and descriptive alt attributes.
4. **Motion Safety**: Respect `prefers-reduced-motion` across Framer Motion configs and Three.js animation loops.
5. **No Destructive Git Operations**: Never force-push, reset HEAD, or discard uncommitted developer assets.
6. **Production Build Integrity**: `npm run lint` and `npm run build` must pass cleanly without warnings or errors.
