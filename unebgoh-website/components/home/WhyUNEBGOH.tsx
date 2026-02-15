"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Globe, BookOpen, Heart, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const WhyUNEBGOH = () => {
  const features = [
    {
      icon: <GraduationCap className="h-10 w-10" />,
      title: "Formation Complète",
      description: "Du Certificat au Doctorat, nous offrons un parcours académique complet adapté à vos ambitions.",
    },
    {
      icon: <Briefcase className="h-10 w-10" />,
      title: "Emploi Garanti",
      description: "Nos diplômés bénéficient d'opportunités d'emploi grâce à notre réseau et notre réputation.",
    },
    {
      icon: <Globe className="h-10 w-10" />,
      title: "Standards Internationaux",
      description: "Formation de qualité répondant aux normes académiques internationales reconnues.",
    },
    {
      icon: <BookOpen className="h-10 w-10" />,
      title: "Professeurs Qualifiés",
      description: "Corps professoral hautement qualifié avec des PhD et Masters dans leurs domaines.",
    },
    {
      icon: <Heart className="h-10 w-10" />,
      title: "Valeurs Chrétiennes",
      description: "Une éducation fondée sur des principes éthiques et des valeurs chrétiennes solides.",
    },
    {
      icon: <DollarSign className="h-10 w-10" />,
      title: "Frais Accessibles",
      description: "Programmes de bourses et frais de scolarité abordables pour tous les étudiants.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground mb-4">
            Pourquoi Choisir <span className="text-primary">UNEBGOH</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez les avantages qui font de l'UNEBGOH le choix idéal pour votre formation universitaire.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="mb-4 p-3 bg-primary/10 rounded-lg inline-block text-primary">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUNEBGOH;
