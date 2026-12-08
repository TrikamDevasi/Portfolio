import { describe, it, expect, beforeAll } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ProjectsPage from "../pages/ProjectsPage";
import ApiLabPage from "../pages/ApiLabPage";
import IncidentRoomPage from "../pages/IncidentRoomPage";
import WorkspacePage from "../pages/WorkspacePage";
import DecisionEnginePage from "../pages/DecisionEnginePage";
import RecruiterPage from "../pages/RecruiterPage";
import AdminStudioPage from "../pages/AdminStudioPage";
import HackathonsPage from "../pages/HackathonsPage";
import CertificationsPage from "../pages/CertificationsPage";
import GithubPage from "../pages/GithubPage";
import ContactPage from "../pages/ContactPage";
import NotFound from "../pages/NotFound";
import Navbar from "../components/Navbar";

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

const TestShell = () => {
  const location = useLocation();
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/skills" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/api-lab" element={<ApiLabPage />} />
          <Route path="/incidents" element={<IncidentRoomPage />} />
          <Route path="/workspace" element={<WorkspacePage />} />
          <Route path="/decisions" element={<DecisionEnginePage />} />
          <Route path="/recruiter" element={<RecruiterPage />} />
          <Route path="/admin" element={<AdminStudioPage />} />
          <Route path="/hackathons" element={<HackathonsPage />} />
          <Route path="/achievements" element={<HackathonsPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/figma" element={<CertificationsPage />} />
          <Route path="/github" element={<GithubPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </>
  );
};

describe("All Portfolio Routes Render Without 404", () => {
  const routes = [
    ["/", /TRIKAM/i],
    ["/projects", /Selected Work/i],
    ["/api-lab", /API Lab/i],
    ["/incidents", /Engineering Incident Room/i],
    ["/workspace", /My Digital Workspace/i],
    ["/decisions", /Engineering Decision Engine/i],
    ["/recruiter", /RECRUITER MODE/i],
    ["/admin", /Admin Studio/i],
    ["/about", /About/i],
    ["/hackathons", /Competitive Engineering/i],
    ["/certifications", /Certifications/i],
    ["/github", /GitHub/i],
    ["/contact", /Let's Build Something/i],
  ] as const;

  routes.forEach(([path, headingRegex]) => {
    it(`renders ${path} cleanly`, () => {
      render(
        <MemoryRouter initialEntries={[path]}>
          <TestShell />
        </MemoryRouter>
      );
      expect(screen.queryByText("Oops! Page not found")).toBeNull();
      expect(screen.getAllByText(headingRegex).length).toBeGreaterThan(0);
    });
  });

  it("navigates via Navbar links without 404", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <TestShell />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole("link", { name: "Incidents" }));
    expect(screen.queryByText("Oops! Page not found")).toBeNull();
  });
});
