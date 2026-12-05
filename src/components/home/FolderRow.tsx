import Image from "next/image";
import { projects as allProjects } from "@/data/projects";
import type { Project } from "@/data/types";
import { ProjectLink } from "@/components/ProjectLink";

const tint: Record<string, string> = {
  breathing: "#d7e6f6",
  leaf: "#e4edc8",
  "compliance-radar": "#e6dff8",
  "auction-house": "#f6e3c2",
  "cake-and-sip": "#f8d6cf",
  "opinion-diffusion": "#ddd6f2",
  tuteme: "#f4e6c4",
  "explore-me": "#d5e7f4",
  dgtal: "#e8e8e8",
  "audience-decode": "#f6e7b4",
};

export function FolderRow({ items = allProjects }: { items?: Project[] }) {
  return (
    <div className="folder-row">
      {items.map((project) => (
        <ProjectLink
          key={project.slug}
          href={`/works/${project.slug}`}
          color={tint[project.slug] ?? project.color}
          className="file"
          style={{ background: tint[project.slug] ?? project.color }}
        >
          <span className="file-tab" style={{ background: tint[project.slug] ?? project.color }}>
            {project.number} {project.folderTitle}
          </span>
          <span className="file-shot" style={{ background: tint[project.slug] ?? project.color }}>
            {project.hero.src ? (
              <Image src={project.hero.src} alt={project.hero.alt} fill sizes="240px" />
            ) : (
              <span className="file-empty">In progress</span>
            )}
          </span>
        </ProjectLink>
      ))}
    </div>
  );
}
