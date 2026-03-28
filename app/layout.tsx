import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./styles/globals.css";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Banner from "./components/layout/Banner";
import { DarkModeProvider } from "./components/layout/DarkModeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Entreprise de terrassement dans les alpes-maritime – TP Terrassement Pro",
    template: "%s | TP Terrassement Pro",
  },
  description:
    "Entreprise de terrassement dans les alpes-maritime : VRD, assainissement, fondations, piscines, déblai-remblai et nivellement. Devis gratuit, intervention rapide.",
  keywords: [
    "terrassement",
    "travaux publics",
    "VRD",
    "assainissement",
    "terrassier",
    "terrassement Nice",
    "terrassement séranon",
    "terrassement Grasse",
  ],
  metadataBase: new URL("https://bertrand-solution-terrassement.vercel.app/"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Entreprise de terrassement dans les alpes-maritime – TP Terrassement Pro",
    description:
      "Spécialiste du terrassement, VRD, fondations, piscines et travaux publics dans les alpes-maritime.",
    url: "https://bertrand-solution-terrassement.vercel.app/",
    siteName: "TP Terrassement Pro",
    images: [
      {
        url: "/images/og-terrassement.jpg",
        width: 1200,
        height: 630,
        alt: "Entreprise de terrassement dans les alpes-maritime",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Entreprise de Terrassement & Travaux Publics - TP Terrassement Pro",
    description:
      "TP Terrassement Pro Alpes maritime, spécialiste du terrassement, VRD, assainissement, nivellement et travaux publics pour professionnels et particuliers.",
    site: "@tpterrassementpro",
    images: ["/images/og-terrassement.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const bgGradient = "bg-gradient-to-r from-gray-400 to-gray-700";
  return (
    <html lang="fr">
      <head>
        {/*
          Balise <head> :
          - On place ici les balises meta, liens vers polices, scripts globaux, SEO, etc.
        */}
        {/*
          Script JSON-LD (données structurées Schema.org pour le SEO local)
          - Permet aux moteurs de recherche de mieux comprendre le site (type d'entreprise, coordonnées, horaires, etc.)
          - À personnaliser avec tes vraies infos (adresse, téléphone, réseaux sociaux, etc.)
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://bertrand-solution-terrassement.vercel.app/#business",
              name: "TP Terrassement Pro",
              url: "https://bertrand-solution-terrassement.vercel.app/",
              logo: "https://bertrand-solution-terrassement.vercel.app/images/logo.png",
              image: [
                "https://bertrand-solution-terrassement.vercel.app/images/og-terrassement.jpg",
              ],
              telephone: "+33XXXXXXXXX",
              priceRange: "€€",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Adresse réelle",
                addressLocality: "Saint-Raphaël",
                postalCode: "83700",
                addressCountry: "FR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 43.424,
                longitude: 6.769,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                  ],
                  opens: "08:00",
                  closes: "18:00",
                },
              ],
              areaServed: {
                "@type": "AdministrativeArea",
                name: "Alpes-Maritimes, Var",
              },
              sameAs: [
                "https://www.facebook.com/xxxx",
                "https://www.instagram.com/xxxx",
              ],
            }),
          }}
        />
        {/*
          Google Analytics (balise de chargement du script GA4)
          - Remplace G-XXXXXXXXXX par ton vrai identifiant Google Analytics
          - Ce script charge la librairie Google Analytics de manière asynchrone
        */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
        ></script>
        {/*
          Google Analytics (initialisation du tracking)
          - Ce script configure le suivi Google Analytics sur toutes les pages
          - À personnaliser aussi avec ton identifiant GA4
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX');
    `,
          }}
        />
        {/*
          Tu peux ajouter ici d'autres balises <meta>, <link> (favicon, polices, etc.) ou scripts nécessaires au SEO ou au tracking.
        */}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased ${bgGradient}  text-white`}
      >
        <DarkModeProvider>
          <Header />
          <Banner />
          <main id="main-content" className="">
            {children}
          </main>
          <Footer />
        </DarkModeProvider>
      </body>
    </html>
  );
}
