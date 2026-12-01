# 3D-ARCHITECTURE.md — Next-Generation 3D Rendering Architecture
## SHAH DHAIRYA · Project Dimension (Three.js × Creative Web Engineering)

### 1. Scene Pipeline & Philosophy
- **Rendering Engine**: Three.js (`three` v0.187.0) with custom GLSL ShaderMaterials.
- **Philosophy**: Pure procedural geometry and mathematical optical shaders instead of bloated external GLTF assets, guaranteeing zero asset-loading lag, infinite scale resolution, and sub-7s production builds.

### 2. Core 3D Components
1. **`DimensionalHeroScene.jsx`** (`src/three/DimensionalHeroScene.jsx`):
   - **Variant `"hero"`**: Centerpiece spatial sculpture with faceted obsidian icosahedron core, procedural GLSL Fresnel wave displacement, laser-cut titanium wireframe cage, dual counter-rotating orbital gyroscopes, 8-node octahedral data constellation, and pointer-velocity particle dust.
   - **Variant `"ambient"`**: Scaled, depth-buffered spatial layer embedded directly into `PageHeader.jsx` behind inner page titles (`About`, `Projects`, `Skills`, `Achievements`, `Resume`, `Contact`).
2. **`SpatialTechCanvas.jsx`** (`src/three/SpatialTechCanvas.jsx`):
   - Interactive 3D technical constellation graph with 9 core engineering nodes (React, Node.js, PHP, Python, MySQL, Tailwind, Docker, Git, REST APIs) interconnected via dynamic 3D line geometries.
   - Features real-time Raycaster pointer collision detection, interactive node illumination, and active metadata readout badges.
3. **`QualityController.js`** (`src/three/QualityController.js`):
   - Device capability heuristics (hardware concurrency, mobile agent detection, viewport width, and `prefers-reduced-motion`).
   - Dynamic quality tiers (`high`, `balanced`, `low`, `reduced`) tuning Device Pixel Ratio (DPR), particle density, and shader complexity.
