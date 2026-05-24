export interface Category {
  id: number;
  name: string;
}

export interface Expense {
  id: number;
  description: string;
  amount: number;
  date: string;
  categoryId: number;
  categoryName: string;
}

export interface CategoryPayload {
  name: string;
}

export interface ExpensePayload {
  description: string;
  amount: number;
  date: string;
  categoryId: number;
}

export interface ExpenseFilters {
  page?: number;
  size?: number;
  month?: string;
  categoryId?: number;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  last: boolean;
  first: boolean;
  empty: boolean;
}

export interface CategorySummary {
  categoryId: number;
  categoryName: string;
  total: number;
}

export interface SummaryResponse {
  month: string;
  total: number;
  byCategory: CategorySummary[];
}
