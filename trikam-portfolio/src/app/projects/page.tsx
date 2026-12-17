import type { Metadata } from "next";
import ProjectsPage from "@/views/ProjectsPage";

export const metadata: Metadata = {
  title: "Project X-Ray & Selected Work",
  description:
    "Inspect full-stack systems including SkillSense AI, Game Hub, Cinephiles Watch, Expense Manager, and Tic Tech Toe with interactive architecture graphs and request tracing.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return <ProjectsPage />;
}
