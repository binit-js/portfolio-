import { lazy, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import Footer from "@/components/CrowdFooter";
import { LazySection } from "@/components/ui/LazySection";
import { DUR } from "@/lib/motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SEO from "@/components/SEO";

const WorkSection = lazy(() => import("@/components/WorkSection"));
const FocusSection = lazy(() => import("@/components/FocusSection"));
const AboutSection = lazy(() => import("@/components/AboutSection"));
const VisionSection = lazy(() => import("@/components/VisionSection"));
const ExperienceSection = lazy(() => import("@/components/ExperienceSection"));
const OpenSourceSection = lazy(() => import("@/components/OpenSourceSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));

/** Home: hero, belief, who, work, principles, experience, open source, contact. */
const Index = () => {
  const root = useRef<HTMLDivElement>(null);
  useScrollReveal(root);

  // Back from a project page (/?scrollTo=repo): jump to Open source so it mounts and can then
  // centre that repo's row, instead of waiting at the hero until the visitor scrolls there.
  // One instant jump: the section's own effect does the final, precise one.
  const { search } = useLocation();
  const [returning] = useState(() => new URLSearchParams(search).has("scrollTo"));
  useEffect(() => {
    if (returning) document.getElementById("open-source")?.scrollIntoView({ behavior: "instant", block: "start" });
    // Once, on arrival: returning is fixed at mount
  }, [returning]);

  return (
    <motion.div
      ref={root}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: DUR.base }}
      className="bg-night"
    >
      <SEO />
      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        {/* Reserved heights are the sections' measured heights (desktop, phone, tablet) so the page
            doesn't shift as they mount. Text wraps onto more lines on narrower screens, so the
            width terms are fitted to heights measured from 1024 to 2000px wide (768 to 1023px on
            tablets, 360 to 430px on phones); re-measure when a section's layout changes */}
        <LazySection minHeight="320vh" minHeightMobile="1200px" minHeightTablet="1577px">
          <FocusSection />
        </LazySection>
        <LazySection
          sectionId="about"
          minHeight="calc(1478px + 130vh + max(0px, (1440px - 100vw) * 0.45))"
          minHeightMobile="calc(2374px + (390px - 100vw) * 3.5)"
          minHeightTablet="max(1953px, 2043px - (100vw - 768px) * 0.68)"
        >
          <AboutSection />
        </LazySection>
        <LazySection
          sectionId="work"
          minHeight="calc(661px + 950vh + (100vw - 1440px) * 0.13)"
          minHeightMobile="calc(518px + 950vh + max(0px, (390px - 100vw) * 1.4))"
          minHeightTablet="calc(494px + 950vh + (100vw - 768px) * 0.135)"
        >
          <WorkSection />
        </LazySection>
        <LazySection sectionId="vision" minHeight="580vh">
          <VisionSection />
        </LazySection>
        <LazySection
          sectionId="experience"
          minHeight="calc(4215px + 300vh + max(0px, (1440px - 100vw) * 2))"
          minHeightMobile="calc(3756px + 300vh + (390px - 100vw) * 6.8)"
          minHeightTablet="calc(300vh + max(2916px - (100vw - 768px) * 2.4, 2551px + (1023px - 100vw) * 0.6))"
        >
          <ExperienceSection />
        </LazySection>
        <LazySection
          sectionId="open-source"
          minHeight="min(2001px + (100vw - 1024px) * 0.43, 2267px)"
          minHeightMobile="1624px"
          minHeightTablet="calc(1882px + (100vw - 768px) * 0.19)"
        >
          <OpenSourceSection />
        </LazySection>
        <LazySection sectionId="contact" minHeight="320vh">
          <ContactSection />
        </LazySection>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </motion.div>
  );
};

export default Index;
