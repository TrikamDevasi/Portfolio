import type { Metadata } from "next";
import IncidentRoomPage from "@/views/IncidentRoomPage";

export const metadata: Metadata = {
  title: "Engineering Incident Room",
  description:
    "Real debugging postmortems covering Redis async queues, Socket.io state synchronization, and SPA routing fixes with before-and-after code comparisons.",
  alternates: { canonical: "/incidents" },
};

export default function Page() {
  return <IncidentRoomPage />;
}
