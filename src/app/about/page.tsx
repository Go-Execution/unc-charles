import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Charles Geer — The Story Behind Uncle Charles Can Help",
  description:
    "Meet author Charles Geer and explore the plain-spoken philosophy, publishing roadmap, and mentorship mission behind Uncle Charles Can Help.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
