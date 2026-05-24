import { useCallback, useEffect, useState } from "react";
import AlertMessage from "../components/common/AlertMessage";
import Loader from "../components/common/Loader";
import ExpenseFilters from "../components/expense/ExpenseFilters";
import ExpenseForm from "../components/expense/ExpenseForm";
import ExpenseTable from "../components/expense/ExpenseTable";
import { getAllCategories } from "../services/categoryService";
import { createExpense, deleteExpense, getAllExpenses, updateExpense } from "../services/expenseService";
import type { Category, Expense, ExpensePayload } from "../types/api";
import { getApiErrorMessage } from "../utils/apiError";
import { getCurrentMonth } from "../utils/formatters";

const PAGE_SIZE = 10;

function ExpensesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingExpenses, setLoadingExpenses] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [activeExpense, setActiveExpense] = useState<Expense | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [month, setMonth] = useState(getCurrentMonth());
  const [categoryId, setCategoryId] = useState("");
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [totalExpenses, setTotalExpenses] = useState(0);

  const loadCategories = useCallback(async () => {
    setLoadingCategories(true);
    setError("");

    try {
      const response = await getAllCategories();
      setCategories(response.data);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setLoadingCategories(false);
    }
  }, []);

  const loadExpenses = useCallback(async (targetPage = 0, append = false) => {
    if (append) {
      setLoadingMore(true);
    } else {
      setLoadingExpenses(true);
    }
    setError("");

    try {
      const response = await getAllExpenses({
        page: targetPage,
        size: PAGE_SIZE,
        ...(month ? { month } : {}),
        ...(categoryId ? { categoryId: Number(categoryId) } : {})
      });
      const pageData = response.data;

      setExpenses((current) => (append ? [...current, ...pageData.content] : pageData.content));
      setPage(pageData.number);
      setHasMore(!pageData.last);
      setTotalExpenses(pageData.totalElements);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      if (append) {
        setLoadingMore(false);
      } else {
        setLoadingExpenses(false);
      }
    }
  }, [categoryId, month]);

  useEffect(() => {
    if (loadingCategories) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      void loadExpenses(0, false);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadingCategories, loadExpenses]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadCategories();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadCategories]);

  async function handleSubmit(payload: ExpensePayload) {
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      if (activeExpense) {
        await updateExpense(activeExpense.id, payload);
        setSuccess("Expense updated successfully.");
      } else {
        await createExpense(payload);
        setSuccess("Expense created successfully.");
      }

      setActiveExpense(null);
      await loadExpenses(0, false);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: number) {
    setDeletingId(id);
    setError("");
    setSuccess("");

    try {
      await deleteExpense(id);
      setSuccess("Expense deleted successfully.");
      if (activeExpense?.id === id) {
        setActiveExpense(null);
      }
      await loadExpenses(0, false);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setDeletingId(null);
    }
  }

  function handleFilterChange(field: "month" | "categoryId", value: string) {
    if (field === "month") {
      setMonth(value);
      return;
    }

    setCategoryId(value);
  }

  function handleResetFilters() {
    setMonth(getCurrentMonth());
    setCategoryId("");
  }

  async function handleLoadMore() {
    if (!hasMore || loadingMore) {
      return;
    }

    await loadExpenses(page + 1, true);
  }

  return (
    <div className="page-stack">
      <section className="hero-card">
        <p className="eyebrow">Expenses</p>
        <h2>Manage expenses</h2>
        <p>Create, update, delete, and filter records from the backend.</p>
      </section>

      <AlertMessage tone="success" message={success} />
      <AlertMessage tone="error" message={error} />

      {loadingCategories ? <Loader label="Loading categories..." /> : null}

      {!loadingCategories ? (
        <>
          <ExpenseFilters
            month={month}
            categoryId={categoryId}
            categories={categories}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          <div className="page-grid">
            <ExpenseForm
              key={activeExpense?.id ?? "new"}
              categories={categories}
              activeExpense={activeExpense}
              onSubmit={handleSubmit}
              onCancel={() => setActiveExpense(null)}
              submitting={submitting}
            />

            {loadingExpenses ? (
              <Loader label="Loading expenses..." />
            ) : (
              <ExpenseTable
                expenses={expenses}
                deletingId={deletingId}
                hasMore={hasMore}
                loadingMore={loadingMore}
                totalLoaded={expenses.length}
                totalAvailable={totalExpenses}
                onEdit={setActiveExpense}
                onDelete={handleDelete}
                onLoadMore={handleLoadMore}
              />
            )}
          </div>
        </>
      ) : null}
    </div>
  );
}

export default ExpensesPage;
