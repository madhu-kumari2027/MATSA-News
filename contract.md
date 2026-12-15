# MATSA News â€” API Contract

## 1. Project Overview

MATSA News is a technology news platform with an AI-powered article research and writing workflow.

The frontend communicates with a FastAPI backend. The backend retrieves and manages articles using Firestore and runs an AI agent workflow using LangGraph.

This document defines the API endpoints, request and response structures, authentication requirements, and frontend/backend responsibilities.

## 2. Base URL

The frontend uses the following environment variable:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Production must use the deployed backend URL.

All endpoint paths in this document are relative to the configured base URL.

## 3. Article Categories

Only these five categories are supported:

- A.I.
- Software
- Hardware
- Security
- Startups

The frontend and backend must use the same category names.

## 4. Authentication

Firebase Authentication is used for administrator access.

### Public endpoints

These endpoints do not require authentication:

- `GET /health`
- `GET /articles`
- `GET /articles/{slug}`

### Protected endpoints

These endpoints require a valid Firebase ID token:

- `PUT /articles/{slug}`
- `DELETE /articles/{slug}`
- `POST /agent/runs`
- `GET /agent/runs`
- `GET /agent/runs/{run_id}`

Protected requests must include:

```http
Authorization: Bearer <Firebase_ID_Token>
```

The backend validates administrator access through `require_admin`.

## 5. Article Data Model

An article follows this structure:

| Field | Type | Description |
|---|---|---|
| id | string | Unique article ID |
| slug | string | URL-friendly article identifier |
| title | string | Article title |
| summary | string | Short article summary |
| body | string | Article content |
| category | string | Supported category |
| tags | string[] | Article tags |
| author | string | Article author |
| ai_generated | boolean | Whether AI generated the article |
| image_url | string | Article image URL |
| reading_minutes | integer | Estimated reading time |
| published_at | datetime/string | Publication timestamp |
| sources | Source[] | Research sources |

### Source Model

Each source contains:

| Field | Type |
|---|---|
| title | string |
| url | string |

Datetime values are serialized as strings in JSON responses.

## 6. API Endpoints

### 6.1 Health Check

**GET `/health`**

Authentication: Not required.

Checks whether the backend API is responding.

Response:

```json
{
  "status": "ok"
}
```

### 6.2 List Articles

**GET `/articles`**

Authentication: Not required.

Returns the available articles.

Response: `Article[]`

### 6.3 Get Article

**GET `/articles/{slug}`**

Authentication: Not required.

Returns one article using its slug.

Response: `Article`

Possible error:
- `404` â€” Article not found.

### 6.4 Update Article

**PUT `/articles/{slug}`**

Authentication: Required.

Updates an existing article.

Request body: Complete `Article` object.

Important restrictions:
- Article ID cannot be changed.
- Article slug cannot be changed.
- The article must already exist.

Response: Updated `Article`.

Possible errors:
- `400` â€” Article ID or slug cannot be changed.
- `404` â€” Article not found.
- `401/403` â€” Authentication or administrator authorization failure.

### 6.5 Delete Article

**DELETE `/articles/{slug}`**

Authentication: Required.

Deletes an existing article.

Response:

```json
{
  "message": "Article deleted successfully"
}
```

Possible error:
- `404` â€” Article not found.

## 7. AI Agent API

### 7.1 Start Agent Run

**POST `/agent/runs`**

Authentication: Required.

Starts a new AI article generation workflow.

Request body:

```json
{
  "topic": "Artificial Intelligence developments",
  "category": "A.I.",
  "angle": "Focus on recent industry developments"
}
```

Validation:
- `topic`: 3â€“200 characters.
- `category`: Must be one of the five supported categories.
- `angle`: Optional; defaults to an empty string. Maximum 1000 characters.

Success status: `202 Accepted`

Response:

```json
{
  "run_id": "generated-run-id"
}
```

The workflow runs as a background task.

### 7.2 List Agent Runs

**GET `/agent/runs`**

Authentication: Required.

Returns the available agent runs.

Response: `Run[]`

### 7.3 Get Agent Run

**GET `/agent/runs/{run_id}`**

Authentication: Required.

Returns the current state of a specific agent run.

Response: `Run`

Possible error:
- `404` â€” Run not found.

## 8. Agent Run Data Model

| Field | Type | Description |
|---|---|---|
| run_id | string | Unique run identifier |
| topic | string | Requested article topic |
| category | string | Article category |
| angle | string | Requested article angle |
| status | RunState | Current workflow status |
| step | string or null | Current workflow step |
| article_slug | string or null | Generated article slug |
| error | string or null | Error information |
| created_at | datetime/string | Run creation timestamp |

### Supported Run States

- `queued`
- `researching`
- `drafting`
- `publishing`
- `done`
- `failed`
- `deleted`

The frontend must support all seven states.

## 9. Error Handling

The API uses standard HTTP status codes.

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 202 | Agent run accepted |
| 400 | Invalid request or restricted update |
| 401 | Authentication required or invalid |
| 403 | Administrator access denied |
| 404 | Resource not found |
| 422 | Request validation failed |
| 500 | Internal server error |

FastAPI validation and HTTP errors generally return a JSON response containing a `detail` field.

## 10. Frontend Responsibilities

The frontend team is responsible for:

- Next.js application and UI.
- Public article listing and article detail pages.
- Firebase Authentication integration.
- Admin dashboard.
- Article editing and deletion interfaces.
- AI agent run creation and status display.
- Responsive design.
- Vercel deployment.
- Maintaining frontend TypeScript types in sync with backend models.

## 11. Backend Responsibilities

The backend team is responsible for:

- FastAPI application and API endpoints.
- Firebase Admin authentication and authorization.
- Firestore article and agent-run data.
- LangGraph agent workflow.
- Research and article generation.
- Article publishing and deletion.
- Backend deployment.
- API validation and error handling.

## 12. API Contract Change Policy

Any change to the following must be communicated to both teams:

- Endpoint paths or HTTP methods.
- Request or response fields.
- Authentication requirements.
- Article categories.
- Agent run states.
- Validation rules.
- HTTP response behavior.

Frontend and backend changes must remain compatible.

Update this document whenever an agreed API contract change is implemented.

---

**Document:** MATSA News API Contract
**Backend:** FastAPI
**Frontend:** Next.js
**Database:** Firebase Firestore
**Authentication:** Firebase Authentication
**Agent Framework:** LangGraph
