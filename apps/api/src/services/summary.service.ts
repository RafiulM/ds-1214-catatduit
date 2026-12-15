import { and, asc, desc, eq, gte, lte, sql } from "drizzle-orm";
import type { MonthSummaryDto } from "@starter/shared/types";
import { db } from "../db";
import { categories, transactions } from "../db/schema";

// Monthly recap and analysis numbers, aggregated from the transaction rows so
// they are always in step with what the user recorded.
export async function getMonthSummary(
  userId: string,
  month: string,
): Promise<MonthSummaryDto> {
  const [year, monthNumber] = month.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const start = `${month}-01`;
  const end = `${month}-${String(daysInMonth).padStart(2, "0")}`;
  const inMonth = and(
    eq(transactions.userId, userId),
    gte(transactions.transactionDate, start),
    lte(transactions.transactionDate, end),
  );

  const [totals, byCategory, byDay] = await Promise.all([
    db
      .select({ type: transactions.type, total: sql<string>`sum(${transactions.amount})` })
      .from(transactions)
      .where(inMonth)
      .groupBy(transactions.type),
    db
      .select({
        categoryId: transactions.categoryId,
        name: categories.name,
        icon: categories.icon,
        color: categories.color,
        total: sql<string>`sum(${transactions.amount})`,
      })
      .from(transactions)
      .innerJoin(categories, eq(categories.id, transactions.categoryId))
      .where(and(inMonth, eq(transactions.type, "expense")))
      .groupBy(
        transactions.categoryId,
        categories.name,
        categories.icon,
        categories.color,
      )
      .orderBy(desc(sql`sum(${transactions.amount})`), asc(categories.name)),
    db
      .select({
        day: sql<string>`to_char(${transactions.transactionDate}, 'DD')`,
        total: sql<string>`sum(${transactions.amount})`,
      })
      .from(transactions)
      .where(and(inMonth, eq(transactions.type, "expense")))
      .groupBy(sql`to_char(${transactions.transactionDate}, 'DD')`),
  ]);

  const income = Number(totals.find((row) => row.type === "income")?.total ?? 0);
  const expense = Number(totals.find((row) => row.type === "expense")?.total ?? 0);
  const dayTotals = new Map(
    byDay.map((row) => [Number(row.day), Number(row.total)]),
  );
  const daily = Array.from({ length: daysInMonth }, (_, index) => ({
    day: index + 1,
    amount: dayTotals.get(index + 1) ?? 0,
  }));

  return {
    month,
    income,
    expense,
    daily,
    categories: byCategory.map((row) => ({
      categoryId: row.categoryId,
      name: row.name,
      icon: row.icon,
      color: row.color,
      amount: Number(row.total),
    })),
  };
}
