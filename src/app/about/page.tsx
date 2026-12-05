import type { Metadata } from "next";
import { AboutView } from "@/components/about/AboutView";

export const metadata: Metadata = {
  title: "About",
  description: "Alisa Lamina studies Management and Artificial Intelligence and has been making things since she was 14.",
};

export default function AboutPage() {
  return (
    <div className="paper-page">
      <AboutView />
    </div>
  );
}
