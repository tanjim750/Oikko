import { env } from "./config/env";
import { connectDB } from "./db/client";
import app from "./app";
import { startBackupScheduler } from "./services/backupScheduler";

async function startServer() {
  try {
    await connectDB();
    startBackupScheduler();
    app.listen(env.PORT, () => {
      console.log(`Backend server running on http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
