export interface Book {
  id: number;
  title: string;
  /** Nom de la série et numéro de tome, affiché sous le titre (ex. « Opérations Lou t. 1 ») */
  series?: string;
  coverImageUrl: string;
  summary: string;
  /** Lien direct vers la page d'achat ; sinon une recherche Amazon/Fnac est proposée */
  buyUrl?: string;
}

export interface NewsEvent {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  mapQuery: string;
}

export interface PressItem {
  id: number;
  /** Optionnel : visuel de l'article (une carte typographique est générée sans image) */
  imageUrl?: string;
  title: string;
  source: string;
}
