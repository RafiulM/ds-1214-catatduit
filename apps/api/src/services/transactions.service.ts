import { and, desc, eq, gte, ilike, lte, or, sql } from "drizzle-orm";
import type {
  TransactionDto,
  FinanceTransactionType,
} from "@starter/shared/types";
import type {
  CreateTransactionInput,
  ListTransactionsInput,
  UpdateTransactionInput,
} from "@starter/shared/validators/finance";
import { db } from "../db";
import { categories, transactions } from "../db/schema";
import { HttpError } from "../lib/http-error";
import { findUsableCategory } from "./categories.service";

// Public fields are selected explicitly; rows are always scoped by the
// verified session's user ID.
const fields = {
  id: transactions.id,
  type: transactions.type,
  amount: transactions.amount,
  note: transactions.note,
  transactionDate: transactions.transactionDate,
  clientId: transactions.clientId,
  createdAt: transactions.createdAt,
  updatedAt: transactions.updatedAt,
  categoryId: categories.id,
  categoryName: categories.name,
  categoryIcon: categories.icon,
  categoryColor: categories.color,
};

type TransactionRow = {
  id: string;
  type: FinanceTransactionType;
  amount: string;
  note: string;
  transactionDate: string;
  clientId: string;
  createdAt: Date;
  updatedAt: Date;
  categoryId: string;
  categoryName: string;
  categoryIcon: string;
  categoryColor: string;
};

function toDto(row: TransactionRow): TransactionDto {
  return {
    id: row.id,
    type: row.type,
    amount: Number(row.amount),
    note: row.note,
    transactionDate: row.transactionDate,
    clientId: row.clientId,
    category: {
      id: row.categoryId,
      name: row.categoryName,
      icon: row.categoryIcon,
      color: row.categoryColor,
    },
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function selectRows() {
  return db
    .select(fields)
    .from(transactions)
    .innerJoin(categories, eq(categories.id, transactions.categoryId));
}

async function readOwned(userId: string, id: string) {
  const [row] = await selectRows()
    .where(and(eq(transactions.id, id), eq(transactions.userId, userId)))
    .limit(1);
  return row ? toDto(row) : undefined;
}

export async function listTransactions(
  userId: string,
  query: ListTransactionsInput,
) {
  const conditions = [eq(transactions.userId, userId)];
  if (query.type) conditions.push(eq(transactions.type, query.type));
  if (query.categoryId)
    conditions.push(eq(transactions.categoryId, query.categoryId));
  if (query.from)
    conditions.push(gte(transactions.transactionDate, query.from));
  if (query.to) conditions.push(lte(transactions.transactionDate, query.to));
  if (query.search) {
    const escaped = query.search.replace(/[\\%_]/g, (char) => `\\${char}`);
    const pattern = `%${escaped}%`;
    const match = or(
      ilike(transactions.note, pattern),
      ilike(categories.name, pattern),
    );
    if (match) conditions.push(match);
  }

  const [rows, totals] = await Promise.all([
    selectRows()
      .where(and(...conditions))
      .orderBy(
        desc(transactions.transactionDate),
        desc(transactions.createdAt),
        desc(transactions.id),
      )
      .limit(query.limit + 1)
      .offset(query.offset),
    db
      .select({
        count: sql<string>`count(*)`,
        income: sql<string>`coalesce(sum(case when ${transactions.type} = 'income' then ${transactions.amount} else 0 end), 0)`,
        expense: sql<string>`coalesce(sum(case when ${transactions.type} = 'expense' then ${transactions.amount} else 0 end), 0)`,
      })
      .from(transactions)
      .innerJoin(categories, eq(categories.id, transactions.categoryId))
      .where(and(...conditions)),
  ]);

  return {
    data: rows.slice(0, query.limit).map(toDto),
    meta: {
      limit: query.limit,
      offset: query.offset,
      hasMore: rows.length > query.limit,
      summary: {
        count: Number(totals[0]?.count ?? 0),
        income: Number(totals[0]?.income ?? 0),
        expense: Number(totals[0]?.expense ?? 0),
      },
    },
  };
}

export async function getTransaction(userId: string, id: string) {
  return readOwned(userId, id);
}

// Idempotent by (account, clientId): a retried request returns the row that
// was saved the first time instead of adding a duplicate.
export async function createTransaction(
  userId: string,
  input: CreateTransactionInput,
) {
  const category = await findUsableCategory(userId, input.categoryId);
  if (!category) throw new HttpError(404, "NOT_FOUND", "Category not found.");
  if (category.type !== input.type)
    throw new HttpError(
      422,
      "VALIDATION_ERROR",
      "The category does not match the transaction type.",
    );

  const [inserted] = await db
    .insert(transactions)
    .values({
      userId,
      categoryId: input.categoryId,
      type: input.type,
      amount: input.amount.toFixed(2),
      note: input.note,
      transactionDate: input.transactionDate,
      clientId: input.clientId,
    })
    .onConflictDoNothing({
      target: [transactions.userId, transactions.clientId],
    })
    .returning({ id: transactions.id });

  if (inserted) {
    const transaction = await readOwned(userId, inserted.id);
    if (!transaction) throw new Error("Transaction vanished after insert.");
    return { transaction, created: true };
  }

  const [existing] = await db
    .select({ id: transactions.id })
    .from(transactions)
    .where(
      and(
        eq(transactions.userId, userId),
        eq(transactions.clientId, input.clientId),
      ),
    )
    .limit(1);
  if (!existing)
    throw new HttpError(409, "CONFLICT", "Could not save the transaction.");
  const transaction = await readOwned(userId, existing.id);
  if (!transaction) throw new Error("Transaction vanished after conflict.");
  return { transaction, created: false };
}

export async function updateTransaction(
  userId: string,
  id: string,
  input: UpdateTransactionInput,
) {
  const [existing] = await db
    .select({ id: transactions.id, type: transactions.type })
    .from(transactions)
    .where(and(eq(transactions.id, id), eq(transactions.userId, userId)))
    .limit(1);
  if (!existing) return undefined;

  if (input.categoryId) {
    const category = await findUsableCategory(userId, input.categoryId);
    if (!category)
      throw new HttpError(404, "NOT_FOUND", "Category not found.");
    if (category.type !== existing.type)
      throw new HttpError(
        422,
        "VALIDATION_ERROR",
        "The category does not match the transaction type.",
      );
  }

  const changes: Partial<typeof transactions.$inferInsert> = {};
  if (input.categoryId !== undefined) changes.categoryId = input.categoryId;
  if (input.amount !== undefined) changes.amount = input.amount.toFixed(2);
  if (input.note !== undefined) changes.note = input.note;
  if (input.transactionDate !== undefined)
    changes.transactionDate = input.transactionDate;

  const [updated] = await db
    .update(transactions)
    .set(changes)
    .where(and(eq(transactions.id, id), eq(transactions.userId, userId)))
    .returning({ id: transactions.id });
  if (!updated) return undefined;
  return readOwned(userId, updated.id);
}

export async function deleteTransaction(userId: string, id: string) {
  const [deleted] = await db
    .delete(transactions)
    .where(and(eq(transactions.id, id), eq(transactions.userId, userId)))
    .returning({ id: transactions.id });
  return Boolean(deleted);
}
