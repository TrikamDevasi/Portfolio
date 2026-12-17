"use client";

import CertificationsSection from "@/components/CertificationsSection";
import FigmaSection from "@/components/FigmaSection";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";

const CertificationsPage = () => (
  <PageTransition>
    <CertificationsSection />
    <FigmaSection />
    <PagePager currentPath="/certifications" />
  </PageTransition>
);

export default CertificationsPage;
