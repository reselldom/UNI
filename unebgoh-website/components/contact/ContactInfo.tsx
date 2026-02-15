import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactInfo = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-2">Adresses</h3>
              <p className="text-muted-foreground mb-2">
                #153, Rue Stenio Vincent<br />
                Collège Centre d'étude chrétienne<br />
                Gros-Morne, Artibonite, Haïti
              </p>
              <p className="text-muted-foreground">
                Pont du Mez<br />
                Ancien Local de Parole et Action<br />
                Gros-Morne, Artibonite, Haïti
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-2">Téléphones</h3>
              <div className="space-y-1 text-muted-foreground">
                <a href="tel:+50941526720" className="block hover:text-primary transition-colors">
                  +509 4152-6720
                </a>
                <a href="tel:+50947573527" className="block hover:text-primary transition-colors">
                  +509 4757-3527
                </a>
                <a href="tel:+50933211055" className="block hover:text-primary transition-colors">
                  +509 3321-1055
                </a>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-2">Email</h3>
              <a
                href="mailto:gosenuniversite22@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                gosenuniversite22@gmail.com
              </a>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-2">Heures d'ouverture</h3>
              <div className="text-muted-foreground space-y-1">
                <p>Lundi - Vendredi: 8h00 - 17h00</p>
                <p>Samedi: 8h00 - 12h00</p>
                <p className="text-sm">Dimanche: Fermé</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactInfo;
