"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { articles } from "@/data/articles";
import { neighbours } from "@/data/projects";
import type { Picture, Project } from "@/data/types";
import { ImageLightbox } from "@/components/ImageLightbox";
import { SlideViewer } from "@/components/project/SlideViewer";

function Shot({ image, onOpen }: { image: Picture; onOpen: (image: Picture) => void }) {
  if (!image.src) return null;
  return (
    <button type="button" className="shot" onClick={() => onOpen(image)}>
      <Image src={image.src} alt={image.alt} width={1600} height={1100} />
    </button>
  );
}

export function ProjectArticle({ project }: { project: Project }) {
  const story = articles[project.slug];
  const images = [project.hero, ...project.side].filter((image) => image.src);
  const { next } = neighbours(project.slug);
  const [open, setOpen] = useState<Picture | null>(null);
  const slides = project.slug === "leaf" ? [] : project.slides ?? [];
  const presentationInStory = story?.sections.some((section) => section.title === "Project presentation") ?? false;

  return (
    <article className="case">
      <header className="case-top">
        <div>
          <Link href="/#projects" className="back">
            ← All projects
          </Link>
          <p className="case-num">{project.number}</p>
          <h1>{project.title}</h1>
          <p className="case-intro">{project.intro[0] ?? project.summary}</p>
          <dl className="meta">
            <div>
              <dt>Role</dt>
              <dd>{story?.role ?? project.categoryLabel}</dd>
            </div>
            <div>
              <dt>{story?.stackLabel ?? "Tech stack"}</dt>
              <dd>{story?.skills.join(", ") ?? project.tags.join(", ")}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.meta}</dd>
            </div>
            {story?.highlights?.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          {project.links.length ? (
            <div className="actions">
              {project.links.map((link) => (
                <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
        {images[0] ? (
          <div className="browser">
            <div className="browser-bar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <Shot image={images[0]} onOpen={setOpen} />
          </div>
        ) : null}
      </header>

      {story?.sections.map((section, index) => (
        <section className="case-block" key={section.title}>
          <h2>{section.title}</h2>
          <div>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {index === 1 && images.length > 1 ? (
              <div className="more-shots">
                {images.slice(1).map((image) => (
                  <Shot key={image.src} image={image} onOpen={setOpen} />
                ))}
              </div>
            ) : null}
            {section.title === "Project presentation" && slides.length ? (
              <div className="viewer-slot">
                <SlideViewer slides={slides} label={project.slidesLabel || "Project presentation"} />
              </div>
            ) : null}
          </div>
        </section>
      ))}
      {slides.length && !presentationInStory ? (
        <section className="case-block">
          <h2>{project.slidesLabel || "Project presentation"}</h2>
          <div className="viewer-slot">
            <SlideViewer slides={slides} label={project.slidesLabel || "Project presentation"} />
          </div>
        </section>
      ) : null}

      <section className="closer">
        <Image
          src="/about/portrait.webp"
          alt="Alisa Lamina outdoors in a herringbone coat and sunglasses, with a Highland cow in the field behind her."
          width={1400}
          height={900}
        />
        <div>
          <h2>That’s it</h2>
          <p>Want to see another project?</p>
          {next ? (
            <Link className="next-btn" href={`/works/${next.slug}`}>
              Next: {next.folderTitle} →
            </Link>
          ) : null}
        </div>
      </section>
      {open ? <ImageLightbox image={open} onClose={() => setOpen(null)} /> : null}
    </article>
  );
}
