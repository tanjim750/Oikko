import app from "./app.js";
import { env } from "./config/env.js";
import { closeDb, getDb } from "./db/client.js";
import type { JoinDoc } from "./types/models.js";
import { checkAndCreateEventReminders } from "./services/notificationService.js";
import { startBackupScheduler, stopBackupScheduler } from "./services/backupScheduler.js";

const server = app.listen(env.port, () => {
  console.log(`Oikko API listening on http://localhost:${env.port}`);
  startBackupScheduler();
});

// Periodic reminder scanner running every 1 minute for upcoming initiatives (24h, 12h, 1h)
const reminderScanner = setInterval(async () => {
  try {
    const db = await getDb();
    const joinsColl = db.collection<JoinDoc>("joins");
    const now = new Date();
    const activeEmails = (await joinsColl.distinct("userEmail", {
      $or: [
        { eventDate: { $gt: now } },
        { eventDate: { $gt: now.toISOString() as any } },
      ],
    })) as string[];
    for (const email of activeEmails) {
      if (email) {
        await checkAndCreateEventReminders(email).catch(() => {});
      }
    }
  } catch (err) {
    // Non-fatal background reminder error
  }
}, 60 * 1000);

// Periodic health check every 5 minutes (keeps DB connection warm & logs status)
const healthChecker = setInterval(async () => {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    console.info("[HEALTH] OK - MongoDB ping succeeded");
  } catch (err) {
    console.error("[HEALTH] DEGRADED - MongoDB ping failed:", err);
  }
}, 5 * 60 * 1000);

const shutdown = () => {
  clearInterval(reminderScanner);
  clearInterval(healthChecker);
  stopBackupScheduler();
  server.close(async () => {
    await closeDb();
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
