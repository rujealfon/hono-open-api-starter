import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

import { users } from "./user";

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().unique().references(() => users.id, { onDelete: "cascade" }),
  firstName: text("first_name").notNull(),
  lastName: text("last_name"),
  bio: text("bio"),
  createdAt: timestamp("created_at").$defaultFn(() => new Date()),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
});

export const selectProfilesSchema = createSelectSchema(profiles);

export const insertProfilesSchema = createInsertSchema(profiles, {
  firstName: schema => schema.firstName.min(1).max(100),
}).omit({ id: true, userId: true, createdAt: true, updatedAt: true });

export const patchProfilesSchema = insertProfilesSchema.partial();
