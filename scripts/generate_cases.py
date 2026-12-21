import csv
import os
import json
import urllib.request
from datetime import datetime

CSV_PATH = "scripts/case_topics.csv"
API_KEY = os.environ.get("GEMINI_API_KEY", "")
MODEL = "gemini-2.0-flash"

LANG_CONFIG = {
    "en": {"name": "English", "dir": "en/cases", "cta": "Request a Consultation"},
    "cn": {"name": "Simplified Chinese", "dir": "cn/cases", "cta": "预约专业咨询"},
    "jp": {"name": "Japanese", "dir": "jp/cases", "cta": "専門相談を予約する"},
}

def call_gemini(prompt: str) -> str:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.4},
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=90) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Gemini API {e.code}: {body}") from e
    return data["candidates"][0]["content"]["parts"][0]["text"]


def build_prompt(case_id: str, category: str, topic_ko: str, lang_name: str, cta_text: str) -> str:
    return f"""
You are a senior Korean Administrative Attorney (행정사사무소 온:ON) writing an authoritative, practical guide for foreign clients in {lang_name}.

Topic (Korean reference): {topic_ko}
Category Code: {category} (01: FDI & Corporate Setup, 02: Visa/Immigration/Nationality, 03: Corporate Permits & Licenses, 04: Certified Translation & Apostille)
Case ID: case-{case_id}

SEO & Anti-Duplication Rules:
- Do NOT directly translate a blog post. Restructure completely for an international client reading in {lang_name}.
- Include a clear summary box, a clean HTML comparison/summary table (<table>), a step-by-step checklist, and practical attorney tips.
- Maintain a trustworthy, professional tone reflecting 2026 Korean regulations (note that exact requirements may vary by case).
- Output ONLY a complete, valid, standalone HTML5 document (no markdown code fences like ```html).
- Include clean inline CSS styling matching a modern corporate legal site (navy #0f2a5c primary, crisp white cards, mobile-responsive).
- Include a clear CTA button at the bottom with text "{cta_text}" linking to "../contact.html" or "/contact.html".
"""


def clean_html(text: str) -> str:
    text = text.strip()
    if text.startswith("```html"):
        text = text[7:]
    elif text.startswith("```"):
        text = text[3:]
    if text.endswith("```"):
        text = text[:-3]
    return text.strip()


def main():
    if not API_KEY:
        raise ValueError("GEMINI_API_KEY is not set.")

    with open(CSV_PATH, "r", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))

    target = next((r for r in rows if r["status"].strip().lower() == "pending"), None)
    if not target:
        print("All topics are already published!")
        return

    case_id = target["id"].strip()
    category = target["category"].strip()
    topic_ko = target["topic_ko"].strip()
    print(f"Generating case-{case_id}: {topic_ko}")

    for lang_code, cfg in LANG_CONFIG.items():
        os.makedirs(cfg["dir"], exist_ok=True)
        prompt = build_prompt(case_id, category, topic_ko, cfg["name"], cfg["cta"])
        html = clean_html(call_gemini(prompt))
        out_path = os.path.join(cfg["dir"], f"case-{case_id}.html")
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(html)
        print(f"Saved {out_path}")

    target["status"] = f"done ({datetime.utcnow().strftime('%Y-%m-%d')})"
    with open(CSV_PATH, "w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=["id", "category", "topic_ko", "status"])
        writer.writeheader()
        writer.writerows(rows)


if __name__ == "__main__":
    main()
