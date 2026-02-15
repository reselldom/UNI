"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Lightbulb, Brain, TrendingUp, Sparkles } from "lucide-react";

const ValuesSection = () => {
  const values = [
    {
      icon: <Users className="h-10 w-10" />,
      title: "Respect de la diversité",
      description: "Nous valorisons et célébrons la diversité des origines, des perspectives et des talents de notre communauté universitaire.",
    },
    {
      icon: <Lightbulb className="h-10 w-10" />,
      title: "Approche humaniste et éthique",
      description: "Notre enseignement est centré sur l'humain et guidé par des principes éthiques forts enracinés dans les valeurs chrétiennes.",
    },
    {
      icon: <Brain className="h-10 w-10" />,
      title: "Développement de la pensée critique",
      description: "Nous encourageons nos étudiants à penser de manière critique, analytique et indépendante pour devenir des leaders éclairés.",
    },
    {
      icon: <TrendingUp className="h-10 w-10" />,
      title: "Engagement et leadership",
      description: "Nous formons des leaders engagés qui s'impliquent activement dans la transformation positive de leur communauté.",
    },
    {
      icon: <Sparkles className="h-10 w-10" />,
      title: "Promotion de l'excellence et l'innovation",
      description: "Nous visons l'excellence académique et encourageons l'innovation dans tous les aspects de notre enseignement et recherche.",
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
            Nos <span className="text-primary">Valeurs</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Les principes fondamentaux qui guident notre action éducative et notre engagement envers nos étudiants.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {values.slice(0, 3).map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="mb-4 p-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg inline-block text-primary">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-3 text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-6">
          {values.slice(3).map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="mb-4 p-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg inline-block text-primary">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold font-heading mb-3 text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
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

export default ValuesSection;
