import type { Metadata } from "next";
import React from "react";
import { getNewRomance } from "../content";
import BookGrid from "../component/BookGrid";

export const metadata: Metadata = {
  title: "New Romance",
  description:
    "Les comédies romantiques de Valy Péry, le nom de plume pétillant de Valérie François : héroïnes attachantes, situations inattendues et bonne dose d'humour.",
  alternates: {
    canonical: "/new-romance",
  },
};

const NewRomancePage: React.FC = async () => {
  const books = await getNewRomance();

  return (
    <div>
      <h2 className="text-4xl font-bold text-center mb-12 font-serif">
        New Romance
      </h2>
      <BookGrid books={books} />
    </div>
  );
};

export default NewRomancePage;
