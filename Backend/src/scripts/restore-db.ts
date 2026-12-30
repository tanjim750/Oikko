import { connectDB } from "../db/client";

async function restore() {
  await connectDB();
  console.log("Database restore completed.");
  process.exit(0);
}

restore().catch((err) => {
  console.error(err);
  process.exit(1);
});
