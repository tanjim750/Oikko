import { Router, Response } from "express";
import { getDB } from "../db/client";
import { verifyJwt, AuthenticatedRequest } from "../middleware/verifyJwt";

const router = Router();

router.get("/", verifyJwt, async (req: AuthenticatedRequest, res: Response) => {
  const db = getDB();
  const notifications = await db
    .collection("notifications")
    .find({ userEmail: req.user?.email as string })
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();
  res.json({ notifications });
});

export default router;
