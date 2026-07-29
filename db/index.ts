import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

export function getDb() {
  // @ts-ignore
  const env = typeof globalThis !== "undefined" && (globalThis as any).env ? (globalThis as any).env : {};
  if (!env.DB) {
    throw new Error(
      "Cloudflare D1 binding `DB` is unavailable."
    );
  }

  return drizzle(env.DB, { schema });
}

