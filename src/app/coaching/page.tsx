import type { Metadata } from "next";
import { CoachingPageClient } from "@/components/CoachingPageClient";

export const metadata: Metadata = {
  title: "Courses & Kitchen-Table Coaching — Work With Charles Geer",
  description:
    "Preview Charles Geer's upcoming self-paced practical playbook courses and limited-seat 1-on-1 kitchen-table coaching. Reserve priority access with a 25% Founding Reader credit.",
};

export default function CoachingPage() {
  return <CoachingPageClient />;
}
