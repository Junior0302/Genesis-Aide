import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aide.genesisconnectstudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Genesis Connect | La Premiere Pierre",
    template: "%s | Genesis Connect Aide",
  },
  description:
    "Programme d'aide aux entrepreneurs francais pour poser les premieres fondations digitales d'un projet, avec accompagnement, conseils et outils concrets.",
  keywords: [
    "Genesis Connect aide",
    "aide entrepreneurs",
    "accompagnement entrepreneurial",
    "creation site internet",
    "SEO local",
    "auto-entrepreneur",
    "programme aide entreprise",
  ],
  openGraph: {
    type: "website",
    siteName: "Genesis Connect • La Premiere Pierre",
    url: siteUrl,
    title: "Genesis Connect | La Premiere Pierre",
    description:
      "Une initiative francaise pour aider les entrepreneurs a construire leurs premieres fondations digitales avec serieux, humanite et vision.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Genesis Connect | La Premiere Pierre",
    description:
      "Un programme d'aide pour les entrepreneurs qui ont besoin d'un premier cadre digital, d'outils concrets et d'un accompagnement humain.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
