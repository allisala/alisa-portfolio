export type Category = "technology" | "design" | "innovation" | "research";

export type Picture = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectLinkItem = {
  label: string;
  href: string;
  kind: "prototype" | "code" | "presentation" | "partner";
};

export type Block =
  | { kind: "paragraphs"; text: string[] }
  | { kind: "features"; items: { title: string; text: string }[] }
  | { kind: "bullets"; items: string[] }
  | { kind: "steps"; items: { title: string; text: string }[] }
  | { kind: "figure"; image: Picture }
  | { kind: "pair"; images: Picture[] }
  | { kind: "note"; text: string }
  | { kind: "table"; caption: string; headers: string[]; rows: string[][] }
  | { kind: "custom"; id: "radar" | "network" | "bidflow" | "explore-phones" };

export type Section = {
  id: string;
  nav?: string;
  kicker: string;
  title: string;
  blocks: Block[];
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  folderTitle: string;
  subtitle: string;
  color: string;
  categories: Category[];
  categoryLabel: string;
  tags: string[];
  ticker?: string[];
  meta: string;
  context?: string;
  featured: boolean;
  summary: string;
  archiveSummary: string;
  intro: string[];
  facts?: { value: string; label: string }[];
  links: ProjectLinkItem[];
  embedUrl?: string;
  slides?: Picture[];
  slidesLabel?: string;
  hero: Picture;
  side: Picture[];
  sections: Section[];
};
