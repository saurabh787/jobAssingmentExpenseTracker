import { useState } from "react";
import type { Category, CategoryPayload } from "../../types/api";

interface CategoryFormProps {
  activeCategory: Category | null;
  onSubmit: (payload: CategoryPayload) => void;
  onCancel: () => void;
  submitting: boolean;
}

function CategoryForm({ activeCategory, onSubmit, onCancel, submitting }: CategoryFormProps) {
  const [name, setName] = useState(activeCategory?.name ?? "");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Category name is required.");
      return;
    }

    setError("");
    onSubmit({ name: trimmedName });

    if (!activeCategory) {
      setName("");
    }
  }

  return (
    <section className="panel panel-emphasis">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Category Form</p>
          <h2>{activeCategory ? "Edit category" : "Add category"}</h2>
        </div>
      </div>

      <form className="stack-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Category name</span>
          <input
            type="text"
            placeholder="Ex: Food"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={50}
          />
          {error ? <small className="field-error">{error}</small> : null}
        </label>

        <div className="form-actions">
          <button type="submit" className="button button-primary" disabled={submitting}>
            {submitting ? "Saving..." : activeCategory ? "Update Category" : "Create Category"}
          </button>
          {activeCategory ? (
            <button type="button" className="button button-muted" onClick={onCancel} disabled={submitting}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}

export default CategoryForm;
