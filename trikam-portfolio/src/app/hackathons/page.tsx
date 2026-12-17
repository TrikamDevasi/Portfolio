import type { Metadata } from "next";
import HackathonsPage from "@/views/HackathonsPage";

export const metadata: Metadata = {
  title: "Hackathons & Milestones",
  description:
    "3rd Place Overall at SU Hackathon 2026 (50+ teams), 250+ LeetCode problems solved in C++, and competitive engineering milestones.",
  alternates: { canonical: "/hackathons" },
};

export default function Page() {
  return <HackathonsPage />;
}
