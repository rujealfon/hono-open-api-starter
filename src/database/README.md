# database/

Drizzle ORM database connection. `index.ts` initializes the postgres client and the Drizzle instance with the schema from `app/models/`. The `migrations/` subdirectory contains Drizzle Kit generated SQL migration files — do not edit these by hand.
