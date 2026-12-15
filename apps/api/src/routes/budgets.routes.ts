import { Router } from "express";
import { upsertBudgetSchema } from "@starter/shared/validators/finance";
import { getAuth, requireAuth } from "../middleware/auth";
import { jsonBody } from "../middleware/body";
import { requireTrustedOrigin } from "../middleware/origin";
import { getBudgets, upsertBudget } from "../services/budgets.service";

// Daily and monthly spending limits for the signed-in account.
export const budgetsRouter = Router();

budgetsRouter.use(requireAuth, requireTrustedOrigin);

budgetsRouter.get("/", async (req, res) => {
  res.json({ data: await getBudgets(getAuth(req).user.id) });
});

budgetsRouter.put("/", jsonBody, async (req, res) => {
  const input = upsertBudgetSchema.parse(req.body);
  res.json({ data: await upsertBudget(getAuth(req).user.id, input) });
});
