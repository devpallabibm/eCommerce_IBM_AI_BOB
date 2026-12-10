"""Split one continuous narration recording into voice\\segNN.wav using word timestamps.

Aligns the Whisper transcript (rec3_words.json) to the 18 lines in NARRATION_SCRIPT.md,
then cuts between lines at the longest pause between the last matched word of one line
and the first matched word of the next (robust to words Whisper misheard).

Usage: python split_recording.py --src "videos\\Recording (3).m4a" --ffmpeg <ffmpeg.exe>
"""
import argparse
import difflib
import json
import os
import re
import subprocess

ap = argparse.ArgumentParser()
ap.add_argument("--words", default="rec3_words.json")
ap.add_argument("--src", required=True, help="original recording to cut from")
ap.add_argument("--ffmpeg", required=True)
ap.add_argument("--script", default="NARRATION_SCRIPT.md")
ap.add_argument("--out", default="voice")
ap.add_argument("--pad", type=float, default=0.3, help="seconds of silence kept before the first / after the last line")
args = ap.parse_args()


def norm(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())


lines = {}
for row in open(args.script, encoding="utf-8"):
    m = re.match(r"\|\s*seg(\d+)\s*\|[^|]*\|[^|]*\|\s*(.+?)\s*\|[^|]*\|\s*$", row)
    if m:
        lines[int(m.group(1))] = m.group(2)

script_words, owner = [], []
for n in sorted(lines):
    for w in lines[n].split():
        if norm(w):
            script_words.append(norm(w))
            owner.append(n)

heard = [(norm(w), s, e) for w, s, e in json.load(open(args.words)) if norm(w)]
sm = difflib.SequenceMatcher(None, script_words, [h[0] for h in heard], autojunk=False)

first, last = {}, {}  # line -> index into `heard`
matched = 0
for a, b, size in sm.get_matching_blocks():
    for k in range(size):
        n = owner[a + k]
        first[n] = min(first.get(n, b + k), b + k)
        last[n] = max(last.get(n, b + k), b + k)
        matched += 1
print(f"matched {matched}/{len(script_words)} script words; heard {len(heard)} words")

nums = sorted(lines)
missing = [n for n in nums if n not in first]
if missing:
    raise SystemExit(f"Could not locate lines {missing} in the recording")

# Cut point between line n and n+1: middle of the longest pause among the words in between.
cuts = {}
for n, nxt in zip(nums, nums[1:]):
    lo, hi = last[n], first[nxt]
    best = max(range(lo, hi), key=lambda i: heard[i + 1][1] - heard[i][2])
    cuts[n] = (heard[best][2] + heard[best + 1][1]) / 2

os.makedirs(args.out, exist_ok=True)
for i, n in enumerate(nums):
    start = cuts[nums[i - 1]] if i > 0 else max(heard[first[n]][1] - args.pad, 0)
    end = cuts[n] if i + 1 < len(nums) else heard[last[n]][2] + args.pad
    dest = os.path.join(args.out, f"seg{n:02d}.wav")
    subprocess.run(
        [args.ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-i", args.src, "-ss", f"{start:.3f}", "-to", f"{end:.3f}", "-ac", "1", "-ar", "44100", dest],
        check=True,
    )
    print(f"seg{n:02d}: {start:6.1f}s -> {end:6.1f}s  ({end - start:4.1f}s)  {lines[n][:50]}")
