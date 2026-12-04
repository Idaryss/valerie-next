import type { Metadata } from "next";
import React from "react";
import ContactForm from "../component/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Une question, une proposition, une envie d'échanger avec Valérie François ? Utilisez le formulaire de contact.",
  alternates: {
    canonical: "/contact",
  },
};

const ContactPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-xl">
      <h2 className="text-4xl font-bold text-center mb-4 font-serif">
        Contactez-moi
      </h2>
      <p className="text-center text-gray-600 mb-10">
        Pour toute question, proposition ou simplement l’envie d’échanger,
        n'hésitez pas à utiliser le formulaire ci-dessous.
      </p>
      <ContactForm />
    </div>
  );
};

export default ContactPage;
