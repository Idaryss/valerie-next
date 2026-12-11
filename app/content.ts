import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../keystatic.config";
import type { Book, NewsEvent, PressItem } from "../types";

/**
 * Couche de données du site : lit les fiches de contenu gérées par
 * l'atelier Keystatic (fichiers YAML du dépôt, dossier content/).
 * Exclusivement côté serveur (pages serveur, routes API) — le lecteur
 * Keystatic lit le système de fichiers, pas le navigateur.
 */
const reader = createReader(process.cwd(), keystaticConfig);

/** Le champ slug de Keystatic peut être renvoyé comme chaîne ou objet selon le contexte. */
const slugName = (value: string | { name: string; slug: string }): string =>
  typeof value === "string" ? value : value.name;

/** Romans contemporains (page /novels). */
export async function getNovels(): Promise<Book[]> {
  return getBooks("roman");
}

/** New romances signées Valy Péry (page /new-romance). */
export async function getNewRomance(): Promise<Book[]> {
  return getBooks("new-romance");
}

/** Tous les livres : romans d'abord, puis new romances (ordre historique du site). */
export async function getAllBooks(): Promise<Book[]> {
  return [...(await getNovels()), ...(await getNewRomance())];
}

export async function getNewsEvents(): Promise<NewsEvent[]> {
  const entries = await reader.collections.evenements.all();
  return entries
    .sort((a, b) => (a.entry.ordre ?? 0) - (b.entry.ordre ?? 0))
    .map(({ slug, entry }) => ({
      id: slug,
      title: slugName(entry.titre),
      date: entry.dateEtHeure,
      location: entry.lieu,
      description: entry.description,
      mapQuery: entry.carte,
    }));
}

export async function getPressItems(): Promise<PressItem[]> {
  const entries = await reader.collections.presse.all();
  return entries
    .sort((a, b) => (a.entry.ordre ?? 0) - (b.entry.ordre ?? 0))
    .map(({ slug, entry }) => ({
      id: slug,
      title: slugName(entry.titre),
      source: entry.source,
      imageUrl: entry.visuel || undefined,
    }));
}

async function getBooks(categorie: Book["categorie"]): Promise<Book[]> {
  const entries = await reader.collections.livres.all();
  return entries
    .filter(({ entry }) => entry.categorie === categorie)
    .sort(
      (a, b) =>
        (a.entry.ordre ?? 0) - (b.entry.ordre ?? 0) ||
        slugName(a.entry.titre).localeCompare(slugName(b.entry.titre), "fr")
    )
    .map(({ slug, entry }) => ({
      id: slug,
      title: slugName(entry.titre),
      series: entry.serie || undefined,
      categorie: entry.categorie,
      coverImageUrl: entry.couverture ?? "",
      summary: entry.resume,
      buyUrl: entry.lienAchat || undefined,
    }));
}
