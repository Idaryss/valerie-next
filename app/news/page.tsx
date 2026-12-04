import type { Metadata } from "next";
import React from "react";
import NewsSection from "../component/NewsSection";

export const metadata: Metadata = {
  title: "Presse & Événements",
  description:
    "Retrouvez l'actualité de Valérie François : dédicaces, salons du livre, rencontres, et sa revue de presse.",
  alternates: {
    canonical: "/news",
  },
};

const NewsPage: React.FC = () => {
  return (
    <div>
      <h2 className="text-4xl font-bold text-center mb-16 font-serif">
        Presse &amp; Événements
      </h2>
      <NewsSection />
    </div>
  );
};

export default NewsPage;
