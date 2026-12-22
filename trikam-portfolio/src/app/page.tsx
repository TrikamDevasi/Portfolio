import type { Metadata } from "next";
import HomePage from "@/views/HomePage";

export const metadata: Metadata = {
  title: "Trikam Devasi | Full-Stack Developer & B.Tech CSE Student",
  description:
    "Portfolio of Trikam Devasi — B.Tech CSE student and Full-Stack Developer building Next.js, TypeScript, Node.js, Express, MongoDB, and React Native applications.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
