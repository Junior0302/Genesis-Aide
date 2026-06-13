import { NextResponse } from "next/server";
import {
  type ApplicationPayload,
  validateApplicationPayload,
} from "../../../lib/applicationForm";
import {
  assertAllowedOrigin,
  consumeRateLimit,
  getClientIp,
  isLikelyBot,
  isPayloadTooLarge,
} from "../../../lib/applicationSecurity";
import { saveApplication } from "../../../lib/applicationStore";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { error: "Format de requete invalide." },
      { status: 415 }
    );
  }

  if (isPayloadTooLarge(request.headers.get("content-length"))) {
    return NextResponse.json(
      { error: "Le formulaire est trop volumineux." },
      { status: 413 }
    );
  }

  if (!assertAllowedOrigin(request.headers.get("origin"), request.url)) {
    return NextResponse.json(
      { error: "Origine non autorisee." },
      { status: 403 }
    );
  }

  let payload: ApplicationPayload;
  try {
    payload = (await request.json()) as ApplicationPayload;
  } catch {
    return NextResponse.json(
      { error: "Impossible de lire le formulaire." },
      { status: 400 }
    );
  }

  if (isLikelyBot(payload.website, payload.startedAt)) {
    return NextResponse.json(
      { error: "Verification anti-spam echouee." },
      { status: 400 }
    );
  }

  const validation = validateApplicationPayload(payload);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.message }, { status: 400 });
  }

  const ip = getClientIp(request.headers.get("x-forwarded-for"));
  const emailKey = `email:${validation.data.email}`;
  const ipKey = `ip:${ip ?? "unknown"}`;

  const emailLimit = consumeRateLimit(emailKey, 3, 60 * 60 * 1000);
  const ipLimit = consumeRateLimit(ipKey, 5, 30 * 60 * 1000);

  if (!emailLimit.allowed || !ipLimit.allowed) {
    return NextResponse.json(
      { error: "Trop de tentatives. Merci de reessayer plus tard." },
      { status: 429 }
    );
  }

  try {
    const saved = await saveApplication({
      ...validation.data,
      submittedAt: new Date().toISOString(),
      ip,
      userAgent: request.headers.get("user-agent"),
    });

    return NextResponse.json(
      {
        ok: true,
        storage: saved.storage,
        message:
          "Votre candidature a bien ete recue. Notre equipe reviendra vers vous apres etude du dossier.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Le formulaire est pret, mais la base de donnees n'est pas encore configuree pour cet environnement.",
      },
      { status: 503 }
    );
  }
}
