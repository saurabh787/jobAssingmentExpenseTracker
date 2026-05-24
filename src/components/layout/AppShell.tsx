import { NavLink } from "react-router-dom";
import type { PropsWithChildren } from "react";

function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="app-frame">
      <aside className="sidebar">
        <div className="brand-panel">
          <p className="eyebrow">Expense Tracker</p>
          <h1>Simple expense dashboard</h1>
          <p className="brand-copy">Connected to your live backend.</p>
        </div>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Expenses
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Categories
          </NavLink>
          <NavLink to="/summary" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Summary
          </NavLink>
        </nav>
      </aside>

      <main className="content-area">{children}</main>
    </div>
  );
}

export default AppShell;
