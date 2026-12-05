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
  dgtal: "Digital Product Development",
  "explore-me": "Interactive Product Design",
  tuteme: "Educational Technology",
};

const paper: Record<string, { bg: string; ink: string }> = {
  breathing: { bg: "#FFFDFD", ink: "#171717" },
  leaf: { bg: "#0047FF", ink: "#FFFFFF" },
  "auction-house": { bg: "#44CFCB", ink: "#171717" },
  "audience-decode": { bg: "#E83151", ink: "#FFFFFF" },
  "compliance-radar": { bg: "#6A7152", ink: "#FFFFFF" },
  "cake-and-sip": { bg: "#233329", ink: "#FFFFFF" },
};

const galleries: Record<string, { main: { src: string; alt: string }; rail: { src: string; alt: string }[] }> = {
  breathing: {
    main: {
      src: "/projects/covers/breathing-main.png",
      alt: "Breathing title slide: a Decade of Air Pollution and PM2.5 Risk, with the Accenture team.",
    },
    rail: [
      {
        src: "/projects/accenture/original/proposal-builder.png",
        alt: "RespiraBene proposal builder with an interactive map, intervention zones and an estimated PM2.5 impact.",
      },
      {
        src: "/projects/accenture/original/landing.png",
        alt: "RespiraBene homepage with a blue hero, Let's Breathe Together Better Air.",
      },
    ],
  },
  leaf: {
    main: {
      src: "/projects/covers/leaf-main.png",
      alt: "LEAF search screen asking what prompt you are looking for, with example searches.",
    },
    rail: [
      {
        src: "/projects/leaf/original/streamlit.png",
        alt: "Streamlit demo showing pipeline choice, query rewrites, latency and retrieved prompts.",
      },
      {
        src: "/projects/leaf/original/categories.png",
        alt: "Bar chart of the top prompt categories in the catalogue.",
      },
    ],
  },
  "auction-house": {
    main: {
      src: "/projects/covers/auction-main.png",
      alt: "Pixel-art title screen for The Auction House, a serverless auction experiment.",
    },
    rail: [
      {
        src: "/projects/auction-house/original/architecture.png",
        alt: "Diagram titled Behind the Auction: three Azure Functions, two queues and blob storage.",
      },
      {
        src: "/projects/auction-house/original/cas-clashes.png",
        alt: "Retro computer screen showing a contention experiment across different numbers of lots.",
      },
    ],
  },
  "audience-decode": {
    main: {
      src: "/projects/covers/audience-main.png",
      alt: "Audience Analytics chart of average rating and total ratings from 1996 to 2006.",
    },
    rail: [
      {
        src: "/projects/audience-decode/platform-growth.png",
        alt: "Charts of platform growth, seasonal rating patterns, and rating trends by movie release year.",
      },
      {
        src: "/projects/audience-decode/rating-distribution.png",
        alt: "Violin plots of rating distributions split by user activity level.",
      },
    ],
  },
  "compliance-radar": {
    main: {
      src: "/projects/covers/compliance-main.png",
      alt: "Compliance risk dashboard listing departments, risk scores, and status.",
    },
    rail: [
      {
        src: "/projects/compliance-radar/original/regression.png",
        alt: "Scatter plot of composite risk against compliance score, with a regression line.",
      },
      {
        src: "/projects/compliance-radar/correlation_heatmap_numerical_variables.webp",
        alt: "Correlation heatmap of the numerical variables in the compliance dataset.",
      },
    ],
  },
  "cake-and-sip": {
    main: {
      src: "/projects/covers/cake-main.png",
      alt: "The Cake & Sip team around a table with the prototype cake, boxes, and a pink flyer.",
    },
    rail: [
      {
        src: "/projects/cake-and-sip/slides/concept.webp",
        alt: "Concept slide describing Cake and Sip as a two-hour social cake-decorating event.",
      },
      {
        src: "/projects/cake-and-sip/slides/voucher.webp",
        alt: "Photograph of a cake box with a three-pound gift voucher.",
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
                ["--folder" as string]: paper[project.slug].bg,
                ["--ink" as string]: paper[project.slug].ink,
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
                    <span className="phys-tick" />
                    <p className="phys-tags">{project.tags.slice(0, 4).join(", ")}</p>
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
