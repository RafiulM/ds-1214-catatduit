import { Router } from "express";
import {
  createTransactionSchema,
  listTransactionsSchema,
  transactionIdSchema,
  updateTransactionSchema,
} from "@starter/shared/validators/finance";
import { HttpError } from "../lib/http-error";
import { getAuth, requireAuth } from "../middleware/auth";
import { jsonBody } from "../middleware/body";
import { requireTrustedOrigin } from "../middleware/origin";
import {
  createTransaction,
  deleteTransaction,
  getTransaction,
  listTransactions,
  updateTransaction,
} from "../services/transactions.service";

// Transaction history: CRUD with search, type, category, and date filters.
// Every query is scoped to the verified session's user.
export const transactionsRouter = Router();

transactionsRouter.use(requireAuth, requireTrustedOrigin);

transactionsRouter.get("/", async (req, res) => {
  const query = listTransactionsSchema.parse(req.query);
  res.json(await listTransactions(getAuth(req).user.id, query));
});

transactionsRouter.post("/", jsonBody, async (req, res) => {
  const input = createTransactionSchema.parse(req.body);
  const { transaction, created } = await createTransaction(
    getAuth(req).user.id,
    input,
  );
  if (created)
    res
      .status(201)
      .location(`/api/transactions/${transaction.id}`)
      .json({ data: transaction });
  else res.status(200).json({ data: transaction });
});

transactionsRouter.get("/:id", async (req, res) => {
  const id = transactionIdSchema.parse(req.params.id);
  const transaction = await getTransaction(getAuth(req).user.id, id);
  if (!transaction)
    throw new HttpError(404, "NOT_FOUND", "Transaction not found.");
  res.json({ data: transaction });
});

transactionsRouter.patch("/:id", jsonBody, async (req, res) => {
  const id = transactionIdSchema.parse(req.params.id);
  const input = updateTransactionSchema.parse(req.body);
  const transaction = await updateTransaction(
    getAuth(req).user.id,
    id,
    input,
  );
  if (!transaction)
    throw new HttpError(404, "NOT_FOUND", "Transaction not found.");
  res.json({ data: transaction });
});

transactionsRouter.delete("/:id", async (req, res) => {
  const id = transactionIdSchema.parse(req.params.id);
  if (!(await deleteTransaction(getAuth(req).user.id, id)))
    throw new HttpError(404, "NOT_FOUND", "Transaction not found.");
  res.status(204).end();
});
