"use client";

import React, { useCallback, useEffect, useState } from "react";
import type { NewsEvent, PressItem } from "@/types";
import { NEWS_EVENTS_DATA, PRESS_DATA } from "../constant";

/* ------------------------------------------------------------------ */
/*  Presse                                                             */
/* ------------------------------------------------------------------ */

const PressCard: React.FC<{
  item: PressItem;
  onImageClick: (imageUrl: string) => void;
}> = ({ item, onImageClick }) =>
  item.imageUrl ? (
    <div
      className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group cursor-pointer"
      onClick={() => onImageClick(item.imageUrl as string)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) =>
        e.key === "Enter" && onImageClick(item.imageUrl as string)
      }
      aria-label={`Agrandir l'article : ${item.title}`}
    >
      <div className="relative">
        <img
          src={item.imageUrl}
          alt={`Article de presse : ${item.title}`}
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-opacity duration-300 flex items-end justify-start p-4">
          <div className="text-white">
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="text-sm">{item.source}</p>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="bg-white rounded-lg shadow-lg border-t-4 border-accent p-6 h-full flex flex-col transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
      <span
        aria-hidden="true"
        className="font-serif text-accent text-5xl leading-none select-none"
      >
        &ldquo;
      </span>
      <h3 className="text-xl font-bold font-serif text-gray-900 leading-snug mt-2 flex-grow">
        {item.title}
      </h3>
      <p className="mt-4 text-sm uppercase tracking-wider text-gray-500 font-semibold">
        {item.source}
      </p>
    </div>
  );

/* ------------------------------------------------------------------ */
/*  Événements                                                         */
/* ------------------------------------------------------------------ */

const EventCard: React.FC<{
  event: NewsEvent;
  onOpen: (event: NewsEvent) => void;
}> = ({ event, onOpen }) => (
  <div
    className="group bg-white rounded-lg shadow-lg p-6 transform hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    onClick={() => onOpen(event)}
    onKeyDown={(e) => e.key === "Enter" && onOpen(event)}
    role="button"
    tabIndex={0}
    aria-label={`Voir les détails de : ${event.title}`}
  >
    <div className="flex justify-between items-start gap-4">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 font-serif leading-snug">
          {event.title}
        </h3>
        <p className="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
          <svg
            className="w-4 h-4 text-accent flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
          {event.location}
        </p>
      </div>
      <span className="bg-accent/10 text-accent text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">
        {event.date}
      </span>
    </div>
    <p className="mt-4 text-gray-600 leading-relaxed">{event.description}</p>
    <p className="mt-4 text-accent text-sm font-semibold flex items-center gap-1">
      Voir la carte
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        &rarr;
      </span>
    </p>
  </div>
);

const UpcomingEventsCard: React.FC = () => (
  <div className="bg-white p-10 rounded-lg shadow-lg text-center border-t-4 border-accent">
    <span className="text-4xl" aria-hidden="true">
      🗓️
    </span>
    <p className="mt-4 text-gray-700 font-serif text-xl">
      De nouvelles dates arrivent bientôt…
    </p>
    <p className="mt-2 text-gray-500 text-sm">
      Dédicaces, salons, rencontres : suivez-moi sur les réseaux pour être
      prévenu(e) en premier.
    </p>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Modales                                                            */
/* ------------------------------------------------------------------ */

const ImageModal: React.FC<{ imageUrl: string; onClose: () => void }> = ({
  imageUrl,
  onClose,
}) => {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300 transition-colors"
        onClick={onClose}
        aria-label="Fermer la vue de l'image"
      >
        &times;
      </button>
      <div
        className="relative max-w-4xl max-h-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={imageUrl}
          alt="Article de presse en vue agrandie"
          className="max-w-full max-h-[90vh] object-contain rounded-lg"
        />
      </div>
    </div>
  );
};

const EventModal: React.FC<{ event: NewsEvent; onClose: () => void }> = ({
  event,
  onClose,
}) => {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [handleKeyDown]);

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    event.mapQuery
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`event-title-${event.id}`}
    >
      <div
        className="bg-white rounded-lg shadow-2xl overflow-hidden max-w-3xl w-full max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-8 border-b">
          <div className="flex justify-between items-start">
            <div>
              <h3
                id={`event-title-${event.id}`}
                className="text-2xl md:text-3xl font-bold font-serif text-gray-900"
              >
                {event.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{event.location}</p>
              <span className="mt-2 inline-block bg-accent/10 text-accent text-xs font-semibold px-3 py-1 rounded-full">
                {event.date}
              </span>
            </div>
            <button
              className="text-gray-500 hover:text-gray-800 text-3xl transition-colors"
              onClick={onClose}
              aria-label="Fermer la vue de l'événement"
            >
              &times;
            </button>
          </div>
          <p className="prose max-w-none text-gray-600 leading-relaxed mt-4">
            {event.description}
          </p>
        </div>
        <div className="flex-grow h-64 md:h-96">
          <iframe
            src={mapSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Carte pour ${event.title}`}
          ></iframe>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

const NewsSection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<NewsEvent | null>(null);

  return (
    <>
      <section id="events" className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-12 font-serif">
          Événements
        </h3>
        <div className="max-w-3xl mx-auto space-y-8">
          <UpcomingEventsCard />
          {NEWS_EVENTS_DATA.length > 0 && (
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold text-center pt-4">
              Derniers événements
            </p>
          )}
          {NEWS_EVENTS_DATA.map((event) => (
            <EventCard key={event.id} event={event} onOpen={setSelectedEvent} />
          ))}
        </div>
      </section>

      <hr className="my-16 border-t-2 border-stone-200" />

      <section id="press">
        <h3 className="text-3xl font-bold text-center mb-12 font-serif">
          Revue de Presse
        </h3>
        {PRESS_DATA.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRESS_DATA.map((item) => (
              <PressCard
                key={item.id}
                item={item}
                onImageClick={setSelectedImage}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">
            Aucun article de presse à afficher pour le moment.
          </p>
        )}
      </section>

      {selectedImage && (
        <ImageModal
          imageUrl={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </>
  );
};

export default NewsSection;
