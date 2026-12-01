# PERFORMANCE.md — WebGL & Frontend Performance Engineering
## SHAH DHAIRYA · Project Dimension

### 1. Rendering Optimizations
- **Adaptive DPR Capping**: Desktop max `2.0`, mobile max `1.25` to prevent GPU fill-rate exhaustion on high-density Retina screens.
- **Resource Disposal**: Complete recursive cleanup of Three.js geometries, shader materials, and WebGL contexts on component unmount (`useEffect` cleanup).
- **Zero React State in RAF**: Animation loops run strictly on Three.js native mutable references (`clock.getElapsedTime()`, direct mesh rotation offsets) without triggering React component re-renders.
- **WebGL Context Loss Recovery**: Attached event listeners for `webglcontextlost` prevent browser tab crashes.

### 2. Code-Splitting & Bundle Health
- Three.js components are split into discrete dynamic chunks:
  - `DimensionalHeroScene`: ~135 kB gzip
  - `SpatialTechCanvas`: ~1.99 kB gzip
  - `vendor`: ~58 kB gzip
- Total initial index payload remains under 50 kB gzip.
- Production build completes in under 7 seconds.
