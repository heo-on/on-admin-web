import csv
import json
import os
import re
import time
import urllib.error
import urllib.request
from datetime import datetime

CSV_PATH = "scripts/case_topics.csv"
API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
MODEL = "gemini-3.8-flash"

LANG_CONFIG = {
    "en": {"name": "English", "dir": "en/cases", "cta": "Request a Consultation"},
    "cn": {"name": "Simplified Chinese", "dir": "cn/cases", "cta": "预约专业咨询"},
    "jp": {"name": "Japanese", "dir": "jp/cases", "cta": "専門相談を予約する"},
}


def call_gemini(prompt: str, max_retries: int = 3) -> str:
    if not API_KEY:
        raise RuntimeError("GEMINI_API_KEY environment variable is empty.")

    url = (
        f"https://generativelanguage.googleapis.com/v1beta/models/"
        f"{MODEL}:generateContent?key={API_KEY}"
    )
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.4},
    }
    raw_body = json.dumps(payload).encode("utf-8")

    for attempt in range(max_retries + 1):
        req = urllib.request.Request(
            url,
            data=raw_body,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=180) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                candidates = data.get("candidates") or []
                if not candidates:
                    raise RuntimeError(f"Gemini API returned no candidates: {data}")
                parts = (candidates[0].get("content") or {}).get("parts") or []
                text = "".join(p.get("text", "") for p in parts if isinstance(p, dict))
                if not text.strip():
                    raise RuntimeError(f"Gemini API returned empty text: {data}")
                return text
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="replace")
            if e.code in (429, 503) and attempt < max_retries:
                wait_sec = 2 ** (attempt + 1)
                print(
                    f"Gemini API {e.code} on attempt {attempt + 1}/{max_retries + 1}. "
                    f"Retrying in {wait_sec}s..."
                )
                time.sleep(wait_sec)
                continue
            raise RuntimeError(f"Gemini API {e.code}: {err_body}") from e
        except (TimeoutError, urllib.error.URLError) as e:
            if attempt < max_retries:
                wait_sec = 2 ** (attempt + 1)
                print(
                    f"Network/timeout error on attempt {attempt + 1}/{max_retries + 1}: {e}. "
                    f"Retrying in {wait_sec}s..."
                )
                time.sleep(wait_sec)
                continue
            raise RuntimeError(f"Gemini API request failed after retries: {e}") from e

    raise RuntimeError("Unexpected retry loop exit.")


def clean_html(raw_text: str) -> str:
    text = raw_text.strip()
    text = re.sub(r"^```(?:html)?\s*\n", "", text, flags=re.IGNORECASE)
    text = re.sub(r"\n?```\s*$", "", text)
    return text.strip() + "\n"


def build_prompt(case_id: str, category: str, topic_ko: str, lang_name: str, cta_text: str) -> str:
    return (
        f"You are a senior Korean Administrative Attorney (행정사사무소 온:ON) writing an "
        f"authoritative, practical {lang_name} case-study HTML page for on-admin.com.\n"
        f"Case ID: {case_id}\n"
        f"Category code: {category}\n"
        f"Source topic (Korean): {topic_ko}\n"
        f"Primary CTA label: {cta_text}\n\n"
        "Requirements:\n"
        "1. Output ONLY valid HTML (no markdown fences, no commentary outside HTML).\n"
        "2. Include a clean <article> or full semantic HTML structure with title, summary, "
        "key requirements, step-by-step procedure, risk checklist, and a CTA link.\n"
        "3. Keep tone accurate and practical for foreign clients and corporate teams in Korea."
    )


def load_topics(csv_path: str) -> tuple[list[str], list[dict[str, str]]]:
    with open(csv_path, "r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        fieldnames = list(reader.fieldnames or ["id", "category", "topic_ko", "status"])
        rows = [dict(row) for row in reader]
    return fieldnames, rows


def save_topics(csv_path: str, fieldnames: list[str], rows: list[dict[str, str]]) -> None:
    with open(csv_path, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for row in rows:
            writer.writerow({k: row.get(k, "") for k in fieldnames})


def main() -> None:
    if not os.path.exists(CSV_PATH):
        raise FileNotFoundError(f"Topic CSV not found: {CSV_PATH}")

    fieldnames, rows = load_topics(CSV_PATH)
    target_row = None
    for row in rows:
        status = (row.get("status") or "").strip().lower()
        if status != "published":
            target_row = row
            break

    if target_row is None:
        print("All topics are already published!")
        return

    case_num = (target_row.get("id") or "").strip()
    category = (target_row.get("category") or "").strip()
    topic_ko = (target_row.get("topic_ko") or "").strip()
    case_slug = f"case-{int(case_num):02d}" if case_num.isdigit() else f"case-{case_num}"

    print(f"Generating {case_slug}: {topic_ko}")

    for lang_code, cfg in LANG_CONFIG.items():
        out_dir = cfg["dir"]
        os.makedirs(out_dir, exist_ok=True)
        out_path = os.path.join(out_dir, f"{case_slug}.html")

        prompt = build_prompt(
            case_id=case_slug,
            category=category,
            topic_ko=topic_ko,
            lang_name=cfg["name"],
            cta_text=cfg["cta"],
        )
        html = clean_html(call_gemini(prompt))
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(html)
        print(f"Saved {out_path} ({lang_code})")

    target_row["status"] = "published"
    if "published_at" in fieldnames:
        target_row["published_at"] = datetime.utcnow().strftime("%Y-%m-%d")
    save_topics(CSV_PATH, fieldnames, rows)
    print(f"Marked {case_slug} as published in {CSV_PATH}")


if __name__ == "__main__":
    main()
