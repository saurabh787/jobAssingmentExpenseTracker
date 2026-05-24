import EmptyState from "../common/EmptyState";
import { formatCurrency, formatDate } from "../../utils/formatters";
import type { Expense } from "../../types/api";

interface ExpenseTableProps {
  expenses: Expense[];
  deletingId: number | null;
  hasMore: boolean;
  loadingMore: boolean;
  totalLoaded: number;
  totalAvailable: number;
  onEdit: (expense: Expense) => void;
  onDelete: (id: number) => void;
  onLoadMore: () => void;
}

function ExpenseTable({
  expenses,
  deletingId,
  hasMore,
  loadingMore,
  totalLoaded,
  totalAvailable,
  onEdit,
  onDelete,
  onLoadMore
}: ExpenseTableProps) {
  if (expenses.length === 0) {
    return (
      <EmptyState
        title="No expenses found"
        description="Create an expense or change the filters to fetch matching data from the backend."
      />
    );
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Expense Table</p>
          <h2>Live expense records</h2>
        </div>
        <span className="pill">
          {totalLoaded} of {totalAvailable}
        </span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Category</th>
              <th className="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.description}</td>
                <td>{formatCurrency(expense.amount)}</td>
                <td>{formatDate(expense.date)}</td>
                <td>{expense.categoryName}</td>
                <td className="row-actions">
                  <button type="button" className="button button-secondary" onClick={() => onEdit(expense)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="button button-danger"
                    onClick={() => onDelete(expense.id)}
                    disabled={deletingId === expense.id}
                  >
                    {deletingId === expense.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        {hasMore ? (
          <button type="button" className="button button-muted" onClick={onLoadMore} disabled={loadingMore}>
            {loadingMore ? "Loading..." : "Load More"}
          </button>
        ) : (
          <span className="table-footer-note">No more expenses to load.</span>
        )}
      </div>
    </section>
  );
}

export default ExpenseTable;
