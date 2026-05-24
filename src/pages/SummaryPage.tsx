import { useCallback, useEffect, useState } from "react";
import AlertMessage from "../components/common/AlertMessage";
import Loader from "../components/common/Loader";
import SummaryTable from "../components/summary/SummaryTable";
import { getSummary } from "../services/expenseService";
import type { SummaryResponse } from "../types/api";
import { getApiErrorMessage } from "../utils/apiError";
import { getCurrentMonth } from "../utils/formatters";

function SummaryPage() {
  const [month, setMonth] = useState(getCurrentMonth());
  const [summary, setSummary] = useState<SummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSummary = useCallback(async (activeMonth: string) => {
    setLoading(true);
    setError("");

    try {
      const response = await getSummary(activeMonth);
      setSummary(response.data);
    } catch (requestError) {
      setSummary(null);
      setError(getApiErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadSummary(month);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadSummary, month]);

  return (
    <div className="page-stack">
      <section className="hero-card">
        <p className="eyebrow">Summary</p>
        <h2>Monthly summary</h2>
        <p>Review total spending and category breakdown for a selected month.</p>
      </section>

      <AlertMessage tone="error" message={error} />

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Summary Filter</p>
            <h2>Select month</h2>
          </div>
        </div>

        <div className="filter-grid">
          <label className="field">
            <span>Month</span>
            <input type="month" value={month} onChange={(event) => setMonth(event.target.value)} />
          </label>
        </div>
      </section>

      {loading ? <Loader label="Loading summary..." /> : <SummaryTable summary={summary} />}
    </div>
  );
}

export default SummaryPage;
