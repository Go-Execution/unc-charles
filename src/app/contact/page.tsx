import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Charles Geer & Reader Mailbag",
  description:
    "Send an Ask Uncle Charles blog question, inquire about bulk Amazon book orders or speaking, or contact Charles Geer directly by email or phone.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
