"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function RadarMark() {
  return (
    <div className="figure" aria-hidden="true">
      <p className="sim-label">Conceptual mark — not an analytical result</p>
      <svg viewBox="0 0 360 360" width="100%" style={{ maxWidth: 420, background: "#141414" }}>
        {[40, 80, 120, 160].map((radius) => (
          <circle key={radius} cx="180" cy="180" r={radius} fill="none" stroke="#ffe52f" strokeOpacity="0.45" />
        ))}
        <path d="M180 180 L180 20 A160 160 0 0 1 320 180 Z" fill="#ffe52f" opacity="0.18">
          <animateTransform attributeName="transform" type="rotate" from="0 180 180" to="360 180 180" dur="8s" repeatCount="indefinite" />
        </path>
        <circle cx="180" cy="180" r="4" fill="#ffe52f" />
      </svg>
    </div>
  );
}

export function NetworkSim() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = 28;
    const nodes = Array.from({ length: count }, (_, index) => ({
      x: 40 + ((index * 97) % 520),
      y: 30 + ((index * 53) % 250),
      heat: index === 4 ? 1 : 0,
    }));
    const edges: [number, number][] = [];
    for (let i = 0; i < count; i += 1) {
      edges.push([i, (i + 3) % count]);
      if (i % 2 === 0) edges.push([i, (i + 7) % count]);
    }
    let frame = 0;
    let running = true;
    function resize() {
      const width = canvas!.clientWidth || 640;
      canvas!.width = width * 2;
      canvas!.height = 320 * 2;
      context!.setTransform(2, 0, 0, 2, 0, 0);
    }
    function step() {
      if (!reduce && Math.random() < 0.2) {
        const hot = nodes.filter((node) => node.heat > 0.6);
        if (hot.length) {
          const source = hot[Math.floor(Math.random() * hot.length)];
          edges.forEach(([a, b]) => {
            if (nodes[a] === source && nodes[b].heat < 1) nodes[b].heat = Math.min(1, nodes[b].heat + 0.35);
            if (nodes[b] === source && nodes[a].heat < 1) nodes[a].heat = Math.min(1, nodes[a].heat + 0.35);
          });
        }
      }
      nodes.forEach((node) => {
        node.heat *= 0.992;
      });
      if (nodes.every((node) => node.heat < 0.05)) nodes[4].heat = 1;
    }
    function draw() {
      const width = (canvas!.width / 2);
      context!.clearRect(0, 0, width, 320);
      context!.strokeStyle = "rgba(20,20,20,0.25)";
      edges.forEach(([a, b]) => {
        context!.beginPath();
        context!.moveTo(nodes[a].x, nodes[a].y);
        context!.lineTo(nodes[b].x, nodes[b].y);
        context!.stroke();
      });
      nodes.forEach((node) => {
        context!.beginPath();
        context!.fillStyle = node.heat > 0.2 ? "#3a315c" : "#141414";
        context!.globalAlpha = 0.35 + node.heat * 0.65;
        context!.arc(node.x, node.y, 5 + node.heat * 4, 0, Math.PI * 2);
        context!.fill();
        context!.globalAlpha = 1;
      });
    }
    resize();
    draw();
    function loop() {
      if (!running) return;
      step();
      draw();
      frame = requestAnimationFrame(loop);
    }
    if (!reduce) frame = requestAnimationFrame(loop);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div>
      <p className="sim-label">Illustrative network simulation — not research results</p>
      <canvas ref={ref} style={{ width: "100%", height: 320, background: "#f7f4ee" }} />
    </div>
  );
}

export function BidFlow() {
  return (
    <div className="figure">
      <p className="sim-label">Illustrative path of a bid — not a measurement</p>
      <svg viewBox="0 0 760 120" width="100%" role="img" aria-label="A bid moves from receive to process to update to record">
        <path d="M40 60 H700" stroke="#141414" strokeWidth="1" strokeDasharray="4 6" />
        <circle r="7" fill="#141414">
          <animateMotion dur="4.5s" repeatCount="indefinite" path="M40 60 H700" />
        </circle>
        {["receive_bid", "process_bid", "update", "record_result"].map((label, index) => (
          <g key={label} transform={`translate(${40 + index * 220} 60)`}>
            <circle r="16" fill="#f4f3ef" stroke="#141414" />
            <text y="38" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="12">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

const dgtal = [
  ["/projects/dgtal/screen-main.webp", "Home. The Russian title reads “PODUSHKI dress”, priced at 1000 rubles."],
  ["/projects/dgtal/screen-search.webp", "Search, with filters for women’s and evening wear."],
  ["/projects/dgtal/screen-buy.webp", "Product view. The button reads “Add to cart”."],
  ["/projects/dgtal/screen-scanner.webp", "Scanner, the imagined augmented try-on."],
] as const;

const explore = [
  ["/projects/explore-me/screen-home.webp", "Home: who would you like to explore?"],
  ["/projects/explore-me/screen-favorites.webp", "Favourites shelf."],
  ["/projects/explore-me/screen-story.webp", "Story profile for Aristarch Romanovich."],
  ["/projects/explore-me/screen-profile.webp", "Full story profile with theme tags."],
] as const;

function Phones({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="phones">
      {items.map(([src, caption]) => (
        <figure key={src}>
          <Image src={src} alt={caption} width={480} height={1000} style={{ width: "100%", height: "auto" }} />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function DgtalPhones() {
  return <Phones items={dgtal} />;
}

export function ExplorePhones() {
  return <Phones items={explore} />;
}
