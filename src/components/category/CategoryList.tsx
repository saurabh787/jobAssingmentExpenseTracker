import EmptyState from "../common/EmptyState";
import type { Category } from "../../types/api";

interface CategoryListProps {
  categories: Category[];
  deletingId: number | null;
  onEdit: (category: Category) => void;
  onDelete: (id: number) => void;
}

function CategoryList({ categories, deletingId, onEdit, onDelete }: CategoryListProps) {
  if (categories.length === 0) {
    return <EmptyState title="No categories yet" description="Create a category first so expenses can use it." />;
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Category List</p>
          <h2>Available categories</h2>
        </div>
        <span className="pill">{categories.length} records</span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th className="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.name}</td>
                <td className="row-actions">
                  <button type="button" className="button button-secondary" onClick={() => onEdit(category)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="button button-danger"
                    onClick={() => onDelete(category.id)}
                    disabled={deletingId === category.id}
                  >
                    {deletingId === category.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default CategoryList;
