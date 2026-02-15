"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { useState } from "react";

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Marie-Claire Joseph",
      program: "Licence en Sciences de l'Éducation",
      year: "Promotion 2023",
      text: "L'UNEBGOH m'a permis de développer mes compétences pédagogiques tout en restant ancrée dans mes valeurs. Aujourd'hui, je dirige une école et je forme la nouvelle génération avec fierté.",
      image: "/images/team/placeholder-avatar.jpg",
    },
    {
      name: "Jean-Baptiste Pierre",
      program: "Maîtrise en Divinité",
      year: "Promotion 2022",
      text: "La formation théologique que j'ai reçue à l'UNEBGOH a transformé ma vie et mon ministère. Les professeurs sont exceptionnels et le programme est vraiment complet.",
      image: "/images/team/placeholder-avatar.jpg",
    },
    {
      name: "Rose-Marie Augustin",
      program: "Licence en Sciences Infirmières",
      year: "Promotion 2024",
      text: "Grâce à la qualité de la formation et aux stages pratiques, j'ai trouvé un emploi immédiatement après ma graduation. L'UNEBGOH investit vraiment dans l'avenir de ses étudiants.",
      image: "/images/team/placeholder-avatar.jpg",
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
            Témoignages de <span className="text-primary">nos Diplômés</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez ce que nos anciens étudiants disent de leur expérience à l'UNEBGOH.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-2">
              <CardContent className="p-8 md:p-12">
                <Quote className="h-12 w-12 text-primary/30 mb-6" />
                
                <p className="text-lg md:text-xl text-foreground mb-8 italic leading-relaxed">
                  "{testimonials[activeIndex].text}"
                </p>
                
                <div className="flex items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl mr-4">
                    {testimonials[activeIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{testimonials[activeIndex].name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonials[activeIndex].program}</p>
                    <p className="text-xs text-muted-foreground">{testimonials[activeIndex].year}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Voir le témoignage ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
