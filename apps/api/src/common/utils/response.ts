import type { Response } from "express";

export function ok<T>(res: Response, message: string, data: T, meta: Record<string, unknown> = {}) {
  return res.json({ success: true, message, data, meta });
}

export function created<T>(res: Response, message: string, data: T) {
  return res.status(201).json({ success: true, message, data, meta: {} });
}
