"use client";

import { motion } from "framer-motion";
import ProgramCard from "./ProgramCard";
import { BookOpen } from "lucide-react";

const EducationSection = () => {
  const licencePrograms = [
    {
      title: "Sciences de l'Éducation",
      duration: "4 ans",
      degree: "Licence",
    },
    {
      title: "Psychopédagogie",
      duration: "4 ans",
      degree: "Licence",
    },
    {
      title: "Administration Scolaire",
      duration: "4 ans",
      degree: "Licence",
    },
  ];

  const diplomePrograms = [
    {
      title: "École Normale d'Instituteurs",
      duration: "3 ans",
      degree: "Diplôme",
    },
    {
      title: "Jardinière d'enfants",
      duration: "3 ans",
      degree: "Diplôme",
    },
    {
      title: "Aide-Jardinière",
      duration: "2 ans",
      degree: "Diplôme",
    },
  ];

  const specialPrograms = [
    {
      title: "Formation spéciale pour enseignants",
      duration: "2 ans",
      degree: "Certificat",
      description: "Pour enseignants du 1er et 2e cycle sans diplôme secondaire",
    },
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-green-500/10 rounded-lg">
              <BookOpen className="h-10 w-10 text-green-600" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            Faculté des <span className="text-green-600">Sciences de l'Éducation</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Formez-vous pour devenir un éducateur compétent et transformer l'avenir de nos enfants.
          </p>
        </motion.div>

        {/* Licence Programs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold font-heading text-foreground mb-6">
            Programmes de Licence (4 ans)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {licencePrograms.map((program, index) => (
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
        </motion.div>

        {/* Diplôme Programs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold font-heading text-foreground mb-6">
            Programmes de Diplôme
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diplomePrograms.map((program, index) => (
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
        </motion.div>

        {/* Special Programs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold font-heading text-foreground mb-6">
            Programmes Spéciaux
          </h3>
          <div className="max-w-2xl">
            {specialPrograms.map((program, index) => (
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
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
