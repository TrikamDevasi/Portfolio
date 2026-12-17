import type { Metadata } from "next";
import HomePage from "@/views/HomePage";

export const metadata: Metadata = {
  title: "Trikam Devasi | Full-Stack Developer & Engineering Universe",
  description:
    "Explore TRIKAM.DEV — Full-Stack Developer & B.Tech CSE portfolio featuring Project X-Ray, API Lab, Engineering Incident Room, and Digital Workspace.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
