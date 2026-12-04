import React from "react";
import type { Book } from "@/types";

const BookCard: React.FC<{ book: Book; onCardClick: (book: Book) => void }> = ({
  book,
  onCardClick,
}) => (
  <div
    className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group cursor-pointer h-full flex flex-col"
    onClick={() => onCardClick(book)}
    onKeyDown={(e) => e.key === "Enter" && onCardClick(book)}
    role="button"
    tabIndex={0}
    aria-label={`Voir les détails pour ${book.title}`}
  >
    <div className="relative flex items-center justify-center h-72 bg-stone-100 overflow-hidden">
      <img
        src={book.coverImageUrl}
        alt={`Couverture de ${book.title}`}
        className="max-h-5/6 max-w-full object-contain shadow-md transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-accent/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
        <span className="text-white text-lg font-semibold text-center pb-4">
          Lire le résumé
        </span>
      </div>
    </div>
    <div className="p-6 flex flex-col items-center text-center flex-grow">
      <h3 className="text-xl font-bold text-gray-900 font-serif leading-snug">
        {book.title}
      </h3>
      {book.series && <p className="mt-1 text-sm text-gray-500">{book.series}</p>}
      <span className="mt-3 text-accent text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Découvrir &rarr;
      </span>
    </div>
  </div>
);

export default BookCard;
