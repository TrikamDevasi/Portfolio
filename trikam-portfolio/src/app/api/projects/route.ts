import { NextRequest, NextResponse } from "next/server";
import { VERIFIED_PROJECTS } from "@/data/portfolioData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const slug = (searchParams.get("slug") || "").trim().toLowerCase();

  if (slug) {
    const found = VERIFIED_PROJECTS.find((p) => p.slug === slug);
    if (!found) {
      return NextResponse.json({ error: "Not Found", slug }, { status: 404 });
    }
    return NextResponse.json({
      runtime: "nextjs-route-handler",
      slug: found.slug,
      name: found.name,
      category: found.category,
      problem: found.problem,
      solution: found.solution,
      technologies: found.technologies,
      status: found.status,
      liveUrl: found.liveUrl || null,
      githubUrl: found.githubUrl,
    });
  }

  const category = (searchParams.get("category") || "all").trim().toLowerCase();
  const filtered =
    category === "all"
      ? VERIFIED_PROJECTS
      : VERIFIED_PROJECTS.filter((p) => p.category === category);

  return NextResponse.json({
    runtime: "nextjs-route-handler",
    filter: category,
    count: filtered.length,
    projects: filtered.map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      technologies: p.technologies,
      status: p.status,
      liveUrl: p.liveUrl || null,
      githubUrl: p.githubUrl,
    })),
  });
}
