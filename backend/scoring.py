"""Transparent job scoring for Zenith.

Mirrors the frontend logic but runs against REAL postings returned by Adzuna.
Skills are extracted from each posting's title + description, then scored
against the user's tracked proficiency. No black-box numbers — every score
comes with the reasons behind it.
"""
import re

TARGET = 70  # proficiency considered "working level"

# Skills Zenith tracks, with substrings we look for inside real job descriptions.
SKILL_ALIASES = {
    "SQL": ["sql"],
    "Python": ["python"],
    "Data Visualization": ["data visualization", "data visualisation", "dashboard", "tableau", "looker"],
    "Statistics": ["statistics", "statistical"],
    "Communication": ["communication", "communicate"],
    "Product Sense": ["product sense", "product management", "roadmap", "product strategy"],
    "Excel": ["excel", "spreadsheet"],
    "A/B Testing": ["a/b test", "ab testing", "experimentation", "split test"],
    "Machine Learning": ["machine learning", "deep learning", " ml ", "ml.", "pytorch", "tensorflow"],
    "Power BI": ["power bi", "powerbi"],
    "Stakeholder Mgmt": ["stakeholder"],
    "Cloud (AWS)": ["aws", "amazon web services", "cloud"],
    "Prompt Engineering": ["prompt engineering", "llm", "generative ai", "genai", "gpt"],
    "Project Management": ["project management", "agile", "scrum", "jira"],
}

CITIES = ["new york", "austin", "seattle", "chicago", "san francisco", "boston", "remote"]
TITLE_WORDS = ["analyst", "product", "manager", "engineer", "data", "bi", "ai", "marketing", "growth", "scientist"]


def strip_html(s: str) -> str:
    return re.sub(r"<[^>]+>", "", s or "").replace("&amp;", "&").strip()


def parse_requirement(text: str) -> dict:
    t = (text or "").lower()
    remote = bool(re.search(r"\bremote\b|work from home|wfh", t))
    m = re.search(r"\$?\s?(\d{2,3})\s?k", t)
    salary_floor = int(m.group(1)) if m else None
    skills = [s for s in SKILL_ALIASES if s.lower() in t]
    city = next((c for c in CITIES if c in t), None)
    title_words = [w for w in TITLE_WORDS if w in t]
    return {
        "remote": remote,
        "salary_floor": salary_floor,
        "skills": skills,
        "city": city,
        "title_words": title_words,
    }


def extract_skills(text: str) -> list:
    low = " " + (text or "").lower() + " "
    found = []
    for skill, aliases in SKILL_ALIASES.items():
        if any(a in low for a in aliases):
            found.append(skill)
    return found


def score_job(job: dict, skill_map: dict, parsed: dict) -> dict:
    """job: dict with title, desc, remote, max, loc. skill_map: {skill: level}."""
    reasons, flags = [], []
    text = f"{job.get('title','')} {job.get('desc','')}"
    job_skills = extract_skills(text)

    if job_skills:
        cov = sum(min((skill_map.get(s, 0)) / TARGET, 1) for s in job_skills) / len(job_skills)
    else:
        cov = 0.3  # unknown skill profile -> neutral-ish baseline
    score = cov * 60

    strong = [s for s in job_skills if skill_map.get(s, 0) >= TARGET]
    if strong:
        reasons.append("Matches your " + ", ".join(strong[:3]))
    weak = [s for s in job_skills if 0 < skill_map.get(s, 0) < 40]
    if weak:
        flags.append("Stretch on " + ", ".join(weak[:2]))

    if parsed.get("remote"):
        if job.get("remote"):
            score += 12; reasons.append("Remote")
        else:
            flags.append("Not remote")
    if parsed.get("salary_floor"):
        jmax = job.get("max") or 0
        if jmax >= parsed["salary_floor"]:
            score += 12; reasons.append(f"Pays up to ${jmax}k")
        elif jmax:
            flags.append(f"Below ${parsed['salary_floor']}k")
    if parsed.get("skills"):
        hit = [s for s in parsed["skills"] if s in job_skills]
        score += len(hit) * 6
        if hit:
            reasons.append("Wants " + ", ".join(hit))

    job = dict(job)
    job.update({
        "score": max(0, min(100, round(score))),
        "matched_skills": job_skills,
        "reasons": reasons,
        "flags": flags,
    })
    return job
