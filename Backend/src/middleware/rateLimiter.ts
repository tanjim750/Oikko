import { Request, Response, NextFunction } from "express";
import { getDB } from "../db/client";
import { getClientIp } from "../utils/helpers";

export function rateLimit(maxRequests = 100, windowSeconds = 60) {
  return async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const db = getDB();
      const ip = getClientIp(req);
      const key = `${ip}:${req.baseUrl}${req.path}`;
      const expiresAt = new Date(Date.now() + windowSeconds * 1000);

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
