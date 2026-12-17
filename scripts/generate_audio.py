#!/usr/bin/env python3
"""Generate studio-quality American English Neural MP3 audio clips via edge-tts."""
import asyncio
import json
import os
import sys
from pathlib import Path
import edge_tts

VOICE_MAP = {
    "jenny": "en-US-JennyNeural",
    "aria": "en-US-AriaNeural",
    "guy": "en-US-GuyNeural",
    "christopher": "en-US-ChristopherNeural",
}

async def synth_one(sem, item, out_dir):
    out_path = out_dir / item["file"]
    if out_path.exists() and out_path.stat().st_size > 800:
        return "cached"
    voice_name = VOICE_MAP.get(item["voice"], "en-US-JennyNeural")
    # Slightly gentle rate for 4th-grade clarity while preserving natural cadence
    rate = "-5%" if len(item["text"].split()) > 1 else "-8%"
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(item["text"], voice_name, rate=rate)
                await comm.save(str(out_path))
                if out_path.exists() and out_path.stat().st_size > 200:
                    return "ok"
            except Exception as exc:
                if attempt == 2:
                    print(f"FAIL {item['text']}: {exc}", file=sys.stderr)
                    return "fail"
                await asyncio.sleep(0.8 * (attempt + 1))
    return "fail"

async def main():
    root = Path(__file__).resolve().parent.parent
    manifest_path = root / "audio" / "manifest.json"
    out_dir = root / "audio" / "us"
    out_dir.mkdir(parents=True, exist_ok=True)

    items = json.loads(manifest_path.read_text(encoding="utf-8"))
    sem = asyncio.Semaphore(14)
    tasks = [synth_one(sem, item, out_dir) for item in items]
    results = await asyncio.gather(*tasks)

    ok = results.count("ok")
    cached = results.count("cached")
    fail = results.count("fail")
    print(f"DONE: ok={ok}, cached={cached}, fail={fail}, total={len(items)}")
    if fail > 0:
        sys.exit(1)

if __name__ == "__main__":
    asyncio.run(main())
