import type { Metadata } from "next";
import ProjectsPage from "@/views/ProjectsPage";

export const metadata: Metadata = {
  title: "Selected Projects & System Architecture",
  description:
    "Explore verified full-stack, multi-agent AI, and WebSocket systems including PriceIQ, Ryyvora AI, AgentTrio, Kanso Market, Chess Online Multiplayer, and Cinephiles Watch.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return <ProjectsPage />;
}
