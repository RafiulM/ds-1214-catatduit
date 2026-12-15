import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { BudgetDto, PreferencesDto } from "@starter/shared/types";
import type {
  CreateTransactionInput,
  UpdatePreferencesInput,
  UpdateTransactionInput,
  UpsertBudgetInput,
} from "@starter/shared/validators/finance";
import {
  createTransaction,
  deleteTransaction,
  updatePreferences,
  updateTransaction,
  upsertBudget,
} from "./api";
import {
  budgetsQuery,
  categoriesQuery,
  exportTransactionsQuery,
  financeKeys,
  monthSummaryQuery,
  preferencesQuery,
  transactionsQuery,
  type TransactionFilters,
} from "./queries";

// Custom hooks are the only way screens touch CatatDuit data.

export function useCategories() {
  return useQuery(categoriesQuery());
}

export function useTransactions(filters: TransactionFilters) {
  return useInfiniteQuery(transactionsQuery(filters));
}

export function useMonthSummary(month: string) {
  return useQuery(monthSummaryQuery(month));
}

export function useBudgets() {
  return useQuery(budgetsQuery());
}

export function usePreferences() {
  return useQuery(preferencesQuery());
}

export function useExportTransactions(
  from: string,
  to: string,
  enabled: boolean,
) {
  return useQuery({ ...exportTransactionsQuery(from, to), enabled });
}

// Any change to a transaction changes both lists and monthly summaries.
function invalidateTransactions(
  queryClient: ReturnType<typeof useQueryClient>,
) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: financeKeys.transactions }),
    queryClient.invalidateQueries({ queryKey: financeKeys.summaries }),
  ]);
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateTransactionInput) => createTransaction(input),
    onSuccess: () => invalidateTransactions(queryClient),
  });
}

export function useUpdateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: UpdateTransactionInput;
    }) => updateTransaction(id, input),
    onSuccess: () => invalidateTransactions(queryClient),
  });
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTransaction(id),
    onSuccess: () => invalidateTransactions(queryClient),
  });
}

export function useUpsertBudget() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpsertBudgetInput) => upsertBudget(input),
    onSuccess: (budget) => {
      queryClient.setQueryData<BudgetDto[]>(financeKeys.budgets, (current) => {
        if (!current) return current;
        const others = current.filter((item) => item.period !== budget.period);
        const next = [...others, budget].sort((a, b) =>
          a.period === b.period ? 0 : a.period === "daily" ? -1 : 1,
        );
        return next;
      });
      return queryClient.invalidateQueries({ queryKey: financeKeys.budgets });
    },
  });
}

export function useUpdatePreferences() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdatePreferencesInput) => updatePreferences(input),
    onSuccess: (preferences: PreferencesDto) => {
      queryClient.setQueryData(financeKeys.preferences, preferences);
    },
  });
}
