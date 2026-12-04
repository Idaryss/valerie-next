"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";

type FormStatus = "idle" | "sending" | "success" | "error";

/** API du widget Cloudflare Turnstile chargée par son script */
type TurnstileApi = {
  render: (
    el: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
      theme?: "light" | "dark" | "auto";
      language?: string;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

// Clé du widget (publique). Absente en local tant que les clés ne sont pas posées.
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const ContactForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  // Honeypot : champ invisible, seul un bot le remplira
  const [honeypot, setHoneypot] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const widgetRenderedRef = useRef(false);

  const resetCaptcha = () => {
    setCaptchaToken(null);
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  };

  const renderWidget = () => {
    if (widgetRenderedRef.current || !widgetRef.current || !window.turnstile) {
      return;
    }
    widgetRenderedRef.current = true;
    widgetIdRef.current = window.turnstile.render(widgetRef.current, {
      sitekey: TURNSTILE_SITE_KEY as string,
      callback: setCaptchaToken,
      "expired-callback": () => setCaptchaToken(null),
      "error-callback": () => setCaptchaToken(null),
      theme: "light",
      language: "fr",
    });
  };

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    // Si le script est déjà présent (navigation client), on rend le widget
    if (window.turnstile) {
      renderWidget();
    }
    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
      }
      widgetRenderedRef.current = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name || !email || !subject || !message) {
      setError("Tous les champs sont requis.");
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: honeypot, // honeypot : doit rester vide
          turnstileToken: captchaToken,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Erreur serveur");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "Erreur serveur"
          ? err.message
          : "Impossible d’envoyer le message."
      );
      setStatus("error");
    } finally {
      // Le token est à usage unique : on en régénère un pour l'envoi suivant
      resetCaptcha();
    }
  };

  const statusMessages = {
    success: (
      <p className="text-green-600 mt-4">
        Votre message a bien été envoyé ! Je vous répondrai dès que possible.
      </p>
    ),
    error: <p className="text-red-600 mt-4">{error}</p>,
    sending: <p className="text-gray-600 mt-4">Envoi en cours...</p>,
  };

  const captchaPending = Boolean(TURNSTILE_SITE_KEY) && !captchaToken;

  return (
    <>
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="lazyOnload"
          onLoad={renderWidget}
        />
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot : invisible pour les humains, rempli par les bots */}
        <div className="hidden" aria-hidden="true">
          <label>
            Ne pas remplir ce champ
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </label>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Nom complet
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Votre nom complet"
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent transition bg-white text-gray-900 placeholder:text-gray-400"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Adresse e-mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="votre.email@exemple.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent transition bg-white text-gray-900 placeholder:text-gray-400"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Sujet
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              placeholder="Sujet de votre message"
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent transition bg-white text-gray-900 placeholder:text-gray-400"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Écrivez votre message ici..."
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent transition bg-white text-gray-900 placeholder:text-gray-400"
            ></textarea>
          </div>

          {TURNSTILE_SITE_KEY && (
            <div className="flex justify-center">
              <div ref={widgetRef} />
            </div>
          )}

          <div className="text-center">
            <button
              type="submit"
              disabled={status === "sending" || captchaPending}
              className="px-8 py-3 bg-accent text-white font-semibold rounded-lg shadow-md hover:bg-accent-dark disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
            >
              {status === "sending" ? "Envoi..." : "Envoyer le message"}
            </button>
          </div>
        </div>
        <div className="text-center">
          {status !== "idle" && statusMessages[status]}
        </div>
      </form>
    </>
  );
};

export default ContactForm;
