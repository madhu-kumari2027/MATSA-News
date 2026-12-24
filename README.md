# MATSA News

### AI-Powered Technology News Platform

MATSA News is an AI-powered technology news platform designed to automate technology news research, article generation, and publishing.

The platform allows authorized editors to submit a topic, select a category, and provide an article angle. A LangGraph-powered AI agent researches relevant information, generates structured news articles, and publishes them with their original research sources.

Every AI-generated article is clearly labelled **AI-written** to maintain transparency.

---

## 1. Project Overview

MATSA News combines a modern Next.js frontend with a Python FastAPI backend and an AI-powered content generation system.

The application includes:

- A public technology news homepage.
- Article detail pages with linked sources.
- Secure admin authentication.
- An admin dashboard for article generation.
- An AI agent for research, drafting, and publishing.
- Article management functionality.
- Background agent run tracking.
- Cloud Firestore database integration.

### Application Deployment

| Component      | Platform                 | Status     |
| -------------- | ------------------------ | ---------- |
| Frontend       | Vercel                   | Live       |
| Backend        | Render                   | Live       |
| Database       | Firebase Cloud Firestore | Configured |
| Authentication | Firebase Authentication  | Configured |

---

## 2. Technology Stack

| Layer              | Technology               |
| ------------------ | ------------------------ |
| Frontend Framework | Next.js 15               |
| Frontend Language  | TypeScript               |
| UI Library         | React                    |
| Styling            | CSS                      |
| Backend Framework  | FastAPI                  |
| Backend Language   | Python                   |
| Database           | Firebase Cloud Firestore |
| Authentication     | Firebase Authentication  |
| AI Workflow        | LangGraph                |
| AI Model Provider  | OpenRouter               |
| Web Research       | Tavily                   |
| Frontend Hosting   | Vercel                   |
| Backend Hosting    | Render                   |
| Version Control    | Git and GitHub           |

---

## 3. Main Features

### Public News Website

- Modern technology news homepage.
- Featured lead story.
- Technology category navigation.
- Article cards and article detail pages.
- Article summaries and reading-time information.
- Research source links.
- AI-written article identification.
- Dark and light theme support.
- Responsive interface.

### Admin Dashboard

- Firebase email/password authentication.
- Protected admin routes.
- Authorized admin access.
- AI article generation form.
- Topic, category, and angle inputs.
- Recent AI agent runs.
- Run status tracking.
- Article editing and deletion.

### AI News Generation

- Automated web research.
- AI-powered article drafting.
- Source-based article generation.
- Structured article output.
- Automatic article publishing.
- Background task execution.
- Agent progress and error tracking.

---

## 4. Article Categories

MATSA News currently uses five technology categories:

1. A.I.
2. Software
3. Hardware
4. Security
5. Startups

---

## 5. AI Agent Workflow

The AI Newsroom Agent is built using LangGraph and follows three main stages.

### Stage 1: Research

- Receives the editor's topic and article angle.
- Searches the web using Tavily.
- Collects relevant research sources.
- Prepares source material for article generation.

### Stage 2: Draft

- Uses OpenRouter to generate the article.
- Creates the article title and summary.
- Generates the article body in Markdown.
- Produces tags and article metadata.
- Includes researched source links.

### Stage 3: Publish

- Validates the generated article.
- Saves the article to Cloud Firestore.
- Publishes it to the public news feed.
- Updates the agent run status.

### Agent Run Status

- `queued`
- `researching`
- `drafting`
- `publishing`
- `done`
- `failed`
- `deleted`

---

## 6. Project Structure

<!-- cspell:ignore pyproject -->

```text
MATSA-News/
│
├── api/
│   ├── app/
│   │   ├── agent/
│   │   │   ├── nodes/
│   │   │   │   ├── draft.py
│   │   │   │   ├── publish.py
│   │   │   │   └── research.py
│   │   │   ├── graph.py
│   │   │   ├── llm.py
│   │   │   ├── progress.py
│   │   │   ├── search.py
│   │   │   └── state.py
│   │   │
│   │   ├── auth/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routers/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── tests/
│   ├── .env.example
│   ├── pyproject.toml
│   └── requirements.txt
│
├── web/
│   ├── app/
│   │   ├── admin/
│   │   ├── articles/
│   │   ├── login/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── types/
│   ├── .env.example
│   └── package.json
│
├── firestore.rules
├── render.yaml
├── .env.example
├── .gitignore
├── AGENTS.md
├── CONTRIBUTING.md
└── README.md
```

---

## 7. API Endpoints

The FastAPI backend provides public article endpoints and protected admin endpoints.

| Method | Endpoint               | Access |
| ------ | ---------------------- | ------ |
| GET    | `/articles`            | Public |
| GET    | `/articles/{slug}`     | Public |
| PUT    | `/articles/{slug}`     | Admin  |
| DELETE | `/articles/{slug}`     | Admin  |
| POST   | `/agent/runs`          | Admin  |
| GET    | `/agent/runs`          | Admin  |
| GET    | `/agent/runs/{run_id}` | Admin  |

### API Documentation

When running locally:

`http://localhost:8000/docs`

---

## 8. Team Work Division

The project work is divided between two contributors, with separate responsibilities for frontend development and backend development.

### Madhu Kumari — Frontend & Authentication

**Primary responsibility:** Next.js frontend, user interface, and Firebase Authentication.

| Part   | Responsibilities                                                                                                         |
| ------ | ------------------------------------------------------------------------------------------------------------------------ |
| Part 1 | Homepage structure, header, navigation, lead story, initial UI and mock-data integration                                 |
| Part 2 | Complete homepage, article detail page, Firebase sign-in, protected admin route, loading and error states, accessibility |
| Part 3 | Admin article generation form, agent run status polling, recent runs, and frontend integration                           |

**Main working directory:** `web/`

### Utsaw — Backend & AI Agent

**Primary responsibility:** FastAPI backend, database integration, authentication verification, and AI agent development.

| Part   | Responsibilities                                                                                            |
| ------ | ----------------------------------------------------------------------------------------------------------- |
| Part 1 | FastAPI setup, public article APIs, article models, and initial mock-data integration                       |
| Part 2 | Firebase Admin SDK, Cloud Firestore integration, protected admin APIs, and backend deployment preparation   |
| Part 3 | LangGraph AI agent, web research, article drafting, publishing workflow, background runs, and backend tests |

**Main working directory:** `api/`

### Shared Responsibilities

Both contributors are responsible for:

- Understanding the complete application architecture.
- Frontend and backend integration.
- Testing and debugging.
- Code review.
- Maintaining documentation.
- Improving application reliability.

---

## 9. Getting Started

### Prerequisites

Install the following tools:

- Python 3.11 or 3.12
- Node.js
- npm
- Git
- Firebase project
- OpenRouter API access
- Tavily API access

### Step 1: Clone the Repository

```bash
git clone https://github.com/madhu-kumari2027/MATSA-News.git

cd MATSA-News
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd api
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create the environment file:

```powershell
Copy-Item .env.example .env
```

Configure the required environment variables.

Start the backend:

```bash
py -m uvicorn app.main:app --reload
```

Backend URL:

`http://localhost:8000`

API documentation:

`http://localhost:8000/docs`

### Step 3: Frontend Setup

Open another terminal and navigate to the frontend:

```bash
cd web
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```powershell
Copy-Item .env.example .env.local
```

Configure the Firebase web settings and backend API URL.

Start the frontend:

```bash
npm run dev
```

Frontend URL:

`http://localhost:3000`

---

## 10. Environment Variables

Environment variable templates are available in:

- `.env.example`
- `api/.env.example`
- `web/.env.example`

Use the templates to configure local development and deployment.

### Backend Configuration

The backend requires the appropriate configuration for:

- Firebase project and service account.
- Admin email authorization.
- OpenRouter API access.
- Tavily API access.
- CORS allowed origins.

### Frontend Configuration

The frontend requires:

- Firebase public web configuration.
- Backend API base URL.

Use the actual variable names defined in the respective `.env.example` files.

### Security Guidelines

- Never commit `.env` or `.env.local`.
- Never commit Firebase service-account JSON files.
- Never expose private API keys in frontend code.
- Keep private credentials in backend environment variables.
- Verify Firebase ID tokens on protected backend endpoints.
- Restrict administrative operations to authorized users.

---

## 11. Firebase Setup

1. Create a Firebase project.
2. Enable Cloud Firestore.
3. Enable Email/Password Authentication.
4. Create the authorized editor account.
5. Configure the Firebase web application.
6. Configure Firebase Admin credentials for the backend.
7. Apply the Firestore security rules from `firestore.rules`.

Firestore administrative operations are handled by the backend.

The frontend uses Firebase Authentication for sign-in and communicates with the backend using authenticated requests.

---

## 12. Testing

### Backend Tests

From the `api` directory:

```bash
py -m pytest
```

### Frontend Production Build

From the `web` directory:

```bash
npm run build
```

---

## 13. Deployment

### Frontend — Vercel

**Status: Live**

The Next.js frontend is deployed on Vercel.

The frontend uses Firebase Authentication and communicates with the backend through the configured API URL.

### Backend — Render

**Status: Live**

The FastAPI backend is successfully deployed on Render and connected to the Vercel frontend.

**Production Backend URL:** https://matsa-news.onrender.com

**Health Check:** https://matsa-news.onrender.com/health

**API Documentation:** https://matsa-news.onrender.com/docs

The deployment includes:

- FastAPI backend hosted on Render.
- Firebase Cloud Firestore integration.
- Firebase Authentication token verification.
- OpenRouter integration for AI article generation.
- Tavily integration for web research.
- Production API connected to the Vercel frontend.

---

## 14. Current Project Status

| Component                  | Status      |
| -------------------------- | ----------- |
| Next.js frontend           | Developed   |
| Public homepage            | Implemented |
| Article detail pages       | Implemented |
| Firebase Authentication    | Implemented |
| Admin dashboard            | Implemented |
| FastAPI backend            | Implemented |
| Firestore integration      | Implemented |
| AI research workflow       | Implemented |
| AI article generation      | Implemented |
| Article management         | Implemented |
| Backend automated tests    | Passed      |
| Frontend production build  | Passed      |
| Vercel frontend deployment | Live        |
| Render backend deployment  | Live        |

---

## 15. Future Improvements

- Improve production backend reliability and monitoring.
- Improve production API integration and error handling.
- Improve AI research and article quality.
- Expand automated test coverage.
- Improve performance and reliability.
- Add further editorial management features.

---

## 16. License

No open-source license has been selected yet. Until a `LICENSE` file is added by the maintainers, all rights are reserved. Please do not assume permission to copy, modify, or redistribute this project.

---

**MATSA News — Technology News, Powered by AI.**
