import type { NextFunction, Request, Response } from "express";
import { TodoService } from "../services/todo.service";
import { todoRepository } from "../config/database";
import {
  createTodoSchema,
  replaceTodoSchema,
  updateTodoSchema,
} from "../validators/todo.validator";

const service = new TodoService(todoRepository);

/**
 * Controller — อ่าน req, เรียก service, ส่ง res + status
 * ไม่ยุ่ง store ตรงๆ. ใช้ try/catch ส่ง error ไป errorHandler ผ่าน next()
 */
export const todoController = {
  // GET /api/todos?completed=true|false
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { completed } = req.query;
      const filter =
        completed === undefined
          ? undefined
          : { completed: completed === "true" };
      res.status(200).json(await service.list(filter));
    } catch (err) {
      next(err);
    }
  },

  // GET /api/todos/:id
  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.status(200).json(await service.getById(String(req.params.id)));
    } catch (err) {
      next(err);
    }
  },

  // POST /api/todos
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = createTodoSchema.parse(req.body);
      res.status(201).json(await service.create(data));
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/todos/:id
  async replace(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = replaceTodoSchema.parse(req.body);
      res.status(200).json(await service.replace(String(req.params.id), data));
    } catch (err) {
      next(err);
    }
  },

  // PATCH /api/todos/:id
  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = updateTodoSchema.parse(req.body);
      res.status(200).json(await service.update(String(req.params.id), data));
    } catch (err) {
      next(err);
    }
  },

  // DELETE /api/todos/:id
  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await service.remove(String(req.params.id));
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
