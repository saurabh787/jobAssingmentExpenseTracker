import type { Category } from "../../types/api";

interface ExpenseFiltersProps {
  month: string;
  categoryId: string;
  categories: Category[];
  onChange: (field: "month" | "categoryId", value: string) => void;
  onReset: () => void;
}

function ExpenseFilters({ month, categoryId, categories, onChange, onReset }: ExpenseFiltersProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Server Filters</p>
          <h2>Refetch expenses from backend</h2>
        </div>
      </div>

      <div className="filter-grid">
        <label className="field">
          <span>Month</span>
          <input type="month" value={month} onChange={(event) => onChange("month", event.target.value)} />
        </label>

        <label className="field">
          <span>Category</span>
          <select value={categoryId} onChange={(event) => onChange("categoryId", event.target.value)}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={String(category.id)}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <div className="filter-actions">
          <button type="button" className="button button-muted" onClick={onReset}>
            Clear filters
          </button>
        </div>
      </div>
    </section>
  );
}

export default ExpenseFilters;
