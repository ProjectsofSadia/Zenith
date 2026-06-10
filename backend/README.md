# Zenith Backend (FastAPI)

First real data source: **live job listings from the Adzuna API**, ranked
against your profile. No mock data — if Adzuna isn't configured, the endpoint
returns a clear error instead of fake postings.

## 1. Get free Adzuna API keys
1. Go to https://developer.adzuna.com/ and register for an API key.
2. You'll get an **App ID** and an **App Key**.

## 2. Configure
```bash
cd backend
copy .env.example .env        # Windows  (use: cp .env.example .env on Mac/Linux)
```
Open `.env` and paste your App ID and App Key.

## 3. Install & run
```bash
python -m venv venv
venv\Scripts\activate          # Windows  (use: source venv/bin/activate on Mac/Linux)
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
The API is now at http://localhost:8000  (health check: http://localhost:8000/api/health).

## 4. Run the frontend
In a **separate terminal**, from the project root:
```bash
npm install
npm run dev
```
Open the printed URL, go to **Job Match**, and search — results now come from
real Adzuna listings. The frontend calls `http://localhost:8000` by default.

## Endpoints
- `GET  /api/health` — service check
- `POST /api/jobs/search` — body: `{ "requirement": "...", "skills": { "SQL": 80 } }`

## Notes
- Adzuna's free tier has rate limits; cache results in a database (e.g. Supabase)
  before scaling.
- Next real sources to add: O*NET / CareerOneStop for Career Match + salary data,
  Supabase for accounts and persistence.

## Cost-protection layer (added)
- **Rate limiting** — `RATE_LIMIT` per IP on `/api/jobs/search` (default 20/minute), via SlowAPI.
- **Caching** — identical Adzuna queries are served from an in-memory cache for `CACHE_TTL_SECONDS` (default 600s), so repeat searches don't burn the free-tier quota. Swap this for Redis or a Supabase table when you scale.
- **CORS allow-list** — only origins in `ALLOWED_ORIGINS` may call the API. Never use `*` in production.
- **Input caps** — requirement text is limited to 500 chars and the skills payload to 80 entries.

> These protect cost and availability. They are NOT full security. Before a public launch you still need: auth (Supabase), HTTPS (automatic on Vercel/Render), per-user usage limits, and secrets kept in the host's env — never in the repo. If you deploy behind a proxy/CDN, configure it to pass the real client IP (X-Forwarded-For) so per-IP limits work.
