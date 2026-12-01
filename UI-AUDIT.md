# UI-AUDIT.md — Existing UI Audit & Improvements

## Findings from Initial Audit
1. **Hardcoded Colors**: `Home.jsx` and `PageHeader.jsx` used hardcoded `#020202` and `#bf4417` values instead of CSS variables, preventing unified theme switching.
2. **Light Mode**: `[data-theme="light"]` in `src/index.css` previously mirrored dark mode values.
3. **Hero Visual Hierarchy**: Replaced generic card clutter with a split architectural layout featuring `Syne` display typography and an interactive Three.js 3D sculpture.
4. **Inner Page Cohesion**: `PageHeader.jsx` now consumes `var(--bg)`, `var(--gold)`, and `<ArchitecturalScene3D variant="ambient" />` so all inner pages share the same spatial identity.
