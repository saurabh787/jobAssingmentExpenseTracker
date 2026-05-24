import axiosInstance from "../api/axiosInstance";
import type { Category, CategoryPayload } from "../types/api";

export async function getAllCategories() {
  return axiosInstance.get<Category[]>("/categories");
}

export async function createCategory(payload: CategoryPayload) {
  return axiosInstance.post<Category>("/categories", payload);
}

export async function updateCategory(id: number, payload: CategoryPayload) {
  return axiosInstance.put<Category>(`/categories/${id}`, payload);
}

export async function deleteCategory(id: number) {
  return axiosInstance.delete<void>(`/categories/${id}`);
}
