"use client";

import React, { useState } from "react";
import type { Book } from "@/types";
import BookCard from "./BookCard";
import BookModal from "./BookModal";

const BookGrid: React.FC<{ books: Book[] }> = ({ books }) => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <>
      {/* Grille centrée : reste élégante même avec 1 ou 2 livres */}
      <div className="flex flex-wrap justify-center gap-8">
        {books.map((book) => (
          <div key={book.id} className="w-full sm:w-[calc(50%-1rem)] lg:w-72">
            <BookCard book={book} onCardClick={setSelectedBook} />
          </div>
        ))}
      </div>
      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </>
  );
};

export default BookGrid;
