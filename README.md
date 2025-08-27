# SupplySight Dashboard

This is my take-home solution for the SupplySight dashboard challenge. It includes both the frontend (React + Vite + Tailwind) and a simple Node.js GraphQL server (using GraphQL Yoga) to mock the backend.

## How to run it
- Note: Use node v22 for better setup
### 1. Start the backend server

```
cd backend
npm install
npm run start
# The server will be at http://localhost:4000/graphql
```

### 2. Start the frontend

```
cd frontend
npm install
npm run dev
# The app will be at http://localhost:5173
```

## Some notes

- You can filter products by search (name, SKU, or ID), warehouse, and status. These filters are handled server-side, but the client also recalculates status for the UI badge.
- KPI cards (Total Stock, Total Demand, Fill Rate) are calculated on the client from the currently displayed products.
- The line chart uses the `kpis(range: "7d" | "14d" | "30d")` query from the server. The data is generated to look realistic but stable.
- Mutations:
  - `updateDemand(id, demand)` lets you update a product's demand.
  - `transferStock(id, from, to, qty)` moves stock to another warehouse row for the same SKU. If the destination doesn't exist, it creates one.
- The table shows 10 rows per page (just a single page for this mock, but it's easy to extend).

If you run into any issues or have questions, feel free to reach out!