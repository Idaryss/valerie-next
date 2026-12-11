export interface Book {
  /** Identifiant stable : le slug Keystatic (nom du fichier de la fiche) */
  id: string;
  title: string;
  /** Nom de la série et numéro de tome, affiché sous le titre (ex. « Opérations Lou t. 1 ») */
  series?: string;
  /** Catégorie pilote de la navigation : /novels (roman) ou /new-romance */
  categorie: "roman" | "new-romance";
  coverImageUrl: string;
  summary: string;
  /** Lien direct vers la page d'achat ; sinon une recherche Amazon/Fnac est proposée */
  buyUrl?: string;
}

export interface NewsEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  mapQuery: string;
}

export interface PressItem {
  id: string;
  /** Optionnel : visuel de l'article (une carte typographique est générée sans image) */
  imageUrl?: string;
  title: string;
  source: string;
}
