import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import env from "@/env";

import * as schema from "@/app/models/task";

const client = postgres(env.DATABASE_URL);

const db = drizzle(client, {
  schema,
});

export default db;
