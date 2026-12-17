import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://trikam-portfolio.vercel.app";
  const routes = [
    "",
    "/projects",
    "/api-lab",
    "/incidents",
    "/workspace",
    "/decisions",
    "/about",
    "/hackathons",
    "/certifications",
    "/github",
    "/contact",
    "/recruiter",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/projects" ? 0.9 : 0.8,
  }));
}
