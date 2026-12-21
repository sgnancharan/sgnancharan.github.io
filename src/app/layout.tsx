import type { Metadata, Viewport } from "next";
import {
  Archivo_Black,
  Caveat,
  IBM_Plex_Mono,
  Instrument_Sans,
  Instrument_Serif,
  Silkscreen,
} from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pixel",
  display: "swap",
});

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sgnancharan.github.io/";
const SITE_URL = rawSiteUrl.endsWith("/") ? rawSiteUrl : `${rawSiteUrl}/`;
const SITE_TITLE = "S. Gnan Charan | Portfolio";
const SITE_DESCRIPTION =
  "Portfolio of S. Gnan Charan, a developer exploring artificial intelligence, embedded systems, networking, Linux infrastructure and software engineering.";

export const viewport: Viewport = {
  themeColor: "#F7F4EC",
  colorScheme: "light",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: "S. Gnan Charan", url: "https://github.com/sgnancharan" }],
  alternates: {
    canonical: "https://sgnancharan.github.io/",
  },
  manifest: "./site.webmanifest",
  icons: {
    icon: [
      { url: "./favicon.svg", type: "image/svg+xml" },
      { url: "./favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "./favicon-16.png", type: "image/png", sizes: "16x16" },
      { url: "./favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "./apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "profile",
    siteName: "S. Gnan Charan",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    locale: "en_IN",
    images: [
      {
        url: "./og-image.png",
        width: 1200,
        height: 630,
        alt: "S. Gnan Charan — Editorial Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["./og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "S. Gnan Charan",
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#page`,
      url: SITE_URL,
      name: SITE_TITLE,
      isPartOf: { "@id": `${SITE_URL}#website` },
      mainEntity: { "@id": `${SITE_URL}#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "S. Gnan Charan",
      alternateName: ["Gnan Charan", "sgnancharan"],
      url: SITE_URL,
      image: `${SITE_URL}assets/profile.webp`,
      description:
        "AI & ML student at NIAT / NSRIT in Visakhapatnam, India. Works on local models, backend systems, hardware tinkering, and Debian homelab infrastructure.",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "NIAT / NSRIT",
      },
      homeLocation: {
        "@type": "Place",
        name: "Visakhapatnam, India",
      },
      sameAs: [
        "https://github.com/sgnancharan",
        "https://www.linkedin.com/in/s-gnan-charan-994a1b349/",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${instrumentSans.variable} ${instrumentSerif.variable} ${caveat.variable} ${plexMono.variable} ${silkscreen.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
