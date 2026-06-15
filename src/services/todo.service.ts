import type { ITodoRepository } from "../repositories/todo.repository";
import type { Todo, NewTodo, UpdateTodo } from "../models/todo.model";
import { HttpError } from "../middlewares/error.middleware";

/**
 * Business logic — ผูกกับ ITodoRepository (interface) ไม่ใช่ Array ตรงๆ
 * ไม่รู้จัก req/res (เทสได้โดยไม่ต้องยิง HTTP)
 */
export class TodoService {
  constructor(private readonly repo: ITodoRepository) {}

  list(filter?: { completed?: boolean }): Promise<Todo[]> {
    return this.repo.findAll(filter);
  }

  async getById(id: string): Promise<Todo> {
    const todo = await this.repo.findById(id);
    if (!todo) throw new HttpError(404, `ไม่พบ todo id=${id}`);
    return todo;
  }

  create(data: NewTodo): Promise<Todo> {
    return this.repo.create(data);
  }

  async replace(id: string, data: Required<UpdateTodo>): Promise<Todo> {
    const updated = await this.repo.update(id, data);
    if (!updated) throw new HttpError(404, `ไม่พบ todo id=${id}`);
    return updated;
  }

  async update(id: string, data: UpdateTodo): Promise<Todo> {
    const updated = await this.repo.update(id, data);
    if (!updated) throw new HttpError(404, `ไม่พบ todo id=${id}`);
    return updated;
  }

  async remove(id: string): Promise<void> {
    const ok = await this.repo.delete(id);
    if (!ok) throw new HttpError(404, `ไม่พบ todo id=${id}`);
  }
}
