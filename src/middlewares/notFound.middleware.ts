import type { Request, Response } from "express";

/** จับ route ที่ไม่มีอยู่ → 404 */
export function notFound(req: Request, res: Response): void {
  res.status(404).json({
    error: { message: `ไม่พบเส้นทาง ${req.method} ${req.originalUrl}` },
  });
}
