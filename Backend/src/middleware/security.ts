import { Request, Response, NextFunction } from "express";
import { getDB } from "../db";
import { AuthenticatedRequest } from "./auth";

export function rateLimit(maxRequests = 60, windowSeconds = 60) {
  return async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const db = getDB();
      const ip = req.ip || req.socket.remoteAddress || "unknown";
      const key = `${ip}:${req.baseUrl}${req.path}`;
      const now = new Date();
      const expiresAt = new Date(now.getTime() + windowSeconds * 1000);

      const result = await db.collection("rate_limits").findOneAndUpdate(
        { key },
        {
          $inc: { count: 1 },
          $setOnInsert: { expiresAt },
        },
        { upsert: true, returnDocument: "after" }
      );

      if (result && result.count > maxRequests) {
        res.status(429).json({
          error: "Too many requests. Please try again later.",
        });
        return;
      }
      next();
    } catch {
      next();
    }
  };
}

export async function logAudit(
  req: AuthenticatedRequest,
  action: string,
  details: Record<string, unknown> = {}
): Promise<void> {
  try {
    const db = getDB();
    await db.collection("audit_logs").insertOne({
      action,
      userEmail: (req.user?.email as string) || "anonymous",
      ip: req.ip || req.socket.remoteAddress || "unknown",
      method: req.method,
      path: req.originalUrl,
      details,
      createdAt: new Date(),
    });
  } catch (err) {
    console.error("Audit log error:", err);
  }
}
