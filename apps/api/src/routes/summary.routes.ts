import { Router } from "express";
import { summaryQuerySchema } from "@starter/shared/validators/finance";
import { getAuth, requireAuth } from "../middleware/auth";
import { requireTrustedOrigin } from "../middleware/origin";
import { getMonthSummary } from "../services/summary.service";

// Monthly recap + analysis numbers for one month (YYYY-MM).
export const summaryRouter = Router();

summaryRouter.use(requireAuth, requireTrustedOrigin);

summaryRouter.get("/", async (req, res) => {
  const { month } = summaryQuerySchema.parse(req.query);
  res.json({ data: await getMonthSummary(getAuth(req).user.id, month) });
});
