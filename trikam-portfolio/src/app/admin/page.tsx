import type { Metadata } from "next";
import AdminStudioPage from "@/views/AdminStudioPage";

export const metadata: Metadata = {
  title: "Admin Studio",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AdminStudioPage />;
}
