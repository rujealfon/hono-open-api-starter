import { createRoute } from "@hono/zod-openapi";
import * as HttpStatusCodes from "stoker/http-status-codes";
import { jsonContent, jsonContentRequired } from "stoker/openapi/helpers";
import { createErrorSchema, IdParamsSchema } from "stoker/openapi/schemas";

import { patchProfilesSchema, selectProfilesSchema } from "@/app/models/profile";
import { notFoundSchema } from "@/lib/constants";
import { createRouter } from "@/lib/create-app";
import * as handlers from "@/app/http/controllers/profile.controller";

const tags = ["Profiles"];
const security = [{ Bearer: [] }];

export const getProfile = createRoute({
  path: "/profiles/{id}",
  method: "get",
  tags,
  security,
  request: { params: IdParamsSchema },
  responses: {
    [HttpStatusCodes.OK]: jsonContent(selectProfilesSchema, "The user profile"),
    [HttpStatusCodes.NOT_FOUND]: jsonContent(notFoundSchema, "Profile not found"),
    [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
      createErrorSchema(IdParamsSchema),
      "Invalid id error",
    ),
  },
});

export const patchProfile = createRoute({
  path: "/profiles/{id}",
  method: "patch",
  tags,
  security,
  request: {
    params: IdParamsSchema,
    body: jsonContentRequired(patchProfilesSchema, "Profile fields to update"),
  },
  responses: {
    [HttpStatusCodes.OK]: jsonContent(selectProfilesSchema, "The updated profile"),
    [HttpStatusCodes.NOT_FOUND]: jsonContent(notFoundSchema, "Profile not found"),
    [HttpStatusCodes.FORBIDDEN]: jsonContent(
      notFoundSchema,
      "Cannot update another user's profile",
    ),
    [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
      createErrorSchema(patchProfilesSchema).or(createErrorSchema(IdParamsSchema)),
      "Validation error",
    ),
  },
});

export type GetProfileRoute = typeof getProfile;
export type PatchProfileRoute = typeof patchProfile;

const router = createRouter()
  .openapi(getProfile, handlers.getProfile)
  .openapi(patchProfile, handlers.patchProfile);

export default router;
