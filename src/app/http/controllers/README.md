# app/http/controllers/

Hono route handlers typed with `AppRouteHandler<R>`. Each handler validates input via `c.req.valid()`, delegates data operations to the corresponding service, and returns typed JSON responses. No direct database calls belong here.
