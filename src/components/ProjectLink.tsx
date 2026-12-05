"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import type { CSSProperties, MouseEvent, ReactNode } from "react";

export function ProjectLink({
  href,
  color,
  className,
  style,
  children,
}: {
  href: string;
  color: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const router = useRouter();
  const reduce = useReducedMotion();

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (reduce) return;
    event.preventDefault();
    const wipe = document.createElement("div");
    wipe.className = "folder-wipe";
    wipe.style.background = color;
    document.body.appendChild(wipe);
    window.setTimeout(() => router.push(href), 420);
  }

  return (
    <Link href={href} className={className} style={style} onClick={onClick}>
      {children}
    </Link>
  );
}
