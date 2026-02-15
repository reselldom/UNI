import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, FileCheck, DollarSign, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "Admissions - UNEBGOH",
  description: "Informations sur les admissions, frais de scolarité et bourses disponibles à l'UNEBGOH. Inscrivez-vous pour la session Octobre 2025.",
  keywords: ["admissions UNEBGOH", "inscription", "bourses", "frais scolarité", "calendrier académique"],
};

export default function AdmissionsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
            Rejoignez l'<span className="text-accent">Excellence</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Inscriptions ouvertes - Session Octobre 2025
          </p>
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-bold font-cta shadow-lg">
            <GraduationCap className="h-5 w-5" />
            100 Demi-bourses aux premiers inscrits!
          </div>
        </div>
      </section>

      {/* Frais et Bourses */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Frais et <span className="text-primary">Bourses</span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className="mb-8 border-2 border-accent/20">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <p className="text-lg font-semibold text-foreground mb-2">
                    FRAIS D'INSCRIPTION: 1,500 Gourdes
                  </p>
                  <p className="text-muted-foreground">(Badge inclus)</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2">
                        <th className="text-left py-3 px-4 font-bold">Programme</th>
                        <th className="text-right py-3 px-4 font-bold">Prix Normal</th>
                        <th className="text-right py-3 px-4 font-bold">Versements</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-3 px-4">Théologie / Sciences Éducation</td>
                        <td className="text-right py-3 px-4">60,000 Gdes</td>
                        <td className="text-right py-3 px-4">3 versements</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4">Sciences Infirmières</td>
                        <td className="text-right py-3 px-4">65,000 Gdes</td>
                        <td className="text-right py-3 px-4">4 versements</td>
                      </tr>
                      <tr className="border-b bg-green-50">
                        <td className="py-3 px-4 font-bold">DEMI-BOURSIERS</td>
                        <td className="text-right py-3 px-4 font-bold text-green-700">30,000 Gdes</td>
                        <td className="text-right py-3 px-4">3 versements</td>
                      </tr>
                      <tr className="bg-primary/5">
                        <td className="py-3 px-4 font-bold">BOURSIERS COMPLETS</td>
                        <td className="text-right py-3 px-4 font-bold text-primary">19,000 Gdes</td>
                        <td className="text-right py-3 px-4">4 versements</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                  <p>* Tous les prix incluent les frais d'examen</p>
                  <p>* Paiement via Natcash fortement recommandé</p>
                </div>
              </CardContent>
            </Card>

            {/* Calendrier Académique */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="h-8 w-8 text-primary" />
                    <h3 className="text-xl font-bold font-heading">Test d'Évaluation</h3>
                  </div>
                  <p className="text-2xl font-bold text-primary mb-2">Samedi 25 octobre 2025</p>
                  <p className="text-muted-foreground mb-3">8h00 - 12h00</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Communication française</li>
                    <li>• Connaissance générale</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="h-8 w-8 text-secondary" />
                    <h3 className="text-xl font-bold font-heading">Début des Cours</h3>
                  </div>
                  <p className="text-2xl font-bold text-secondary mb-2">Vendredi 6 novembre 2025</p>
                  <p className="text-muted-foreground">Facultés de Théologie et Sciences de l'Éducation</p>
                </CardContent>
              </Card>
            </div>

            {/* CTA */}
            <div className="text-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary-hover font-cta text-lg px-8">
                <Link href="/contact">Contactez-nous pour postuler</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
