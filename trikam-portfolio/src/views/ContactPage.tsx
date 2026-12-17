"use client";

import ContactSection from "@/components/ContactSection";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";

const ContactPage = () => (
  <PageTransition>
    <ContactSection />
    <PagePager currentPath="/contact" />
  </PageTransition>
);

export default ContactPage;
