"use client";

import GitHubStatsSection from "@/components/GitHubStatsSection";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";

const GithubPage = () => (
  <PageTransition>
    <GitHubStatsSection />
    <PagePager currentPath="/github" />
  </PageTransition>
);

export default GithubPage;
