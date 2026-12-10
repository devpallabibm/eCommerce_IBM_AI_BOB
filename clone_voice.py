"""Clone a voice from one reference sample with Coqui XTTS-v2 and synthesise all narration clips.

Usage (from repo root):
  .venv_tts\\Scripts\\python.exe clone_voice.py [--ref my_voice_sample.wav] [--out voice] [--only 3 5]

Reads the lines from NARRATION_SCRIPT.md, writes voice\\seg01.wav ... seg18.wav.
"""
import argparse
import os
import re
import sys

os.environ.setdefault("COQUI_TOS_AGREED", "1")  # CPML non-commercial license accepted by the user running this script

import torch
from TTS.api import TTS

ap = argparse.ArgumentParser()
ap.add_argument("--ref", default="my_voice_sample.wav", help="reference recording of your voice (10-30 s is best)")
ap.add_argument("--out", default="voice")
ap.add_argument("--script", default="NARRATION_SCRIPT.md")
ap.add_argument("--only", nargs="*", type=int, help="only regenerate these segment numbers")
ap.add_argument("--speed", type=float, default=1.0)
args = ap.parse_args()

if not os.path.exists(args.ref):
    sys.exit(f"Reference sample not found: {args.ref}")

lines = {}
for row in open(args.script, encoding="utf-8"):
    m = re.match(r"\|\s*seg(\d+)\s*\|[^|]*\|[^|]*\|\s*(.+?)\s*\|[^|]*\|\s*$", row)
    if m:
        lines[int(m.group(1))] = m.group(2)
if not lines:
    sys.exit("No narration lines found in " + args.script)

os.makedirs(args.out, exist_ok=True)
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda" if torch.cuda.is_available() else "cpu")

for n in sorted(lines):
    if args.only and n not in args.only:
        continue
    path = os.path.join(args.out, f"seg{n:02d}.wav")
    print(f"[{n:02d}] {lines[n][:70]}...", flush=True)
    tts.tts_to_file(text=lines[n], speaker_wav=args.ref, language="en", file_path=path, speed=args.speed)
print("Done:", args.out)
