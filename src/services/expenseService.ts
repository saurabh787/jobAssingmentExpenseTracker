import axiosInstance from "../api/axiosInstance";
import type { Expense, ExpenseFilters, ExpensePayload, PageResponse, SummaryResponse } from "../types/api";

export async function getAllExpenses(filters: ExpenseFilters = {}) {
  return axiosInstance.get<PageResponse<Expense>>("/expenses", {
    params: filters
  });
}

export async function getExpenseById(id: number) {
  return axiosInstance.get<Expense>(`/expenses/${id}`);
}

export async function createExpense(payload: ExpensePayload) {
  return axiosInstance.post<Expense>("/expenses", payload);
}

export async function updateExpense(id: number, payload: ExpensePayload) {
  return axiosInstance.put<Expense>(`/expenses/${id}`, payload);
}

export async function deleteExpense(id: number) {
  return axiosInstance.delete<void>(`/expenses/${id}`);
}

export async function getSummary(month: string) {
  return axiosInstance.get<SummaryResponse>("/expenses/summary", {
    params: { month }
  });
}
