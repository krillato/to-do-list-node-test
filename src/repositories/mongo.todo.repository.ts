import type { Todo, NewTodo, UpdateTodo } from "../models/todo.model";
import type { ITodoRepository } from "./todo.repository";

/**
 * ★ STUB เผื่ออนาคต — ตัวอย่างการต่อ DB จริง (เช่น MongoDB)
 *
 * วันหน้าจะต่อ database จริง:
 *   1) npm install mongodb (หรือ mongoose/prisma)
 *   2) implement method เหล่านี้ให้ครบ
 *   3) สลับ binding ที่ config/database.ts → ใช้ class นี้แทน InMemory
 *   โดย service/controller "ไม่ต้องแก้เลย" เพราะผูกกับ ITodoRepository
 *
 * ตอนนี้ยัง throw ไว้ เพราะโจทย์กำหนด "ห้ามต่อ database"
 */
export class MongoTodoRepository implements ITodoRepository {
  async findAll(_filter?: { completed?: boolean }): Promise<Todo[]> {
    throw new Error("MongoTodoRepository ยังไม่ implement (โจทย์ห้ามต่อ DB)");
  }
  async findById(_id: string): Promise<Todo | null> {
    throw new Error("not implemented");
  }
  async create(_data: NewTodo): Promise<Todo> {
    throw new Error("not implemented");
  }
  async update(_id: string, _data: UpdateTodo): Promise<Todo | null> {
    throw new Error("not implemented");
  }
  async delete(_id: string): Promise<boolean> {
    throw new Error("not implemented");
  }
}
