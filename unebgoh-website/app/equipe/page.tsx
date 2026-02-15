import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Notre Équipe - UNEBGOH",
  description: "Découvrez l'équipe dirigeante de l'UNEBGOH dirigée par le Dr. Blanc Jean-Deny, Recteur et Président Fondateur.",
  keywords: ["équipe UNEBGOH", "direction", "recteur", "professeurs"],
};

export default function EquipePage() {
  const leadership = [
    {
      name: "Dr. Blanc Jean-Deny",
      title: "Recteur / Président Fondateur",
      qualifications: [
        "Ph.D. en Théologie",
        "Mastérant en Sciences de l'Éducation (UFCH)",
        "Étudiant en Sciences Juridiques (EDSEG)",
      ],
    },
    {
      name: "Dr. Nelson Sylvain",
      title: "Vice-Recteur",
      qualifications: [
        "Master en Théologie et en Éducation",
      ],
    },
    {
      name: "M. Greef Bouloge Pétion",
      title: "Vice-Recteur chargé de la Recherche",
      qualifications: [
        "Sociologue, Anthropologue, Avocat",
        "Master 2 en Philosophie",
      ],
    },
    {
      name: "Dr. Bertrand Norvilus",
      title: "Doyen aux Affaires Académiques",
      qualifications: ["Doctorat (Ph.D.)"],
    },
    {
      name: "M. Johnkelly Stevenson",
      title: "Vice-Doyen aux Affaires Académiques",
      qualifications: [],
    },
    {
      name: "Pasteur Charles Josaquy",
      title: "Secrétaire Général",
      qualifications: [],
    },
    {
      name: "M. Sinor Yvenson",
      title: "Vice-Secrétaire",
      qualifications: [],
    },
    {
      name: "M. Welgens Fleurier",
      title: "Directeur aux Affaires Académiques",
      qualifications: [],
    },
    {
      name: "M. Innocent Dérysse",
      title: "Registraire",
      qualifications: [],
    },
  ];

  const viceDirectors = [
    { name: "M. Alexis Saint Jules", title: "Vice-Directeur / Logisticien" },
    { name: "M. Abdias Du Rosier", title: "Vice-Directeur / Logisticien" },
    { name: "M. Robert Michelet Jean Baptiste", title: "Vice-Directeur / Logisticien" },
    { name: "M. François Gérald", title: "Vice-Directeur de Service" },
  ];

  const supporters = [
    "Pasteur Marcène Marc",
    "Pasteur Dunofin Eliezer",
    "Pasteur Mac-hinson Servius",
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
            Notre Équipe de <span className="text-accent">Direction</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Des leaders dévoués à votre réussite
          </p>
        </div>
      </section>

      {/* Conseil de Direction */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Conseil de <span className="text-primary">Direction</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {leadership.map((member, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-2 hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4 mx-auto">
                      {member.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold font-heading text-foreground text-center mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary text-center font-medium mb-3">
                    {member.title}
                  </p>
                  {member.qualifications.length > 0 && (
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {member.qualifications.map((qual, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{qual}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vice-Directeurs */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Vice-Directeurs de <span className="text-primary">Service</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {viceDirectors.map((member, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center text-white font-bold text-xl mb-3 mx-auto">
                    {member.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Membres Supporteurs */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Membres <span className="text-primary">Supporteurs</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {supporters.map((name, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center min-w-[200px]">
                  <Users className="h-8 w-8 text-accent mx-auto mb-3" />
                  <h3 className="font-bold text-foreground">{name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
