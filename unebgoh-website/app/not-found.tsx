import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Search, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary/90 to-secondary px-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold font-heading text-white/20 mb-4">404</h1>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">
            Page Non Trouvée
          </h2>
          <p className="text-xl text-white/80 max-w-md mx-auto mb-8">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent-hover text-accent-foreground font-cta"
          >
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Retour à l'accueil
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm font-cta"
          >
            <Link href="/programmes">
              <Search className="mr-2 h-5 w-5" />
              Voir les programmes
            </Link>
          </Button>
        </div>

        <div className="mt-12">
          <p className="text-white/60 text-sm mb-4">Pages populaires:</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/admissions" className="text-white/80 hover:text-white text-sm underline">
              Admissions
            </Link>
            <Link href="/a-propos" className="text-white/80 hover:text-white text-sm underline">
              À Propos
            </Link>
            <Link href="/contact" className="text-white/80 hover:text-white text-sm underline">
              Contact
            </Link>
            <Link href="/galerie" className="text-white/80 hover:text-white text-sm underline">
              Galerie
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
