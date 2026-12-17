import type { Metadata } from "next";
import CertificationsPage from "@/views/CertificationsPage";

export const metadata: Metadata = {
  title: "UI & UX Lab — Figma Prototypes",
  description: "Interactive Figma prototypes and design-to-React implementations.",
  alternates: { canonical: "/figma" },
};

export default function Page() {
  return <CertificationsPage />;
}
