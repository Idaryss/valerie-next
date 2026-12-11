import React from "react";
import Link from "next/link";
import { AUTHOR_BIO, AUTHOR_NAME, SITE_URL } from "./constant";
import { getAllBooks } from "./content";
import LatestBook from "./component/LatestBook";

const Home = async () => {
  const allBooks = await getAllBooks();
  const latestBook = allBooks[allBooks.length - 1];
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
      ...allBooks.map((book) => ({
        "@type": "Book",
        name: book.title,
        author: { "@id": `${SITE_URL}/#author` },
        url: `${SITE_URL}${
          book.categorie === "roman" ? "/novels" : "/new-romance"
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
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
          <div className="w-full max-w-xs md:max-w-none md:w-1/3 flex-shrink-0">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -top-3 -left-3 w-full h-full rounded-lg border-2 border-accent/60"
              />
              <img
                src="/valerie-photo.JPEG"
                alt={`Portrait de ${AUTHOR_NAME}`}
                className="relative rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </div>
          </div>
          <div className="md:w-2/3 w-full">
            <p className="uppercase tracking-[0.25em] text-accent text-sm font-semibold mb-3">
              Romans · New Romance
            </p>
            <h1 className="text-3xl md:text-5xl font-bold font-serif text-gray-900 mb-6 leading-tight">
              Bienvenue dans l’univers d’écriture de {AUTHOR_NAME}.
            </h1>
            <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
              <p>{bioSummary}</p>
            </div>

            <Link
              href="/author"
              className="inline-block mt-4 font-semibold text-accent hover:text-accent-dark transition-colors duration-300 group"
            >
              En savoir plus{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/novels"
                className="btn-primary text-center px-8 py-3"
              >
                Découvrir ses Romans
              </Link>
              <Link
                href="/new-romance"
                className="btn-secondary text-center px-8 py-3"
              >
                Découvrir ses Romances
              </Link>
            </div>
          </div>
        </div>

        {/* Latest Book Section */}
        {latestBook && (
          <LatestBook
            book={latestBook}
            categoryPath={
              latestBook.categorie === "roman" ? "/novels" : "/new-romance"
            }
          />
        )}
      </div>
    </>
  );
};

export default Home;
