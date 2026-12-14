import type { Metadata } from "next";
import { BooksPageClient } from "@/components/BooksPageClient";

export const metadata: Metadata = {
  title: "Books by Charles Geer — Amazon Releases & Upcoming Volumes",
  description:
    "Explore Uncle Charles Can Help by Charles Geer on Amazon in Paperback, Hardcover, and Kindle, browse the chapter guide, read Chapter One free, and get launch alerts for Volumes II & III.",
};

export default function BooksPage() {
  return <BooksPageClient />;
}
