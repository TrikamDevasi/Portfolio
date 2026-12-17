import type { Metadata } from "next";
import AboutPage from "@/views/AboutPage";

export const metadata: Metadata = {
  title: "Technical Capabilities",
  description: "Full-stack capabilities in React, Next.js, Node.js, Express, TypeScript, MongoDB, PostgreSQL, and Redis.",
  alternates: { canonical: "/skills" },
};

export default function Page() {
  return <AboutPage />;
}
