import type { Metadata } from "next";
import GithubPage from "@/views/GithubPage";

export const metadata: Metadata = {
  title: "GitHub Telemetry",
  description: "Live GitHub repository metrics and open-source activity for @TrikamDevasi.",
  alternates: { canonical: "/github" },
};

export default function Page() {
  return <GithubPage />;
}
