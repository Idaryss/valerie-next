import type { Metadata } from "next";
import React from "react";
import { AUTHOR_NAME, NOVELS_DATA } from "../constant";
import BookGrid from "../component/BookGrid";

export const metadata: Metadata = {
  title: "Romans",
  description: `Découvrez les romans contemporains de ${AUTHOR_NAME} : des histoires intimes et puissantes, ancrées dans le réel.`,
  alternates: {
    canonical: "/novels",
  },
};

const NovelsPage: React.FC = () => {
  return (
    <div>
      <h2 className="text-4xl font-bold text-center mb-12 font-serif">
        Mes Romans
      </h2>
      <BookGrid books={NOVELS_DATA} />
    </div>
  );
};

export default NovelsPage;
