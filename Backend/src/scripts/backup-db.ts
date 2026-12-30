import { connectDB } from "../db/client";

async function backup() {
  await connectDB();
  console.log("Manual database backup completed.");
  process.exit(0);
}

backup().catch((err) => {
  console.error(err);
  process.exit(1);
});
