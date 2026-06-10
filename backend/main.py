"""Zenith backend — FastAPI.

Real data source: live job listings via the Adzuna API, ranked against the
user's profile with transparent scoring. No mock data — if Adzuna isn't
configured, the endpoint returns a clear error instead of fake postings.

Cost-protection layer:
  - Rate limiting per IP (SlowAPI)
  - In-memory TTL cache for Adzuna queries (protects the free-tier quota)
  - CORS locked to an explicit allow-list (no wildcard in production)
  - Input validation / size caps on the request body

Run:
  pip install -r requirements.txt
  uvicorn main:app --reload --port 8000
"""
import os
import time
import hashlib

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Dict
from dotenv import load_dotenv

from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

load_dotenv()  # read backend/.env if present

from adzuna import search_adzuna, AdzunaConfigError
from scoring import parse_requirement, score_job, strip_html

# ---- config from environment ----
# Comma-separated list of allowed frontend origins. Default = local dev only.
ALLOWED_ORIGINS = [
    o.strip() for o in os.environ.get(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",") if o.strip()
]
RATE_LIMIT = os.environ.get("RATE_LIMIT", "20/minute")
CACHE_TTL = int(os.environ.get("CACHE_TTL_SECONDS", "600"))  # 10 min default

# ---- rate limiter ----
limiter = Limiter(key_func=get_remote_address, default_limits=["120/minute"])

app = FastAPI(title="Zenith API", version="0.2.0")
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS: explicit allow-list only — never "*" once this is public.
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

# ---- tiny in-memory cache (swap for Redis/Supabase when you scale) ----
_CACHE: Dict[str, tuple] = {}  # key -> (expires_at, data)


def _cache_get(key: str):
    item = _CACHE.get(key)
    if not item:
        return None
    expires_at, data = item
    if time.time() > expires_at:
        _CACHE.pop(key, None)
        return None
    return data


def _cache_set(key: str, data):
    _CACHE[key] = (time.time() + CACHE_TTL, data)


class JobSearchReq(BaseModel):
    requirement: str = Field(..., min_length=1, max_length=500)
    skills: Dict[str, int] = Field(default_factory=dict)
    country: str = Field(default="us", min_length=2, max_length=2)


@app.get("/api/health")
def health():
    return {"ok": True, "service": "zenith-api", "cached_queries": len(_CACHE)}


@app.post("/api/jobs/search")
@limiter.limit(RATE_LIMIT)
async def jobs_search(request: Request, body: JobSearchReq):
    # Validation / size caps (cheap abuse protection)
    if len(body.skills) > 80:
        raise HTTPException(status_code=422, detail="Too many skills in payload.")

    parsed = parse_requirement(body.requirement)

    what = " ".join(parsed["title_words"]) or "analyst"
    where = parsed["city"] or ("remote" if parsed["remote"] else None)
    salary_min = parsed["salary_floor"] * 1000 if parsed["salary_floor"] else None

    # Cache key is the Adzuna query only (independent of the user's skills),
    # so repeat searches don't burn the free-tier quota.
    raw_key = hashlib.sha1(
        f"{body.country}|{what}|{where}|{salary_min}".encode()
    ).hexdigest()

    data = _cache_get(raw_key)
    cache_hit = data is not None
    if not cache_hit:
        try:
            data = await search_adzuna(
                what=what, where=where, salary_min=salary_min, country=body.country
            )
        except AdzunaConfigError as e:
            raise HTTPException(status_code=400, detail=str(e))
        except Exception as e:
            raise HTTPException(status_code=502, detail=f"Adzuna request failed: {e}")
        _cache_set(raw_key, data)

    jobs = []
    for j in data.get("results", []):
        title = strip_html(j.get("title", ""))
        desc = strip_html(j.get("description", ""))
        loc = (j.get("location") or {}).get("display_name", "—")
        remote = "remote" in f"{title} {desc} {loc}".lower()
        smin = j.get("salary_min")
        smax = j.get("salary_max")
        job = {
            "id": j.get("id"),
            "title": title or "Untitled role",
            "co": (j.get("company") or {}).get("display_name", "—"),
            "loc": loc,
            "remote": remote,
            "min": round(smin / 1000) if smin else None,
            "max": round(smax / 1000) if smax else None,
            "url": j.get("redirect_url"),
            "desc": desc[:600],
        }
        jobs.append(score_job(job, body.skills, parsed))

    jobs.sort(key=lambda x: x["score"], reverse=True)
    return {"parsed": parsed, "count": len(jobs), "cached": cache_hit, "jobs": jobs}
