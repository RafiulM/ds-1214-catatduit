// The JSON contract between the API and the mobile app. Timestamps cross the wire
// as ISO strings, so these are the shapes the app actually receives.

export type ApiErrorBody = {
  error: {
    code: string;
    message: string;
    details?: { field: string; message: string }[];
  };
};

export type PageMeta = {
  limit: number;
  offset: number;
  hasMore: boolean;
  // Finance lists add totals for every row matching the filters, not only the
  // rows on the returned page.
  summary?: { count: number; income: number; expense: number };
};

export type Paginated<T> = { data: T[]; meta: PageMeta };

export type DataResponse<T> = { data: T };

export type NoteDto = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

export type AdminNoteDto = NoteDto & { ownerName: string; ownerEmail: string };

// --- CatatDuit (personal finance) -------------------------------------------

export type FinanceTransactionType = "expense" | "income";
export type FinanceBudgetPeriod = "daily" | "monthly";

export type CategoryDto = {
  id: string;
  name: string;
  type: FinanceTransactionType;
  icon: string;
  color: string;
  isDefault: boolean;
};

export type TransactionCategoryDto = {
  id: string;
  name: string;
  icon: string;
  color: string;
};

export type TransactionDto = {
  id: string;
  type: FinanceTransactionType;
  amount: number;
  note: string;
  transactionDate: string;
  clientId: string;
  category: TransactionCategoryDto;
  createdAt: string;
  updatedAt: string;
};

export type MonthCategoryTotalDto = {
  categoryId: string;
  name: string;
  icon: string;
  color: string;
  amount: number;
};

export type MonthSummaryDto = {
  month: string;
  income: number;
  expense: number;
  // One entry per calendar day of the month, in order, with expense totals.
  daily: { day: number; amount: number }[];
  // Expense totals per category, largest first.
  categories: MonthCategoryTotalDto[];
};

export type BudgetDto = {
  period: FinanceBudgetPeriod;
  amount: number;
};

export type PreferencesDto = {
  reminderEnabled: boolean;
};
