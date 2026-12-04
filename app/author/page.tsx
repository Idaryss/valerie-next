import type { Metadata } from "next";
import React from "react";
import { AUTHOR_BIO, AUTHOR_NAME } from "../constant";

export const metadata: Metadata = {
  title: "Biographie",
  description: `Rencontrez ${AUTHOR_NAME}, autrice de romans contemporains installée à La Réunion, qui écrit aussi des comédies romantiques sous le nom de Valy Péry.`,
  alternates: {
    canonical: "/author",
  },
};

const AuthorPage: React.FC = () => {
  return (
    <div className="bg-white p-8 md:p-12 rounded-lg shadow-xl">
      <h2 className="text-4xl font-bold text-center mb-10 font-serif">
        À propos de l’autrice
      </h2>
      <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
        <div className="w-full max-w-xs md:max-w-none md:w-1/3 flex-shrink-0">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3 w-full h-full rounded-lg border-2 border-accent/60"
            />
            <img
              src="/valerie-photo.JPEG"
              alt={`Portrait de ${AUTHOR_NAME}`}
              className="relative rounded-lg shadow-lg w-full object-cover"
            />
          </div>
        </div>
        <div className="md:w-2/3">
          <h3 className="text-3xl font-bold font-serif text-gray-900 mb-4">
            {AUTHOR_NAME}
          </h3>
          <div className="max-w-3xl mx-auto p-4 md:p-6 text-gray-700 leading-relaxed text-sm md:text-base">
            {AUTHOR_BIO.split("\n")
              .filter((line) => line)
              .map((line, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-accent first-letter:mr-2 first-letter:float-left first-letter:leading-none mb-4"
                      : "mb-4"
                  }
                >
                  {line}
                </p>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorPage;
