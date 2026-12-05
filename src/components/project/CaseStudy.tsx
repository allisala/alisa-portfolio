import Image from "next/image";
import Link from "next/link";
import { neighbours } from "@/data/projects";
import type { Block, Picture, Project } from "@/data/types";
import { ProjectLink } from "@/components/ProjectLink";
import { BidFlow, DgtalPhones, ExplorePhones, NetworkSim, RadarMark } from "./Customs";
import { PrototypeFrame } from "./PrototypeFrame";
import { SlideViewer } from "./SlideViewer";

function PictureBlock({ image }: { image: Picture }) {
  return (
    <figure className="figure">
      <div className="figure-frame">
        <Image src={image.src} alt={image.alt} width={1600} height={1000} style={{ width: "100%", height: "auto" }} />
      </div>
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.kind === "paragraphs") {
          return (
            <div className="prose" key={index}>
              {block.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          );
        }
        if (block.kind === "features" || block.kind === "steps") {
          const Tag = block.kind === "steps" ? "ol" : "div";
          return (
            <Tag className={block.kind === "steps" ? "step-list" : "feature-list"} key={index}>
              {block.items.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </Tag>
          );
        }
        if (block.kind === "bullets") {
          return (
            <ul className="bullets" key={index}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.kind === "figure") return <PictureBlock key={index} image={block.image} />;
        if (block.kind === "pair") {
          return (
            <div className="pair" key={index}>
              {block.images.map((image) => (
                <figure key={image.src}>
                  <div className="figure-frame">
                    <Image src={image.src} alt={image.alt} width={1200} height={800} style={{ width: "100%", height: "auto" }} />
                  </div>
                  {image.caption ? <figcaption>{image.caption}</figcaption> : null}
                </figure>
              ))}
            </div>
          );
        }
        if (block.kind === "note") {
          return (
            <p className="note" key={index}>
              {block.text}
            </p>
          );
        }
        if (block.kind === "table") {
          return (
            <div key={index} style={{ overflowX: "auto" }}>
              <p className="table-caption">{block.caption}</p>
              <table className="data-table">
                <thead>
                  <tr>
                    {block.headers.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row.join("|")}>
                      {row.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (block.kind === "custom") {
          if (block.id === "radar") return <RadarMark key={index} />;
          if (block.id === "network") return <NetworkSim key={index} />;
          if (block.id === "bidflow") return <BidFlow key={index} />;
          if (block.id === "dgtal-phones") return <DgtalPhones key={index} />;
          return <ExplorePhones key={index} />;
        }
        return null;
      })}
    </>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const { previous, next } = neighbours(project.slug);
  const nav = project.sections.filter((section) => section.nav);
  const prototype = project.links.find((link) => link.kind === "prototype");

  return (
    <article>
      <header className="case-hero" style={{ background: project.color }}>
        <p className="label">
          {project.number} / {project.categoryLabel}
        </p>
        <h1 className="case-title">{project.title}</h1>
        <p className="case-sub">{project.subtitle}</p>
        <p className="label" style={{ marginTop: "1rem" }}>
          {[project.meta, project.context].filter(Boolean).join(" · ")}
        </p>
        <p className="label" style={{ marginTop: "0.4rem" }}>
          {project.tags.join(" / ")}
        </p>
      </header>
      <section className="case-open" id="intro">
        <div>
          {project.intro.map((paragraph) => (
            <p key={paragraph} style={{ marginTop: 0 }}>
              {paragraph}
            </p>
          ))}
          {project.facts ? (
            <div className="facts">
              {project.facts.map((fact) => (
                <p key={fact.value}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </p>
              ))}
            </div>
          ) : null}
          <div className="actions">
            {project.links.map((link) => (
              <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noreferrer">
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
        {project.hero.src ? (
          <figure className="figure" style={{ margin: 0 }}>
            <div className="figure-frame">
              <Image src={project.hero.src} alt={project.hero.alt} width={1400} height={900} style={{ width: "100%", height: "auto" }} />
            </div>
          </figure>
        ) : (
          <p className="note">The work is still underway. Further down, a small simulation shows the idea without pretending to be a result.</p>
        )}
      </section>
      {nav.length > 1 ? (
        <nav className="section-nav" aria-label="Project sections">
          {nav.map((section) => (
            <a key={section.id} className="label" href={`#${section.id}`}>
              {section.nav}
            </a>
          ))}
        </nav>
      ) : null}
      {project.sections.map((section) => (
        <section className="case-section" id={section.id} key={section.id}>
          <p className="label">{section.kicker}</p>
          <h2>{section.title}</h2>
          <Blocks blocks={section.blocks} />
        </section>
      ))}
      {project.slides?.length ? (
        <section className="case-section" id="presentation">
          <p className="label">Presentation</p>
          <h2>Selected pages.</h2>
          <SlideViewer slides={project.slides} label={project.slidesLabel || "Project slides"} />
        </section>
      ) : null}
      {project.embedUrl && prototype ? (
        <section className="case-section" id="prototype">
          <p className="label">Prototype</p>
          <h2>Open it when you want to click through.</h2>
          <p className="prose">
            <a className="text-link" href={prototype.href} target="_blank" rel="noreferrer">
              {prototype.label} ↗
            </a>
          </p>
          <PrototypeFrame url={project.embedUrl} title={project.title} />
        </section>
      ) : null}
      <nav className="case-section case-more" aria-label="More projects">
        {previous ? (
          <ProjectLink href={`/works/${previous.slug}`} color={previous.color}>
            <span className="label">Previous</span>
            <span className="archive-name" style={{ display: "block" }}>
              {previous.folderTitle}
            </span>
          </ProjectLink>
        ) : null}
        {next ? (
          <ProjectLink href={`/works/${next.slug}`} color={next.color}>
            <span className="label">Next</span>
            <span className="archive-name" style={{ display: "block" }}>
              {next.folderTitle}
            </span>
          </ProjectLink>
        ) : null}
        <Link className="text-link" href="/works" style={{ gridColumn: "1 / -1", marginTop: "1rem" }}>
          Back to the archive
        </Link>
      </nav>
    </article>
  );
}
