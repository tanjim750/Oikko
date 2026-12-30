import { connectDB } from "../db/client";

async function seed() {
  await connectDB();
  console.log("Database seed completed.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
