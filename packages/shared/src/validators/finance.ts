import { z } from "zod";

// CatatDuit input contract, shared by the Express API and the mobile app.
// Strict schemas reject unknown fields, including anything owner-shaped.

export const transactionTypeSchema = z.enum(["expense", "income"]);
export const budgetPeriodSchema = z.enum(["daily", "monthly"]);

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD.")
  .refine((value) => {
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }, "Use a real calendar date.");

export const monthSchema = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM.");

const amountSchema = z
  .number()
  .finite()
  .positive("Amount must be more than 0.")
  .max(999_999_999_999.99, "Amount is too large.");

const noteSchema = z.string().trim().max(160, "Keep the note under 160 characters.");

export const categoryIdSchema = z.uuid();
export const transactionIdSchema = z.uuid();

export const createTransactionSchema = z
  .object({
    categoryId: z.uuid(),
    type: transactionTypeSchema,
    amount: amountSchema,
    note: noteSchema.default(""),
    transactionDate: dateSchema,
    // Idempotency key from the device: sending the same transaction twice
    // (for example after a retry) never creates a duplicate row.
    clientId: z.string().trim().min(8).max(64),
  })
  .strict();

export const updateTransactionSchema = z
  .object({
    categoryId: z.uuid().optional(),
    amount: amountSchema.optional(),
    note: noteSchema.optional(),
    transactionDate: dateSchema.optional(),
  })
  .strict()
  .refine(
    (value) => Object.values(value).some((field) => field !== undefined),
    "Provide at least one field to update.",
  );

export const listTransactionsSchema = z
  .object({
    limit: z.coerce.number().int().min(1).max(100).default(30),
    offset: z.coerce.number().int().min(0).max(1_000_000).default(0),
    search: z.string().trim().max(100).optional(),
    type: transactionTypeSchema.optional(),
    categoryId: z.uuid().optional(),
    from: dateSchema.optional(),
    to: dateSchema.optional(),
  })
  .strict()
  .refine(
    (value) => !value.from || !value.to || value.from <= value.to,
    "The start date must be on or before the end date.",
  );

export const summaryQuerySchema = z.object({ month: monthSchema }).strict();

export const upsertBudgetSchema = z
  .object({ period: budgetPeriodSchema, amount: amountSchema })
  .strict();

export const updatePreferencesSchema = z
  .object({ reminderEnabled: z.boolean() })
  .strict();

export type TransactionType = z.infer<typeof transactionTypeSchema>;
export type BudgetPeriod = z.infer<typeof budgetPeriodSchema>;
export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionInput = z.infer<typeof updateTransactionSchema>;
export type ListTransactionsInput = z.infer<typeof listTransactionsSchema>;
export type SummaryQueryInput = z.infer<typeof summaryQuerySchema>;
export type UpsertBudgetInput = z.infer<typeof upsertBudgetSchema>;
export type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;
