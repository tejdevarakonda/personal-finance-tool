# Personal Expense Tracker

A full-stack, resilient application for tracking personal expenses.

## Architecture & Technology Stack

*   **Backend:** Node.js, Express, SQLite (`sqlite3`)
*   **Frontend:** React, Vite, TypeScript, Vanilla CSS (Modern aesthetic)

## Getting Started

You will need two terminal windows to run both the API and the UI.

**Terminal 1 (Backend)**
\`\`\`bash
cd api
node server.js
\`\`\`
Server runs on `http://localhost:3001`

**Terminal 2 (Frontend)**
\`\`\`bash
cd ui
npm run dev
\`\`\`
App runs on whatever port Vite allocates (usually `http://localhost:5173`)

## Key Design Decisions

1.  **SQLite Persistence**: Chosen because it provides relational data guarantees (unlike a JSON file) while remaining highly portable and requiring zero external database installations for this specific scale.
2.  **Idempotency via UUID**: To handle network failures and retry situations ("real-world conditions"), the client generates a unique UUID (`idempotencyKey`) when it starts creating an expense. If the user mashes "Submit", the same UUID is sent. The backend uses this as the Primary Key in SQLite. If a duplicate insert is attempted, the backend gracefully catches the `SQLITE_CONSTRAINT`, avoiding duplicates while allowing client retries to succeed.
3.  **Modern Abstract CSS Design**: Vanilla CSS was utilized with CSS variables and gradients to create a premium, glassmorphism-inspired "fintech" feel without relying on a framework like Tailwind, focusing on a robust semantic layout.
4.  **Currency Handling**: Stored in the backend as an integer (`paisa`/cents) to avoid Floating Point precision issues commonly found when dealing with monetary values in Javascript. The frontend converts it back to decimal format with `toLocaleString` for seamless display.

## Trade-offs Made (Timebox constraints)

*   **Authentication/User Accounts**: Left out. assumed a single-user local deployment.
*   **Full End-to-End Tests**: Focused strictly on unit resilience (idempotency, UI state logic) rather than setting up Cypress or Playwright which take large overhead to configure perfectly within a timeframe.
*   **Pagination**: The expense list retrieves all values. In a production app with years of data, pagination cursor logic would need to be added.
*   **Monorepo Tooling**: Used bare folders instead of TurboRepo setup to minimize boilerplate, requiring two separate dev commands.

## Things I Intentionally Did Not Do

*   Did not build a sophisticated graph/chart visualization dashboard to ensure core focus remained on correctness, CRUD stability, and robust filtering/sorting functionality.
