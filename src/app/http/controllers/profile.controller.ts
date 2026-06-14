import * as HttpStatusCodes from "stoker/http-status-codes";
import * as HttpStatusPhrases from "stoker/http-status-phrases";

import type { AppRouteHandler } from "@/lib/types";
import type { GetProfileRoute, PatchProfileRoute } from "@/routes/profiles";

import * as ProfileService from "@/app/services/profile.service";

export const getProfile: AppRouteHandler<GetProfileRoute> = async (c) => {
  const { id } = c.req.valid("param");

  const profile = await ProfileService.getProfileByUserId(id);

  if (!profile) {
    return c.json({ message: HttpStatusPhrases.NOT_FOUND }, HttpStatusCodes.NOT_FOUND);
  }

  return c.json(profile, HttpStatusCodes.OK);
};

export const patchProfile: AppRouteHandler<PatchProfileRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const { sub } = c.get("jwtPayload");

  if (id !== sub) {
    return c.json({ message: HttpStatusPhrases.FORBIDDEN }, HttpStatusCodes.FORBIDDEN);
  }

  const updates = c.req.valid("json");

  const profile = await ProfileService.patchProfile(id, updates);

  if (!profile) {
    return c.json({ message: HttpStatusPhrases.NOT_FOUND }, HttpStatusCodes.NOT_FOUND);
  }

  return c.json(profile, HttpStatusCodes.OK);
};
