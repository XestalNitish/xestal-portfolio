"""
data_service.py
Backwards-compatible access layer over centralized data/portfolio.json
(with graceful fallback to legacy JSON files if referenced by older helpers).
"""

import json
import os
from typing import Any, Dict, List, Optional

from services.portfolio_service import load_portfolio

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data")


def load_json_file(filename: str) -> Any:
    path = os.path.join(DATA_DIR, filename)
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return [] if "projects" in filename or "case_studies" in filename else {}


def get_profile() -> Dict[str, Any]:
    """Returns developer identity normalized from centralized portfolio.json."""
    p = load_portfolio()
    ident = p["identity"]
    links = ident["links"]
    return {
        "name": ident["name"],
        "brand": ident["brand"],
        "github_username": "XestalNitish",
        "github_url": links["github"],
        "linkedin_url": links["linkedin"],
        "streamlit_url": links["streamlit"],
        "docker_url": links["docker"],
        "instagram_url": links["instagram"],
        "email": ident["email"],
        "email_secondary": ident["email_secondary"],
        "headline": ident["headline"],
        "bio_short": ident["bio_short"],
        "bio_full": ident["bio_full"],
        "location": ident["location"],
        "status_text": ident["availability"],
        "resume_available": True,
        "resume_file": ident["resume"]["file_name"],
        "resume_path": ident["resume"]["asset_path"],
    }


def get_all_projects() -> List[Dict[str, Any]]:
    """Returns unified project list (research + flagships + vault)."""
    p = load_portfolio()
    items: List[Dict[str, Any]] = []
    r = p["research"]
    items.append({
        "id": r["id"],
        "name": r["title"],
        "flagship": True,
        "category": ["Research", "Continual Learning"],
        "repo_url": r["repo_url"],
        "live_demo_url": None,
        "description": r["summary"],
        "tech_stack": ["Spark-X2.6-4B", "llama.cpp", "Dual-State OS-CMS", "SHA-256"],
    })
    for f in p["flagships"]:
        items.append({
            "id": f["id"],
            "name": f["name"],
            "flagship": True,
            "category": ["Flagship", "Agentic AI"],
            "repo_url": f["github_url"],
            "live_demo_url": f.get("live_demo_url"),
            "description": f["recruiter_summary"],
            "tech_stack": f["stack"],
        })
    for v in p["vault"]:
        items.append({
            "id": v["id"],
            "name": v["name"],
            "flagship": False,
            "category": [v["category"]],
            "repo_url": v["github_url"],
            "live_demo_url": v.get("demo_url"),
            "description": v["description"],
            "tech_stack": v["stack"],
        })
    return items


def get_project_by_id(project_id: str) -> Optional[Dict[str, Any]]:
    for proj in get_all_projects():
        if proj.get("id") == project_id:
            return proj
    return None


def get_flagship_projects() -> List[Dict[str, Any]]:
    return load_portfolio()["flagships"]


def get_category_counts() -> Dict[str, int]:
    vault = load_portfolio()["vault"]
    counts = {"All": len(vault)}
    for v in vault:
        cat = v["category"]
        counts[cat] = counts.get(cat, 0) + 1
    return counts


def get_projects_by_category(category: str) -> List[Dict[str, Any]]:
    vault = load_portfolio()["vault"]
    if not category or category.strip().lower() == "all":
        return vault
    norm = category.strip().lower()
    return [v for v in vault if v["category"].strip().lower() == norm]


def get_case_studies() -> List[Dict[str, Any]]:
    return load_json_file("case_studies.json")


def get_case_study_by_id(case_study_id: str) -> Optional[Dict[str, Any]]:
    for s in get_case_studies():
        if s.get("id") == case_study_id:
            return s
    return None
