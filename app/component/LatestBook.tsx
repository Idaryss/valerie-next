"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Book } from "@/types";
import { ALL_BOOKS_DATA, NOVELS_DATA } from "../constant";
import BookModal from "./BookModal";

const truncateSummary = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) {
    return text;
  }
  const lastSpace = text.lastIndexOf(" ", maxLength);
  return text.substring(0, lastSpace > 0 ? lastSpace : maxLength) + "...";
};

const LatestBook: React.FC = () => {
  const latestBook = ALL_BOOKS_DATA[ALL_BOOKS_DATA.length - 1];
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const latestBookCategoryPath = NOVELS_DATA.some((b) => b.id === latestBook.id)
    ? "/novels"
    : "/new-romance";

  return (
    <>
      <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg border-t-4 border-accent">
        <div className="flex items-center gap-3 mb-8">
          <span className="h-px flex-1 bg-stone-200" />
          <h2 className="text-3xl font-bold text-center font-serif">
            Dernière sortie
          </h2>
          <span className="h-px flex-1 bg-stone-200" />
        </div>
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="w-full max-w-[220px] md:max-w-none md:w-1/4 flex-shrink-0">
            <img
              src={latestBook.coverImageUrl}
              alt={`Couverture de ${latestBook.title}`}
              className="rounded-lg shadow-2xl w-full mx-auto transform hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="md:w-3/4 text-center md:text-left">
            <span className="inline-block bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
              roman
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 font-serif">
              {latestBook.title}
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              {truncateSummary(latestBook.summary, 280)}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={() => setSelectedBook(latestBook)}
                className="px-6 py-2.5 bg-accent text-white font-semibold rounded-lg shadow-md hover:bg-accent-dark transition-colors duration-300"
              >
                Lire le résumé
              </button>
              <Link
                href={latestBookCategoryPath}
                className="text-center px-6 py-2.5 border-2 border-gray-800 text-gray-800 font-semibold rounded-lg hover:bg-gray-800 hover:text-white transition-colors duration-300"
              >
                Voir les livres de cette collection
              </Link>
            </div>
          </div>
        </div>
      </div>
      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </>
  );
};

export default LatestBook;
