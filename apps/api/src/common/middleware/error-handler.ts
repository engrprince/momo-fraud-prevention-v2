import type { ErrorRequestHandler, RequestHandler } from "express";
import { logger } from "../../config/logger.ts";

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    error: { code: "NOT_FOUND", details: [{ path: req.path }] }
  });
};

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  const status = Number(error.status ?? 500);
  const code = String(error.code ?? "INTERNAL_ERROR");
  logger.error("request_failed", {
    code,
    status,
    path: req.path,
    method: req.method,
    requestId: req.headers["x-request-id"]
  });
  res.status(status).json({
    success: false,
    message: status >= 500 ? "An unexpected error occurred" : error.message,
    error: {
      code,
      details: error.details ?? []
    }
  });
};
