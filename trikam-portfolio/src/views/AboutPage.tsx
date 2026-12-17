"use client";

import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";

const AboutPage = () => (
  <PageTransition>
    <AboutSection />
    <SkillsSection />
    <PagePager currentPath="/about" />
  </PageTransition>
);

export default AboutPage;
