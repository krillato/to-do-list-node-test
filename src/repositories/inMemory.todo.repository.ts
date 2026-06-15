import { randomUUID } from "node:crypto";
import type { Todo, NewTodo, UpdateTodo } from "../models/todo.model";
import type { ITodoRepository } from "./todo.repository";

/**
 * In-memory implementation (ใช้ตอนนี้ — เก็บใน Array, ไม่ต่อ DB จริง)
 * ข้อมูลหายเมื่อ restart server
 */
export class InMemoryTodoRepository implements ITodoRepository {
  private todos: Todo[] = [];

  async findAll(filter?: { completed?: boolean }): Promise<Todo[]> {
    if (filter?.completed === undefined) return [...this.todos];
    return this.todos.filter((t) => t.completed === filter.completed);
  }

  async findById(id: string): Promise<Todo | null> {
    return this.todos.find((t) => t.id === id) ?? null;
  }

  async create(data: NewTodo): Promise<Todo> {
    const now = new Date().toISOString();
    const todo: Todo = {
      id: randomUUID(),
      title: data.title,
      completed: data.completed ?? false,
      createdAt: now,
      updatedAt: now,
    };
    this.todos.push(todo);
    return todo;
  }

  async update(id: string, data: UpdateTodo): Promise<Todo | null> {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) return null;
    if (data.title !== undefined) todo.title = data.title;
    if (data.completed !== undefined) todo.completed = data.completed;
    todo.updatedAt = new Date().toISOString();
    return todo;
  }

  async delete(id: string): Promise<boolean> {
    const idx = this.todos.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    this.todos.splice(idx, 1);
    return true;
  }

  /** helper สำหรับ test: ล้างข้อมูล */
  async clear(): Promise<void> {
    this.todos = [];
  }
}
