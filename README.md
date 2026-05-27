# Insight Global Middleware Demo

This repository contains a React frontend and a FastAPI backend for an AI middleware demo.

## Backend

Location: `backend`

Requirements:
- Python 3.11+ recommended
- Install dependencies:

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
```

Run the backend:

```bash
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000/api/prompts`.

## Frontend

Location: `frontend`

Requirements:
- Node 18+ recommended

Install dependencies and start dev server:

```bash
cd frontend
npm install
npm run dev
```

The app will open on `http://localhost:3000` by default.

## Notes

- The backend validates prompt text and supported language codes.
- Too-short prompts return a `NEEDS_CLARIFICATION` response without generating insights.
- Insights are returned in paginated responses with `page`, `pageSize`, and metadata.
- The frontend uses RTK Query for API calls and Redux Toolkit for storing request/response state.
- Client-side search and sorting are memoized to keep rerenders minimal.
