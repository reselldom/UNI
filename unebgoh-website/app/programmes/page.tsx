import type { Metadata } from "next";
import ProgramsFilter from "@/components/programs/ProgramsFilter";
import TheologySection from "@/components/programs/TheologySection";
import EducationSection from "@/components/programs/EducationSection";
import NursingSection from "@/components/programs/NursingSection";
import AdmissionRequirements from "@/components/programs/AdmissionRequirements";
import { Card, CardContent } from "@/components/ui/card";
import { Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Programmes Académiques - UNEBGOH",
  description: "Découvrez nos programmes de Licence, Diplôme, Certificat et Maîtrise en Théologie, Sciences de l'Éducation et Sciences Infirmières à l'UNEBGOH.",
  keywords: ["programmes UNEBGOH", "théologie", "éducation", "sciences infirmières", "licence haïti", "maîtrise"],
};

export default function ProgramsPage() {
  const durations = [
    { level: "Certificat", duration: "2 ans" },
    { level: "Diplôme", duration: "3 ans" },
    { level: "Licence", duration: "4 ans" },
    { level: "Maîtrise", duration: "36-48 mois (195 crédits)" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
            Nos Programmes <span className="text-accent">Académiques</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Du Certificat au Doctorat - Une formation complète pour votre réussite
          </p>
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-semibold">
            Session débutant chaque mois
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ProgramsFilter />
        </div>
      </section>

      {/* Duration Cards */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-center text-foreground mb-8">
            Durée des Études
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {durations.map((item, index) => (
              <Card key={item.level} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="mb-3 flex justify-center">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold font-heading text-foreground mb-2">
                    {item.level}
                  </h3>
                  <p className="text-muted-foreground">{item.duration}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <TheologySection />
      <EducationSection />
      <NursingSection />
      <AdmissionRequirements />
    </>
  );
}
