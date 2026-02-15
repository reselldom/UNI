"use client";

import { motion } from "framer-motion";
import ProgramCard from "./ProgramCard";
import { Cross } from "lucide-react";

const TheologySection = () => {
  const licencePrograms = [
    {
      title: "Théologie Évangélique",
      duration: "4 ans",
      degree: "Licence",
    },
    {
      title: "Sciences des Religions",
      duration: "4 ans",
      degree: "Licence",
    },
    {
      title: "Éducation Chrétienne",
      duration: "4 ans",
      degree: "Licence",
    },
    {
      title: "Leadership Chrétien",
      duration: "4 ans",
      degree: "Licence",
    },
  ];

  const disciplines = [
    "Ancien Testament",
    "Nouveau Testament",
    "Histoire du Christianisme",
    "Théologie systématique",
    "Éthique",
    "Philosophie de la religion",
    "Théologie contemporaine",
    "Théologie pratique",
    "Sciences des religions",
    "Leadership chrétien",
    "Numérologie biblique",
    "Introduction à l'astrologie",
    "Introduction à l'astronomie",
    "Angélologie (étude des anges)",
    "Secrets et clés des Psaumes",
    "Philosophie de Kant",
    "Religions du monde et sectes",
  ];

  return (
    <section id="theologie" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Cross className="h-10 w-10 text-blue-600" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            Faculté de <span className="text-blue-600">Théologie</span> et Sciences Religieuses
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Formation de pointe 50% présentiel / 50% en ligne. Sessions débutant chaque mois.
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

        {/* Maîtrise Program */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold font-heading text-foreground mb-6">
            Programme de Maîtrise en Divinité (195 crédits)
          </h3>
          <div className="max-w-3xl">
            <ProgramCard
              title="Maîtrise en Divinité"
              duration="36-48 mois"
              degree="Maîtrise"
              description="Programme avancé avec mémoire ou projet de recherche"
              items={["Maîtrise avec mémoire", "Maîtrise avec projet de recherche"]}
            />
          </div>
        </motion.div>

        {/* Disciplines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold font-heading text-foreground mb-6">
            17 Disciplines Principales
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {disciplines.map((discipline, index) => (
              <motion.div
                key={discipline}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className="flex items-center gap-2 p-3 bg-card border rounded-lg hover:border-primary/50 transition-colors"
              >
                <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                <span className="text-sm text-foreground">{discipline}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TheologySection;
