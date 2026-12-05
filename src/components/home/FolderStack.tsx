"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featuredProjects } from "@/data/projects";
import type { Picture, Project } from "@/data/types";
import { ProjectLink } from "@/components/ProjectLink";
import { ImageLightbox } from "@/components/ImageLightbox";

function shots(project: Project): Picture[] {
  return [project.hero, ...project.side].filter((image) => image.src);
}

function Folder({ project, index }: { project: Project; index: number }) {
  const images = shots(project);
  const [open, setOpen] = useState<Picture | null>(null);
  return (
    <div
        className="folder-slot"
        data-folder={project.slug}
        style={{
          ["--z" as string]: index + 1,
          ["--stick-top" as string]: `calc(var(--nav-h) + ${index} * var(--tab-h))`,
          ["--i" as string]: index,
          ["--folder" as string]: project.color,
          zIndex: index + 1,
        }}
      >
      <article className="folder">
        <div className="folder-tabrow">
          <div className="folder-tab">
            <span>{project.number}</span>
            <span className="tab-word">{project.folderTitle}</span>
          </div>
          {index === 0 ? (
            <ProjectLink href="/works" color={project.color} className="see-all label">
              See all works →
            </ProjectLink>
          ) : null}
        </div>
        <div className="folder-body">
          <header className="folder-head">
            <h2>{project.folderTitle}</h2>
            <div className="folder-meta">
              <p className="label">{project.tags.join(" · ")}</p>
            </div>
          </header>
          <div className="dotted" />
          <div className="folder-grid">
            <div className="folder-copy">
              <p>{project.summary}</p>
              <ProjectLink href={`/works/${project.slug}`} color={project.color} className="text-link">
                View project →
              </ProjectLink>
            </div>
            <div className="folder-shots" data-n={images.length}>
              {images.map((image, shot) => (
                <button
                  key={image.src}
                  type="button"
                  className={shot === 0 ? "shot shot-main" : "shot"}
                  onClick={() => setOpen(image)}
                >
                  <Image src={image.src} alt={image.alt} width={1400} height={900} sizes="(max-width: 800px) 100vw, 40vw" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </article>
      {open ? <ImageLightbox image={open} onClose={() => setOpen(null)} /> : null}
    </div>
  );
}

export function FolderStack() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 760px)").matches;
    if (reduce || narrow || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".folder-main, .folder-side").forEach((node) => {
        gsap.fromTo(
          node,
          { y: 18 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: node,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section className="folder-stack" ref={root} aria-label="Featured projects">
      {featuredProjects().map((project, index) => (
        <Folder key={project.slug} project={project} index={index} />
      ))}
    </section>
  );
}
