import React from "react";
import Link from "next/link";
import {
  ALL_BOOKS_DATA,
  AUTHOR_BIO,
  AUTHOR_NAME,
  NOVELS_DATA,
  SITE_URL,
} from "./constant";
import LatestBook from "./component/LatestBook";

const Home = () => {
  const bioSummary = AUTHOR_BIO.split("\n").filter((p) => p)[0];

  // Données structurées JSON-LD pour les moteurs de recherche (Person + Books)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#author`,
        name: AUTHOR_NAME,
        url: SITE_URL,
        jobTitle: "Autrice",
        description:
          "Autrice de romans contemporains et de comédies romantiques signées Valy Péry.",
      },
      ...ALL_BOOKS_DATA.map((book) => ({
        "@type": "Book",
        name: book.title,
        author: { "@id": `${SITE_URL}/#author` },
        url: `${SITE_URL}${
          NOVELS_DATA.some((b) => b.id === book.id) ? "/novels" : "/new-romance"
        }`,
        image: `${SITE_URL}${book.coverImageUrl}`,
        description: book.summary,
        inLanguage: "fr",
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="space-y-16 md:space-y-24">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="md:w-1/3 w-full flex-shrink-0">
            <img
              src="/valerie-photo.JPEG"
              alt={`Portrait de ${AUTHOR_NAME}`}
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
          </div>
          <div className="md:w-2/3 w-full">
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-gray-900 mb-6">
              Bienvenue dans l’univers d’écriture de {AUTHOR_NAME}.
            </h1>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>{bioSummary}</p>
            </div>

            <Link
              href="/author"
              className="inline-block mt-4 font-semibold text-gray-800 hover:text-gray-900 transition-colors duration-300 group"
            >
              En savoir plus{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/novels"
                className="text-center px-8 py-3 bg-gray-900 text-white font-semibold rounded-lg shadow-md hover:bg-gray-700 transform hover:scale-105 transition-all duration-300"
              >
                Découvrir ses Romans
              </Link>
              <Link
                href="/new-romance"
                className="text-center px-8 py-3 border-2 border-gray-800 text-gray-800 font-semibold rounded-lg hover:bg-gray-800 hover:text-white transition-colors duration-300"
              >
                Découvrir ses Romances
              </Link>
            </div>
          </div>
        </div>

        {/* Latest Book Section */}
        <LatestBook />
      </div>
    </>
  );
};

export default Home;
