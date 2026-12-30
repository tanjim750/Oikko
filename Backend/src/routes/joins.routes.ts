import { Router, Response } from "express";
import { ObjectId } from "mongodb";
import { getDB } from "../db/client";
import { verifyJwt, AuthenticatedRequest } from "../middleware/verifyJwt";
import { logAudit } from "../utils/auditLogger";

const router = Router();

router.get("/my-joins", verifyJwt, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const db = getDB();
    const userEmail = req.user?.email as string;
    const joins = await db.collection("joins").find({ userEmail }).toArray();
    res.json({ eventIds: joins.map((j) => j.eventId.toString()) });
  } catch {
    res.status(500).json({ error: "Failed to fetch joined events" });
  }
});

router.post("/:id/join", verifyJwt, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const db = getDB();
    const eventId = new ObjectId(String(req.params.id));
    const userEmail = req.user?.email as string;

    const event = await db.collection("events").findOne({ _id: eventId });
    if (!event) {
      res.status(404).json({ error: "Event not found" });
      return;
    }

    await db.collection("joins").insertOne({
      eventId,
      userEmail,
      joinedAt: new Date(),
    });
    await db
      .collection("events")
      .updateOne({ _id: eventId }, { $inc: { volunteersCount: 1 } });

    await logAudit(req, "JOIN_EVENT", { eventId });
    res.status(201).json({ message: "Joined event successfully" });
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code: number }).code === 11000
    ) {
      res.status(409).json({ error: "You have already joined this event" });
      return;
    }
    res.status(500).json({ error: "Failed to join event" });
  }
});

router.delete("/:id/join", verifyJwt, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const db = getDB();
    const eventId = new ObjectId(String(req.params.id));
    const userEmail = req.user?.email as string;

    const result = await db.collection("joins").deleteOne({ eventId, userEmail });
    if (result.deletedCount === 0) {
      res.status(404).json({ error: "Join record not found" });
      return;
    }

    await db
      .collection("events")
      .updateOne({ _id: eventId }, { $inc: { volunteersCount: -1 } });

    await logAudit(req, "LEAVE_EVENT", { eventId });
    res.json({ message: "Left event successfully" });
  } catch {
    res.status(500).json({ error: "Failed to leave event" });
  }
});

export default router;
