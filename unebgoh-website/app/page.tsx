import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import WhyUNEBGOH from "@/components/home/WhyUNEBGOH";
import ProjectsSection from "@/components/home/ProjectsSection";
import FacultiesPreview from "@/components/home/FacultiesPreview";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <WhyUNEBGOH />
      <ProjectsSection />
      <FacultiesPreview />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
