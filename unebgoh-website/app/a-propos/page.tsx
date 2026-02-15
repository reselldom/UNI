import type { Metadata } from "next";
import VisionMission from "@/components/about/VisionMission";
import ValuesSection from "@/components/about/ValuesSection";
import HistoryTimeline from "@/components/about/HistoryTimeline";
import PLANEPURNOHSection from "@/components/about/PLANEPURNOHSection";
import AccreditationSection from "@/components/about/AccreditationSection";

export const metadata: Metadata = {
  title: "À Propos - UNEBGOH",
  description: "Découvrez l'histoire, la vision, la mission et les valeurs de l'UNEBGOH. Former pour transformer la société haïtienne.",
  keywords: ["UNEBGOH histoire", "vision mission", "PLANEPURNOH", "valeurs chrétiennes", "éducation haïti"],
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
            À Propos de l'<span className="text-accent">UNEBGOH</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Une institution d'excellence dédiée à la formation de leaders compétents et responsables pour transformer Haïti.
          </p>
        </div>
      </section>

      <VisionMission />
      <ValuesSection />
      <HistoryTimeline />
      <AccreditationSection />
      <PLANEPURNOHSection />
    </>
  );
}
