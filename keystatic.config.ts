import { config, collection, fields } from "@keystatic/core";

// Développement : les fiches s'enregistrent sur le disque (mode local).
// Production (next start sur Infomaniak) : les fiches sont enregistrées
// directement dans le dépôt GitHub via l'app Keystatic, ce qui déclenche
// le déploiement automatique du site.
const storage =
  process.env.NODE_ENV === "production"
    ? { kind: "github" as const, repo: { owner: "Idaryss", name: "valerie-next" } }
    : ({ kind: "local" } as const);

export default config({
  storage,
  collections: {
    livres: collection({
      label: "Livres",
      slugField: "titre",
      path: "content/livres/*",
      columns: ["categorie", "ordre"],
      schema: {
        titre: fields.slug({
          name: { label: "Titre" },
        }),
        serie: fields.text({
          label: "Série et tome (optionnel)",
          description: "Exemple : Opérations Lou t. 1",
        }),
        categorie: fields.select({
          label: "Catégorie",
          options: [
            { label: "Roman", value: "roman" },
            { label: "New romance", value: "new-romance" },
          ],
          defaultValue: "roman",
        }),
        couverture: fields.image({
          label: "Couverture",
          directory: "public/covers",
          publicPath: "/covers/",
        }),
        resume: fields.text({
          label: "Résumé",
          multiline: true,
        }),
        lienAchat: fields.url({
          label: "Lien d'achat (optionnel)",
          description: "Lien vers la page Amazon ou autre libraire",
        }),
        ordre: fields.integer({
          label: "Ordre d'affichage",
          description: "Position du livre dans sa catégorie (1, 2, 3…)",
        }),
      },
    }),

    evenements: collection({
      label: "Événements",
      slugField: "titre",
      path: "content/evenements/*",
      columns: ["dateEtHeure", "ordre"],
      schema: {
        titre: fields.slug({
          name: { label: "Titre" },
        }),
        dateEtHeure: fields.text({
          label: "Date et heure",
          description: "Exemple : 12 Avril 2025 - 15h00",
        }),
        lieu: fields.text({
          label: "Lieu",
          description: "Exemple : Librairie de l'Île, Saint-Denis, La Réunion",
        }),
        description: fields.text({
          label: "Description",
          multiline: true,
        }),
        carte: fields.text({
          label: "Recherche de carte",
          description: "Adresse utilisée pour le lien « Itinéraire » (ex. Saint-Denis, La Réunion)",
        }),
        ordre: fields.integer({
          label: "Ordre d'affichage",
          description: "Position dans la liste (1, 2, 3…)",
        }),
      },
    }),

    presse: collection({
      label: "Revue de presse",
      slugField: "titre",
      path: "content/presse/*",
      columns: ["source", "ordre"],
      schema: {
        titre: fields.slug({
          name: { label: "Titre de l'article" },
        }),
        source: fields.text({
          label: "Source",
          description: "Exemple : Le Figaro Littéraire, Avril 2024",
        }),
        visuel: fields.image({
          label: "Visuel (optionnel)",
          directory: "public/presse",
          publicPath: "/presse/",
        }),
        ordre: fields.integer({
          label: "Ordre d'affichage",
          description: "Position dans la liste (1, 2, 3…)",
        }),
      },
    }),
  },
});
