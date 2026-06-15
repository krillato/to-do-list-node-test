import type { Todo, NewTodo, UpdateTodo } from "../models/todo.model";

/**
 * ★ Repository contract (interface)
 * Service ผูกกับ interface นี้เท่านั้น ไม่รู้ว่าเบื้องหลังเป็น in-memory หรือ DB
 * method เป็น async/Promise ตั้งแต่แรก → วันหน้าต่อ DB จริงไม่ต้องรื้อ service
 */
export interface ITodoRepository {
  findAll(filter?: { completed?: boolean }): Promise<Todo[]>;
  findById(id: string): Promise<Todo | null>;
  create(data: NewTodo): Promise<Todo>;
  update(id: string, data: UpdateTodo): Promise<Todo | null>;
  delete(id: string): Promise<boolean>;
}
