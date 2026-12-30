import { Router, Response } from "express";
import { getDB } from "../db/client";
import { verifyJwt, AuthenticatedRequest } from "../middleware/verifyJwt";

const router = Router();

router.get("/stats", verifyJwt, async (_req: AuthenticatedRequest, res: Response) => {
  const db = getDB();
  const [events, joins, subscribers] = await Promise.all([
    db.collection("events").countDocuments(),
    db.collection("joins").countDocuments(),
    db.collection("newsletter").countDocuments(),
  ]);
  res.json({ events, joins, subscribers });
});

export default router;
