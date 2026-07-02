import type { RequestHandler } from "express";
import { Platform } from "../../../../../packages/domain/src/platform.mjs";

export interface AuthenticatedRequest extends Express.Request {
  user?: Record<string, unknown>;
  platform: Platform;
}

export function authenticate(platform: Platform): RequestHandler {
  return (req, _res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      return next(Object.assign(new Error("Authentication required"), { status: 401, code: "UNAUTHENTICATED" }));
    }
    try {
      const user = platform.me(header.slice("Bearer ".length));
      (req as unknown as AuthenticatedRequest).user = user as unknown as Record<string, unknown>;
      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export function requirePermission(platform: Platform, permission: string): RequestHandler {
  return (req, _res, next) => {
    const authReq = req as unknown as AuthenticatedRequest;
    const user = platform.store.users.find((candidate) => candidate.id === authReq.user?.id);
    try {
      platform.requirePermission(user, permission, String(req.params.institutionId ?? req.body?.institutionId ?? req.query?.institutionId ?? ""));
      return next();
    } catch (error) {
      return next(error);
    }
  };
}
