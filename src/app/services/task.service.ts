import { eq } from "drizzle-orm";
import { z } from "zod";

import db from "@/database";
import { insertTasksSchema, patchTasksSchema, tasks } from "@/app/models/task";

export type InsertTask = z.infer<typeof insertTasksSchema>;
export type PatchTask = z.infer<typeof patchTasksSchema>;

export async function listTasks() {
  return db.query.tasks.findMany();
}

export async function createTask(data: InsertTask) {
  const [inserted] = await db.insert(tasks).values(data).returning();
  return inserted;
}

export async function getTask(id: number) {
  return db.query.tasks.findFirst({
    where(fields, operators) {
      return operators.eq(fields.id, id);
    },
  });
}

export async function patchTask(id: number, data: PatchTask) {
  const [updated] = await db.update(tasks)
    .set(data)
    .where(eq(tasks.id, id))
    .returning();
  return updated ?? null;
}

export async function removeTask(id: number) {
  const result = await db.delete(tasks)
    .where(eq(tasks.id, id))
    .returning();
  return result.length > 0;
}
