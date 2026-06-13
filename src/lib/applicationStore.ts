import { sql } from "@vercel/postgres";
import type { ApplicationRecord } from "./applicationForm";

const devSubmissions: ApplicationRecord[] = [];

function isDatabaseConfigured() {
  return Boolean(
    process.env.POSTGRES_URL ||
      process.env.POSTGRES_PRISMA_URL ||
      process.env.DATABASE_URL
  );
}

export async function saveApplication(record: ApplicationRecord) {
  if (isDatabaseConfigured()) {
    await sql.query(
      `
        INSERT INTO genesis_aide_applications (
          full_name,
          phone,
          email,
          city,
          business_name,
          siret,
          creation_date,
          sector,
          activity,
          stage,
          needs_json,
          story,
          assets_json,
          message,
          submitted_at,
          ip_address,
          user_agent,
          status
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
          $11, $12, $13, $14, $15, $16, $17, $18
        )
      `,
      [
        record.fullName,
        record.phone,
        record.email,
        record.city,
        record.businessName,
        record.siret,
        record.creationDate,
        record.sector,
        record.activity,
        record.stage,
        JSON.stringify(record.needs),
        record.story,
        JSON.stringify(record.assets),
        record.message,
        record.submittedAt,
        record.ip,
        record.userAgent,
        "pending",
      ]
    );

    return { storage: "postgres" as const };
  }

  if (process.env.NODE_ENV !== "production") {
    devSubmissions.unshift(record);
    return { storage: "memory" as const };
  }

  throw new Error("Database not configured.");
}

export function getDevSubmissions() {
  return devSubmissions;
}
