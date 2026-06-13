export const APPLICATION_STAGES = [
  "Projet en preparation",
  "Entreprise en creation",
  "Activite recemment lancee",
  "Entreprise deja active",
] as const;

export const APPLICATION_NEEDS = [
  "Site internet",
  "Logo",
  "Carte de visite",
  "Referencement SEO",
  "Google Business",
  "Formation PDF",
  "Conseils de lancement",
  "Accompagnement digital",
  "Autre",
] as const;

export const APPLICATION_ASSETS = [
  "Logo",
  "Photos",
  "Reseaux sociaux",
  "Nom de domaine",
  "Aucun element",
] as const;

export type ApplicationStage = (typeof APPLICATION_STAGES)[number];
export type ApplicationNeed = (typeof APPLICATION_NEEDS)[number];
export type ApplicationAsset = (typeof APPLICATION_ASSETS)[number];

export type ApplicationPayload = {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  businessName: string;
  siret?: string;
  creationDate?: string;
  sector: string;
  activity: string;
  stage: string;
  needs: string[];
  story: string;
  assets: string[];
  message?: string;
  website?: string;
  startedAt?: number;
};

export type ApplicationRecord = {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  businessName: string;
  siret: string | null;
  creationDate: string | null;
  sector: string;
  activity: string;
  stage: ApplicationStage;
  needs: ApplicationNeed[];
  story: string;
  assets: ApplicationAsset[];
  message: string | null;
  submittedAt: string;
  ip: string | null;
  userAgent: string | null;
};

export type ValidationResult =
  | { ok: true; data: Omit<ApplicationRecord, "submittedAt" | "ip" | "userAgent"> }
  | { ok: false; message: string };

function normalizeText(value: unknown) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function normalizeMultiline(value: unknown) {
  return typeof value === "string"
    ? value
        .replace(/\r\n/g, "\n")
        .replace(/[ \t]+\n/g, "\n")
        .trim()
    : "";
}

function uniqueAllowedValues<T extends readonly string[]>(
  rawValues: unknown,
  allowedValues: T
) {
  if (!Array.isArray(rawValues)) return [] as T[number][];

  const unique = new Set<string>();
  for (const value of rawValues) {
    if (typeof value !== "string") continue;
    const normalized = value.trim();
    if (allowedValues.includes(normalized as T[number])) {
      unique.add(normalized);
    }
  }

  return Array.from(unique) as T[number][];
}

function withinLength(value: string, min: number, max: number) {
  return value.length >= min && value.length <= max;
}

function isValidPhone(value: string) {
  return /^[0-9+().\s-]{6,25}$/.test(value);
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateApplicationPayload(
  payload: ApplicationPayload
): ValidationResult {
  const fullName = normalizeText(payload.fullName);
  const phone = normalizeText(payload.phone);
  const email = normalizeText(payload.email).toLowerCase();
  const city = normalizeText(payload.city);
  const businessName = normalizeText(payload.businessName);
  const siret = normalizeText(payload.siret);
  const creationDate = normalizeText(payload.creationDate);
  const sector = normalizeText(payload.sector);
  const activity = normalizeMultiline(payload.activity);
  const stage = normalizeText(payload.stage);
  const story = normalizeMultiline(payload.story);
  const message = normalizeMultiline(payload.message);
  const needs = uniqueAllowedValues(payload.needs, APPLICATION_NEEDS);
  const assets = uniqueAllowedValues(payload.assets, APPLICATION_ASSETS);

  if (!withinLength(fullName, 2, 120)) {
    return { ok: false, message: "Nom invalide." };
  }

  if (!isValidPhone(phone)) {
    return { ok: false, message: "Telephone invalide." };
  }

  if (!isValidEmail(email) || !withinLength(email, 6, 160)) {
    return { ok: false, message: "Adresse e-mail invalide." };
  }

  if (!withinLength(city, 2, 80)) {
    return { ok: false, message: "Ville invalide." };
  }

  if (!withinLength(businessName, 2, 140)) {
    return { ok: false, message: "Nom d'entreprise invalide." };
  }

  if (siret && !/^[0-9A-Za-z\s-]{5,30}$/.test(siret)) {
    return { ok: false, message: "Numero SIRET invalide." };
  }

  if (creationDate && !withinLength(creationDate, 3, 40)) {
    return { ok: false, message: "Date de creation invalide." };
  }

  if (!withinLength(sector, 2, 100)) {
    return { ok: false, message: "Secteur d'activite invalide." };
  }

  if (!withinLength(activity, 20, 2000)) {
    return { ok: false, message: "Presentation de l'activite trop courte ou trop longue." };
  }

  if (!APPLICATION_STAGES.includes(stage as ApplicationStage)) {
    return { ok: false, message: "Situation actuelle invalide." };
  }

  if (needs.length === 0 || needs.length > APPLICATION_NEEDS.length) {
    return { ok: false, message: "Selectionnez au moins un besoin." };
  }

  if (!withinLength(story, 80, 4000)) {
    return { ok: false, message: "Votre histoire doit etre plus detaillee." };
  }

  if (assets.length > APPLICATION_ASSETS.length) {
    return { ok: false, message: "Les elements fournis sont invalides." };
  }

  if (message && !withinLength(message, 3, 1500)) {
    return { ok: false, message: "Le message libre est invalide." };
  }

  return {
    ok: true,
    data: {
      fullName,
      phone,
      email,
      city,
      businessName,
      siret: siret || null,
      creationDate: creationDate || null,
      sector,
      activity,
      stage: stage as ApplicationStage,
      needs,
      story,
      assets,
      message: message || null,
    },
  };
}
