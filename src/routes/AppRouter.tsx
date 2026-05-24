import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "../components/layout/AppShell";
import CategoriesPage from "../pages/CategoriesPage";
import ExpensesPage from "../pages/ExpensesPage";
import SummaryPage from "../pages/SummaryPage";

function AppRouter() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<ExpensesPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/summary" element={<SummaryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export default AppRouter;
