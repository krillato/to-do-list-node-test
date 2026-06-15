import express, { type Express, type Request, type Response } from "express";
import swaggerUi from "swagger-ui-express";
import todoRoutes from "./routes/todo.routes";
import { openapiSpec } from "./docs/openapi";
import { notFound } from "./middlewares/notFound.middleware";
import { errorHandler } from "./middlewares/error.middleware";

/** สร้าง Express app (แยกจาก server เพื่อให้ test ด้วย supertest ได้) */
export function createApp(): Express {
  const app = express();

  app.use(express.json());

  // health check
  app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok", uptime: process.uptime() });
  });

  // API docs (Swagger UI)
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

  // routes
  app.use("/api/todos", todoRoutes);

  // 404 + error handler (ต้องอยู่ท้ายสุด)
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
