import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "UNEBGOH - Université Évangélique de l'Église Baptiste Gosen d'Haïti",
    template: "%s | UNEBGOH",
  },
  description: "Former pour transformer. UNEBGOH offre des programmes de Licence, Diplôme et Maîtrise en Théologie, Sciences de l'Éducation et Sciences Infirmières à Gros-Morne, Haïti.",
  keywords: ["université haïti", "théologie", "sciences éducation", "UNEBGOH", "Gros-Morne", "formation chrétienne", "licence haïti", "maîtrise théologie"],
  authors: [{ name: "UNEBGOH" }],
  creator: "UNEBGOH",
  publisher: "UNEBGOH",
  metadataBase: new URL("https://unebgoh.edu.ht"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_HT",
    url: "https://unebgoh.edu.ht",
    title: "UNEBGOH - Former pour Transformer",
    description: "Université Évangélique de l'Église Baptiste Gosen d'Haïti. Excellence académique, valeurs chrétiennes, leadership transformationnel.",
    siteName: "UNEBGOH",
    images: [
      {
        url: "/images/Logo.png",
        width: 1200,
        height: 1200,
        alt: "UNEBGOH - Université Évangélique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UNEBGOH - Former pour Transformer",
    description: "Université Évangélique de l'Église Baptiste Gosen d'Haïti",
    images: ["/images/Logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Université Évangélique de l'Église Baptiste Gosen d'Haïti",
    "alternateName": "UNEBGOH",
    "url": "https://unebgoh.edu.ht",
    "logo": "https://unebgoh.edu.ht/images/Logo.png",
    "description": "Former pour transformer. UNEBGOH offre des programmes de Licence, Diplôme et Maîtrise en Théologie, Sciences de l'Éducation et Sciences Infirmières.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "#153, Rue Stenio Vincent, Collège Centre d'étude chrétienne",
      "addressLocality": "Gros-Morne",
      "addressRegion": "Artibonite",
      "addressCountry": "HT"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+509-4152-6720",
      "contactType": "admissions",
      "email": "gosenuniversite22@gmail.com",
      "availableLanguage": ["fr", "ht"]
    },
    "sameAs": [
      "https://facebook.com/unebgoh",
      "https://instagram.com/unebgoh",
      "https://youtube.com/@unebgoh"
    ]
  };

  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${playfairDisplay.variable} ${sourceSans.variable} ${montserrat.variable} font-sans antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
