import { Router, Request, Response } from "express";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDB } from "../db";
import { requireAuth, AuthenticatedRequest } from "../middleware/auth";
import { logAudit } from "../middleware/security";

const router = Router();

export const EVENT_TYPES = [
  "Blood Donation",
  "Emergency Relief",
  "Cleanups",
  "Tree Plantation",
  "Health Camps",
  "Street Children Education",
] as const;

const eventSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().min(10).max(2000),
  eventType: z.enum(EVENT_TYPES),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
  time: z.string().min(2).max(50),
  location: z.string().min(2).max(200),
  organizerName: z.string().min(2).max(100),
  maxVolunteers: z.number().int().positive().optional(),
});

// GET /api/events - List events with optional category & search, plus live stats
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

    res.json({
      events,
      stats: { totalEvents, totalVolunteers },
    });
  } catch (error) {
    console.error("Error fetching events:", error);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

// GET /api/events/my-joins - Get event IDs joined by current user
router.get(
  "/my-joins",
  requireAuth,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const db = getDB();
      const userEmail = req.user?.email as string;
      const joins = await db
        .collection("joins")
        .find({ userEmail })
        .toArray();
      res.json({ eventIds: joins.map((j) => j.eventId.toString()) });
    } catch {
      res.status(500).json({ error: "Failed to fetch joined events" });
    }
  }
);

// POST /api/events - Create event with Scheduling Conflict Protection
router.post(
  "/",
  requireAuth,
  async (req: AuthenticatedRequest, res: Response) => {
    const parsed = eventSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }

    try {
      const db = getDB();
      const data = parsed.data;
      const userEmail = req.user?.email as string;

      // Scheduling Conflict Protection: same date + location + eventType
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
    } catch (error) {
      console.error("Create event error:", error);
      res.status(500).json({ error: "Failed to create event" });
    }
  }
);

// PATCH /api/events/:id - Update event with conflict check
router.patch(
  "/:id",
  requireAuth,
  async (req: AuthenticatedRequest, res: Response) => {
    const parsed = eventSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten() });
      return;
    }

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

      const nextDate = parsed.data.date ?? existing.date;
      const nextType = parsed.data.eventType ?? existing.eventType;
      const nextLocation = (parsed.data.location ?? existing.location).trim();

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
        .updateOne({ _id: eventId }, { $set: { ...parsed.data, location: nextLocation } });
      await logAudit(req, "UPDATE_EVENT", { eventId });

      res.json({ message: "Event updated" });
    } catch {
      res.status(500).json({ error: "Failed to update event" });
    }
  }
);

// DELETE /api/events/:id - Cascade Delete event and its joins
router.delete(
  "/:id",
  requireAuth,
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

// POST /api/events/:id/join - 1-click volunteer sign-up (Duplicate Join Prevention)
router.post(
  "/:id/join",
  requireAuth,
  async (req: AuthenticatedRequest, res: Response) => {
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
  }
);

// DELETE /api/events/:id/join - Leave event
router.delete(
  "/:id/join",
  requireAuth,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const db = getDB();
      const eventId = new ObjectId(String(req.params.id));
      const userEmail = req.user?.email as string;

      const result = await db
        .collection("joins")
        .deleteOne({ eventId, userEmail });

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
  }
);

export default router;
