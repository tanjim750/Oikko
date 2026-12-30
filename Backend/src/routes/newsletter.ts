import { Router, Request, Response } from "express";
import { z } from "zod";
import { getDB } from "../db";

const router = Router();

const newsletterSchema = z.object({
  email: z.string().email(),
});

router.post("/", async (req: Request, res: Response) => {
  const parsed = newsletterSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Valid email is required" });
    return;
  }

  try {
    const db = getDB();
    await db.collection("newsletter").updateOne(
      { email: parsed.data.email.toLowerCase() },
      {
        $setOnInsert: {
          email: parsed.data.email.toLowerCase(),
          subscribedAt: new Date(),
        },
      },
      { upsert: true }
    );
    res.status(201).json({ message: "Subscribed to emergency alerts!" });
  } catch {
    res.status(500).json({ error: "Failed to subscribe" });
  }
});

export default router;
