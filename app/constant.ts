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

// Les livres, événements et articles de presse ne vivent plus ici :
// ils sont gérés par l'atelier Keystatic (dossier content/) et lus
// côté serveur via app/content.ts.
