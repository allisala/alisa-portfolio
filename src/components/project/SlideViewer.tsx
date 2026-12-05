"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Picture } from "@/data/types";

export function SlideViewer({ slides, label }: { slides: Picture[]; label: string }) {
  const [index, setIndex] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const total = slides.length;
  const current = slides[index];

  function go(next: number) {
    setIndex((next + total) % total);
  }

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight") go(index + 1);
      if (event.key === "ArrowLeft") go(index - 1);
    }
    node.addEventListener("keydown", onKey);
    return () => node.removeEventListener("keydown", onKey);
  });

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = Number(event.currentTarget.dataset.x || 0);
    const delta = event.clientX - start;
    if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
  }

  return (
    <div
      className="viewer"
      ref={frame}
      tabIndex={0}
      aria-label={label}
      onPointerDown={(event) => {
        event.currentTarget.dataset.x = String(event.clientX);
      }}
      onPointerUp={onPointerUp}
    >
      <Image src={current.src} alt={current.alt} width={1600} height={900} style={{ width: "100%", height: "auto" }} />
      <div className="viewer-bar">
        <button type="button" onClick={() => go(index - 1)}>
          Previous
        </button>
        <span className="label">
          {index + 1} / {total}
        </span>
        <button type="button" onClick={() => go(index + 1)}>
          Next
        </button>
        <button
          type="button"
          onClick={() => {
            const node = frame.current;
            if (!node) return;
            if (document.fullscreenElement) document.exitFullscreen();
            else node.requestFullscreen();
          }}
        >
          Fullscreen
        </button>
      </div>
    </div>
  );
}
