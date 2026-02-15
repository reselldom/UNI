import type { Metadata } from "next";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Award, Search, FileCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Nos Diplômés - UNEBGOH",
  description: "Archives des diplômés de l'UNEBGOH. Célébrons l'excellence et la réussite de nos étudiants.",
  keywords: ["diplômés UNEBGOH", "graduation", "archives", "vérification diplôme"],
};

export default function DiplomesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <Award className="h-16 w-16 text-accent mx-auto" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
            Nos <span className="text-accent">Diplômés</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Célébrons l'excellence et la réussite de nos étudiants
          </p>
        </div>
      </section>

      {/* Vérification de Diplôme */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Card className="border-2 border-primary/20">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <FileCheck className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-2">
                    Vérification de Diplôme
                  </h2>
                  <p className="text-muted-foreground">
                    Vérifiez l'authenticité d'un diplôme UNEBGOH
                  </p>
                </div>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Numéro de diplôme
                    </label>
                    <Input placeholder="Ex: UNEBGOH-2024-001" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Nom du diplômé
                    </label>
                    <Input placeholder="Nom complet" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Année de graduation
                    </label>
                    <Input type="number" placeholder="2024" />
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary-hover font-cta" size="lg">
                    <Search className="mr-2 h-5 w-5" />
                    Vérifier
                  </Button>
                </form>

                <div className="mt-6 p-4 bg-muted/30 rounded-lg text-sm text-muted-foreground text-center">
                  Pour toute question, contactez-nous au +509 4152-6720
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <p className="text-muted-foreground">Diplômés</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-secondary mb-2">3</div>
                <p className="text-muted-foreground">Facultés</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-bold text-accent mb-2">95%</div>
                <p className="text-muted-foreground">Taux d'emploi</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Graduation Photos */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Cérémonies de <span className="text-primary">Graduation</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Moments mémorables de nos cérémonies de remise de diplômes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-0">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/images/gallery/graduation-1.png"
                    alt="Cérémonie de graduation UNEBGOH"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5">
                  <p className="text-sm font-semibold text-foreground">Cérémonie de Graduation</p>
                  <p className="text-xs text-muted-foreground">Diplômés UNEBGOH</p>
                </div>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-0">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/images/gallery/graduation-2.png"
                    alt="Diplômé UNEBGOH"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5">
                  <p className="text-sm font-semibold text-foreground">Fier Diplômé</p>
                  <p className="text-xs text-muted-foreground">Excellence Académique</p>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 lg:col-span-1 overflow-hidden border-2 border-accent/30 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10">
              <CardContent className="p-8 flex flex-col items-center justify-center h-full text-center">
                <Award className="h-16 w-16 text-primary mb-4" />
                <h3 className="text-xl font-bold font-heading text-foreground mb-2">
                  Rejoignez-nous
                </h3>
                <p className="text-muted-foreground mb-4">
                  Votre photo pourrait être ici lors de la prochaine cérémonie !
                </p>
                <Button asChild className="bg-primary hover:bg-primary-hover font-cta">
                  <a href="/admissions">Postuler Maintenant</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Archives Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Archives des <span className="text-primary">Diplômes</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Le système de gestion des archives est en cours de développement. 
              Pour consulter les archives ou obtenir une copie de votre diplôme, 
              veuillez nous contacter directement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary-hover font-cta">
                <a href="tel:+50941526720">Appeler</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-cta">
                <a href="https://wa.me/50941526720" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
