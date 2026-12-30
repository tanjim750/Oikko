import { z } from "zod";
import { EVENT_TYPES } from "../types/models";

export const createEventSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().min(10).max(2000),
  eventType: z.enum(EVENT_TYPES),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
  time: z.string().min(2).max(50),
  location: z.string().min(2).max(200),
  organizerName: z.string().min(2).max(100),
  maxVolunteers: z.number().int().positive().optional(),
});

export const updateEventSchema = createEventSchema.partial();
