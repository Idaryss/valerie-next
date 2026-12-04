"use client";

import React, { useState } from "react";
import type { Book } from "@/types";
import BookCard from "./BookCard";
import BookModal from "./BookModal";

const BookGrid: React.FC<{ books: Book[] }> = ({ books }) => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {books.map((book) => (
          <BookCard key={book.id} book={book} onCardClick={setSelectedBook} />
        ))}
      </div>
      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </>
  );
};

export default BookGrid;
