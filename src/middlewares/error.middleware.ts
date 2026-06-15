import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

/** Error ที่รู้ status code (โยนจาก service/controller ได้) */
export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "HttpError";
  }
}

/**
 * Centralized error handler — response รูปแบบเดียวกันทั้งระบบ
 * { error: { message, details? } }
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // zod validation error → 400
  if (err instanceof ZodError) {
    res.status(400).json({
      error: {
        message: "ข้อมูลไม่ถูกต้อง",
        details: err.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      },
    });
    return;
  }

  if (err instanceof HttpError) {
    res.status(err.status).json({ error: { message: err.message } });
    return;
  }

  // unknown → 500
  console.error("[Unhandled Error]", err);
  res.status(500).json({ error: { message: "Internal Server Error" } });
}
