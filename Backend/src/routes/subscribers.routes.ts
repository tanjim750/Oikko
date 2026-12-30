import { Router, Request, Response } from "express";
import { getDB } from "../db/client";
import { validate } from "../middleware/validate";
import { subscriberSchema } from "../validators/subscriber.validator";

const router = Router();

router.post("/", validate(subscriberSchema), async (req: Request, res: Response) => {
  try {
    const db = getDB();
    const email = req.body.email.toLowerCase();
    await db.collection("newsletter").updateOne(
      { email },
      { $setOnInsert: { email, subscribedAt: new Date() } },
      { upsert: true }
    );
    res.status(201).json({ message: "Subscribed to emergency alerts!" });
  } catch {
    res.status(500).json({ error: "Failed to subscribe" });
  }
});

export default router;
