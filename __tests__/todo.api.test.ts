import request from "supertest";
import { createApp } from "../src/app";

const app = createApp();

describe("Todo API (integration, supertest)", () => {
  it("GET /health → 200 ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("CRUD flow เต็มรูปแบบ", async () => {
    // create
    const created = await request(app)
      .post("/api/todos")
      .send({ title: "write tests" });
    expect(created.status).toBe(201);
    const id = created.body.id;

    // list
    const list = await request(app).get("/api/todos");
    expect(list.status).toBe(200);
    expect(list.body.length).toBeGreaterThanOrEqual(1);

    // get by id
    const got = await request(app).get(`/api/todos/${id}`);
    expect(got.status).toBe(200);
    expect(got.body.title).toBe("write tests");

    // patch
    const patched = await request(app)
      .patch(`/api/todos/${id}`)
      .send({ completed: true });
    expect(patched.status).toBe(200);
    expect(patched.body.completed).toBe(true);

    // delete
    const del = await request(app).delete(`/api/todos/${id}`);
    expect(del.status).toBe(204);

    // get after delete → 404
    const after = await request(app).get(`/api/todos/${id}`);
    expect(after.status).toBe(404);
  });

  it("POST title ว่าง → 400 พร้อม error.message", async () => {
    const res = await request(app).post("/api/todos").send({ title: "" });
    expect(res.status).toBe(400);
    expect(res.body.error.message).toBeDefined();
  });

  it("route ที่ไม่มี → 404", async () => {
    const res = await request(app).get("/api/unknown");
    expect(res.status).toBe(404);
  });
});
