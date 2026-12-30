import { getDB } from "../db/client";
import { AuthenticatedRequest } from "../middleware/verifyJwt";
import { getClientIp } from "./helpers";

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
      ip: getClientIp(req),
      method: req.method,
      path: req.originalUrl,
      details,
      createdAt: new Date(),
    });
  } catch (err) {
    console.error("Audit log error:", err);
  }
}
