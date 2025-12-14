const request = require("supertest");
const app = require("../src/app");

describe("Tasks API", () => {
  it("GET /api/tasks should return array", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("POST /api/tasks should create task", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "Estudiar DevOps" });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Estudiar DevOps");
  });

  it("PATCH /api/tasks/:id/toggle should toggle done", async () => {
    const created = await request(app).post("/api/tasks").send({ title: "Toggle me" });
    const id = created.body.id;

    const toggled = await request(app).patch(`/api/tasks/${id}/toggle`);
    expect(toggled.statusCode).toBe(200);
    expect([0,1]).toContain(toggled.body.done);
  });
});
