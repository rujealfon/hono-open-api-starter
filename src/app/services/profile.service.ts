import { eq } from "drizzle-orm";
import { z } from "zod";

import db from "@/database";
import { profiles, patchProfilesSchema } from "@/app/models/profile";

export type PatchProfile = z.infer<typeof patchProfilesSchema>;

export async function getProfileByUserId(userId: number) {
  return db.query.profiles.findFirst({
    where(fields, { eq }) {
      return eq(fields.userId, userId);
    },
  });
}

export async function patchProfile(userId: number, data: PatchProfile) {
  const [updated] = await db.update(profiles)
    .set(data)
    .where(eq(profiles.userId, userId))
    .returning();
  return updated ?? null;
}
