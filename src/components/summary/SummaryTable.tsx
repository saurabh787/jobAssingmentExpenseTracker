import EmptyState from "../common/EmptyState";
import { formatCurrency } from "../../utils/formatters";
import type { SummaryResponse } from "../../types/api";

interface SummaryTableProps {
  summary: SummaryResponse | null;
}

function SummaryTable({ summary }: SummaryTableProps) {
  if (!summary) {
    return null;
  }

  if (summary.byCategory.length === 0) {
    return (
      <EmptyState
        title="No summary data for this month"
        description="Create expenses in the selected month to see the monthly totals here."
      />
    );
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Summary Table</p>
          <h2>Monthly totals by category</h2>
        </div>
        <span className="pill">{summary.month}</span>
      </div>

      <div className="summary-total-card">
        <span>Total spend</span>
        <strong>{formatCurrency(summary.total)}</strong>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {summary.byCategory.map((item) => (
              <tr key={item.categoryId}>
                <td>{item.categoryName}</td>
                <td>{formatCurrency(item.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default SummaryTable;
