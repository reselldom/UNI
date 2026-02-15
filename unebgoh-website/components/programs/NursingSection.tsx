"use client";

import { motion } from "framer-motion";
import ProgramCard from "./ProgramCard";
import { Heart } from "lucide-react";

const NursingSection = () => {
  const programs = [
    {
      title: "Licence en Sciences Infirmières",
      duration: "4 ans",
      degree: "Licence",
      description: "Formation complète pour devenir infirmier(ère) professionnel(le)",
    },
    {
      title: "Auxiliaire-Infirmière",
      duration: "2 ans",
      degree: "Certificat",
      description: "Formation pratique en soins infirmiers de base",
    },
    {
      title: "Pharmacologie",
      duration: "2 ans",
      degree: "Certificat",
      description: "Étude des médicaments et de leurs applications",
    },
  ];

  const otherPrograms = [
    {
      title: "Sciences Administratives",
      duration: "4 ans",
      degree: "Licence",
    },
    {
      title: "Centre de Formation à l'École Fondamentale (CEFEF)",
      duration: "Variable",
      degree: "Formation",
    },
    {
      title: "Validation des acquis expérimentés",
      duration: "2 ans",
      degree: "Certification",
    },
  ];

  return (
    <>
      <section id="infirmieres" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-red-500/10 rounded-lg">
                <Heart className="h-10 w-10 text-red-600" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Faculté des <span className="text-red-600">Sciences Infirmières</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Devenez un professionnel de la santé qualifié et contribuez au bien-être de la communauté.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <ProgramCard {...program} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Programs */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Autres <span className="text-primary">Programmes</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Programmes complémentaires pour élargir vos opportunités éducatives.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {otherPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <ProgramCard {...program} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default NursingSection;
