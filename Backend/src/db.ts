import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";
const dbName = process.env.MONGODB_DB || "oikko";

const client = new MongoClient(uri);

let dbInstance: Db | null = null;

export async function connectDB(): Promise<Db> {
  if (dbInstance) return dbInstance;
  await client.connect();
  dbInstance = client.db(dbName);

  // Ensure indexes for data integrity, rate limiting, and 30-day audit logs
  await Promise.all([
    dbInstance
      .collection("joins")
      .createIndex({ eventId: 1, userEmail: 1 }, { unique: true }),
    dbInstance
      .collection("rate_limits")
      .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    dbInstance
      .collection("audit_logs")
      .createIndex(
        { createdAt: 1 },
        { expireAfterSeconds: 60 * 60 * 24 * 30 }
      ),
    dbInstance
      .collection("newsletter")
      .createIndex({ email: 1 }, { unique: true }),
  ]);

  console.log(`Connected to MongoDB database: ${dbName}`);
  return dbInstance;
}

export function getDB(): Db {
  if (!dbInstance) {
    throw new Error("Database not initialized. Call connectDB() first.");
  }
  return dbInstance;
}
