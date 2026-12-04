import { Book, NewsEvent, PressItem } from "@/types";

// URL canonique du site, utilisée pour le SEO (metadata, sitemap, robots, JSON-LD).
// Surchargeable via la variable d'environnement NEXT_PUBLIC_SITE_URL.
// NB : `||` et non `??` pour qu'une variable définie mais vide retombe sur le défaut.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://valeriefrancois.fr";

export const AUTHOR_NAME = "Valérie FRANCOIS";

export const AUTHOR_BIO = `Autrice passionnée de romans contemporains, où l’émotion, les parcours de vie et les relations humaines occupent le premier rôle, Valérie François explore des histoires intimes et puissantes, ancrées dans le réel.\n
C’est sous le nom de plume Valy Péry qu’elle se glisse dans un tout autre registre, plus léger et pétillant : celui des romances et comédies romantiques, avec des héroïnes attachantes, des situations inattendues, et toujours une bonne dose d’humour.\n
Originaire de métropole, Valérie a posé ses valises à La Réunion, une île inspirante où le quotidien se teinte de chaleur, de nature et d’imaginaire.\nC’est là que ses histoires prennent vie, au gré de ses humeurs et de ses envies.\n
Auteure hybride, elle a d’abord publié en autoédition, puis en maison d’édition traditionnelle, avant de faire le choix assumé de revenir à l’autoédition.\n
Un choix guidé par la liberté : celle d’écrire sans contrainte, de créer un lien direct avec ses lecteurs et lectrices, et de bâtir une aventure littéraire qui lui ressemble pleinement.\n
L’autoédition lui permet d’explorer de nouveaux chemins, d’oser des histoires singulières, et de rester maîtresse de chaque étape du processus.\n
Que vous soyez ici pour découvrir une histoire forte, une parenthèse romantique ou simplement en savoir un peu plus sur son univers, vous êtes au bon endroit.\n
Installez-vous confortablement… et laissez-vous emporter par les mots.`;

export const NOVELS_DATA: Book[] = [
  {
    id: 1,
    title: "Les jours où je suis née",
    coverImageUrl: "/les-jours-ou-je-suis-nee.webp",
    buyUrl: "https://amzn.eu/d/05Og5oVh",
    summary:
      "Paul Becker est un homme comblé. Après plus de quinze ans de recherches éprouvantes, il s’apprête à ramener à la maison sa fille Lily-Rose, enlevée au Vietnam quand elle était bébé. Avec son enfant adoré à ses côtés, il pourra enfin recommencer à vivre. Dans l’avion qui descend vers Paris, Luu-Ly est anxieuse. Elle ne rêve que d’une chose : aller à l’école. Mais saura-t-elle s’adapter, elle qui n’a connu que la vie dans les champs au Vietnam, une enfance à dissimuler ses cheveux blonds sous son foulard ? Autour d’elle, tous parlent de celle qui l’a élevée comme d’une criminelle, mais dans son cœur, elle restera sa mère. Elle sait que, quelle que soit la distance, leur lien ne se rompra jamais. Devenue Lily-Rose Becker, va-t-elle pouvoir recoller les morceaux d’une vie brisée ? Parviendra-t-elle à tenir la promesse faite à sa mère Minh Tâm lorsqu’elle était enfant ? Et comment va-t-elle concilier ses deux identités ? Parce qu’une seule et même vie justifie parfois plusieurs naissances.",
  },
  {
    id: 2,
    title: "Vous n'aurez pas mon âme",
    coverImageUrl: "/vous-naurez-pas-mon-ame.webp",
    buyUrl: "https://amzn.eu/d/0a04aJVW",
    summary:
      "Le lieutenant-colonel Steel le sait pertinemment : depuis le début de cette affaire, elle déconne à plein tube. Pourtant, malgré les conseils de ses collègues et les pressions de sa hiérarchie, pas question qu’elle renonce. Et tant pis si le bel inconnu de la chambre 212, miraculé d’un effroyable accident, réveille en elle des souvenirs qu’elle aurait préféré oublier depuis longtemps. Toutefois, dans cette enquête qu’elle mène pour découvrir l’identité de ce blessé que personne ne réclame, chacune des pistes entrevues se transforme en cul-de-sac : requêtes classées sans suite, demandes perdues, rejetées, invalidées… Steel semble se heurter à un mur. Alors, quand l’inconnu disparaît de sa chambre d’hôpital et que le dossier est classé, elle refuse de s’avouer vaincue. L’enquête, elle la mènera jusqu’au bout. Quitte à s’embarquer, seule, pour La Réunion. Quitte à risquer sa carrière. Quitte à affronter ses démons.",
  },
];

export const NEW_ROMANCE_DATA: Book[] = [
  {
    id: 3,
    // Anciennement « Lou mode d'emploi Tome 1 », republié sous ce titre.
    title: "Opération Collision",
    series: "Opérations Lou t. 1",
    coverImageUrl: "/operation-collision.webp",
    buyUrl: "https://amzn.eu/d/088k1Wju",
    summary:
      "Quand on grandit entourée de militaires, difficile d’échapper à la tradition familiale... Lou en sait quelque chose. Au milieu de cette ribambelle de treillis exclusivement masculin, elle n’a jamais envisagé un autre avenir que l’armée. Alors, portée par un mélange d’orgueil et de loyauté et malgré des rêves bien à elle, elle s’engage. Heureusement, son cousin, Sylvain, son complice de toujours, est de la partie. Ensemble, ils feront face. Enfin, ça s’était le plan. Très vite, Lou se heurte à un instructeur aussi impitoyable que mystérieux. Caché sous une cagoule, cet homme semble prendre un malin plaisir à lui mener la vie dure. Déterminée à lui tenir tête, Lou compte bien ne pas se laisser écraser. Mais entre entraînement éprouvants, quiproquos en cascade et révélations inattendues, elle n’est pas au bout de ses surprises… Un roman pétillant mêlant humour, action et romance…Pour une mission aussi improbable qu’inoubliable !",
  },
  {
    id: 4,
    // Tome 2 de la série « Opérations Lou ». Résumé : texte officiel de la fiche Amazon.
    title: "Opération No Signal",
    series: "Opérations Lou t. 2",
    coverImageUrl: "/operation-no-signal.webp",
    buyUrl: "https://amzn.eu/d/049Qt0Xs",
    summary:
      "Après ses classes, Lou pensait avoir survécu au pire.\nSa première mission sous couverture devait être une formalité : nouvelle identité, quelques semaines de reconnaissance sur le terrain et un retour à la maison avant même d’avoir eu le temps de souffler.\nSeulement, il suffit parfois seul d’un grain de sable pour enrayer toute une mécanique... Et dans le désert, les grains de sable, ce n’est pas ce qui manque...\nLorsque la mission dérape, Lou découvre que certaines réalités échappent à tout contrôle. Pour espérer s’en sortir, elle va devoir repousser ses limites et accepter que, pour une fois, elle ne puisse pas tout affronter seule.\nEntre action, danger imminent et imprévus en cascade, Opération No Signal entraîne Lou et Marius dans une aventure où chaque erreur pourrait bien être la dernière.",
  },
];

export const ALL_BOOKS_DATA: Book[] = [...NOVELS_DATA, ...NEW_ROMANCE_DATA];

// TODO: remplacer ces événements d'exemple par les vrais événements de Valérie
export const NEWS_EVENTS_DATA: NewsEvent[] = [
  {
    id: 1,
    title: "Séance de dédicaces",
    date: "12 Avril 2025 - 15h00",
    location: "Librairie de l'Île, Saint-Denis, La Réunion",
    description:
      "Une belle rencontre autour de mes romans : échanges, dédicaces et sourires. Merci à toutes celles et ceux qui sont passés me voir !",
    mapQuery: "Saint-Denis, La Réunion",
  },
  {
    id: 2,
    title: "Rencontre littéraire",
    date: "3 Mai 2025 - 18h00",
    location: "Médiathèque, Saint-Pierre, La Réunion",
    description:
      "Une soirée discussion autour de l'écriture, des inspirations et du parcours d'une autrice hybride, suivie d'une séance de dédicaces.",
    mapQuery: "Saint-Pierre, La Réunion",
  },
];

// TODO: remplacer par les vrais articles de presse (+ imageUrl quand disponible)
export const PRESS_DATA: PressItem[] = [
  {
    id: 1,
    title: "Une plume qui captive",
    source: "Le Figaro Littéraire, Avril 2024",
  },
  {
    id: 2,
    title: "L'interview vérité de Valérie FRANCOIS",
    source: "Magazine Lire, Mars 2024",
  },
  {
    id: 3,
    title: "Le phénomène littéraire du printemps",
    source: "France Culture, Mai 2024",
  },
  {
    id: 4,
    title: "Dans les coulisses de la création",
    source: "Le Monde des Livres, Avril 2024",
  },
];
