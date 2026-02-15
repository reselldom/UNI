"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, BookOpen } from "lucide-react";

const PLANEPURNOHSection = () => {
  const educationPeriods = [
    { name: "Maternelle", age: "3 ans" },
    { name: "1re à 4e année fondamentale", age: "6-9 ans" },
    { name: "5e à 6e année fondamentale", age: "9-11 ans" },
    { name: "7e à 9e année fondamentale", age: "12-14 ans" },
    { name: "Enseignement secondaire", age: "14+ ans" },
    { name: "Université", age: "après NS4" },
  ];

  const founderQuote = {
    text: "J'écris pour combattre le temps qui nous presse, tuer le désespoir qui nous suit, pour cesser d'être nous-mêmes avec notre misère. J'écris pour désorienter le destin et forger notre destinée.",
    author: "Dr. Blanc Jean-Deny",
    title: "Recteur / Président Fondateur",
  };

  return (
    <>
      {/* PLANEPURNOH Section */}
      <section id="planepurnoh" className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground mb-4">
              <span className="text-primary">PLANEPURNOH</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
              Plan National d'Éducation Haïtienne, de la Préscolaire à l'Université, pour la Reconstruction d'une Nouvelle Haïti
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-4xl mx-auto mb-12"
          >
            <Card className="border-2 border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <GraduationCap className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold font-heading text-foreground">
                    Périodes Scolaires
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {educationPeriods.map((period, index) => (
                    <motion.div
                      key={period.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground">{period.name}</h4>
                        <p className="text-sm text-muted-foreground">({period.age})</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Founder's Quote Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="border-2 border-accent/30 bg-gradient-to-br from-white to-accent/5">
              <CardContent className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-4xl shadow-lg">
                      <BookOpen className="h-12 w-12 md:h-16 md:w-16" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <blockquote className="text-lg md:text-xl text-foreground italic leading-relaxed mb-6">
                      "{founderQuote.text}"
                    </blockquote>
                    <div className="border-t pt-4">
                      <p className="font-bold text-foreground font-heading text-xl">
                        {founderQuote.author}
                      </p>
                      <p className="text-muted-foreground">{founderQuote.title}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default PLANEPURNOHSection;
