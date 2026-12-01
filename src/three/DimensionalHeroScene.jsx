import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { FresnelDisplacementShader } from "./shaders/fresnelShader";
import { getAdaptive3DQuality } from "./QualityController";

/**
 * Next-Generation 3D Architectural & Computational Dimension
 * Real-time Three.js scene featuring custom GLSL Fresnel displacement,
 * dual orbital titanium gyroscopes, constellation data nodes, and pointer parallax.
 */
// eslint-disable-next-line react/prop-types
export function DimensionalHeroScene({ className = "", variant = "hero" }) {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const quality = getAdaptive3DQuality();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: quality.tier !== "low",
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    renderer.setSize(width, height);
    renderer.setPixelRatio(quality.dpr);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = variant === "ambient" ? 8.2 : 6.0;

    // ── Lighting System ─────────────────────────────────────────────────────────
    const ambientLight = new THREE.AmbientLight(0xf2f5fa, 0.6);
    scene.add(ambientLight);

    const keyCyanLight = new THREE.DirectionalLight(0x06b6d4, 2.8);
    keyCyanLight.position.set(5, 5, 4);
    scene.add(keyCyanLight);

    const rimCobaltLight = new THREE.DirectionalLight(0x1d4ed8, 2.2);
    rimCobaltLight.position.set(-5, -4, 2);
    scene.add(rimCobaltLight);

    const fillIceLight = new THREE.PointLight(0xffffff, 1.2, 25);
    fillIceLight.position.set(0, 3, 5);
    scene.add(fillIceLight);

    // Master group for smooth pointer parallax
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // ── 1. Core Faceted Geometry with Custom GLSL Shader ────────────────────────
    const coreGeo = new THREE.IcosahedronGeometry(1.4, 2);
    let coreMat;

    if (quality.enableShaders) {
      coreMat = new THREE.ShaderMaterial({
        uniforms: THREE.UniformsUtils.clone(FresnelDisplacementShader.uniforms),
        vertexShader: FresnelDisplacementShader.vertexShader,
        fragmentShader: FresnelDisplacementShader.fragmentShader,
        transparent: true,
      });
    } else {
      coreMat = new THREE.MeshStandardMaterial({
        color: 0x0d111c,
        roughness: 0.2,
        metalness: 0.9,
        flatShading: true,
      });
    }

    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    masterGroup.add(coreMesh);

    // ── 2. Laser-Precision Outer Wireframe Cage ─────────────────────────────────
    const wireGeo = new THREE.IcosahedronGeometry(1.68, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: variant === "ambient" ? 0.3 : 0.55,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    masterGroup.add(wireMesh);

    // ── 3. Dual Precision Orbital Gyroscopes ────────────────────────────────────
    const ringGeo1 = new THREE.TorusGeometry(2.35, 0.016, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xf2f5fa,
      transparent: true,
      opacity: variant === "ambient" ? 0.16 : 0.28,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    masterGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.75, 0.012, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: variant === "ambient" ? 0.22 : 0.42,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.z = Math.PI / 5;
    masterGroup.add(ring2);

    // ── 4. Floating Octahedral Data Constellation ───────────────────────────────
    const nodesGroup = new THREE.Group();
    const nodeGeo = new THREE.OctahedronGeometry(0.08, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.8,
      roughness: 0.15,
      metalness: 0.85,
    });

    const nodePositions = [
      [2.35, 0.4, 0.5],
      [-2.2, -0.9, 0.8],
      [0.6, 2.4, -0.5],
      [-0.9, -2.3, -0.7],
      [1.9, -1.6, 1.0],
      [-1.8, 1.7, 0.4],
      [0.0, -2.6, 0.3],
      [-2.5, 0.2, -0.6],
    ];

    nodePositions.forEach(([x, y, z]) => {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(x, y, z);
      nodesGroup.add(node);
    });
    masterGroup.add(nodesGroup);

    // ── 5. Spatial Particle Constellation ───────────────────────────────────────
    let particlePoints = null;
    let particleGeo = null;
    let particleMat = null;

    if (quality.particleCount > 0) {
      const pCount = quality.particleCount;
      const posArray = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 8.5;
        posArray[i + 1] = (Math.random() - 0.5) * 8.5;
        posArray[i + 2] = (Math.random() - 0.5) * 5.5;
      }
      particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
      particleMat = new THREE.PointsMaterial({
        size: 0.035,
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.6,
      });
      particlePoints = new THREE.Points(particleGeo, particleMat);
      masterGroup.add(particlePoints);
    }

    // ── Pointer Tracking & Smooth Lerp ──────────────────────────────────────────
    const targetRotation = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotation.y = nx * 0.48;
      targetRotation.x = ny * 0.32;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // ── Resize Observer ─────────────────────────────────────────────────────────
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // ── WebGL Context Loss Recovery ─────────────────────────────────────────────
    const handleContextLost = (e) => {
      e.preventDefault();
    };
    const canvas = renderer.domElement;
    canvas.addEventListener("webglcontextlost", handleContextLost, false);

    // ── Animation Loop ──────────────────────────────────────────────────────────
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Update shader uniforms
      if (coreMat.uniforms?.uTime) {
        coreMat.uniforms.uTime.value = elapsed;
      }

      if (quality.tier !== "reduced") {
        coreMesh.rotation.y = elapsed * 0.15;
        coreMesh.rotation.x = Math.sin(elapsed * 0.22) * 0.12;

        wireMesh.rotation.y = -elapsed * 0.11;
        wireMesh.rotation.z = elapsed * 0.07;

        ring1.rotation.z = elapsed * 0.09;
        ring2.rotation.y = -elapsed * 0.13;
        nodesGroup.rotation.y = elapsed * 0.16;

        if (particlePoints) {
          particlePoints.rotation.y = elapsed * 0.03;
        }
      }

      // Smooth pointer parallax
      masterGroup.rotation.y += (targetRotation.y - masterGroup.rotation.y) * 0.05;
      masterGroup.rotation.x += (targetRotation.x - masterGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      resizeObserver.disconnect();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      if (particleGeo) particleGeo.dispose();
      if (particleMat) particleMat.dispose();
      renderer.dispose();
    };
  }, [variant]);

  if (webglFailed) {
    return (
      <div
        className={`relative flex items-center justify-center ${className}`}
        aria-hidden="true"
      >
        <div className="h-72 w-72 rounded-full bg-gradient-to-tr from-[#06b6d4]/30 via-[#06b6d4]/10 to-transparent blur-3xl" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full ${
        variant === "ambient" ? "min-h-[300px]" : "min-h-[340px] md:min-h-[460px]"
      } ${className}`}
      aria-hidden="true"
    />
  );
}
