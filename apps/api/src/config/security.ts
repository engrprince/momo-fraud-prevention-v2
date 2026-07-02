import cors from "cors";
import helmet from "helmet";
import type { Request, Response, NextFunction } from "express";
import { env } from "./env.ts";

export const helmetMiddleware = helmet({
  contentSecurityPolicy: false,
  crossOriginResourcePolicy: { policy: "same-site" }
});

export const corsMiddleware = cors({
  origin(origin, callback) {
    const allowed = env.ALLOWED_ORIGINS.split(",").map((value) => value.trim());
    if (!origin || allowed.includes(origin)) return callback(null, true);
    return callback(new Error("CORS origin denied"));
  },
  credentials: true
});

const requestCounts = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(max = 120, windowMs = 60_000) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip ?? "unknown";
    const current = requestCounts.get(key) ?? { count: 0, resetAt: Date.now() + windowMs };
    if (Date.now() > current.resetAt) {
      current.count = 0;
      current.resetAt = Date.now() + windowMs;
    }
    current.count += 1;
    requestCounts.set(key, current);
    if (current.count > max) {
      return res.status(429).json({ success: false, message: "Rate limit exceeded", error: { code: "RATE_LIMITED" } });
    }
    return next();
  };
}

export function requestSizeGuard(req: Request, res: Response, next: NextFunction) {
  const size = Number(req.headers["content-length"] ?? 0);
  if (size > env.MAX_UPLOAD_BYTES) {
    return res.status(413).json({ success: false, message: "Request too large", error: { code: "REQUEST_TOO_LARGE" } });
  }
  return next();
}
