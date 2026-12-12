import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

/**
 * Création paresseuse de l'handler : la validation des variables
 * KEYSTATIC_* ne doit pas faire échouer le BUILD — elles n'existent
 * qu'au runtime, après le branchement GitHub de l'atelier.
 */
let handler: ReturnType<typeof makeRouteHandler> | undefined;

function getHandler() {
  handler ??= makeRouteHandler({ config });
  return handler;
}

/**
 * Sur l'hébergement Infomaniak, le proxy transmet la requête au pod avec
 * l'hôte interne (127.0.0.1:3000). Keystatic construit l'URL de retour
 * GitHub à partir de cet hôte, ce qui ferait échouer l'OAuth
 * ("redirect_uri is not associated with this application").
 * On remplace donc l'hôte interne par l'URL publique du site.
 */
function withPublicOrigin(request: Request): Request {
  const url = new URL(request.url);
  if (url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
    return request;
  }
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://valeriefrancois.fr";
  if (!siteUrl) {
    return request;
  }
  try {
    const publicUrl = new URL(siteUrl);
    url.protocol = publicUrl.protocol;
    // ⚠️ Assigner .host ne retire PAS le port existant (comportement WHATWG) :
    // il faut réassigner .port explicitement, sinon le port interne du pod
    // (ex. :3000) reste collé à l'URL publique.
    url.host = publicUrl.host;
    url.port = publicUrl.port;
    return new Request(url.toString(), request);
  } catch {
    return request;
  }
}

export async function GET(request: Request) {
  return getHandler().GET(withPublicOrigin(request));
}

export async function POST(request: Request) {
  return getHandler().POST(withPublicOrigin(request));
}
