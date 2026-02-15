"use client";

import { motion } from "framer-motion";
import { FileText, Download, BookOpen, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Projet de Formation en Pédagogie Curative",
    description:
      "Formation des enseignants des communes de Gros-Mornes et Gonaïves en pédagogie curative, didactique et non-violence scolaire. 120 enseignants, 40 directeurs, ~3000 enfants bénéficiaires.",
    file: "/documents/pedagogie-curative-formation.pdf",
    fileType: "PDF",
    icon: BookOpen,
    highlights: [
      "Pédagogie curative et didactique",
      "Non-violence scolaire",
      "Prévention du décrochage",
    ],
  },
  {
    title: "Projet GOSEN",
    description:
      "Initiatives et projets de l'Institution Mixte Aigle Blanc GOSEN d'Haïti (IMABGOH), partenaire de l'UNEBGOH dans l'éducation et la formation communautaire.",
    file: "/documents/projet-gosen.docx",
    fileType: "DOCX",
    icon: Users,
    highlights: [
      "Initiatives communautaires",
      "Formation continue",
      "Réseau GOSEN",
    ],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projets" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground mb-4">
            Projets & <span className="text-primary">Initiatives</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez nos projets de formation et initiatives communautaires en
            partenariat avec l&apos;IMABGOH. Téléchargez les documents pour en
            savoir plus.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/30 overflow-hidden group">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <project.icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {project.fileType}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold font-heading text-foreground mb-3">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        {project.description}
                      </p>
                      <ul className="flex flex-wrap gap-2 mb-4">
                        {project.highlights.map((h) => (
                          <li
                            key={h}
                            className="text-xs px-2 py-1 bg-primary/5 rounded-md text-primary font-medium"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                      <Button
                        asChild
                        className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-primary-foreground font-cta"
                      >
                        <a
                          href={project.file}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2"
                        >
                          <Download className="h-4 w-4" />
                          Télécharger le document
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          Ces projets sont menés par l&apos;Institution Mixte Aigle Blanc GOSEN
          d&apos;Haïti (IMABGOH), partenaire de l&apos;UNEBGOH.
        </motion.p>
      </div>
    </section>
  );
};

export default ProjectsSection;
