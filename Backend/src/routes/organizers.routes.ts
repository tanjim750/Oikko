import { Router, Response } from "express";
import { getDB } from "../db/client";
import { verifyJwt, AuthenticatedRequest } from "../middleware/verifyJwt";

const router = Router();

router.get("/my-events", verifyJwt, async (req: AuthenticatedRequest, res: Response) => {
  const db = getDB();
  const events = await db
    .collection("events")
    .find({ organizerEmail: req.user?.email as string })
    .sort({ createdAt: -1 })
    .toArray();
  res.json({ events });
});

export default router;
