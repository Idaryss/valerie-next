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

export async function GET(request: Request) {
  return getHandler().GET(request);
}

export async function POST(request: Request) {
  return getHandler().POST(request);
}
