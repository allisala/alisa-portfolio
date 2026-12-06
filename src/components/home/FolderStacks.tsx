"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { projects } from "@/data/projects";

export const menuCategory: Record<string, string> = {
  breathing: "Machine Learning & Geospatial Analytics",
  leaf: "Artificial Intelligence & Information Retrieval",
  "auction-house": "Cloud Computing & Distributed Systems",
  "audience-decode": "Data Science & Recommendation Systems",
  "compliance-radar": "Risk Analytics & Predictive Modelling",
  "cake-and-sip": "Business Innovation",
  "opinion-diffusion": "Network Science & Computational Modelling",
  "explore-me": "Interactive Product Design",
  tuteme: "Educational Technology",
};

const folderColors = ["#F5F5F5", "#FFE430", "#D9D9D9"];
const folderInk = "#212121";

const galleries: Record<string, { main: { src: string; alt: string }; rail: { src: string; alt: string }[] }> = {
  breathing: {
    main: {
      src: "/projects/covers/v2-breathing-hero.png",
      alt: "Breathing title slide: a Decade of Air Pollution and PM2.5 Risk.",
    },
    rail: [
      {
        src: "/projects/covers/v2-breathing-a.png",
        alt: "RespiraBene proposal builder with an interactive map and an estimated PM2.5 impact.",
      },
      {
        src: "/projects/covers/v2-breathing-b.png",
        alt: "The Breathing team in a hallway, one person holding a laptop open on the project title.",
      },
    ],
  },
  leaf: {
    main: {
      src: "/projects/covers/v2-leaf-hero.png",
      alt: "Repeated prompt wordmark in pale grey.",
    },
    rail: [
      {
        src: "/projects/covers/v2-leaf-a.png",
        alt: "PromptKaban search screen asking what prompt you are looking for.",
      },
      {
        src: "/projects/covers/v2-leaf-b.png",
        alt: "Table of ranked prompts with categories and scores.",
      },
    ],
  },
  "auction-house": {
    main: {
      src: "/projects/covers/v2-auction-hero.png",
      alt: "Retro computer showing a bar chart from the auction experiment.",
    },
    rail: [
      {
        src: "/projects/covers/v2-auction-a.png",
        alt: "Pixel-art title screen for The Auction House, a serverless auction experiment.",
      },
      {
        src: "/projects/covers/v2-auction-b.png",
        alt: "Diagram titled Behind the Auction: three functions, two queues, and blob storage.",
      },
    ],
  },
  "audience-decode": {
    main: {
      src: "/projects/covers/v2-audience-hero.png",
      alt: "Chart of platform growth and rating trends from the mid-1990s to the mid-2000s.",
    },
    rail: [
      {
        src: "/projects/covers/v2-audience-a.png",
        alt: "Orange line chart of average rating by movie release year.",
      },
      {
        src: "/projects/covers/v2-audience-b.png",
        alt: "Purple line chart of monthly rating volume from 1996 to 2006.",
      },
    ],
  },
  "compliance-radar": {
    main: {
      src: "/projects/covers/v2-compliance-hero.png",
      alt: "Yellow field of repeated compliance data values.",
    },
    rail: [
      {
        src: "/projects/covers/v2-compliance-a.png",
        alt: "Compliance score cards, an audit trend line, and a chart of top risk drivers.",
      },
      {
        src: "/projects/covers/v2-compliance-b.png",
        alt: "Compliance risk dashboard listing departments, risk scores, and status.",
      },
    ],
  },
  "cake-and-sip": {
    main: {
      src: "/projects/covers/v2-cake-illustration.png",
      alt: "Pink Cake and Sip illustration with wine glasses and a slice of cake.",
    },
    rail: [
      {
        src: "/projects/covers/v2-cake-a.png",
        alt: "The Cake & Sip team around a table with the prototype cake, boxes, and a pink flyer.",
      },
      {
        src: "/projects/covers/v2-cake-b.png",
        alt: "Slide reading Let's talk about money, framed by red hearts.",
      },
    ],
  },
};

const showcase = projects.filter((project) => galleries[project.slug]);

function yearsOf(meta: string) {
  return meta.match(/20\d{2}/g) ?? [];
}

function yearOf(meta: string) {
  const years = yearsOf(meta);
  if (!years.length) return meta;
  return years.length === 1 ? years[0] : `${years[0]}–${years[years.length - 1].slice(2)}`;
}

function focusFolder(event: MouseEvent<HTMLAnchorElement>, slug: string, index: number) {
  event.preventDefault();
  const folder = document.getElementById(`folder-${slug}`);
  if (!folder) return;
  const sticky = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-stack")) || 72;
  const tab = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--folder-tab")) || 48;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const offset = sticky + (index === 0 ? 0 : tab);
  const top = folder.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
}

export function FolderStacks() {
  return (
    <section className="project-showcase" id="projects" aria-label="Projects">
      <div className="folder-stack">
        {showcase.map((project, index) => (
            <article
              className={index === 0 ? "phys-folder is-lead" : "phys-folder"}
              id={`folder-${project.slug}`}
              key={project.slug}
              style={{
                ["--i" as string]: index,
                ["--folder" as string]: folderColors[index % folderColors.length],
                ["--ink" as string]: folderInk,
              }}
            >
              <a className="phys-tab" href={`#folder-${project.slug}`} onClick={(event) => focusFolder(event, project.slug, index)}>
                Project {project.number} — {yearOf(project.meta)}
              </a>
              <div className="phys-body">
                <div className="phys-head">
                  <h3>{project.folderTitle}</h3>
                  <div className="phys-aside">
                    <p className="phys-year">{yearsOf(project.meta).at(-1) ?? project.meta}</p>
                    <p className="phys-kind">{project.categoryLabel}</p>
                    <div className="phys-marquee">
                      <div className="phys-marquee-track">
                        <span>{(project.ticker ?? project.tags).join("  ·  ")}</span>
                        <span aria-hidden="true">{(project.ticker ?? project.tags).join("  ·  ")}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="phys-dots" />
                <div className="phys-stage">
                  <div className="phys-copy">
                    <p>{project.summary}</p>
                    <Link className="view-project" href={`/works/${project.slug}`}>
                      View project →
                    </Link>
                  </div>
                  <div className="phys-pictures">
                    <div className="phys-hero">
                      <Image src={galleries[project.slug].main.src} alt={galleries[project.slug].main.alt} fill sizes="(max-width: 900px) 100vw, 40vw" />
                    </div>
                    <div className="phys-rail">
                      {galleries[project.slug].rail.map((picture) => (
                        <div className="phys-shot" key={picture.src}>
                          <Image src={picture.src} alt={picture.alt} fill sizes="(max-width: 900px) 46vw, 18vw" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
        ))}
      </div>
    </section>
  );
}
