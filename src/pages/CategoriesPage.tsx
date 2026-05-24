import { useEffect, useState } from "react";
import CategoryForm from "../components/category/CategoryForm";
import CategoryList from "../components/category/CategoryList";
import AlertMessage from "../components/common/AlertMessage";
import Loader from "../components/common/Loader";
import { createCategory, deleteCategory, getAllCategories, updateCategory } from "../services/categoryService";
import { getApiErrorMessage } from "../utils/apiError";
import type { Category, CategoryPayload } from "../types/api";

function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  useEffect(() => {
    void loadCategories();
  }, []);

  async function loadCategories() {
    setLoading(true);
    setError("");

    try {
      const response = await getAllCategories();
      setCategories(response.data);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(payload: CategoryPayload) {
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      if (activeCategory) {
        await updateCategory(activeCategory.id, payload);
        setSuccess("Category updated successfully.");
      } else {
        await createCategory(payload);
        setSuccess("Category created successfully.");
      }

      setActiveCategory(null);
      await loadCategories();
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
      await deleteCategory(id);
      setSuccess("Category deleted successfully.");
      if (activeCategory?.id === id) {
        setActiveCategory(null);
      }
      await loadCategories();
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="page-stack">
      <section className="hero-card">
        <p className="eyebrow">Categories</p>
        <h2>Manage categories</h2>
        <p>Create and maintain the category list used by expenses.</p>
      </section>

      <AlertMessage tone="success" message={success} />
      <AlertMessage tone="error" message={error} />

      <div className="page-grid page-grid-narrow">
        <CategoryForm
          key={activeCategory?.id ?? "new"}
          activeCategory={activeCategory}
          onSubmit={handleSubmit}
          onCancel={() => setActiveCategory(null)}
          submitting={submitting}
        />

        {loading ? (
          <Loader label="Loading categories..." />
        ) : (
          <CategoryList
            categories={categories}
            deletingId={deletingId}
            onEdit={setActiveCategory}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

export default CategoriesPage;
