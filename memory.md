# memory.md — Architectural Context & Decisions

- **Decision 01: Three.js Integration**: Introduced native `three` package for `ArchitecturalScene3D.jsx` without the overhead of heavy R3F wrappers. Implemented two variants (`hero` with full pointer parallax, `ambient` with background perspective) and WebGL fallbacks.
- **Decision 02: Theme Architecture**: Dual-theme tokens implemented in `src/index.css` with dark mode default (`#06080f` Obsidian) and high-contrast light mode (`#f8fafc`). Tied directly to `next-themes`.
- **Decision 03: Preloader Modernization**: Replaced the previous green terminal cliché with a high-end architectural monogram reveal, reducing load time and eliminating fake terminal text.
- **Decision 04: Token Unification**: Converted 32 files with hardcoded legacy `#bf4417` / `#ea580c` values to the unified Obsidian & Cyan theme system.
