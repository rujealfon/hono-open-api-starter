import bcrypt from "bcryptjs";
import { sign } from "hono/jwt";

import env from "@/env";
import db from "@/database";
import { users } from "@/app/models/user";
import { profiles } from "@/app/models/profile";

export async function register(email: string, password: string, firstName: string, lastName?: string | null) {
  const existing = await db.query.users.findFirst({
    where(fields, { eq }) {
      return eq(fields.email, email);
    },
  });

  if (existing) {
    return null;
  }

  const hashed = await bcrypt.hash(password, 10);

  const [user] = await db.insert(users).values({ email, password: hashed }).returning();
  const { password: _, ...safeUser } = user;

  await db.insert(profiles).values({
    userId: user.id,
    firstName,
    lastName: lastName ?? null,
  });

  const token = await sign({ sub: user.id, email: user.email }, env.JWT_SECRET, "HS256");

  return { token, user: safeUser };
}

export async function login(email: string, password: string) {
  const user = await db.query.users.findFirst({
    where(fields, { eq }) {
      return eq(fields.email, email);
    },
  });

  if (!user) return null;

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return null;

  const { password: _, ...safeUser } = user;

  const token = await sign({ sub: user.id, email: user.email }, env.JWT_SECRET, "HS256");

  return { token, user: safeUser };
}

export async function me(userId: number) {
  const user = await db.query.users.findFirst({
    where(fields, { eq }) {
      return eq(fields.id, userId);
    },
    with: {
      profile: true,
    },
  });

  if (!user) return null;

  const { password: _, ...safeUser } = user;
  return safeUser;
}
