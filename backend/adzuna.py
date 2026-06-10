"""Thin client for the Adzuna Job Search API.

Credentials come from environment variables (see .env.example):
  ADZUNA_APP_ID, ADZUNA_APP_KEY
Get them free at https://developer.adzuna.com/  (Register for an API key).
"""
import os
import httpx

BASE = "https://api.adzuna.com/v1/api/jobs"


class AdzunaConfigError(RuntimeError):
    pass


async def search_adzuna(what=None, where=None, salary_min=None, country="us", results=20, page=1):
    app_id = os.environ.get("ADZUNA_APP_ID")
    app_key = os.environ.get("ADZUNA_APP_KEY")
    if not app_id or not app_key:
        raise AdzunaConfigError(
            "Adzuna credentials missing. Add ADZUNA_APP_ID and ADZUNA_APP_KEY to backend/.env "
            "(get free keys at https://developer.adzuna.com/)."
        )

    params = {
        "app_id": app_id,
        "app_key": app_key,
        "results_per_page": max(1, min(results, 50)),
        "content-type": "application/json",
    }
    if what:
        params["what"] = what
    if where:
        params["where"] = where
    if salary_min:
        params["salary_min"] = salary_min

    url = f"{BASE}/{country}/search/{page}"
    async with httpx.AsyncClient(timeout=20) as client:
        resp = await client.get(url, params=params)
        resp.raise_for_status()
        return resp.json()
