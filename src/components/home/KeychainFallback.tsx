"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; px: number; py: number; pinned?: boolean };

export function KeychainFallback({ mode }: { mode: "live" | "static" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let width = 0;
    let height = 0;
    const points: Point[] = [];
    const links: [number, number, number][] = [];
    let drag = -1;
    let frame = 0;
    let running = true;

    function resize() {
      const rect = parent!.getBoundingClientRect();
      width = Math.max(rect.width, 220);
      height = Math.max(rect.height, 320);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function seed() {
      points.length = 0;
      const cx = width * 0.52;
      const top = height * 0.12;
      const seeds = [
        [cx, top],
        [cx + 4, top + 46],
        [cx - 6, top + 92],
        [cx + 8, top + 142],
        [cx - 54, top + 230],
        [cx + 6, top + 268],
        [cx + 62, top + 220],
      ];
      seeds.forEach(([x, y], index) => points.push({ x, y, px: x, py: y, pinned: index === 0 }));
      links.length = 0;
      (
        [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
          [3, 5],
          [3, 6],
        ] as [number, number][]
      ).forEach(([a, b]) => {
        links.push([a, b, Math.hypot(points[b].x - points[a].x, points[b].y - points[a].y)]);
      });
    }

    function drawKey(x: number, y: number, angle: number, label: string, brass: boolean) {
      context!.save();
      context!.translate(x, y);
      context!.rotate(angle);
      const gradient = context!.createLinearGradient(-20, -20, 24, 80);
      gradient.addColorStop(0, brass ? "#e6c98a" : "#f4f6f8");
      gradient.addColorStop(0.45, brass ? "#a67c3d" : "#b9c0c8");
      gradient.addColorStop(1, brass ? "#6d5228" : "#8d949c");
      context!.fillStyle = gradient;
      context!.strokeStyle = "rgba(255,255,255,0.45)";
      context!.lineWidth = 1;
      context!.beginPath();
      context!.arc(0, 0, 16, 0, Math.PI * 2);
      context!.arc(0, 0, 7, 0, Math.PI * 2, true);
      context!.fill();
      context!.fillRect(-4, 8, 8, brass ? 78 : 64);
      context!.fillRect(4, brass ? 62 : 50, 10, 6);
      context!.fillRect(4, brass ? 74 : 60, 8, 6);
      context!.fillStyle = "rgba(20,20,20,0.75)";
      context!.font = "11px ui-monospace, monospace";
      context!.textAlign = "center";
      context!.fillText(label, 0, 36);
      context!.restore();
    }

    function render(time: number) {
      if (!points.length) return;
      if (mode === "live") {
        const step = 1 / 60;
        if (!drag && points[0]) {
          points[0].x = width * 0.52 + Math.sin(time / 700) * 8;
        }
        for (const point of points) {
          if (point.pinned) continue;
          const vx = (point.x - point.px) * 0.985;
          const vy = (point.y - point.py) * 0.985;
          point.px = point.x;
          point.py = point.y;
          point.x += vx;
          point.y += vy + 420 * step * step;
        }
        for (let n = 0; n < 10; n += 1) {
          for (const [a, b, rest] of links) {
            const pa = points[a];
            const pb = points[b];
            const dx = pb.x - pa.x;
            const dy = pb.y - pa.y;
            const length = Math.hypot(dx, dy) || 1;
            const diff = (length - rest) / length;
            const invA = pa.pinned ? 0 : 1;
            const invB = pb.pinned ? 0 : 1;
            const inv = invA + invB || 1;
            pa.x += dx * diff * (invA / inv);
            pa.y += dy * diff * (invA / inv);
            pb.x -= dx * diff * (invB / inv);
            pb.y -= dy * diff * (invB / inv);
          }
        }
      }
      context!.clearRect(0, 0, width, height);
      context!.strokeStyle = "#d5d8de";
      context!.lineWidth = 3;
      links.slice(0, 3).forEach(([a, b]) => {
        context!.beginPath();
        context!.moveTo(points[a].x, points[a].y);
        context!.lineTo(points[b].x, points[b].y);
        context!.stroke();
      });
      const ring = points[3];
      context!.beginPath();
      context!.strokeStyle = "#f2f3f5";
      context!.lineWidth = 7;
      context!.arc(ring.x, ring.y, 18, 0, Math.PI * 2);
      context!.stroke();
      const hook = points[0];
      context!.beginPath();
      context!.strokeStyle = "#eceff3";
      context!.lineWidth = 8;
      context!.arc(hook.x, hook.y - 8, 22, Math.PI * 0.05, Math.PI * 0.95, true);
      context!.stroke();
      [4, 5, 6].forEach((index, order) => {
        const point = points[index];
        const angle = Math.atan2(point.x - ring.x, -(point.y - ring.y));
        drawKey(point.x, point.y, angle, ["AL", "01", "CREATE"][order], order === 1);
      });
    }

    function loop(time: number) {
      if (!running) return;
      render(time);
      if (mode === "live") frame = requestAnimationFrame(loop);
    }

    function pointerPosition(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function down(event: PointerEvent) {
      if (mode !== "live") return;
      const pos = pointerPosition(event);
      drag = 3;
      let best = 80;
      points.forEach((point, index) => {
        if (index < 3) return;
        const distance = Math.hypot(point.x - pos.x, point.y - pos.y);
        if (distance < best) {
          best = distance;
          drag = index;
        }
      });
      canvas!.setPointerCapture(event.pointerId);
    }
    function move(event: PointerEvent) {
      if (drag < 0) return;
      const pos = pointerPosition(event);
      const point = points[drag];
      point.x += (pos.x - point.x) * 0.45;
      point.y += (pos.y - point.y) * 0.45;
    }
    function up() {
      drag = -1;
    }

    resize();
    seed();
    render(0);
    if (mode === "live") frame = requestAnimationFrame(loop);
    const observer = new ResizeObserver(() => {
      resize();
      if (mode === "static") {
        seed();
        render(0);
      }
    });
    observer.observe(parent);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
    };
  }, [mode]);

  return (
    <canvas
      ref={ref}
      aria-label={mode === "live" ? "Draggable keychain" : "Metallic keychain"}
      style={{ width: "100%", height: "100%", touchAction: mode === "live" ? "none" : "auto" }}
    />
  );
}
