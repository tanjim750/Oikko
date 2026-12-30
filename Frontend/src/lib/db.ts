import { db } from "@/lib/mongodb";

/** Shared MongoDB database handle used by API routes. */
export function getClientDb() {
  return db;
}
