import { Router, Request, Response } from "express";
import { ObjectId } from "mongodb";
import { getDB } from "../db/client";
import { verifyJwt, AuthenticatedRequest } from "../middleware/verifyJwt";
import { validate } from "../middleware/validate";
import { createEventSchema, updateEventSchema } from "../validators/event.validator";
import { logAudit } from "../utils/auditLogger";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const db = getDB();
    const { category, search } = req.query;
    const filter: Record<string, unknown> = {};

    if (category && category !== "All") {
      filter.eventType = String(category);
    }
    if (search && String(search).trim() !== "") {
      const q = String(search).trim();
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { location: { $regex: q, $options: "i" } },
        { organizerName: { $regex: q, $options: "i" } },
      ];
    }

    const [events, totalEvents, totalVolunteers] = await Promise.all([
      db.collection("events").find(filter).sort({ date: 1 }).toArray(),
      db.collection("events").countDocuments(),
      db.collection("joins").countDocuments(),
    ]);

    res.json({ events, stats: { totalEvents, totalVolunteers } });
  } catch {
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

router.post(
  "/",
  verifyJwt,
  validate(createEventSchema),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const db = getDB();
      const data = req.body;
      const userEmail = req.user?.email as string;

      const conflict = await db.collection("events").findOne({
        date: data.date,
        eventType: data.eventType,
        location: { $regex: `^${data.location.trim()}$`, $options: "i" },
      });

      if (conflict) {
        res.status(409).json({
          error:
            "Scheduling conflict: An event of the same category already exists at this location on this date.",
        });
        return;
      }

      const newEvent = {
        ...data,
        location: data.location.trim(),
        organizerEmail: userEmail,
        volunteersCount: 0,
        createdAt: new Date(),
      };

      const result = await db.collection("events").insertOne(newEvent);
      await logAudit(req, "CREATE_EVENT", { eventId: result.insertedId });
      res.status(201).json({ _id: result.insertedId, ...newEvent });
    } catch {
      res.status(500).json({ error: "Failed to create event" });
    }
  }
);

router.patch(
  "/:id",
  verifyJwt,
  validate(updateEventSchema),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const db = getDB();
      const eventId = new ObjectId(String(req.params.id));
      const existing = await db.collection("events").findOne({ _id: eventId });

      if (!existing) {
        res.status(404).json({ error: "Event not found" });
        return;
      }
      if (existing.organizerEmail !== req.user?.email) {
        res.status(403).json({ error: "Not authorized to update this event" });
        return;
      }

      const nextDate = req.body.date ?? existing.date;
      const nextType = req.body.eventType ?? existing.eventType;
      const nextLocation = (req.body.location ?? existing.location).trim();

      const conflict = await db.collection("events").findOne({
        _id: { $ne: eventId },
        date: nextDate,
        eventType: nextType,
        location: { $regex: `^${nextLocation}$`, $options: "i" },
      });

      if (conflict) {
        res.status(409).json({
          error:
            "Scheduling conflict: Another event of the same category exists at this location on this date.",
        });
        return;
      }

      await db
        .collection("events")
        .updateOne({ _id: eventId }, { $set: { ...req.body, location: nextLocation } });
      await logAudit(req, "UPDATE_EVENT", { eventId });
      res.json({ message: "Event updated" });
    } catch {
      res.status(500).json({ error: "Failed to update event" });
    }
  }
);

router.delete(
  "/:id",
  verifyJwt,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const db = getDB();
      const eventId = new ObjectId(String(req.params.id));
      const existing = await db.collection("events").findOne({ _id: eventId });

      if (!existing) {
        res.status(404).json({ error: "Event not found" });
        return;
      }
      if (existing.organizerEmail !== req.user?.email) {
        res.status(403).json({ error: "Not authorized to delete this event" });
        return;
      }

      await Promise.all([
        db.collection("events").deleteOne({ _id: eventId }),
        db.collection("joins").deleteMany({ eventId }),
      ]);
      await logAudit(req, "DELETE_EVENT_CASCADE", { eventId });
      res.json({ message: "Event and associated joins deleted" });
    } catch {
      res.status(500).json({ error: "Failed to delete event" });
    }
  }
);

export default router;
