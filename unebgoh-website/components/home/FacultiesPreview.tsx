"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Cross, BookOpen, Heart, ArrowRight } from "lucide-react";

const FacultiesPreview = () => {
  const faculties = [
    {
      icon: <Cross className="h-12 w-12" />,
      title: "Faculté de Théologie",
      description: "Formation complète en théologie évangélique, sciences des religions, et leadership chrétien. Du certificat à la maîtrise.",
      programs: ["Théologie Évangélique", "Sciences des Religions", "Éducation Chrétienne", "Leadership Chrétien"],
      color: "from-blue-500 to-blue-700",
      href: "/programmes#theologie",
    },
    {
      icon: <BookOpen className="h-12 w-12" />,
      title: "Faculté des Sciences de l'Éducation",
      description: "Programmes de formation pour enseignants, administrateurs scolaires, et experts en psychopédagogie.",
      programs: ["Sciences de l'Éducation", "Psychopédagogie", "Administration Scolaire", "École Normale"],
      color: "from-green-500 to-green-700",
      href: "/programmes#education",
    },
    {
      icon: <Heart className="h-12 w-12" />,
      title: "Faculté des Sciences Infirmières",
      description: "Formation professionnelle en soins infirmiers, pharmacologie, et sciences de la santé.",
      programs: ["Licence en Sciences Infirmières", "Auxiliaire-Infirmière", "Pharmacologie"],
      color: "from-red-500 to-red-700",
      href: "/programmes#infirmieres",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground mb-4">
            Nos <span className="text-primary">Facultés</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trois facultés d'excellence offrant des programmes variés pour répondre à vos aspirations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {faculties.map((faculty, index) => (
            <motion.div
              key={faculty.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group"
            >
              <Card className="h-full overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary">
                <div className={`h-2 bg-gradient-to-r ${faculty.color}`} />
                <CardContent className="p-6">
                  <div className="mb-6 p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl inline-block text-primary">
                    {faculty.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold font-heading mb-3 text-foreground group-hover:text-primary transition-colors">
                    {faculty.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6">
                    {faculty.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-2">Programmes offerts:</h4>
                    <ul className="space-y-1">
                      {faculty.programs.map((program) => (
                        <li key={program} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                          {program}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-white transition-all"
                  >
                    <Link href={faculty.href} className="flex items-center justify-center">
                      En savoir plus
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <Button asChild size="lg" className="bg-primary hover:bg-primary-hover font-cta">
            <Link href="/programmes">Voir tous les programmes</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FacultiesPreview;
