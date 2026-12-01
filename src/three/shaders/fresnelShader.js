/**
 * Custom GLSL Fresnel & Surface Displacement Shader
 * Computes physically inspired optical rim highlights and procedural surface vibration.
 */
export const FresnelDisplacementShader = {
  uniforms: {
    uTime: { value: 0 },
    uColorBase: { value: [0.05, 0.07, 0.11] }, // Deep obsidian
    uColorRim: { value: [0.024, 0.71, 0.83] },  // Electric cyan (#06b6d4)
    uFresnelPower: { value: 2.2 },
    uDisplacement: { value: 0.04 },
  },
  vertexShader: `
    uniform float uTime;
    uniform float uDisplacement;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying vec3 vWorldPosition;

    void main() {
      vNormal = normalize(normalMatrix * normal);
      
      // Procedural surface harmonic displacement
      vec3 pos = position + normal * (sin(uTime * 1.8 + position.y * 4.0) * cos(uTime * 1.2 + position.x * 3.0) * uDisplacement);
      
      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      vViewPosition = -mvPosition.xyz;
      vWorldPosition = (modelMatrix * vec4(pos, 1.0)).xyz;
      
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 uColorBase;
    uniform vec3 uColorRim;
    uniform float uFresnelPower;
    varying vec3 vNormal;
    varying vec3 vViewPosition;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);
      
      // Calculate fresnel incidence factor
      float fresnel = 1.0 - max(dot(normal, viewDir), 0.0);
      fresnel = pow(fresnel, uFresnelPower);
      
      // Blend base obsidian with electric cyan rim
      vec3 finalColor = mix(uColorBase, uColorRim, fresnel);
      
      // Add subtle crystalline facet brightening
      finalColor += uColorRim * (fresnel * 0.45);
      
      gl_FragColor = vec4(finalColor, 0.94);
    }
  `,
};
