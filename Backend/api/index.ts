import { connectDB } from "../src/db/client";
import app from "../src/app";

let isConnected = false;

export default async function handler(req: unknown, res: unknown) {
  if (!isConnected) {
    await connectDB();
    isConnected = true;
  }
  return (app as unknown as (req: unknown, res: unknown) => void)(req, res);
}
