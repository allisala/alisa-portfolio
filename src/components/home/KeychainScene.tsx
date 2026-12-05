"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type Point = { x: number; y: number; px: number; py: number; pinned?: boolean };

function useEngrave(text: string) {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 160;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.clearRect(0, 0, 512, 160);
    context.fillStyle = "rgba(18,18,18,0.78)";
    context.font = "600 72px ui-monospace, monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text, 256, 84);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, [text]);
}

function Metal({ color, roughness = 0.26 }: { color: string; roughness?: number }) {
  return (
    <meshPhysicalMaterial
      color={color}
      metalness={1}
      roughness={roughness}
      clearcoat={0.35}
      clearcoatRoughness={0.4}
      reflectivity={1}
    />
  );
}

function KeyMesh({ variant }: { variant: 0 | 1 | 2 }) {
  const label = variant === 0 ? "AL" : variant === 1 ? "01" : "CREATE";
  const texture = useEngrave(label);
  const color = variant === 1 ? "#b08d57" : variant === 2 ? "#d7dbe3" : "#c5c8cf";
  const shaft = variant === 1 ? 1.28 : variant === 2 ? 0.92 : 1.12;
  const bow = variant === 2 ? ([1.2, 0.78, 1] as const) : variant === 1 ? ([0.78, 1.08, 1] as const) : ([1, 1, 1] as const);
  return (
    <group>
      <mesh position={[0, 0.02, 0]} scale={bow} castShadow>
        <torusGeometry args={[0.25, 0.07, 18, 42]} />
        <Metal color={color} roughness={variant === 1 ? 0.34 : 0.24} />
      </mesh>
      <mesh position={[0, -shaft * 0.5 - 0.08, 0]}>
        <boxGeometry args={[0.1, shaft, 0.05]} />
        <Metal color={color} />
      </mesh>
      {[0, 1, 2].slice(0, variant === 2 ? 2 : 3).map((tooth) => (
        <mesh key={tooth} position={[0.12, -shaft + 0.08 + tooth * 0.16, 0]}>
          <boxGeometry args={[0.14, 0.07, 0.05]} />
          <Metal color={color} />
        </mesh>
      ))}
      {texture ? (
        <mesh position={[0, -0.42, 0.03]}>
          <planeGeometry args={[0.42, 0.14]} />
          <meshBasicMaterial map={texture} transparent depthWrite={false} />
        </mesh>
      ) : null}
    </group>
  );
}

function Rig() {
  const points = useRef<Point[]>([]);
  const links = useRef<[number, number, number][]>([]);
  const drag = useRef({ on: false, index: 3 });
  const keyRefs = useRef<(THREE.Group | null)[]>([]);
  const linkRefs = useRef<(THREE.Group | null)[]>([]);
  const ringRef = useRef<THREE.Group>(null);
  const hookRef = useRef<THREE.Group>(null);
  const { camera, pointer, gl } = useThree();
  const ray = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const start: Point[] = [
      { x: 0, y: 1.05, px: 0, py: 1.05, pinned: true },
      { x: 0.04, y: 0.62, px: 0.04, py: 0.62 },
      { x: -0.04, y: 0.24, px: -0.04, py: 0.24 },
      { x: 0.06, y: -0.16, px: 0.06, py: -0.16 },
      { x: -0.42, y: -0.7, px: -0.42, py: -0.7 },
      { x: 0.02, y: -0.95, px: 0.02, py: -0.95 },
      { x: 0.46, y: -0.62, px: 0.46, py: -0.62 },
    ];
    points.current = start;
    links.current = (
      [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [3, 5],
        [3, 6],
      ] as [number, number][]
    ).map(([a, b]) => {
      const dx = start[b].x - start[a].x;
      const dy = start[b].y - start[a].y;
      return [a, b, Math.hypot(dx, dy)];
    });
    const up = () => {
      drag.current.on = false;
    };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  useFrame((_, delta) => {
    const pts = points.current;
    if (!pts.length) return;
    const step = Math.min(delta, 0.033);
    const time = performance.now() / 1000;
    if (!drag.current.on) {
      pts[0].x = Math.sin(time * 0.7) * 0.06;
      pts[0].y = 1.05;
    }
    for (const point of pts) {
      if (point.pinned) continue;
      const vx = (point.x - point.px) * 0.986;
      const vy = (point.y - point.py) * 0.986;
      point.px = point.x;
      point.py = point.y;
      point.x += vx;
      point.y += vy - 11.5 * step * step;
      point.x += Math.sin(time * 1.3 + point.y) * 0.0009;
    }
    if (drag.current.on) {
      ray.set(pointer.x, pointer.y, 0.5).unproject(camera);
      ray.sub(camera.position).normalize();
      const distance = -camera.position.z / ray.z;
      const x = camera.position.x + ray.x * distance;
      const y = camera.position.y + ray.y * distance;
      const grabbed = pts[drag.current.index];
      grabbed.x += (x - grabbed.x) * 0.42;
      grabbed.y += (y - grabbed.y) * 0.42;
    }
    for (let iteration = 0; iteration < 16; iteration += 1) {
      for (const [a, b, rest] of links.current) {
        const pa = pts[a];
        const pb = pts[b];
        const dx = pb.x - pa.x;
        const dy = pb.y - pa.y;
        const length = Math.hypot(dx, dy) || 0.0001;
        const difference = (length - rest) / length;
        const invA = pa.pinned ? 0 : 1;
        const invB = pb.pinned ? 0 : 1;
        const inv = invA + invB || 1;
        pa.x += dx * difference * (invA / inv);
        pa.y += dy * difference * (invA / inv);
        pb.x -= dx * difference * (invB / inv);
        pb.y -= dy * difference * (invB / inv);
      }
    }
    hookRef.current?.position.set(pts[0].x, pts[0].y, 0);
    ringRef.current?.position.set(pts[3].x, pts[3].y, 0);
    links.current.slice(0, 3).forEach(([a, b], index) => {
      const node = linkRefs.current[index];
      if (!node) return;
      const pa = pts[a];
      const pb = pts[b];
      node.position.set((pa.x + pb.x) / 2, (pa.y + pb.y) / 2, index % 2 ? 0.02 : -0.02);
      node.rotation.z = Math.atan2(pb.y - pa.y, pb.x - pa.x);
    });
    [4, 5, 6].forEach((index, order) => {
      const node = keyRefs.current[order];
      const point = pts[index];
      const ring = pts[3];
      if (!node) return;
      const dx = point.x - ring.x;
      const dy = point.y - ring.y;
      node.position.set(point.x, point.y, order === 1 ? 0.04 : order === 2 ? -0.03 : 0);
      node.rotation.z = Math.atan2(dx, -dy);
    });
  });

  function grab(index: number, event: { stopPropagation: () => void; pointerId: number }) {
    event.stopPropagation();
    gl.domElement.setPointerCapture(event.pointerId);
    drag.current = { on: true, index };
  }

  return (
    <group>
      <group ref={hookRef}>
        <mesh rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.28, 0.055, 16, 28, Math.PI]} />
          <Metal color="#eceff4" roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.22, 0.12, 0.08]} />
          <Metal color="#d9dde4" roughness={0.22} />
        </mesh>
      </group>
      {[0, 1, 2].map((index) => (
        <group key={index} ref={(node) => { linkRefs.current[index] = node; }}>
          <mesh rotation={[index % 2 ? 0.4 : 1.2, 0, 0]}>
            <torusGeometry args={[0.075, 0.02, 12, 24]} />
            <Metal color="#e7ebf2" roughness={0.2} />
          </mesh>
        </group>
      ))}
      <group
        ref={ringRef}
        onPointerDown={(event) => grab(3, event)}
      >
        <mesh>
          <torusGeometry args={[0.32, 0.042, 18, 48]} />
          <Metal color="#f2f4f7" roughness={0.16} />
        </mesh>
      </group>
      {[0, 1, 2].map((variant, order) => (
        <group
          key={variant}
          ref={(node) => { keyRefs.current[order] = node; }}
          onPointerDown={(event) => grab(4 + order, event)}
        >
          <KeyMesh variant={variant as 0 | 1 | 2} />
        </group>
      ))}
    </group>
  );
}

export default function KeychainScene() {
  return (
    <Canvas
      camera={{ position: [0.15, 0.15, 5.15], fov: 34 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", touchAction: "none" }}
      aria-label="Draggable metallic keychain"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3.5, 4.5, 4]} intensity={2.4} />
      <directionalLight position={[-3.2, 1.2, 2]} intensity={0.7} color="#d5e2ff" />
      <spotLight position={[0, 3.4, 3]} intensity={12} angle={0.45} penumbra={0.8} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3.2} position={[0, 2, 3]} scale={[5, 2, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-3, 0.4, 1]} scale={[2, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.1} position={[3, -1, 1]} scale={[2, 2, 1]} color="#d7dde8" />
      </Environment>
      <Rig />
    </Canvas>
  );
}
