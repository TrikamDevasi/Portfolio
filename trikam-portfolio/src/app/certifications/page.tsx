import type { Metadata } from "next";
import CertificationsPage from "@/views/CertificationsPage";

export const metadata: Metadata = {
  title: "Certifications & UI/UX Lab",
  description:
    "Verified credentials from SU Hackathon 2026, IISc Bangalore ArtPark CodeForge, IIT Bombay FINAGENT, and interactive Figma prototypes.",
  alternates: { canonical: "/certifications" },
};

export default function Page() {
  return <CertificationsPage />;
}
