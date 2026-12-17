"use client";

import HackathonsSection from "@/components/HackathonsSection";
import AchievementsSection from "@/components/AchievementsSection";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";

const HackathonsPage = () => (
  <PageTransition>
    <HackathonsSection />
    <AchievementsSection />
    <PagePager currentPath="/hackathons" />
  </PageTransition>
);

export default HackathonsPage;
