import type { Metadata } from "next";
import WorkspacePage from "@/views/WorkspacePage";

export const metadata: Metadata = {
  title: "My Digital Workspace",
  description:
    "Interactive developer workstation featuring the Tech Stack Explorer, Project Terminal, Developer Journal, and GitHub Explorer.",
  alternates: { canonical: "/workspace" },
};

export default function Page() {
  return <WorkspacePage />;
}
