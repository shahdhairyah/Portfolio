# MOTION-SYSTEM.md — Cinematic Motion & Interaction Guidelines
## SHAH DHAIRYA · Project Dimension

### 1. Motion Principles
- **Purpose-Driven Physics**: Every camera movement, rotational velocity, and component reveal communicates state or technical depth.
- **Pointer Parallax Damping**: Three.js master group coordinates interpolate towards target pointer positions via linear damping (`lerp` factor `0.05`), producing smooth response without abrupt stops.
- **Springs & Easing**: Micro-interactions in Framer Motion use `cubic-bezier(0.16, 1, 0.3, 1)` for snappy reveals and natural decay.

### 2. Accessibility & Motion Safety
- Evaluates `(prefers-reduced-motion: reduce)`.
- When active, Three.js continuous rotation and particle emission are frozen, rendering a calm static perspective without dizziness.
- Framer Motion transitions collapse to subtle opacity fades without aggressive translateY offsets.
