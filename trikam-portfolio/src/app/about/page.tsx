import type { Metadata } from "next";
import AboutPage from "@/views/AboutPage";

export const metadata: Metadata = {
  title: "About & Technical Capabilities",
  description:
    "Behind the code: Trikam Devasi's B.Tech CSE journey at Swaminarayan University, engineering focus, chronology, and full-stack capabilities.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <AboutPage />;
}
