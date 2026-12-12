import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Le dossier de build par défaut (.next) est un dossier caché : l'action
  // SFTP du déploiement exclut les fichiers cachés (glob *), donc le build
  // n'arrivait jamais sur le serveur. Un nom visible règle le problème.
  distDir: "build",
};

export default nextConfig;
