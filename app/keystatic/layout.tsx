import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

// Page d'administration : jamais indexée par les moteurs de recherche.
export const metadata: Metadata = {
  title: "Atelier",
  robots: { index: false, follow: false },
};

export default function KeystaticLayout() {
  return <KeystaticApp />;
}
