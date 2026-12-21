# Midnight at the Observatory — Cinematic Edition

An original SQL detective adventure. Play as Detective Alex Mercer, investigate the observatory using a real SQLite database, gather evidence, and submit your conclusion.

This version reuses the original observatory case, seed data, SQL engine, worker client and accusation judge. React and TypeScript provide the cinematic presentation: interactive dispatch, case progress, evidence pinning, an evidence chronology, a notebook, real query history, hints and a verdict review.

## Local development

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite in your browser.

```sh
npm test
npm run typecheck
npm run build
```

Serve `dist/` to host the production browser game. No database server or account is required: SQL.js runs in a web worker, and progress is saved locally in the browser.

## Scope

This is the English-language Chapter 1 vertical slice, not a complete commercial release. The original Academy, Cold Case, Tampered Evidence and Flutter mobile implementations remain in their existing folders. Browser saves are local; the client bundle contains fictional case evidence and the conclusion logic, so it is not suitable for competitive or secure assessment without server-side validation.
