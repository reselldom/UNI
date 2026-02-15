import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Youtube, MessageCircle, Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: About */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Image
                src="/images/Logo.png"
                alt="UNEBGOH Logo"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <span className="font-heading text-xl font-bold text-white">UNEBGOH</span>
            </Link>
            <p className="text-sm mb-4 italic text-gray-400">
              "Former pour transformer"
            </p>
            <p className="text-sm mb-4">
              Université Évangélique de l'Église Baptiste Gosen d'Haïti
            </p>
            <div className="flex space-x-3">
              {/* TODO: Update with real Facebook URL */}
              <a
                href="https://facebook.com/unebgoh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              {/* TODO: Update with real Instagram URL */}
              <a
                href="https://instagram.com/unebgoh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              {/* TODO: Update with real YouTube URL */}
              <a
                href="https://youtube.com/@unebgoh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/50941526720"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-heading">
              Liens Rapides
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/programmes" className="hover:text-white transition-colors">
                  Programmes
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-white transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/admissions#bourses" className="hover:text-white transition-colors">
                  Bourses
                </Link>
              </li>
              <li>
                <Link href="/admissions#calendrier" className="hover:text-white transition-colors">
                  Calendrier Académique
                </Link>
              </li>
              <li>
                <Link href="/equipe" className="hover:text-white transition-colors">
                  Notre Équipe
                </Link>
              </li>
              <li>
                <Link href="/diplomes" className="hover:text-white transition-colors">
                  Diplômés
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-heading">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>
                  #153, Rue Stenio Vincent<br />
                  Gros-Morne, Artibonite, Haïti
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+50941526720" className="hover:text-white transition-colors">
                    +509 4152-6720
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a
                  href="mailto:gosenuniversite22@gmail.com?subject=Demande%20d'information%20-%20UNEBGOH"
                  className="hover:text-white transition-colors"
                >
                  gosenuniversite22@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Clock className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Lundi - Vendredi: 8h00 - 17h00</p>
                  <p>Samedi: 8h00 - 12h00</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-heading">
              Newsletter
            </h3>
            <p className="text-sm mb-4">
              Recevez nos actualités et événements directement dans votre boîte mail.
            </p>
            <form className="space-y-2">
              <Input
                type="email"
                placeholder="Votre email"
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white font-cta"
              >
                S'abonner
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center md:flex md:justify-between md:items-center">
          <p>
            &copy; {new Date().getFullYear()} UNEBGOH - Tous droits réservés
          </p>
          <div className="mt-4 md:mt-0 space-x-4">
            <Link href="/mentions-legales" className="hover:text-white transition-colors">
              Mentions Légales
            </Link>
            <span>|</span>
            <Link href="/confidentialite" className="hover:text-white transition-colors">
              Politique de Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
