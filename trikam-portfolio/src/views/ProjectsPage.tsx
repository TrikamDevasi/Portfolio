"use client";

import ProjectsSection from "@/components/ProjectsSection";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";

const ProjectsPage = () => (
  <PageTransition>
    <ProjectsSection />
    <PagePager currentPath="/projects" />
  </PageTransition>
);

export default ProjectsPage;
