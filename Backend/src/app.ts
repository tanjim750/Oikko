import express, { Request, Response } from "express";
import cors from "cors";
import { env } from "./config/env";
import { compressionMiddleware } from "./middleware/compression";
import { ipBlockFirewall } from "./middleware/ipBlockFirewall";
import { rateLimit } from "./middleware/rateLimiter";
import { errorHandler } from "./middleware/errorHandler";
import { verifyJwt, AuthenticatedRequest } from "./middleware/verifyJwt";
import adminRoutes from "./routes/admin.routes";
import eventsRoutes from "./routes/events.routes";
import joinsRoutes from "./routes/joins.routes";
import notificationsRoutes from "./routes/notifications.routes";
import organizersRoutes from "./routes/organizers.routes";
import subscribersRoutes from "./routes/subscribers.routes";
import uploadRoutes from "./routes/upload.routes";

const app = express();

app.use(cors({ origin: env.FRONTEND_URL, credentials: true }));
app.use(express.json());
app.use(compressionMiddleware);
app.use(ipBlockFirewall);
app.use(rateLimit(100, 60));

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/api/me", verifyJwt, (req: AuthenticatedRequest, res: Response) => {
  res.json({ user: req.user });
});

app.use("/api/admin", adminRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/events", joinsRoutes);
app.use("/api/notifications", notificationsRoutes);
app.use("/api/organizers", organizersRoutes);
app.use("/api/newsletter", subscribersRoutes);
app.use("/api/subscribers", subscribersRoutes);
app.use("/api/upload", uploadRoutes);

app.use(errorHandler);

export default app;
