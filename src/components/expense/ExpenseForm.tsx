import { useState } from "react";
import type { Category, Expense, ExpensePayload } from "../../types/api";

interface ExpenseFormProps {
  categories: Category[];
  activeExpense: Expense | null;
  onSubmit: (payload: ExpensePayload) => void;
  onCancel: () => void;
  submitting: boolean;
}

interface ExpenseFormState {
  description: string;
  amount: string;
  date: string;
  categoryId: string;
}

const initialState: ExpenseFormState = {
  description: "",
  amount: "",
  date: "",
  categoryId: ""
};

const today = new Date().toISOString().slice(0, 10);

function ExpenseForm({ categories, activeExpense, onSubmit, onCancel, submitting }: ExpenseFormProps) {
  const [formData, setFormData] = useState<ExpenseFormState>(() => {
    if (activeExpense) {
      return {
        description: activeExpense.description,
        amount: String(activeExpense.amount),
        date: activeExpense.date,
        categoryId: String(activeExpense.categoryId)
      };
    }

    return initialState;
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }));
    }
  }

  function validate() {
    const nextErrors: Record<string, string> = {};

    if (!formData.description.trim()) {
      nextErrors.description = "Description is required.";
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      nextErrors.amount = "Amount must be greater than 0.";
    }

    if (!formData.date) {
      nextErrors.date = "Date is required.";
    } else if (formData.date > today) {
      nextErrors.date = "Future dates are not allowed. Use today or an earlier date.";
    }

    if (!formData.categoryId) {
      nextErrors.categoryId = "Category is required.";
    }

    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      description: formData.description.trim(),
      amount: Number(formData.amount),
      date: formData.date,
      categoryId: Number(formData.categoryId)
    });

    if (!activeExpense) {
      setFormData(initialState);
    }
  }

  return (
    <section className="panel panel-emphasis">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Expense Form</p>
          <h2>{activeExpense ? "Edit expense" : "Create expense"}</h2>
        </div>
      </div>

      <form className="stack-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Description</span>
          <input
            type="text"
            name="description"
            placeholder="Ex: Pizza"
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description ? <small className="field-error">{errors.description}</small> : null}
        </label>

        <div className="two-column-grid">
          <label className="field">
            <span>Amount</span>
            <input
              type="number"
              name="amount"
              min="0"
              step="0.01"
              value={formData.amount}
              onChange={handleChange}
            />
            {errors.amount ? <small className="field-error">{errors.amount}</small> : null}
          </label>

          <label className="field">
            <span>Date</span>
            <input type="date" name="date" value={formData.date} onChange={handleChange} max={today} />
            {errors.date ? <small className="field-error">{errors.date}</small> : null}
          </label>
        </div>

        <label className="field">
          <span>Category</span>
          <select name="categoryId" value={formData.categoryId} onChange={handleChange}>
            <option value="">Choose a category</option>
            {categories.map((category) => (
              <option key={category.id} value={String(category.id)}>
                {category.name}
              </option>
            ))}
          </select>
          {errors.categoryId ? <small className="field-error">{errors.categoryId}</small> : null}
        </label>

        <div className="form-actions">
          <button type="submit" className="button button-primary" disabled={submitting}>
            {submitting ? "Saving..." : activeExpense ? "Update Expense" : "Add Expense"}
          </button>
          {activeExpense ? (
            <button type="button" className="button button-muted" onClick={onCancel} disabled={submitting}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}

export default ExpenseForm;
