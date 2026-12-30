import { MongoClient, Db } from "mongodb";
import { env } from "../config/env";
import { dbCircuitBreaker } from "./circuitBreaker";

const client = new MongoClient(env.MONGODB_URI);
let dbInstance: Db | null = null;

export async function connectDB(): Promise<Db> {
  if (dbInstance) return dbInstance;
  if (dbCircuitBreaker.isOpen()) {
    throw new Error("Database circuit breaker is open");
  }

  try {
    await client.connect();
    dbInstance = client.db(env.MONGODB_DB);

    await Promise.all([
      dbInstance.collection("joins").createIndex({ eventId: 1, userEmail: 1 }, { unique: true }),
      dbInstance.collection("rate_limits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      dbInstance.collection("audit_logs").createIndex({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 30 }),
      dbInstance.collection("newsletter").createIndex({ email: 1 }, { unique: true }),
      dbInstance.collection("blocked_ips").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    ]);

    dbCircuitBreaker.recordSuccess();
    console.log(`Connected to MongoDB database: ${env.MONGODB_DB}`);
    return dbInstance;
  } catch (error) {
    dbCircuitBreaker.recordFailure();
    throw error;
  }
}

export function getDB(): Db {
  if (!dbInstance) {
    throw new Error("Database not initialized. Call connectDB() first.");
  }
  return dbInstance;
}
