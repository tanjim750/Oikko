import { Request, Response, NextFunction } from "express";
import { getDB } from "../db/client";
import { getClientIp } from "../utils/helpers";

export async function ipBlockFirewall(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const db = getDB();
    const ip = getClientIp(req);
    const blocked = await db.collection("blocked_ips").findOne({ ip });
    if (blocked) {
      res.status(403).json({ error: "Access denied" });
      return;
    }
    next();
  } catch {
    next();
  }
}
