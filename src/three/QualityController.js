/**
 * Adaptive 3D Quality Controller
 * Analyzes device capabilities, motion preferences, and viewport to dynamically
 * configure Three.js performance parameters (DPR, geometry fidelity, particle counts).
 */
export function getAdaptive3DQuality() {
  if (typeof window === "undefined") {
    return { tier: "low", dpr: 1, particleCount: 30, enableShaders: false, maxFps: 30 };
  }

  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    return { tier: "reduced", dpr: 1, particleCount: 0, enableShaders: false, maxFps: 0 };
  }

  const width = window.innerWidth;
  const hardwareConcurrency = navigator.hardwareConcurrency || 4;
  const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent) || width < 768;

  if (isMobile || hardwareConcurrency <= 4) {
    return {
      tier: "low",
      dpr: Math.min(window.devicePixelRatio || 1, 1.25),
      particleCount: 40,
      enableShaders: true,
      maxFps: 60,
    };
  }

  if (hardwareConcurrency <= 6 || width < 1280) {
    return {
      tier: "balanced",
      dpr: Math.min(window.devicePixelRatio || 1, 1.6),
      particleCount: 80,
      enableShaders: true,
      maxFps: 60,
    };
  }

  return {
    tier: "high",
    dpr: Math.min(window.devicePixelRatio || 1, 2.0),
    particleCount: 140,
    enableShaders: true,
    maxFps: 60,
  };
}
