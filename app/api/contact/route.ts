import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Vérifie le token Cloudflare Turnstile auprès de l'API Cloudflare.
 * Si TURNSTILE_SECRET_KEY n'est pas configurée (dev local), la vérification
 * est ignorée — poser la clé en production pour activer la protection.
 */
async function verifyTurnstile(
  token: string | undefined,
  ip?: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.warn(
      "TURNSTILE_SECRET_KEY non configurée : vérification anti-spam désactivée."
    );
    return true;
  }
  if (!token) return false;

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: token,
        ...(ip ? { remoteip: ip } : {}),
      }),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch (error) {
    console.error("Erreur lors de la vérification Turnstile :", error);
    return false;
  }
}

export async function POST(req: Request) {
  try {
    const { name, email, subject, message, website, turnstileToken } =
      (await req.json()) as Record<string, unknown>;

    // Honeypot : rempli par un bot → on refuse en silence (réponse de succès
    // pour ne pas lui apprendre qu'il a été détecté)
    if (typeof website === "string" && website.length > 0) {
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Tous les champs sont requis." },
        { status: 400 }
      );
    }

    // Limites de taille (anti-abus)
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      name.length > 200 ||
      email.length > 254 ||
      subject.length > 300 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: "Contenu invalide ou trop long." },
        { status: 400 }
      );
    }

    // Captcha
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim();
    const captchaOk = await verifyTurnstile(
      typeof turnstileToken === "string" ? turnstileToken : undefined,
      ip
    );
    if (!captchaOk) {
      return NextResponse.json(
        { error: "Vérification anti-spam échouée. Merci de réessayer." },
        { status: 400 }
      );
    }

    // Configure ton transporteur SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST, // ex. "smtp.gmail.com"
      port: 465,
      secure: true, // true si tu utilises le port 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: false, // <--- allow self-signed certs
      },
    });

    await transporter.sendMail({
      from: `"${name}" <${email}>`,
      to: process.env.CONTACT_EMAIL, // Ton adresse de réception
      subject,
      text: message,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur envoi mail:", error);
    return NextResponse.json(
      { error: "Échec de l’envoi de l’email." },
      { status: 500 }
    );
  }
}
