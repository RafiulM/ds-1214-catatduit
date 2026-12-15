import {
  infiniteQueryOptions,
  queryOptions,
} from "@tanstack/react-query";
import type { FinanceTransactionType } from "@starter/shared/types";
import {
  getBudgets,
  getMonthSummary,
  getPreferences,
  listAllTransactions,
  listCategories,
  listTransactions,
} from "./api";

export const FINANCE_PAGE_SIZE = 30;

export type TransactionFilters = {
  search?: string;
  type?: FinanceTransactionType;
  categoryId?: string;
  from?: string;
  to?: string;
};

// Hierarchical keys: every transaction list and every month summary starts
// with ["finance", …], so mutations invalidate both in one call.
export const financeKeys = {
  all: ["finance"] as const,
  categories: ["finance", "categories"] as const,
  transactions: ["finance", "transactions"] as const,
  lists: (filters: TransactionFilters) =>
    ["finance", "transactions", "list", filters] as const,
  exports: (from: string, to: string) =>
    ["finance", "transactions", "export", from, to] as const,
  summaries: ["finance", "summary"] as const,
  summary: (month: string) => ["finance", "summary", month] as const,
  budgets: ["finance", "budgets"] as const,
  preferences: ["finance", "preferences"] as const,
};

export function categoriesQuery() {
  return queryOptions({
    queryKey: financeKeys.categories,
    queryFn: ({ signal }) => listCategories(signal),
    staleTime: 5 * 60_000,
  });
}

export function transactionsQuery(filters: TransactionFilters) {
  return infiniteQueryOptions({
    queryKey: financeKeys.lists(filters),
    queryFn: ({ pageParam, signal }) =>
      listTransactions(
        { ...filters, limit: FINANCE_PAGE_SIZE, offset: pageParam },
        signal,
      ),
    initialPageParam: 0,
    getNextPageParam: ({ meta }) =>
      meta.hasMore ? meta.offset + meta.limit : undefined,
  });
}

export function exportTransactionsQuery(from: string, to: string) {
  return queryOptions({
    queryKey: financeKeys.exports(from, to),
    queryFn: ({ signal }) => listAllTransactions(from, to, signal),
  });
}

export function monthSummaryQuery(month: string) {
  return queryOptions({
    queryKey: financeKeys.summary(month),
    queryFn: ({ signal }) => getMonthSummary(month, signal),
  });
}

export function budgetsQuery() {
  return queryOptions({
    queryKey: financeKeys.budgets,
    queryFn: ({ signal }) => getBudgets(signal),
    staleTime: 5 * 60_000,
  });
}

export function preferencesQuery() {
  return queryOptions({
    queryKey: financeKeys.preferences,
    queryFn: ({ signal }) => getPreferences(signal),
    staleTime: 5 * 60_000,
  });
}
