import type { RequestHandler } from "express";
import type { ZodSchema } from "zod";

export function validateBody(schema: ZodSchema): RequestHandler {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(Object.assign(new Error("Validation failed"), { status: 422, code: "VALIDATION_ERROR", details: result.error.issues }));
    }
    req.body = result.data;
    return next();
  };
}
