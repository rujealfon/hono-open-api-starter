import { jwt } from "hono/jwt";

import env from "@/env";

export function authMiddleware() {
  return jwt({ secret: env.JWT_SECRET, alg: "HS256" });
}
