# routes/

Route modules. Each file combines OpenAPI route definitions (`createRoute()`), type exports, and router assembly (`createRouter().openapi()`) in one place. `index.ts` handles the root `/` endpoint. Add one file per resource (e.g. `users.ts`, `posts.ts`). Test files live alongside their route file (e.g. `tasks.test.ts` next to `tasks.ts`).
