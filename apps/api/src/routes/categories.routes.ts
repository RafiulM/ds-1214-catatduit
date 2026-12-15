import { Router } from "express";
import { getAuth, requireAuth } from "../middleware/auth";
import { requireTrustedOrigin } from "../middleware/origin";
import { listCategories } from "../services/categories.service";

// Built-in categories plus the signed-in account's own categories.
export const categoriesRouter = Router();

categoriesRouter.use(requireAuth, requireTrustedOrigin);

categoriesRouter.get("/", async (req, res) => {
  res.json({ data: await listCategories(getAuth(req).user.id) });
});
