import { Router, Response } from "express";
import { verifyJwt, AuthenticatedRequest } from "../middleware/verifyJwt";

const router = Router();

router.post("/", verifyJwt, (_req: AuthenticatedRequest, res: Response) => {
  res.status(501).json({ message: "Upload endpoint ready for storage integration" });
});

export default router;
