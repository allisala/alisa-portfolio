"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { projects } from "@/data/projects";
import { menuCategory } from "@/components/home/FolderStacks";

export function SiteNav() {
  const [menu, setMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [mobileProjects, setMobileProjects] = useState(false);
  const path = usePathname();
  const router = useRouter();
  const current = path.startsWith("/works") ? "projects" : path.startsWith("/about") ? "about" : "";

  useEffect(() => {
    if (!menu && !mobile) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu(false);
        setMobile(false);
        setMobileProjects(false);
      }
    }
    function onPointer(event: globalThis.MouseEvent) {
      const root = document.getElementById("site-header");
      if (root && event.target instanceof Node && !root.contains(event.target)) {
        setMenu(false);
        setMobile(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [menu, mobile]);

  function closeAll() {
    setMenu(false);
    setMobile(false);
    setMobileProjects(false);
  }

  function exploreAll(event: MouseEvent<HTMLAnchorElement>) {
    closeAll();
    if (path === "/") {
      event.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("projects")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    } else {
      event.preventDefault();
      router.push("/#projects");
    }
  }

  const projectLinks = (
    <ul className="project-index">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link href={`/works/${project.slug}`} onClick={closeAll}>
            <span>{project.number}</span>
            <span>{project.folderTitle}</span>
            <span>{menuCategory[project.slug] ?? project.categoryLabel}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </li>
      ))}
      <li>
        <Link className="explore-all" href="/#projects" onClick={exploreAll}>
          Explore all projects ↗
        </Link>
      </li>
    </ul>
  );

  return (
    <header className="site-nav" id="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="nav-bar">
        <Link href="/" onClick={closeAll}>
          Home
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <button type="button" className="nav-projects" aria-expanded={menu} aria-controls="project-menu" onClick={() => setMenu((value) => !value)}>
            Projects
          </button>
          <Link href="/about" aria-current={current === "about" ? "page" : undefined} onClick={closeAll}>
            About
          </Link>
          <Link href="/#contact" onClick={closeAll}>
            Contact
          </Link>
        </nav>
        <button className="menu-toggle" type="button" aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile((value) => !value)}>
          {mobile ? "Close" : "Menu"}
        </button>
      </div>
      {menu ? (
        <div className="project-menu" id="project-menu" role="region" aria-label="Projects">
          {projectLinks}
        </div>
      ) : null}
      <nav id="mobile-menu" className={mobile ? "menu-panel open" : "menu-panel"} aria-label="Mobile">
        <button type="button" className="nav-projects" aria-expanded={mobileProjects} onClick={() => setMobileProjects((value) => !value)}>
          Projects
        </button>
        {mobileProjects ? projectLinks : null}
        <Link href="/about" onClick={closeAll}>
          About
        </Link>
        <Link href="/#contact" onClick={closeAll}>
          Contact
        </Link>
      </nav>
    </header>
  );
}
