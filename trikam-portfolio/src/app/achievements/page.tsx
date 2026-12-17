import type { Metadata } from "next";
import HackathonsPage from "@/views/HackathonsPage";

export const metadata: Metadata = {
  title: "Milestones & Achievements",
  description: "Competitive hackathon awards, 250+ LeetCode solved, and deployed full-stack applications.",
  alternates: { canonical: "/achievements" },
};

export default function Page() {
  return <HackathonsPage />;
}
