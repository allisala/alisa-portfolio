"use client";

import { useMemo, useState } from "react";
import { FolderRow } from "@/components/home/FolderRow";
import { projects } from "@/data/projects";
import type { Category } from "@/data/types";

const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "technology", label: "Technology" },
  { id: "design", label: "Design" },
  { id: "innovation", label: "Innovation" },
  { id: "research", label: "Research" },
];

export function ArchiveIndex() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = useMemo(
    () => projects.filter((project) => filter === "all" || project.categories.includes(filter)),
    [filter],
  );

  return (
    <section className="projects-band">
      <p className="kicker">Projects</p>
      <h1>My projects</h1>
      <div className="filters" role="toolbar" aria-label="Filter projects">
        {filters.map((item) => (
          <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <FolderRow items={visible} />
    </section>
  );
}
