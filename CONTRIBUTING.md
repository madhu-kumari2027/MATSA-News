# How we work

Madhu Kumari owns `web/`. Utsaw owns `api/`. Nobody pushes to `main` directly: branch, open a pull request,
the other person reviews, then merge. Commit small and often, on the days you actually work.

## Branch names
`madhu-kumari/<what>` for web work, `utsaw/<what>` for api work. Example: `madhu-kumari/lead-story`, `utsaw/articles-endpoint`.

## Daily flow
```bash
git checkout main && git pull
git checkout -b m/lead-story
# work, then before every commit:
#   web:  npm run lint && npm run format
#   api:  ruff check . && ruff format . && pytest
git add <files>
git commit -madhu-kumari "Add lead story component"
git push -utsaw origin m/lead-story     # then open a Pull Request on GitHub
```
Never commit `.env`, `.env.local` or the Firebase service account JSON.

## Part 1: contract and both halves on mock data (due 7 Dec)
- Both: README with the split and the contract, `AGENTS.md`, `.gitignore`.
- Madhu Kumari: utility bar, masthead, section nav, lead story reading mock data in the contract shape;
  deploy `web/` on Vercel.
- Utsaw: FastAPI with `GET /articles` and `GET /articles/{slug}` returning mock data; `/docs` loads.

## Part 2: real data and a locked door (due 14 Dec)
- Utsaw: Firestore repositories, deploy the API (Render), server-side token check for admin routes.
- Madhu Kumari: full homepage and article page (Sources, AI label), Firebase login, `/admin` only when
  signed in, loading and error states, phone width, alt text, noindex. Point at the live API.
- Both: remove all mock data.

## Part 3: the newsroom agent (due 21 Dec)
- Utsaw: LangGraph graph (research, draft, publish), background runs, run status in Firestore,
  `/agent/runs` endpoints, tests for each node and for the admin check.
- Madhu Kumari: admin form, step-by-step run status polling, recent runs list.
- Both: publish 5 articles on 5 topics, learn each other's half for the call with Pratik.

## Submitting a part
Check the GitHub repo is public, the Vercel link opens signed out, and (from Part 2) the
backend `/docs` link opens. Reply on the email thread, one reply per part.
