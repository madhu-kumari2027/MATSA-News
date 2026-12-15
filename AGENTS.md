# Rules for coding agents

MATSA News: Next.js site (`web/`) plus FastAPI backend with a LangGraph agent (`api/`).

## Layers (one job each)
- `api/app/main.py` wires the app, nothing else. `config.py` is the only place that reads env vars.
- `models/` Pydantic models = the contract. `routers/` HTTP only. `services/` the logic.
- `repositories/` is the ONLY code that talks to Firestore. `auth/` checks the editor's token.
- `agent/`: `state.py`, `graph.py`, `nodes/{research,draft,publish}.py`. One node, one file, one job.
- `web/app/` routes only. `web/components/` UI. `web/lib/api.ts` is the ONLY code that calls the
  backend. `web/lib/auth.ts` is Firebase sign-in. `web/types/` is the contract in TypeScript.

## Rules
1. A router never touches Firestore; a page never calls `fetch` directly.
2. The Article shape is defined once per side: `models/article.py` and `types/index.ts`.
3. Every agent-written article has `ai_generated: true` and is labelled in the UI. Never remove it.
4. The draft node writes only from the sources the research node found.
5. Admin endpoints verify the Firebase token on the server and allow only `ADMIN_EMAIL`.
6. Short functions, clear names, no commented-out code. Run `ruff check . && ruff format .` (api)
   and `npm run lint && npm run format` (web) before every commit.
7. Never write secrets into the repo or paste them to an agent. Use environment variables.
8. Out of scope: search, category pages, author pages, comments, reader accounts, editing published
   articles, more than one admin.
