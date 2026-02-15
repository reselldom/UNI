"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Award, FileCheck, Shield, FileText } from "lucide-react";

const AccreditationSection = () => {
  const certifications = [
    {
      title: "Enregistrement Commercial",
      description: "Certificat d'immatriculation au Registre du Commerce - Ministère du Commerce et de l'Industrie",
      image: "/images/commerce-certificate.png",
      icon: FileCheck,
      date: "Juillet 2025",
    },
    {
      title: "Enregistrement Officiel",
      description: "Document d'enregistrement du nom commercial auprès du Ministère du Commerce",
      image: "/images/legal-registration.png",
      icon: Shield,
      date: "Mai 2022",
    },
    {
      title: "Demande d'Autorisation",
      description: "Lettre officielle au Ministère de l'Éducation Nationale pour autorisation de fonctionnement",
      image: "/images/minister-authorization-letter.png",
      icon: FileText,
      date: "Juillet 2025",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <Award className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            Accréditation et <span className="text-primary">Légalité</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            L'UNEBGOH est une institution dûment enregistrée et reconnue par les autorités compétentes haïtiennes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {certifications.map((cert, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <cert.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold font-heading text-foreground mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {cert.description}
                    </p>
                    <p className="text-xs text-primary font-semibold">
                      {cert.date}
                    </p>
                  </div>
                </div>
                
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden border-2 border-muted group-hover:border-primary/30 transition-colors">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-contain bg-white p-2"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-xl p-6 max-w-3xl">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Statut légal:</strong> Institution Mixte d'Enseignement Supérieur enregistrée 
              auprès du Ministère du Commerce et de l'Industrie de la République d'Haïti. 
              L'université poursuit actuellement les démarches d'autorisation officielle 
              auprès du Ministère de l'Éducation Nationale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccreditationSection;
