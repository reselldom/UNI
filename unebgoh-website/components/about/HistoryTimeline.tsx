"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const HistoryTimeline = () => {
  const events = [
    {
      date: "28 février 2010",
      title: "Lancement du PLANEPURNOH",
      description: "Lancement officiel du Plan National d'Éducation Haïtienne à Port-au-Prince",
    },
    {
      date: "2010",
      title: "Création des premiers campus",
      description: "Établissement des campus à Canaan Jérusalem et Gros-Morne",
    },
    {
      date: "27 mai 2022",
      title: "Enregistrement officiel",
      description: "Enregistrement à la Direction des Affaires Juridiques (N° 338 Reg. 116)",
    },
    {
      date: "28 juillet 2025",
      title: "Certificat d'immatriculation",
      description: "Obtention du certificat d'immatriculation au Registre du Commerce (N° 174 Reg. 163)",
    },
    {
      date: "28 juillet 2025",
      title: "Demande de permis",
      description: "Soumission de la demande de permis de fonctionnement au Ministère de l'Éducation Nationale",
    },
  ];

  return (
    <section id="histoire" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground mb-4">
            Notre <span className="text-primary">Histoire</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Les moments clés qui ont marqué le développement de l'UNEBGOH depuis sa création.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20" />

            {/* Timeline Events */}
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative mb-12 ${
                  index % 2 === 0 ? "md:pr-1/2" : "md:pl-1/2 md:ml-auto"
                } pl-12 md:pl-0`}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background ${
                    index % 2 === 0 ? "md:-translate-x-2" : "md:translate-x-2"
                  }`}
                />

                {/* Content Card */}
                <div
                  className={`bg-card border-2 border-primary/10 rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <Calendar className="h-4 w-4" />
                    <span className="font-semibold font-cta">{event.date}</span>
                  </div>
                  <h3 className="text-xl font-bold font-heading text-foreground mb-2">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistoryTimeline;
