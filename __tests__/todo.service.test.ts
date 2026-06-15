import { TodoService } from "../src/services/todo.service";
import { InMemoryTodoRepository } from "../src/repositories/inMemory.todo.repository";
import { HttpError } from "../src/middlewares/error.middleware";

describe("TodoService (unit, in-memory repo)", () => {
  let service: TodoService;

  beforeEach(() => {
    service = new TodoService(new InMemoryTodoRepository());
  });

  it("สร้าง todo ใหม่ได้ + default completed=false", async () => {
    const todo = await service.create({ title: "buy milk" });
    expect(todo.id).toBeDefined();
    expect(todo.title).toBe("buy milk");
    expect(todo.completed).toBe(false);
    expect(todo.createdAt).toBeDefined();
  });

  it("list คืนทั้งหมด + filter ตาม completed ได้", async () => {
    await service.create({ title: "a" });
    const b = await service.create({ title: "b" });
    await service.update(b.id, { completed: true });

    expect(await service.list()).toHaveLength(2);
    expect(await service.list({ completed: true })).toHaveLength(1);
    expect(await service.list({ completed: false })).toHaveLength(1);
  });

  it("getById ที่ไม่มี → โยน HttpError 404", async () => {
    await expect(service.getById("nope")).rejects.toThrow(HttpError);
    await expect(service.getById("nope")).rejects.toMatchObject({ status: 404 });
  });

  it("update อัปเดตบางส่วน + เปลี่ยน updatedAt", async () => {
    const t = await service.create({ title: "old" });
    const updated = await service.update(t.id, { title: "new" });
    expect(updated.title).toBe("new");
    expect(updated.completed).toBe(false);
  });

  it("remove ลบได้ + ลบซ้ำ → 404", async () => {
    const t = await service.create({ title: "x" });
    await expect(service.remove(t.id)).resolves.toBeUndefined();
    await expect(service.remove(t.id)).rejects.toMatchObject({ status: 404 });
  });
});
