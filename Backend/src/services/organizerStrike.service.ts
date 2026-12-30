import { getDB } from "../db/client";

export async function getOrganizerStrikes(organizerEmail: string): Promise<number> {
  const db = getDB();
  return db.collection("organizer_strikes").countDocuments({ organizerEmail });
}
