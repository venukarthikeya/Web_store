import "dotenv/config";
import express, { type Request, type Response } from "express";
import cors from "cors";
import { createClient } from "@supabase/supabase-js";

const app = express();
const port = Number(process.env.PORT) || 4000;
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";

app.use(
  cors({
    origin: frontendUrl,
    methods: ["POST", "GET"],
  })
);
app.use(express.json({ limit: "32kb" }));

// Simple in-memory rate limit: max 5 requests per IP per 10 minutes
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

const VALID_SLUGS = new Set(["restaurant", "salon", "gym", "clinic", "custom"]);

app.get("/health", (_req: Request, res: Response) => {
  res.json({ ok: true });
});

app.post("/api/requests", async (req: Request, res: Response) => {
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (typeof forwarded === "string" ? forwarded.split(",")[0]?.trim() : "") ||
    req.ip ||
    "unknown";

  if (isRateLimited(ip)) {
    res.status(429).json({
      error: "Too many requests. Please wait a few minutes and try again.",
    });
    return;
  }

  const body = (req.body ?? {}) as Record<string, unknown>;

  // Honeypot check: if filled, silently pretend success
  if (typeof body.company_fax === "string" && body.company_fax.trim() !== "") {
    res.json({ ok: true });
    return;
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const businessName =
    typeof body.businessName === "string" ? body.businessName.trim() : "";
  const businessType =
    typeof body.businessType === "string" ? body.businessType.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const websiteSlug =
    typeof body.websiteSlug === "string" ? body.websiteSlug.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 120) {
    res.status(400).json({ error: "Please enter your name." });
    return;
  }
  if (!businessName || businessName.length > 160) {
    res.status(400).json({ error: "Please enter your business name." });
    return;
  }
  if (!businessType || businessType.length > 80) {
    res.status(400).json({ error: "Please enter or select your business type." });
    return;
  }
  if (!phone && !email) {
    res.status(400).json({
      error: "Please provide either a phone number or an email address.",
    });
    return;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }
  if (!VALID_SLUGS.has(websiteSlug)) {
    res.status(400).json({ error: "Please choose a valid website option." });
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    res.status(503).json({
      error:
        "Request storage is not configured yet. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in backend/.env.",
    });
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
  });

  const { error } = await supabase.from("requests").insert({
    name,
    business_name: businessName,
    business_type: businessType,
    phone: phone || null,
    email: email || null,
    website_slug: websiteSlug,
    message: message || null,
  });

  if (error) {
    res.status(500).json({
      error: "Could not save your request right now. Please try again.",
    });
    return;
  }

  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
