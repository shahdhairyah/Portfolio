# SHADERS.md — Custom GLSL Shader Specifications
## SHAH DHAIRYA · Project Dimension

### 1. `FresnelDisplacementShader` (`src/three/shaders/fresnelShader.js`)

#### Uniforms
- `uTime`: Floating-point timestamp for harmonic displacement.
- `uColorBase`: Deep obsidian tint `[0.05, 0.07, 0.11]`.
- `uColorRim`: Electric cyan `#06b6d4` `[0.024, 0.71, 0.83]`.
- `uFresnelPower`: Exponential falloff exponent (`2.2`).
- `uDisplacement`: Vertex displacement amplitude (`0.04`).

#### Vertex Shader
Calculates procedural normal-based wave displacement:
```glsl
vec3 pos = position + normal * (sin(uTime * 1.8 + position.y * 4.0) * cos(uTime * 1.2 + position.x * 3.0) * uDisplacement);
```

#### Fragment Shader
Calculates view-angle incidence angle (Fresnel effect) for realistic edge brightening:
```glsl
float fresnel = 1.0 - max(dot(normal, viewDir), 0.0);
fresnel = pow(fresnel, uFresnelPower);
vec3 finalColor = mix(uColorBase, uColorRim, fresnel) + uColorRim * (fresnel * 0.45);
gl_FragColor = vec4(finalColor, 0.94);
```
