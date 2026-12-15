import { Router } from "express";
import { noStore } from "../middleware/no-store";
import { adminRouter } from "./admin.routes";
import { budgetsRouter } from "./budgets.routes";
import { categoriesRouter } from "./categories.routes";
import { healthRouter } from "./health.routes";
import { notesRouter } from "./notes.routes";
import { preferencesRouter } from "./preferences.routes";
import { summaryRouter } from "./summary.routes";
import { transactionsRouter } from "./transactions.routes";

// Mounted at /api. Add a router per resource and register it here.
export const apiRouter = Router();

apiRouter.use(noStore);
apiRouter.use("/health", healthRouter);
apiRouter.use("/notes", notesRouter);
apiRouter.use("/categories", categoriesRouter);
apiRouter.use("/transactions", transactionsRouter);
apiRouter.use("/summary", summaryRouter);
apiRouter.use("/budgets", budgetsRouter);
apiRouter.use("/preferences", preferencesRouter);
apiRouter.use("/admin", adminRouter);
