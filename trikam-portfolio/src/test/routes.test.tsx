import { describe, it, expect, beforeAll, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "../views/HomePage";
import AboutPage from "../views/AboutPage";
import ProjectsPage from "../views/ProjectsPage";
import ApiLabPage from "../views/ApiLabPage";
import IncidentRoomPage from "../views/IncidentRoomPage";
import WorkspacePage from "../views/WorkspacePage";
import DecisionEnginePage from "../views/DecisionEnginePage";
import RecruiterPage from "../views/RecruiterPage";
import AdminStudioPage from "../views/AdminStudioPage";
import HackathonsPage from "../views/HackathonsPage";
import CertificationsPage from "../views/CertificationsPage";
import GithubPage from "../views/GithubPage";
import ContactPage from "../views/ContactPage";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

beforeAll(() => {
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { IntersectionObserver: typeof MockIntersectionObserver }).IntersectionObserver =
    MockIntersectionObserver;
  window.scrollTo = () => {};
});

describe("All Next.js View Components Render Cleanly", () => {
  const views = [
    ["HomePage", <HomePage key="home" />, /TRIKAM/i],
    ["ProjectsPage", <ProjectsPage key="projects" />, /Selected Work/i],
    ["ApiLabPage", <ApiLabPage key="api" />, /API Lab/i],
    ["IncidentRoomPage", <IncidentRoomPage key="inc" />, /Engineering Incident Room/i],
    ["WorkspacePage", <WorkspacePage key="ws" />, /My Digital Workspace/i],
    ["DecisionEnginePage", <DecisionEnginePage key="dec" />, /Engineering Decision Engine/i],
    ["RecruiterPage", <RecruiterPage key="rec" />, /RECRUITER MODE/i],
    ["AdminStudioPage", <AdminStudioPage key="adm" />, /Admin Studio/i],
    ["AboutPage", <AboutPage key="abt" />, /About/i],
    ["HackathonsPage", <HackathonsPage key="hack" />, /Competitive Engineering/i],
    ["CertificationsPage", <CertificationsPage key="cert" />, /Certifications/i],
    ["GithubPage", <GithubPage key="gh" />, /GitHub/i],
    ["ContactPage", <ContactPage key="ct" />, /Let's Build Something/i],
  ] as const;

  views.forEach(([name, element, headingRegex]) => {
    it(`renders ${name} without errors`, () => {
      render(element);
      expect(screen.getAllByText(headingRegex).length).toBeGreaterThan(0);
    });
  });
});
