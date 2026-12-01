import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { getAdaptive3DQuality } from "./QualityController";

const NODES_DATA = [
  { name: "React", x: -1.8, y: 1.1, z: 0.2, color: 0x61dafb, cat: "Frontend" },
  { name: "Node.js", x: 1.8, y: 1.0, z: -0.3, color: 0x5fa04e, cat: "Backend" },
  { name: "PHP 8", x: 1.4, y: -0.9, z: 0.4, color: 0x777bb4, cat: "Backend" },
  { name: "Python", x: -0.2, y: -1.6, z: 0.6, color: 0x38bdf8, cat: "Systems & AI" },
  { name: "MySQL", x: 0.2, y: 1.7, z: -0.5, color: 0x06b6d4, cat: "Database" },
  { name: "Tailwind CSS", x: -1.6, y: -0.8, z: -0.2, color: 0x06b6d4, cat: "Frontend" },
  { name: "Docker", x: 2.1, y: -0.2, z: -0.6, color: 0x2496ed, cat: "DevOps" },
  { name: "Git & CI/CD", x: -0.9, y: 0.4, z: 1.1, color: 0xf05032, cat: "Tools" },
  { name: "REST APIs", x: 0.0, y: 0.0, z: 0.0, color: 0x22d3ee, cat: "Architecture" },
];

const CONNECTIONS = [
  [0, 5], // React -> Tailwind
  [0, 8], // React -> REST APIs
  [1, 8], // Node -> REST APIs
  [2, 8], // PHP -> REST APIs
  [2, 4], // PHP -> MySQL
  [1, 4], // Node -> MySQL
  [3, 8], // Python -> REST APIs
  [6, 1], // Docker -> Node
  [7, 0], // Git -> React
];

// eslint-disable-next-line react/prop-types
export function SpatialTechCanvas({ className = "" }) {
  const containerRef = useRef(null);
  const [activeNode, setActiveNode] = useState(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const quality = getAdaptive3DQuality();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 450;

    renderer.setSize(width, height);
    renderer.setPixelRatio(quality.dpr);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const ambientLight = new THREE.AmbientLight(0xf2f5fa, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x06b6d4, 2.5, 20);
    pointLight.position.set(0, 0, 4);
    scene.add(pointLight);

    const graphGroup = new THREE.Group();
    scene.add(graphGroup);

    // Create 3D Nodes
    const sphereGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const nodeMeshes = [];

    NODES_DATA.forEach((data) => {
      const mat = new THREE.MeshStandardMaterial({
        color: data.color,
        emissive: data.color,
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.75,
      });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.position.set(data.x, data.y, data.z);
      mesh.userData = data;
      graphGroup.add(mesh);
      nodeMeshes.push(mesh);
    });

    // Create Interconnecting Edges
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.28,
    });

    CONNECTIONS.forEach(([i, j]) => {
      const p1 = new THREE.Vector3(NODES_DATA[i].x, NODES_DATA[i].y, NODES_DATA[i].z);
      const p2 = new THREE.Vector3(NODES_DATA[j].x, NODES_DATA[j].y, NODES_DATA[j].z);
      const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      const line = new THREE.Line(lineGeo, lineMat);
      graphGroup.add(line);
    });

    // Raycaster for interactive node inspection
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-100, -100);
    const targetRotation = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.x = nx;
      mouse.y = ny;
      targetRotation.y = nx * 0.45;
      targetRotation.x = -ny * 0.3;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes);

      if (intersects.length > 0) {
        const hit = intersects[0].object.userData;
        setActiveNode(hit);
        container.style.cursor = "pointer";
      } else {
        container.style.cursor = "default";
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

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

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (quality.tier !== "reduced") {
        graphGroup.rotation.y = elapsed * 0.08;
      }

      graphGroup.rotation.y += (targetRotation.y - graphGroup.rotation.y) * 0.05;
      graphGroup.rotation.x += (targetRotation.x - graphGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      sphereGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) return null;

  return (
    <div className={`relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0d111c]/60 p-4 backdrop-blur-md ${className}`}>
      <div ref={containerRef} className="h-[360px] sm:h-[440px] w-full" />

      {/* Floating Active Node Badge */}
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#06080f]/80 px-3.5 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#06b6d4] animate-pulse" />
          <span>
            {activeNode ? (
              <span className="text-[#f2f5fa]">
                <strong>{activeNode.name}</strong> · {activeNode.cat}
              </span>
            ) : (
              <span className="text-[#94a3b8]">Interactive Tech Topology · Hover nodes</span>
            )}
          </span>
        </div>
        <span className="hidden sm:inline text-[#94a3b8]/70">WebGL 3D Graph</span>
      </div>
    </div>
  );
}
