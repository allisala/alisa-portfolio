"use client";

import { useEffect } from "react";

export function EnterWipe() {
  useEffect(() => {
    const node = document.querySelector<HTMLElement>(".folder-wipe");
    if (!node) return;
    node.classList.add("is-out");
    const timer = window.setTimeout(() => node.remove(), 520);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}

export function HomeScrollMemory() {
  useEffect(() => {
    const key = "alisa-home-scroll";
    const restore = () => {
      const saved = sessionStorage.getItem(key);
      if (!saved) return;
      window.scrollTo(0, Number(saved));
    };
    restore();
    const frame = requestAnimationFrame(restore);
    const timer = window.setTimeout(restore, 60);
    const onScroll = () => sessionStorage.setItem(key, String(window.scrollY));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
