"use client";

import { useState, useEffect } from "react";
import { Github, ExternalLink, Code2, GitFork } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const USERNAME = "TrikamDevasi";

interface GitHubUser {
  public_repos: number;
  followers: number;
}

const GitHubStatsSection = () => {
  const [githubUser, setGithubUser] = useState<GitHubUser | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${USERNAME}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { public_repos?: number; followers?: number } | null) => {
        if (active && data && typeof data.public_repos === "number") {
          setGithubUser({
            public_repos: data.public_repos,
            followers: typeof data.followers === "number" ? data.followers : 0,
          });
        }
      })
      .catch(() => {
        // Graceful neutral fallback when GitHub API is offline or rate-limited
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SectionWrapper id="github" title="GitHub" subtitle="Open-source repositories and problem solving">
      <div className="max-w-3xl mx-auto">
        <div className="border border-border rounded-xl overflow-hidden bg-surface">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-5 border-b border-border">
            <div className="flex items-center gap-3">
              <Github size={20} className="text-foreground" />
              <div>
                <p className="font-bold text-foreground text-sm">@{USERNAME}</p>
                <p className="text-xs font-mono text-muted-foreground mt-0.5">
                  {githubUser
                    ? `${githubUser.public_repos} public repositories · ${githubUser.followers} followers`
                    : "Public repositories on GitHub (live telemetry unavailable offline)"}
                </p>
              </div>
            </div>
            <a
              href={`https://github.com/${USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View GitHub profile"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground border border-border px-3 py-1.5 rounded-md bg-surface-elevated hover:border-border-hover transition-colors self-start sm:self-auto"
            >
              <ExternalLink size={13} />
              View Profile
            </a>
          </div>

          <div className="p-4 sm:p-5">
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {githubUser
                ? `I maintain ${githubUser.public_repos} public repositories spanning Next.js applications, Express/Socket.io backends, and academic C++ coursework.`
                : "Browse my public repositories spanning Next.js applications, Express/Socket.io backends, and algorithmic C++ practice directly on GitHub."}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`https://github.com/${USERNAME}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-foreground border border-border px-3.5 py-2 rounded-md bg-surface-elevated hover:border-border-hover transition-colors"
              >
                <Code2 size={13} className="text-muted-foreground" />
                Browse Repositories
              </a>
              <a
                href="https://leetcode.com/u/TrikamDevasi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-foreground border border-border px-3.5 py-2 rounded-md bg-surface-elevated hover:border-border-hover transition-colors"
              >
                <GitFork size={13} className="text-muted-foreground" />
                LeetCode — 250+ Problems
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default GitHubStatsSection;
