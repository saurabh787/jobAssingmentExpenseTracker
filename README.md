# Expense Tracker Frontend

React + Vite + TypeScript frontend for the Expense Tracker assignment.  
It connects to the Spring Boot backend and uses real API data for categories, expenses, filters, summary, and pagination.

## Features

- Categories page with create, edit, delete
- Expenses page with create, edit, delete
- Month and category filtering using backend APIs
- Load More pagination for expenses
- Monthly summary page
- Frontend validation for required fields and future-date restriction
- Loading, empty, and error states
- Environment-based API base URL

## Tech Stack

- React 19
- TypeScript
- Vite
- Axios
- React Router DOM

## Project Structure

```text
src/
  api/
  components/
    category/
    common/
    expense/
    layout/
    summary/
  pages/
  routes/
  services/
  styles/
  types/
  utils/
```

## Environment Variables

Create a local file:

```text
.env.local
```

Example:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Reference template:

```text
.env.example
```

## Install and Run

```bash
npm install
npm run dev
```

The app usually runs at:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Backend Requirement

The frontend expects the backend API to be running at the URL configured in `VITE_API_BASE_URL`.

Default local backend URL:

```text
http://localhost:8080/api
```

## Pages

### `/`

Expenses page:

- fetches categories for the dropdown
- fetches expenses with pagination
- supports `Load More`
- supports month/category filters

### `/categories`

Categories page:

- create category
- edit category
- delete category

### `/summary`

Summary page:

- fetches monthly summary from backend
- shows total spend and category totals

## Important UX Rules

- Future expense dates are blocked in the form
- Filters call the backend directly instead of filtering locally
- Pagination resets when filters change or after create/update/delete

## API Integration Used

- `GET /categories`
- `POST /categories`
- `PUT /categories/{id}`
- `DELETE /categories/{id}`
- `GET /expenses?page=0&size=10`
- `GET /expenses?page=0&size=10&month=2026-05`
- `GET /expenses?page=0&size=10&categoryId=1`
- `GET /expenses?page=0&size=10&month=2026-05&categoryId=1`
- `POST /expenses`
- `PUT /expenses/{id}`
- `DELETE /expenses/{id}`
- `GET /expenses/summary?month=2026-05`

## Notes

- Do not store secrets in frontend env files
- `VITE_API_BASE_URL` is safe because it is only a public backend URL
- The frontend is designed for the local backend CORS setup on `http://localhost:5173`
