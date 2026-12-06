import type { Metadata } from "next";
import { AboutView } from "@/components/about/AboutView";

export const metadata: Metadata = {
  title: "About",
  description:
    "My interests sit somewhere between computer science, design, and entrepreneurship.",
};

export default function AboutPage() {
  return <AboutView />;
}
