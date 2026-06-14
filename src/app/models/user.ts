import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").$defaultFn(() => new Date()),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
});

export const selectUsersSchema = createSelectSchema(users).omit({
  password: true,
});

export const insertUsersSchema = createInsertSchema(users, {
  email: schema => schema.email.email(),
  password: schema => schema.password.min(8),
}).omit({ id: true, createdAt: true, updatedAt: true });

export const loginSchema = insertUsersSchema.pick({ email: true, password: true });
