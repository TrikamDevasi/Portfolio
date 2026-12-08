const PROJECTS_SUMMARY = [
  {
    slug: "skillsense-ai",
    name: "SkillSense AI",
    category: "full-stack",
    tech: ["Next.js", "Node.js", "Express", "MongoDB", "Redis", "OpenAI API", "TypeScript"],
    live: "https://skillsense-ai-seven.vercel.app/",
    github: "https://github.com/TrikamDevasi/SkillSense_AI",
  },
  {
    slug: "game-hub",
    name: "Game Hub",
    category: "games",
    tech: ["React", "Node.js", "Socket.io", "Express", "Tailwind CSS"],
    live: "https://trikamdevasi.github.io/game-portal",
    github: "https://github.com/TrikamDevasi/game-portal",
  },
  {
    slug: "cinephiles-watch",
    name: "Cinephiles Watch",
    category: "frontend",
    tech: ["React", "Tailwind CSS", "TMDB API", "React Router", "Figma"],
    live: "https://cinephiles-watch-react-js.onrender.com/",
    github: "https://github.com/TrikamDevasi/cinephiles-watch-react.js-.git",
  },
  {
    slug: "expense-manager",
    name: "Expense Manager",
    category: "full-stack",
    tech: ["Node.js", "Express", "MongoDB", "JWT", "JavaScript", "CSS3"],
    live: "https://expense-management-odoo.netlify.app/",
    github: "https://github.com/Trikamcg/expense_management/tree/main/project",
  },
  {
    slug: "tic-tech-toe",
    name: "Tic Tech Toe (E-Commerce)",
    category: "full-stack",
    tech: ["React", "PostgreSQL", "Express", "Docker", "Node.js"],
    github: "https://github.com/TrikamDevasi/tic_tech_toe-ecommerce-website-.git",
  },
  {
    slug: "netflix-interface",
    name: "Netflix Web Interface",
    category: "other",
    tech: ["React", "Firebase", "TMDB API", "Tailwind CSS"],
    live: "https://trikam-netflix-clone.netlify.app/",
    github: "https://github.com/TrikamDevasi/netflix-clone",
  },
  {
    slug: "amazon-storefront",
    name: "Amazon Storefront UI",
    category: "other",
    tech: ["React", "Firebase", "Context API", "CSS Grid"],
    live: "https://trikam-amazon-clone.netlify.app/",
    github: "https://github.com/TrikamDevasi/amazon-clone",
  },
];

export default function handler(
  req: { method?: string; query?: Record<string, string | string[]> },
  res: { status: (code: number) => { json: (body: unknown) => void } }
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const slug = typeof req.query?.slug === "string" ? req.query.slug.trim().toLowerCase() : "";
  if (slug) {
    const found = PROJECTS_SUMMARY.find((p) => p.slug === slug);
    if (!found) {
      return res.status(404).json({ error: "Not Found", slug });
    }
    return res.status(200).json(found);
  }

  const category =
    typeof req.query?.category === "string" ? req.query.category.trim().toLowerCase() : "all";
  const filtered =
    category === "all"
      ? PROJECTS_SUMMARY
      : PROJECTS_SUMMARY.filter((p) => p.category === category);

  return res.status(200).json({
    runtime: "vercel-serverless",
    filter: category,
    count: filtered.length,
    projects: filtered,
  });
}
