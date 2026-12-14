import type { Metadata } from "next";
import { BlogPageClient } from "@/components/BlogPageClient";

export const metadata: Metadata = {
  title: "The Porch Blog — Weekly Dispatches & Field Notes by Charles Geer",
  description:
    "Read plain-spoken stories, decision-making rules, everyday habits, and Ask Uncle Charles reader Q&As from author Charles Geer.",
};

export default function BlogPage() {
  return <BlogPageClient />;
}
