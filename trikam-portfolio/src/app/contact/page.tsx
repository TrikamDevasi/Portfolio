import type { Metadata } from "next";
import ContactPage from "@/views/ContactPage";

export const metadata: Metadata = {
  title: "Contact — Let's Build Something",
  description:
    "Get in touch with Trikam Devasi for software engineering internships, technical collaborations, and full-stack development.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPage />;
}
