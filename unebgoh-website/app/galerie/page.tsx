import type { Metadata } from "next";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Image as ImageIcon, Video, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Galerie - UNEBGOH",
  description: "Découvrez en images la vie sur le campus de l'UNEBGOH, nos événements et nos cérémonies.",
  keywords: ["galerie UNEBGOH", "photos campus", "événements", "cérémonies"],
};

export default function GaleriePage() {
  const graduationPhotos = [
    { src: "/images/gallery/graduation-1.png", alt: "Cérémonie de graduation UNEBGOH" },
    { src: "/images/gallery/graduation-2.png", alt: "Diplômé UNEBGOH" },
  ];

  const studentPhotos = [
    { src: "/images/gallery/students-campus-1.png", alt: "Étudiants sur le campus" },
    { src: "/images/gallery/students-campus-2.png", alt: "Groupe d'étudiants UNEBGOH" },
    { src: "/images/gallery/workshop-group.png", alt: "Atelier de formation" },
    { src: "/images/gallery/students-formal.png", alt: "Étudiants en tenue formelle" },
  ];

  const ceremonyPhotos = [
    { src: "/images/gallery/ceremony-student-1.png", alt: "Cérémonie universitaire" },
    { src: "/images/gallery/ceremony-student-2.png", alt: "Étudiant à la cérémonie" },
    { src: "/images/gallery/ceremony-student-3.png", alt: "Participant à l'événement" },
  ];

  const categories = [
    { name: "Campus", icon: ImageIcon, count: 4 },
    { name: "Graduations", icon: Calendar, count: 2 },
    { name: "Cérémonies", icon: Video, count: 3 },
    { name: "Programmes", icon: ImageIcon, count: 1 },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <ImageIcon className="h-16 w-16 text-accent mx-auto" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6">
            Notre <span className="text-accent">Galerie</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Découvrez la vie sur notre campus en images
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
            {categories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/50">
                <CardContent className="p-6 text-center">
                  <category.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-bold font-heading text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground">{category.count} photos</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Featured Content */}
          <div className="max-w-7xl mx-auto space-y-12">
            
            {/* Graduations Section */}
            <div>
              <h2 className="text-3xl font-bold font-heading text-foreground mb-6 flex items-center gap-3">
                <Calendar className="h-8 w-8 text-primary" />
                Cérémonies de <span className="text-primary">Graduation</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {graduationPhotos.map((photo, index) => (
                  <Card key={index} className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                    <CardContent className="p-0">
                      <div className="relative aspect-[3/4]">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Student Life Section */}
            <div>
              <h2 className="text-3xl font-bold font-heading text-foreground mb-6 flex items-center gap-3">
                <ImageIcon className="h-8 w-8 text-secondary" />
                Vie <span className="text-secondary">Étudiante</span>
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {studentPhotos.map((photo, index) => (
                  <Card key={index} className="group overflow-hidden border-2 hover:border-secondary/50 transition-all duration-300 hover:shadow-xl">
                    <CardContent className="p-0">
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Ceremonies Section */}
            <div>
              <h2 className="text-3xl font-bold font-heading text-foreground mb-6 flex items-center gap-3">
                <Video className="h-8 w-8 text-accent" />
                <span className="text-accent">Événements</span> & Cérémonies
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {ceremonyPhotos.map((photo, index) => (
                  <Card key={index} className="group overflow-hidden border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-xl">
                    <CardContent className="p-0">
                      <div className="relative aspect-[3/4]">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Promotional Flyer */}
            <div>
              <h2 className="text-3xl font-bold font-heading text-foreground mb-6">
                Nos <span className="text-primary">Programmes</span>
              </h2>
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold font-heading text-foreground mb-2">
                        Disciplines Offertes - Session Octobre 2025
                      </h3>
                      <p className="text-muted-foreground">
                        Découvrez nos programmes académiques et notre communauté étudiante
                      </p>
                    </div>
                    
                    <div className="relative aspect-square md:aspect-[4/5] rounded-lg overflow-hidden">
                      <Image
                        src="/images/promotional-flyer.png"
                        alt="Programmes UNEBGOH - Session Octobre 2025"
                        fill
                        className="object-contain bg-gradient-to-br from-gray-50 to-gray-100"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="bg-primary/5 rounded-lg p-4">
                        <h4 className="font-bold text-foreground mb-2">Programmes de Licence</h4>
                        <ul className="space-y-1 text-muted-foreground">
                          <li>• Faculté de Théologie</li>
                          <li>• Faculté des Sciences de l'Éducation</li>
                          <li>• Faculté des Sciences Infirmières</li>
                          <li>• Sciences Administratives</li>
                        </ul>
                      </div>
                      <div className="bg-secondary/5 rounded-lg p-4">
                        <h4 className="font-bold text-foreground mb-2">Programmes de Diplôme</h4>
                        <ul className="space-y-1 text-muted-foreground">
                          <li>• Jardinières des enfants (3 ans)</li>
                          <li>• Aide Jardinière (2 ans)</li>
                          <li>• Auxiliaire-Infirmière (2 ans)</li>
                          <li>• Pharmacologie (2 ans)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-4">
            Vous avez des photos à partager?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Si vous êtes étudiant ou alumni et que vous avez des photos d'événements 
            ou du campus, n'hésitez pas à nous les envoyer!
          </p>
          <a
            href="mailto:gosenuniversite22@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-full font-cta font-medium transition-colors"
          >
            Envoyer des photos
          </a>
        </div>
      </section>
    </>
  );
}
