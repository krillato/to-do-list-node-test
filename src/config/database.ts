import type { ITodoRepository } from "../repositories/todo.repository";
import { InMemoryTodoRepository } from "../repositories/inMemory.todo.repository";
// import { MongoTodoRepository } from "../repositories/mongo.todo.repository";

/**
 * ★ จุดสลับแหล่งข้อมูล (Dependency wiring)
 *
 * ตอนนี้ใช้ in-memory
 *
 * วันหน้าจะต่อ DB จริง:
 *   - TODO: await connectMongo(process.env.MONGO_URI)
 *   - เปลี่ยนบรรทัดล่างเป็น: export const todoRepository = new MongoTodoRepository();
 * service/controller ไม่ต้องแก้ เพราะผูกกับ interface ITodoRepository
 */
export const todoRepository: ITodoRepository = new InMemoryTodoRepository();
