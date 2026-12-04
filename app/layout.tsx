import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import Footer from "./component/Footer";
import { AUTHOR_NAME, SITE_URL } from "./constant";
import Navbar from "./component/Navbar";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair-display",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${AUTHOR_NAME}, autrice — romans & romances`,
    template: `%s | ${AUTHOR_NAME}`,
  },
  description:
    "Site officiel de Valérie François, autrice de romans contemporains et de comédies romantiques signées Valy Péry. Découvrez ses livres, son actualité et échangez avec elle.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: AUTHOR_NAME,
    title: `${AUTHOR_NAME}, autrice — romans & romances`,
    description:
      "Romans contemporains et comédies romantiques signées Valy Péry. Découvrez l'univers littéraire de Valérie François.",
    images: [
      {
        url: "/valerie-photo.JPEG",
        width: 1200,
        height: 1800,
        alt: `Portrait de ${AUTHOR_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${AUTHOR_NAME}, autrice — romans & romances`,
    description:
      "Romans contemporains et comédies romantiques signées Valy Péry.",
    images: ["/valerie-photo.JPEG"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body
        className={`${playfairDisplay.variable} ${lato.variable} font-sans`}
      >
        <div className="min-h-screen bg-background text-foreground flex flex-col">
          <Navbar authorName={AUTHOR_NAME} />
          <main className="flex-grow">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
              {children}
            </div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
