import { Router } from "express";
import { updatePreferencesSchema } from "@starter/shared/validators/finance";
import { getAuth, requireAuth } from "../middleware/auth";
import { jsonBody } from "../middleware/body";
import { requireTrustedOrigin } from "../middleware/origin";
import {
  getPreferences,
  updatePreferences,
} from "../services/preferences.service";

// Small per-account app settings (for example the limit reminder switch).
export const preferencesRouter = Router();

preferencesRouter.use(requireAuth, requireTrustedOrigin);

preferencesRouter.get("/", async (req, res) => {
  res.json({ data: await getPreferences(getAuth(req).user.id) });
});

preferencesRouter.patch("/", jsonBody, async (req, res) => {
  const input = updatePreferencesSchema.parse(req.body);
  res.json({ data: await updatePreferences(getAuth(req).user.id, input) });
});
