import type { Metadata } from "next";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import MapEmbed from "@/components/contact/MapEmbed";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contactez-nous - UNEBGOH",
  description: "Contactez l'UNEBGOH à Gros-Morne, Haïti. Téléphone: +509 4152-6720, Email: gosenuniversite22@gmail.com",
  keywords: ["contact UNEBGOH", "Gros-Morne", "téléphone", "email", "adresse"],
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
            Contactez-<span className="text-accent">nous</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Nous sommes là pour répondre à toutes vos questions sur l'UNEBGOH et nos programmes.
          </p>
        </div>
      </section>

      {/* Quick Action Buttons */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-3xl mx-auto">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-primary-hover font-cta"
            >
              <a href="tel:+50941526720">
                <Phone className="mr-2 h-5 w-5" />
                Appeler maintenant
              </a>
            </Button>
            
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-cta"
            >
              <a href="https://wa.me/50941526720" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp
              </a>
            </Button>
            
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto font-cta"
            >
              <a href="mailto:gosenuniversite22@gmail.com?subject=Demande%20d'information%20-%20UNEBGOH">
                <Mail className="mr-2 h-5 w-5" />
                Envoyer un email
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Left Column: Contact Info */}
            <div>
              <h2 className="text-3xl font-bold font-heading text-foreground mb-6">
                Informations de Contact
              </h2>
              <ContactInfo />
            </div>

            {/* Right Column: Contact Form */}
            <div>
              <h2 className="text-3xl font-bold font-heading text-foreground mb-6">
                Envoyez-nous un Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-heading text-center text-foreground mb-8">
            Notre Localisation
          </h2>
          <div className="max-w-5xl mx-auto">
            <MapEmbed />
            <p className="text-center text-muted-foreground mt-4">
              Gros-Morne, Artibonite, Haïti
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
