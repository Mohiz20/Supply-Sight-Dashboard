
# NOTES.md

## Some thoughts and decisions

- **Tech stack:**
   - I went with Vite + React + Tailwind for the frontend because it makes iteration fast and styling easy. Apollo Client handles GraphQL queries, and I used `recharts` for the line chart since it's simple and flexible.
   - The backend is a minimal Node.js server using GraphQL Yoga. It's lightweight and easy to tweak for this kind of mock project.

- **Schema:**
   - The schema matches the challenge description, with a `kpis(range: String!)` query for the chart. The range is one of "7d", "14d", or "30d".

- **Status logic:**
   - Products are marked as Healthy (stock > demand), Low (stock = demand), or Critical (stock < demand). This is shown as a colored pill in the table and can be filtered server-side.

- **KPIs:**
   - The KPI cards (Total Stock, Total Demand, Fill Rate) are calculated from the products currently shown (after filters). The chart data comes from the server and is generated to look realistic but stable.

- **Mutations:**
   - `updateDemand` just updates the product in memory.
   - `transferStock` decreases stock from the source warehouse and increases it in the destination (creating a new row if needed). It returns the updated destination product for simplicity.

- **Pagination:**
   - The table shows 10 rows per page. For this mock, it's just a single page, but it would be easy to extend to real multi-page pagination.

- **Loading and error states:**
   - Each main panel (table, chart, etc.) handles its own loading and error UI.

## If I had more time...

- I'd add end-to-end tests (Playwright) and component tests (Vitest + React Testing Library).
- The forms are pretty basic; I'd use React Hook Form and zod for validation in a real app.
- Real pagination, sorting, and server-side ordering would be next.
- Optimistic UI and better cache updates for mutations would make the app feel snappier.
- The server is just in-memory; I'd hook it up to a real DB (maybe Prisma) and add per-warehouse product IDs.
- Accessibility could be improved, especially for keyboard navigation and focus management in the drawer.
- I'd add CI and maybe a Docker Compose setup to spin up both services easily.