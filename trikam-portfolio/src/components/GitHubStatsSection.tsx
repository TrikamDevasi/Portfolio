"use client";

import { useState, useEffect } from "react";
import { Github, ExternalLink, Code2, GitFork, Star, FolderGit2 } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const USERNAME = "TrikamDevasi";

interface GitHubUser {
  public_repos: number;
  followers: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

const GitHubStatsSection = () => {
  const [githubUser, setGithubUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`).then((r) => (r.ok ? r.json() : null)),
      fetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=8`).then((r) =>
        r.ok ? r.json() : []
      ),
    ])
      .then(([userData, repoList]: [{ public_repos?: number; followers?: number } | null, GitHubRepo[]]) => {
        if (!active) return;
        if (userData && typeof userData.public_repos === "number") {
          setGithubUser({
            public_repos: userData.public_repos,
            followers: typeof userData.followers === "number" ? userData.followers : 0,
          });
        }
        if (Array.isArray(repoList)) {
          setRepos(repoList.filter((r) => !r.fork).slice(0, 6));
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
    <SectionWrapper
      id="github"
      title="GitHub Activity"
      subtitle="Live public repositories and continuous coding activity on GitHub"
    >
      <div className="max-w-[1400px] mx-auto space-y-6">
        <div className="border border-border rounded-xl overflow-hidden bg-surface shadow-hard-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 sm:p-6 border-b border-border bg-surface-elevated/60">
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-surface border border-border text-foreground">
                <Github size={20} />
              </div>
              <div>
                <p className="font-tight font-bold text-foreground text-base">@{USERNAME}</p>
                <p className="text-xs font-mono text-muted-foreground mt-0.5">
                  {githubUser
                    ? `${githubUser.public_repos} public repositories · ${githubUser.followers} followers`
                    : "Public source repositories on GitHub"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`https://github.com/${USERNAME}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-foreground border border-border px-3.5 py-2 rounded-full bg-surface-elevated hover:border-foreground transition-colors"
              >
                <Code2 size={13} className="text-primary" />
                <span>Repositories</span>
              </a>
              <a
                href="https://leetcode.com/u/TrikamDevasi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-foreground border border-border px-3.5 py-2 rounded-full bg-surface-elevated hover:border-foreground transition-colors"
              >
                <GitFork size={13} className="text-primary" />
                <span>LeetCode · 250+</span>
              </a>
              <a
                href={`https://github.com/${USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View GitHub profile"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-primary-foreground bg-primary px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
              >
                <span>View Profile</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {repos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:gap-px bg-border">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface p-5 flex flex-col justify-between hover:bg-surface-hover transition-colors group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <FolderGit2 size={14} className="text-primary shrink-0" />
                        <span className="font-tight font-bold text-sm text-foreground group-hover:text-primary transition-colors truncate">
                          {repo.name}
                        </span>
                      </div>
                      <ExternalLink size={12} className="text-muted-foreground shrink-0 mt-1" />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                      {repo.description || "Public engineering repository authored by Trikam Devasi."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/50 text-[10px] font-mono text-muted-foreground">
                    <span>{repo.language || "Web / Code"}</span>
                    <div className="flex items-center gap-3">
                      {repo.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1 text-primary">
                          <Star size={10} />
                          {repo.stargazers_count}
                        </span>
                      )}
                      <span>{repo.pushed_at.slice(0, 10)}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="p-6 text-xs sm:text-sm text-muted-foreground">
              Explore full commit history, hackathon prototypes, and Next.js / Express repositories directly at{" "}
              <a
                href={`https://github.com/${USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline font-mono"
              >
                github.com/{USERNAME}
              </a>
              .
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default GitHubStatsSection;
