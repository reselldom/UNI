import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Newspaper, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Actualités - UNEBGOH",
  description: "Restez informés des dernières nouvelles, événements et annonces de l'UNEBGOH.",
  keywords: ["actualités UNEBGOH", "nouvelles", "événements", "annonces"],
};

export default function ActualitesPage() {
  const featuredNews = [
    {
      title: "Inscriptions Ouvertes - Session Octobre 2025",
      date: "28 juillet 2025",
      category: "Admissions",
      excerpt: "L'UNEBGOH est heureuse d'annoncer l'ouverture des inscriptions pour la session d'octobre 2025. 100 demi-bourses disponibles pour les premiers inscrits!",
      image: "📚",
    },
    {
      title: "Obtention du Certificat d'Immatriculation",
      date: "28 juillet 2025",
      category: "Officiel",
      excerpt: "L'UNEBGOH a obtenu son certificat d'immatriculation au Registre du Commerce, marquant une étape importante dans son développement.",
      image: "🎓",
    },
    {
      title: "Nouveau Programme en Sciences Infirmières",
      date: "15 juin 2025",
      category: "Programmes",
      excerpt: "Découvrez notre nouveau programme de Licence en Sciences Infirmières, conçu pour former les professionnels de santé de demain.",
      image: "⚕️",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <Newspaper className="h-16 w-16 text-accent mx-auto" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
            Nos <span className="text-accent">Actualités</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Restez informés de toutes les nouvelles de l'UNEBGOH
          </p>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Dernières <span className="text-primary">Nouvelles</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {featuredNews.map((news, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-2 hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="text-6xl mb-4 text-center">{news.image}</div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {news.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {news.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-heading text-foreground mb-3">
                    {news.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {news.excerpt}
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary hover:text-primary-hover">
                    Lire la suite
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="max-w-3xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
              <CardContent className="p-8 text-center">
                <Newspaper className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold font-heading text-foreground mb-3">
                  Restez Informés
                </h3>
                <p className="text-muted-foreground mb-6">
                  Inscrivez-vous à notre newsletter pour recevoir les dernières actualités 
                  et événements de l'UNEBGOH directement dans votre boîte mail.
                </p>
                <Button asChild size="lg" className="bg-primary hover:bg-primary-hover font-cta">
                  <Link href="/contact#newsletter">S'abonner à la newsletter</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold font-heading text-foreground mb-4">
              Plus de Contenu Bientôt
            </h2>
            <p className="text-muted-foreground mb-6">
              Nous travaillons à mettre en place un système de gestion de contenu complet 
              pour vous offrir des actualités, des articles et des mises à jour régulières 
              sur la vie universitaire à l'UNEBGOH.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>À venir:</p>
              <ul className="space-y-1">
                <li>• Blog avec articles et témoignages</li>
                <li>• Calendrier d'événements</li>
                <li>• Annonces officielles</li>
                <li>• Reportages photo</li>
                <li>• Interviews d'étudiants et professeurs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
