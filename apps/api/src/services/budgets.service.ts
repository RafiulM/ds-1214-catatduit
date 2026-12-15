import { and, asc, eq } from "drizzle-orm";
import type { BudgetDto } from "@starter/shared/types";
import type { UpsertBudgetInput } from "@starter/shared/validators/finance";
import { db } from "../db";
import { budgets } from "../db/schema";

// A fresh account starts with the same limits the app shows on day one.
export const DEFAULT_DAILY_BUDGET = 150_000;
export const DEFAULT_MONTHLY_BUDGET = 5_500_000;

export async function getBudgets(userId: string): Promise<BudgetDto[]> {
  await db
    .insert(budgets)
    .values([
      {
        userId,
        period: "daily",
        amount: DEFAULT_DAILY_BUDGET.toFixed(2),
      },
      {
        userId,
        period: "monthly",
        amount: DEFAULT_MONTHLY_BUDGET.toFixed(2),
      },
    ])
    .onConflictDoNothing({ target: [budgets.userId, budgets.period] });

  const rows = await db
    .select({ period: budgets.period, amount: budgets.amount })
    .from(budgets)
    .where(and(eq(budgets.userId, userId), eq(budgets.isActive, true)))
    .orderBy(asc(budgets.period));

  return rows.map((row) => ({ period: row.period, amount: Number(row.amount) }));
}

export async function upsertBudget(
  userId: string,
  input: UpsertBudgetInput,
): Promise<BudgetDto> {
  const amount = input.amount.toFixed(2);
  const [row] = await db
    .insert(budgets)
    .values({ userId, period: input.period, amount, isActive: true })
    .onConflictDoUpdate({
      target: [budgets.userId, budgets.period],
      set: { amount, isActive: true, updatedAt: new Date() },
    })
    .returning({ period: budgets.period, amount: budgets.amount });
  return { period: row.period, amount: Number(row.amount) };
}
