import { ObjectId } from "mongodb";

export const EVENT_TYPES = [
  "Blood Donation",
  "Emergency Relief",
  "Cleanups",
  "Tree Plantation",
  "Health Camps",
  "Street Children Education",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export interface EventDocument {
  _id?: ObjectId;
  title: string;
  description: string;
  eventType: EventType;
  date: string;
  time: string;
  location: string;
  organizerName: string;
  organizerEmail: string;
  maxVolunteers?: number;
  volunteersCount: number;
  createdAt: Date;
}

export interface JoinDocument {
  _id?: ObjectId;
  eventId: ObjectId;
  userEmail: string;
  joinedAt: Date;
}

export interface SubscriberDocument {
  _id?: ObjectId;
  email: string;
  subscribedAt: Date;
}
