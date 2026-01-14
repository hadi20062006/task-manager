import { Router } from "express";
import { randomUUID } from "crypto";
import { getDb } from "../db.js";

const router = Router();

// GET /api/tasks?status=&priority=&search=
router.get("/", async (req, res) => {
  const db = await getDb();

  const { status = "", priority = "", search = "" } = req.query;

  const where = [];
  const params = {};

  if (status) {
    where.push("status = :status");
    params[":status"] = status;
  }

  if (priority) {
    where.push("priority = :priority");
    params[":priority"] = priority;
  }

  if (search) {
    where.push("(title LIKE :q OR description LIKE :q OR assignee LIKE :q)");
    params[":q"] = `%${search}%`;
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

  const rows = await db.all(
    `
      SELECT * FROM tasks
      ${whereSql}
      ORDER BY datetime(updatedAt) DESC
    `,
    params
  );

  res.json(rows);
});

// GET /api/tasks/:id
router.get("/:id", async (req, res) => {
  const db = await getDb();
  const row = await db.get("SELECT * FROM tasks WHERE id = ?", req.params.id);
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json(row);
});

// POST /api/tasks
router.post("/", async (req, res) => {
  const db = await getDb();

  const id = randomUUID();
  const now = new Date().toISOString();

  const title = (req.body.title || "").trim();
  if (title.length < 3) {
    return res.status(400).json({ error: "Title must be at least 3 characters." });
  }

  const description = (req.body.description || "").trim();
  const priority = req.body.priority || "Medium";
  const status = req.body.status || "Pending";
  const assignee = (req.body.assignee || "").trim();

  await db.run(
    `
    INSERT INTO tasks (id, title, description, priority, status, assignee, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    id,
    title,
    description,
    priority,
    status,
    assignee,
    now,
    now
  );

  const created = await db.get("SELECT * FROM tasks WHERE id = ?", id);
  res.status(201).json(created);
});

// PATCH /api/tasks/:id
router.patch("/:id", async (req, res) => {
  const db = await getDb();
  const id = req.params.id;

  const existing = await db.get("SELECT * FROM tasks WHERE id = ?", id);
  if (!existing) return res.status(404).json({ error: "Not found" });

  const next = {
    title: req.body.title !== undefined ? String(req.body.title).trim() : existing.title,
    description: req.body.description !== undefined ? String(req.body.description).trim() : existing.description,
    priority: req.body.priority !== undefined ? req.body.priority : existing.priority,
    status: req.body.status !== undefined ? req.body.status : existing.status,
    assignee: req.body.assignee !== undefined ? String(req.body.assignee).trim() : existing.assignee
  };

  if (next.title.length < 3) {
    return res.status(400).json({ error: "Title must be at least 3 characters." });
  }

  const now = new Date().toISOString();

  await db.run(
    `
    UPDATE tasks
    SET title = ?, description = ?, priority = ?, status = ?, assignee = ?, updatedAt = ?
    WHERE id = ?
    `,
    next.title,
    next.description,
    next.priority,
    next.status,
    next.assignee,
    now,
    id
  );

  const updated = await db.get("SELECT * FROM tasks WHERE id = ?", id);
  res.json(updated);
});

// DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  const db = await getDb();
  const id = req.params.id;

  const result = await db.run("DELETE FROM tasks WHERE id = ?", id);
  if (result.changes === 0) return res.status(404).json({ error: "Not found" });

  res.status(204).end();
});

export default router;
