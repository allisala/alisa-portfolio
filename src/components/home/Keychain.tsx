"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { KeychainFallback } from "./KeychainFallback";

const Scene = dynamic(() => import("./KeychainScene"), {
  ssr: false,
  loading: () => <KeychainFallback mode="static" />,
});

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return <KeychainFallback mode="live" />;
    return this.props.children;
  }
}

export function Keychain() {
  const [mode, setMode] = useState<"wait" | "3d" | "2d" | "static">("wait");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.innerWidth < 820;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const cores = navigator.hardwareConcurrency || 8;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (reduce) setMode("static");
    else if (narrow || coarse || cores <= 4 || (memory !== undefined && memory <= 4)) setMode("2d");
    else setMode("3d");
  }, []);

  return (
    <div className="keychain-slot" aria-hidden={mode === "static" ? undefined : undefined}>
      {mode === "3d" ? (
        <Boundary>
          <Scene />
        </Boundary>
      ) : (
        <KeychainFallback mode={mode === "2d" ? "live" : "static"} />
      )}
    </div>
  );
}
