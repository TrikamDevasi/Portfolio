import type { Metadata } from "next";
import DecisionEnginePage from "@/views/DecisionEnginePage";

export const metadata: Metadata = {
  title: "Engineering Decision Engine",
  description:
    "Interactive system design trade-off simulator comparing MongoDB vs PostgreSQL, Session vs JWT authentication, and Monolith vs Microservices.",
  alternates: { canonical: "/decisions" },
};

export default function Page() {
  return <DecisionEnginePage />;
}
