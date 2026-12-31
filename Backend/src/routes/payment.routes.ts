import { Router, Request, Response } from "express";
import crypto from "crypto";
import { ObjectId } from "mongodb";
import { verifyJwt } from "../middleware/verifyJwt.js";
import { ensurePaymentsTable, pgPool } from "../db/postgres.js";
import { getDb } from "../db/client.js";
import { env } from "../config/env.js";

const router = Router();

const SSL_STORE_ID = process.env.SSLCZ_STORE_ID || "";
const SSL_STORE_PASS = process.env.SSLCZ_STORE_PASS || "";
const SSL_IS_LIVE = process.env.SSLCZ_IS_LIVE === "true";
const SSL_BASE = SSL_IS_LIVE
  ? "https://securepay.sslcommerz.com"
  : "https://sandbox.sslcommerz.com";

const BACKEND_URL = process.env.BACKEND_URL || `http://localhost:${env.port}`;
const FRONTEND_URL = env.clientOrigins[0] || "http://localhost:3000";

// POST /api/v1/payment/init
router.post("/init", verifyJwt, async (req: Request, res: Response) => {
  try {
    const user = req.user!;
    const { eventId, amount = 100 } = req.body as { eventId: string; amount?: number };

    if (!eventId) {
      res.status(400).json({ success: false, message: "eventId is required" });
      return;
    }

    if (!SSL_STORE_ID || !SSL_STORE_PASS) {
      res.status(500).json({
        success: false,
        message: "SSLCommerz credentials (SSLCZ_STORE_ID, SSLCZ_STORE_PASS) are not configured in Backend/.env",
      });
      return;
    }

    await ensurePaymentsTable();
    const tranId = `OIKKO_${Date.now()}_${crypto.randomBytes(4).toString("hex")}`;

    await pgPool.query(
      `INSERT INTO payments (tran_id, event_id, user_email, amount, currency, status)
       VALUES ($1, $2, $3, $4, 'BDT', 'PENDING')`,
      [tranId, eventId, user.email, Number(amount)]
    );

    const params = new URLSearchParams({
      store_id: SSL_STORE_ID,
      store_passwd: SSL_STORE_PASS,
      total_amount: String(amount),
      currency: "BDT",
      tran_id: tranId,
      success_url: `${BACKEND_URL}/api/v1/payment/success?tran_id=${tranId}&event_id=${encodeURIComponent(eventId)}`,
      fail_url: `${BACKEND_URL}/api/v1/payment/fail?tran_id=${tranId}&event_id=${encodeURIComponent(eventId)}`,
      cancel_url: `${BACKEND_URL}/api/v1/payment/cancel?tran_id=${tranId}&event_id=${encodeURIComponent(eventId)}`,
      ipn_url: `${BACKEND_URL}/api/v1/payment/ipn`,
      shipping_method: "NO",
      product_name: "Oikko Event Registration",
      product_category: "Community Event",
      product_profile: "general",
      cus_name: user.name || "Oikko Volunteer",
      cus_email: user.email,
      cus_add1: "Dhaka",
      cus_city: "Dhaka",
      cus_country: "Bangladesh",
      cus_phone: "01700000000",
    });

    const sslRes = await fetch(`${SSL_BASE}/gwprocess/v4/api.php`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    const sslData = (await sslRes.json()) as {
      status?: string;
      GatewayPageURL?: string;
      failedreason?: string;
    };

    if (sslData.status === "SUCCESS" && sslData.GatewayPageURL) {
      res.json({ success: true, data: { url: sslData.GatewayPageURL, tranId } });
      return;
    }

    res.status(400).json({
      success: false,
      message: sslData.failedreason || "Failed to initialize SSLCommerz payment",
    });
  } catch (err) {
    console.error("Payment init error:", err);
    res.status(500).json({ success: false, message: "Payment initialization failed" });
  }
});

// POST /api/v1/payment/success
router.post("/success", async (req: Request, res: Response) => {
  const tranId = String(req.query.tran_id || req.body?.tran_id || "");
  const eventId = String(req.query.event_id || "");
  const valId = String(req.body?.val_id || "");

  try {
    await ensurePaymentsTable();
    const result = await pgPool.query(
      `UPDATE payments SET status = 'PAID', val_id = $1, updated_at = NOW()
       WHERE tran_id = $2 RETURNING event_id, user_email`,
      [valId, tranId]
    );

    const row = result.rows[0];
    if (row) {
      const db = await getDb();
      const targetEventId = ObjectId.isValid(row.event_id)
        ? new ObjectId(row.event_id)
        : row.event_id;

      await db.collection("joins").updateOne(
        { eventId: String(row.event_id), userEmail: row.user_email },
        {
          $setOnInsert: {
            eventId: String(row.event_id),
            userEmail: row.user_email,
            tranId,
            joinedAt: new Date(),
          },
        },
        { upsert: true }
      );

      if (ObjectId.isValid(row.event_id)) {
        await db
          .collection("events")
          .updateOne({ _id: targetEventId as ObjectId }, { $inc: { participants: 1 } });
      }
    }

    res.redirect(`${FRONTEND_URL}/events/${encodeURIComponent(eventId)}?payment=success`);
  } catch (err) {
    console.error("Payment success callback error:", err);
    res.redirect(`${FRONTEND_URL}/events/${encodeURIComponent(eventId)}?payment=error`);
  }
});

// POST /api/v1/payment/fail
router.post("/fail", async (req: Request, res: Response) => {
  const tranId = String(req.query.tran_id || req.body?.tran_id || "");
  const eventId = String(req.query.event_id || "");
  await ensurePaymentsTable().catch(() => {});
  await pgPool
    .query(`UPDATE payments SET status = 'FAILED', updated_at = NOW() WHERE tran_id = $1`, [tranId])
    .catch(() => {});
  res.redirect(`${FRONTEND_URL}/events/${encodeURIComponent(eventId)}?payment=failed`);
});

// POST /api/v1/payment/cancel
router.post("/cancel", async (req: Request, res: Response) => {
  const tranId = String(req.query.tran_id || req.body?.tran_id || "");
  const eventId = String(req.query.event_id || "");
  await ensurePaymentsTable().catch(() => {});
  await pgPool
    .query(`UPDATE payments SET status = 'CANCELLED', updated_at = NOW() WHERE tran_id = $1`, [tranId])
    .catch(() => {});
  res.redirect(`${FRONTEND_URL}/events/${encodeURIComponent(eventId)}?payment=cancelled`);
});

export default router;
