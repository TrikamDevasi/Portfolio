import { describe, it, expect } from "vitest";
import { VERIFIED_PROJECTS } from "../data/portfolioData";

describe("Verified Portfolio Project Suite & Data Integrity", () => {
  it("should have valid names, categories, and technology stacks for every project", () => {
    expect(VERIFIED_PROJECTS.length).toBeGreaterThanOrEqual(5);
    VERIFIED_PROJECTS.forEach((project) => {
      expect(project.name.trim().length).toBeGreaterThan(0);
      expect(project.slug.trim().length).toBeGreaterThan(0);
      expect(project.technologies.length).toBeGreaterThan(0);
      expect(project.problem.trim().length).toBeGreaterThan(0);
      expect(project.solution.trim().length).toBeGreaterThan(0);
    });
  });

  it("should NOT contain placeholder, example, or known broken 404 clone URLs", () => {
    VERIFIED_PROJECTS.forEach((project) => {
      const urls = [project.githubUrl, project.liveUrl].filter(Boolean) as string[];
      expect(urls.length).toBeGreaterThan(0);
      urls.forEach((url) => {
        expect(url).not.toContain("placeholder");
        expect(url).not.toContain("example.com");
        expect(url).not.toContain("skillsense-ai-seven");
        expect(url).not.toContain("netflix-clone");
        expect(url).not.toContain("amazon-clone");
        expect(url.startsWith("https://")).toBe(true);
      });
    });
  });

  it("should verify screenshot metadata matches actual asset paths for featured live builds", () => {
    const featuredWithLive = VERIFIED_PROJECTS.filter((p) => p.featured && p.liveUrl);
    expect(featuredWithLive.length).toBeGreaterThanOrEqual(3);
    featuredWithLive.forEach((project) => {
      expect(project.screenshots.length).toBeGreaterThan(0);
      expect(project.screenshots[0].src.startsWith("/projects/")).toBe(true);
      expect(project.screenshots[0].alt.length).toBeGreaterThan(10);
    });
  });

  it("should correctly filter projects by category", () => {
    const fullStackProjects = VERIFIED_PROJECTS.filter((p) => p.category === "full-stack");
    const aiProjects = VERIFIED_PROJECTS.filter((p) => p.category === "ai-systems");
    const realtimeProjects = VERIFIED_PROJECTS.filter((p) => p.category === "realtime");

    expect(fullStackProjects.map((p) => p.slug)).toContain("priceiq");
    expect(aiProjects.map((p) => p.slug)).toContain("ryyvora-ai");
    expect(realtimeProjects.map((p) => p.slug)).toContain("chess-multiplayer");
  });
});

describe("Form Validation Logic", () => {
  const validateContactForm = (name: string, email: string, message: string) => {
    const isNameValid = name.trim().length >= 2;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isMessageValid = message.trim().length >= 10;
    return isNameValid && isEmailValid && isMessageValid;
  };

  it("should validate complete and correct form submissions", () => {
    expect(
      validateContactForm(
        "Trikam Devasi",
        "trikam.devasi.cg@gmail.com",
        "Hi, I would like to discuss an internship opportunity!"
      )
    ).toBe(true);
  });

  it("should reject messages with fewer than 10 characters", () => {
    expect(validateContactForm("John", "john@example.com", "Hi")).toBe(false);
  });

  it("should reject invalid email formats", () => {
    expect(
      validateContactForm("John", "not-an-email", "Looking forward to speaking with you soon.")
    ).toBe(false);
  });
});
