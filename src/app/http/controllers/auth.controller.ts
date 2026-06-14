import * as HttpStatusCodes from "stoker/http-status-codes";
import * as HttpStatusPhrases from "stoker/http-status-phrases";

import type { AppRouteHandler } from "@/lib/types";
import type { LoginRoute, MeRoute, RegisterRoute } from "@/routes/auth";

import * as AuthService from "@/app/services/auth.service";

export const register: AppRouteHandler<RegisterRoute> = async (c) => {
  const { email, password, firstName, lastName } = c.req.valid("json");

  const result = await AuthService.register(email, password, firstName, lastName);

  if (!result) {
    return c.json({ message: "Email already taken" }, HttpStatusCodes.CONFLICT);
  }

  return c.json(result, HttpStatusCodes.CREATED);
};

export const login: AppRouteHandler<LoginRoute> = async (c) => {
  const { email, password } = c.req.valid("json");

  const result = await AuthService.login(email, password);

  if (!result) {
    return c.json({ message: HttpStatusPhrases.UNAUTHORIZED }, HttpStatusCodes.UNAUTHORIZED);
  }

  return c.json(result, HttpStatusCodes.OK);
};

export const me: AppRouteHandler<MeRoute> = async (c) => {
  const { sub } = c.get("jwtPayload");

  const user = await AuthService.me(sub);

  if (!user) {
    return c.json({ message: HttpStatusPhrases.NOT_FOUND }, HttpStatusCodes.NOT_FOUND);
  }

  return c.json(user, HttpStatusCodes.OK);
};
