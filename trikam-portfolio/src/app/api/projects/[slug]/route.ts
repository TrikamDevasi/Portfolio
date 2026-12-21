import { NextRequest, NextResponse } from "next/server";
import { VERIFIED_PROJECTS } from "@/data/portfolioData";

export async function GET(
  _req: NextRequest,
  context: { params: { slug: string } }
) {
  const slug = decodeURIComponent(context.params.slug || "").trim().toLowerCase();
  const found = VERIFIED_PROJECTS.find((p) => p.slug === slug);

  if (!found) {
    return NextResponse.json(
      {
        error: "Not Found",
        message: `No project found for slug '${slug}'.`,
        availableSlugs: VERIFIED_PROJECTS.map((p) => p.slug),
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    runtime: "nextjs-route-handler",
    slug: found.slug,
    name: found.name,
    category: found.category,
    problem: found.problem,
    solution: found.solution,
    technologies: found.technologies,
    architectureComponents: found.xrayNodes.map((n) => n.label),
    decisionsCount: found.engineeringDecisions.length,
    status: found.status,
    liveUrl: found.liveUrl || null,
    githubUrl: found.githubUrl,
  });
}
