import type { Metadata } from "next";
import ApiLabPage from "@/views/ApiLabPage";

export const metadata: Metadata = {
  title: "Interactive API Lab",
  description:
    "Test REST endpoints, inspect JSON contracts, validation, rate limiting, and live GitHub telemetry in the TRIKAM.DEV API Lab.",
  alternates: { canonical: "/api-lab" },
};

export default function Page() {
  return <ApiLabPage />;
}
