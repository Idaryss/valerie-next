import type { Metadata } from "next";
import React from "react";
import { AUTHOR_NAME } from "../constant";
import { getNovels } from "../content";
import BookGrid from "../component/BookGrid";

export const metadata: Metadata = {
  title: "Romans",
  description: `Découvrez les romans contemporains de ${AUTHOR_NAME} : des histoires intimes et puissantes, ancrées dans le réel.`,
  alternates: {
    canonical: "/novels",
  },
};

const NovelsPage: React.FC = async () => {
  const books = await getNovels();

  return (
    <div>
      <h2 className="text-4xl font-bold text-center mb-12 font-serif">
        Mes Romans
      </h2>
      <BookGrid books={books} />
    </div>
  );
};

export default NovelsPage;
