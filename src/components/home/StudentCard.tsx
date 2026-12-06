"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

const LIME = "#DEFB55";

function paintBack(font: string) {
  const canvas = document.createElement("canvas");
  const width = 1800;
  const height = 1204;
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (!g) return null;
  const x = 20;
  const y = 35;
  const w = width - 40;
  const h = height - 59;
  const radius = 62;
  g.beginPath();
  g.moveTo(x + radius, y);
  g.arcTo(x + w, y, x + w, y + h, radius);
  g.arcTo(x + w, y + h, x, y + h, radius);
  g.arcTo(x, y + h, x, y, radius);
  g.arcTo(x, y, x + w, y, radius);
  g.closePath();
  g.clip();
  g.fillStyle = "#20211B";
  g.fillRect(0, 0, width, height);
  g.textBaseline = "middle";
  g.fillStyle = "#F4F4F4";
  g.font = `500 40px ${font}`;
  g.fillText("LUISS University", 110, 140);
  g.fillStyle = LIME;
  g.font = `600 40px ${font}`;
  const student = "Student";
  g.fillText(student, 1690 - g.measureText(student).width, 140);
  g.strokeStyle = "#3C3C36";
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(110, 200);
  g.lineTo(1690, 200);
  g.stroke();
  g.save();
  g.translate(900, 520);
  g.strokeStyle = LIME;
  g.lineWidth = 18;
  g.lineCap = "round";
  for (let i = 0; i < 4; i += 1) {
    g.beginPath();
    g.moveTo(-90, 0);
    g.lineTo(90, 0);
    g.stroke();
    g.rotate(Math.PI / 4);
  }
  g.restore();
  g.fillStyle = "#F7F7F7";
  g.font = `700 108px ${font}`;
  g.fillText("Alisa Lamina", 110, 980);
  g.font = `500 42px ${font}`;
  g.fillText("Management & AI", 114, 1070);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function Card({
  reduce,
  front,
  back,
  compact,
}: {
  reduce: boolean;
  front: THREE.Texture | null;
  back: THREE.Texture | null;
  compact: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const baseYaw = compact ? 0.16 : 0.22;
  const spin = useRef({ active: false, from: baseYaw, to: baseYaw, t: 0 });
  const yaw = useRef(baseYaw);

  function startSpin() {
    if (reduce || spin.current.active) return;
    spin.current = { active: true, from: yaw.current, to: yaw.current + Math.PI * 2, t: 0 };
  }

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;
    node.rotation.z = -0.04;
    const lift = reduce ? 0 : Math.sin(state.clock.elapsedTime * 0.9) * 0.08;
    node.position.y = -0.22 + lift;
    if (spin.current.active) {
      spin.current.t += delta / 1.35;
      const t = Math.min(1, spin.current.t);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      yaw.current = spin.current.from + (spin.current.to - spin.current.from) * eased;
      if (t >= 1) spin.current.active = false;
    } else if (!reduce) {
      node.rotation.x = THREE.MathUtils.lerp(node.rotation.x, -0.14 + state.pointer.y * 0.08, 0.08);
      yaw.current = THREE.MathUtils.lerp(yaw.current, baseYaw + state.pointer.x * 0.1, 0.06);
    } else {
      node.rotation.x = -0.14;
    }
    node.rotation.y = yaw.current;
  });

  const width = 3.2;
  const height = width * (548 / 819);
  const depth = 0.008;

  return (
    <group ref={group} position={[compact ? 0.04 : 0, -0.22, 0]} scale={compact ? 0.64 : 0.82} onClick={startSpin} onPointerEnter={startSpin}>
        {front ? (
          <mesh position={[0, 0, depth / 2]} renderOrder={2}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial map={front} transparent alphaTest={0.45} depthWrite toneMapped={false} />
        </mesh>
      ) : null}
        {back && front ? (
          <mesh position={[0, 0, -depth / 2]} rotation={[0, Math.PI, 0]} renderOrder={2}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial map={back} transparent alphaTest={0.45} depthWrite toneMapped={false} />
        </mesh>
      ) : null}
    </group>
  );
}

function CardShadow() {
  const ref = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    ref.current?.traverse((obj) => {
      const material = (obj as THREE.Mesh).material as THREE.Material | undefined;
      if (!material) return;
      material.depthTest = false;
      material.depthWrite = false;
    });
  }, []);
  useFrame(() => {
    ref.current?.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) mesh.position.x = 1.6;
    });
  });
  return (
    <ContactShadows
      ref={ref}
      position={[0.32, -1.79, 0]}
      opacity={0.34}
      scale={8}
      blur={2.5}
      far={8}
      renderOrder={-1}
    />
  );
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <img src="/about/student-card.png" alt="Student card for Alisa Lamina, Management and AI at LUISS University." />
      );
    }
    return this.props.children;
  }
}

export function StudentCard() {
  const [reduce, setReduce] = useState(false);
  const [visible, setVisible] = useState(true);
  const [compact, setCompact] = useState(false);
  const [front, setFront] = useState<THREE.Texture | null>(null);
  const [back, setBack] = useState<THREE.Texture | null>(null);
  const slot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const update = () => setCompact(window.innerWidth < 800);
    update();
    window.addEventListener("resize", update);
    const node = slot.current;
    const observer = node ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 }) : null;
    if (node && observer) observer.observe(node);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    let cancel = false;
    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-sans").trim() || "Inter, sans-serif";
    const loader = new THREE.TextureLoader();
    loader.load("/about/student-card.png", (texture) => {
      if (cancel) return;
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      setFront(texture);
    });
    document.fonts.ready.then(() => {
      if (cancel) return;
      setBack(paintBack(font));
    });
    return () => {
      cancel = true;
    };
  }, []);

  return (
    <div className="keychain-slot" ref={slot} aria-label="Student card for Alisa Lamina. Hover or click to turn it around.">
      {visible ? (
        <Boundary>
          <Canvas
            camera={{ position: [0.2, 1.15, 5.7], fov: 36 }}
            onCreated={({ camera }) => camera.lookAt(0.2, -0.95, 0)}
            dpr={[1, 1.6]}
            gl={{ antialias: true, alpha: true }}
            style={{ width: "100%", height: "100%", cursor: "pointer" }}
          >
            <ambientLight intensity={1.1} />
            <directionalLight position={[2.5, 3.5, 4]} intensity={1.15} />
            <Card reduce={reduce} front={front} back={back} compact={compact} />
            <CardShadow />
          </Canvas>
        </Boundary>
      ) : null}
    </div>
  );
}
