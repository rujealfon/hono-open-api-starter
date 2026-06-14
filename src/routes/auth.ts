import { createRoute, z } from "@hono/zod-openapi";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { jsonContent, jsonContentRequired } from "stoker/openapi/helpers";
import { createErrorSchema } from "stoker/openapi/schemas";

import { insertUsersSchema, loginSchema, selectUsersSchema } from "@/app/models/user";
import { insertProfilesSchema, selectProfilesSchema } from "@/app/models/profile";
import { notFoundSchema } from "@/lib/constants";
import { createRouter } from "@/lib/create-app";
import * as handlers from "@/app/http/controllers/auth.controller";

const tags = ["Auth"];

const registerBodySchema = insertUsersSchema.extend({
  firstName: insertProfilesSchema.shape.firstName,
  lastName: insertProfilesSchema.shape.lastName.optional(),
});

const authResponseSchema = z.object({
  token: z.string(),
  user: selectUsersSchema,
});

const meResponseSchema = selectUsersSchema.extend({
  profile: selectProfilesSchema.nullable(),
});

export const register = createRoute({
  path: "/auth/register",
  method: "post",
  tags,
  request: {
    body: jsonContentRequired(registerBodySchema, "Registration details"),
  },
  responses: {
    [HttpStatusCodes.CREATED]: jsonContent(authResponseSchema, "Registered successfully"),
    [HttpStatusCodes.CONFLICT]: jsonContent(z.object({ message: z.string() }), "Email already taken"),
    [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
      createErrorSchema(registerBodySchema),
      "Validation error",
    ),
  },
});

export const login = createRoute({
  path: "/auth/login",
  method: "post",
  tags,
  request: {
    body: jsonContentRequired(loginSchema, "Login credentials"),
  },
  responses: {
    [HttpStatusCodes.OK]: jsonContent(authResponseSchema, "Logged in successfully"),
    [HttpStatusCodes.UNAUTHORIZED]: jsonContent(z.object({ message: z.string() }), "Invalid credentials"),
    [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
      createErrorSchema(loginSchema),
      "Validation error",
    ),
  },
});

export const me = createRoute({
  path: "/auth/me",
  method: "get",
  tags,
  security: [{ Bearer: [] }],
  responses: {
    [HttpStatusCodes.OK]: jsonContent(meResponseSchema, "Current authenticated user"),
    [HttpStatusCodes.NOT_FOUND]: jsonContent(notFoundSchema, "User not found"),
    [HttpStatusCodes.UNAUTHORIZED]: jsonContent(z.object({ message: z.string() }), "Unauthorized"),
  },
});

export type RegisterRoute = typeof register;
export type LoginRoute = typeof login;
export type MeRoute = typeof me;

const router = createRouter()
  .openapi(register, handlers.register)
  .openapi(login, handlers.login)
  .openapi(me, handlers.me);

export default router;
