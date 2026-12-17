import type { Metadata } from "next";
import RecruiterPage from "@/views/RecruiterPage";

export const metadata: Metadata = {
  title: "Recruiter Mode (60-Second Briefing)",
  description:
    "Concise 60-second recruiter summary of Trikam Devasi's skills, top shipped projects, hackathon awards, education, and resume.",
  alternates: { canonical: "/recruiter" },
};

export default function Page() {
  return <RecruiterPage />;
}
