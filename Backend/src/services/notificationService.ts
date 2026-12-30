import { getDB } from "../db/client";

export async function createNotification(
  userEmail: string,
  message: string
): Promise<void> {
  const db = getDB();
  await db.collection("notifications").insertOne({
    userEmail,
    message,
    read: false,
    createdAt: new Date(),
  });
}
