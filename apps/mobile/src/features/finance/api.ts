import type {
  BudgetDto,
  CategoryDto,
  DataResponse,
  MonthSummaryDto,
  Paginated,
  PreferencesDto,
  TransactionDto,
} from "@starter/shared/types";
import type {
  CreateTransactionInput,
  ListTransactionsInput,
  UpdatePreferencesInput,
  UpdateTransactionInput,
  UpsertBudgetInput,
} from "@starter/shared/validators/finance";
import { apiFetch } from "@/lib/api/client";

// One function per endpoint, typed with the shared contract. Screens never
// call these directly: they use the hooks in ./hooks.ts.

export async function listCategories(signal?: AbortSignal) {
  const { data } = await apiFetch<{ data: CategoryDto[] }>("/api/categories", {
    signal,
  });
  return data;
}

export function listTransactions(
  params: ListTransactionsInput,
  signal?: AbortSignal,
) {
  return apiFetch<Paginated<TransactionDto>>("/api/transactions", {
    query: {
      limit: params.limit,
      offset: params.offset,
      search: params.search,
      type: params.type,
      categoryId: params.categoryId,
      from: params.from,
      to: params.to,
    },
    signal,
  });
}

export async function createTransaction(input: CreateTransactionInput) {
  const { data } = await apiFetch<DataResponse<TransactionDto>>(
    "/api/transactions",
    { method: "POST", body: input },
  );
  return data;
}

export async function updateTransaction(
  id: string,
  input: UpdateTransactionInput,
) {
  const { data } = await apiFetch<DataResponse<TransactionDto>>(
    `/api/transactions/${encodeURIComponent(id)}`,
    { method: "PATCH", body: input },
  );
  return data;
}

export function deleteTransaction(id: string) {
  return apiFetch<void>(`/api/transactions/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function getMonthSummary(month: string, signal?: AbortSignal) {
  const { data } = await apiFetch<DataResponse<MonthSummaryDto>>(
    "/api/summary",
    { query: { month }, signal },
  );
  return data;
}

export async function getBudgets(signal?: AbortSignal) {
  const { data } = await apiFetch<{ data: BudgetDto[] }>("/api/budgets", {
    signal,
  });
  return data;
}

export async function upsertBudget(input: UpsertBudgetInput) {
  const { data } = await apiFetch<DataResponse<BudgetDto>>("/api/budgets", {
    method: "PUT",
    body: input,
  });
  return data;
}

export async function getPreferences(signal?: AbortSignal) {
  const { data } = await apiFetch<DataResponse<PreferencesDto>>(
    "/api/preferences",
    { signal },
  );
  return data;
}

export async function updatePreferences(input: UpdatePreferencesInput) {
  const { data } = await apiFetch<DataResponse<PreferencesDto>>(
    "/api/preferences",
    { method: "PATCH", body: input },
  );
  return data;
}

// CSV export needs every row in the range; walk the pages until the API says
// there are no more.
export async function listAllTransactions(
  from: string,
  to: string,
  signal?: AbortSignal,
) {
  const items: TransactionDto[] = [];
  let offset = 0;
  for (;;) {
    const page = await listTransactions(
      { from, to, limit: 100, offset },
      signal,
    );
    items.push(...page.data);
    if (!page.meta.hasMore) break;
    offset = page.meta.offset + page.meta.limit;
    if (offset >= 1_000_000) break;
  }
  return items;
}
