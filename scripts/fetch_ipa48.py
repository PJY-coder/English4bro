#!/usr/bin/env python3
"""Download 48 isolated IPA phoneme MP3 files + attribution from shepherdwitty/ipa_assistant."""
import json
import urllib.request
from pathlib import Path

API_URL = "https://api.github.com/repos/shepherdwitty/ipa_assistant/contents/public/phonemes"

def fetch_bytes(url):
    req = urllib.request.Request(url, headers={"User-Agent": "BlockCraft-English"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()

def main():
    root = Path(__file__).resolve().parent.parent
    out_dir = root / "audio" / "ipa"
    out_dir.mkdir(parents=True, exist_ok=True)

    entries = json.loads(fetch_bytes(API_URL).decode("utf-8"))
    count = 0
    for item in entries:
        name = item["name"]
        dl_url = item["download_url"]
        if not dl_url:
            continue
        target = out_dir / name
        if not target.exists() or target.stat().st_size < 100:
            data = fetch_bytes(dl_url)
            target.write_bytes(data)
        if name.endswith(".mp3"):
            count += 1

    print(f"Downloaded/verified {count} isolated IPA mp3 files into {out_dir}")
    attr = out_dir / "ATTRIBUTION.md"
    if attr.exists():
        print("--- ATTRIBUTION.md ---")
        print(attr.read_text(encoding="utf-8")[:2000])

if __name__ == "__main__":
    main()
