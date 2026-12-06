import type { Metadata } from "next";
import { ArchiveIndex } from "@/components/works/ArchiveIndex";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects across technology, design, and research.",
};

export default function WorksPage() {
  return (
    <div className="paper-page">
      <ArchiveIndex />
    </div>
  );
}
