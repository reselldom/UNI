"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Target } from "lucide-react";

const VisionMission = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-foreground mb-4">
            Notre <span className="text-primary">Vision</span> & <span className="text-secondary">Mission</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="h-full border-2 border-primary/20 hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Eye className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-primary">VISION</h3>
                </div>
                <p className="text-lg text-foreground leading-relaxed italic">
                  "L'UNEBGOH est une institution ouverte sur le monde, animée d'une culture de l'exigence, 
                  contribuant au développement de la société par la formation de personnes compétentes, 
                  responsables et promotrices de changement."
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="h-full border-2 border-secondary/20 hover:border-secondary/50 transition-colors">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <Target className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-secondary">MISSION</h3>
                </div>
                <p className="text-lg text-foreground leading-relaxed italic">
                  "Former pour transformer la société haïtienne à travers l'éducation, la technique et la science, 
                  avec les valeurs chrétiennes comme fondement."
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
