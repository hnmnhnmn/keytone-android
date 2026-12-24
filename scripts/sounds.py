"""Encodes the master recordings in sounds/ into the app's assets and checks the result."""
import array
import math
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MASTERS = ROOT / "sounds"
ASSETS = ROOT / "core/data/src/main/assets"
RATE = 44_100
MARKER_FRAME = 4_410
LEAD_FRAMES = 13_230
PAD_FRAMES = 6_000
MARKER_SEARCH = 8_000


def ffmpeg(*args, data=None):
    command = ["ffmpeg", "-v", "error", "-y", *map(str, args)]
    return subprocess.run(command, input=data, stdout=subprocess.PIPE, check=True).stdout


def pcm(path, channels):
    samples = array.array("h")
    samples.frombytes(ffmpeg("-i", path, "-f", "s16le", "-ac", channels, "-ar", RATE, "-"))
    return samples


def encode_bank(master):
    samples = pcm(master, 1)
    lead = array.array("h", [0]) * LEAD_FRAMES
    for i in range(-24, 25):
        lead[MARKER_FRAME + i] = round(16_000 * (1 + math.cos(math.pi * i / 25)) / 2)
    target = ASSETS / "audio" / f"{master.stem}.m4a"
    raw = lead + samples + array.array("h", [0]) * PAD_FRAMES
    ffmpeg("-f", "s16le", "-ar", RATE, "-ac", 1, "-i", "-", "-c:a", "aac_at", "-b:a", "128k",
           "-map_metadata", -1, "-movflags", "+faststart", target, data=raw.tobytes())
    decoded = pcm(target, 1)
    marker = max(range(MARKER_SEARCH), key=lambda i: abs(decoded[i]))
    start = marker + LEAD_FRAMES - MARKER_FRAME
    noise = sum((a - b) ** 2 for a, b in zip(samples, decoded[start:start + len(samples)]))
    level = 10 * math.log10(sum(a * a for a in samples) / max(noise, 1))
    return target, level


def encode_ambience(master):
    target = ASSETS / "ambience" / master.name
    ffmpeg("-i", master, "-c:a", "aac_at", "-profile:a", 4, "-b:a", "64k",
           "-map_metadata", -1, "-movflags", "+faststart", target)
    return target, None


def main():
    banks = sorted((MASTERS / "audio").glob("*.wav"))
    loops = sorted((MASTERS / "ambience").glob("*.m4a"))
    with ThreadPoolExecutor(4) as pool:
        done = list(pool.map(encode_bank, banks)) + list(pool.map(encode_ambience, loops))
    levels = sorted((level, target.stem) for target, level in done if level is not None)
    size = sum(target.stat().st_size for target, _ in done)
    print(f"{len(banks)} banks, {len(loops)} loops, {size / 1e6:.2f} MB")
    print("Lowest signal to noise:", ", ".join(f"{name} {level:.0f} dB" for level, name in levels[:5]))
    ok = len(done) == len(banks) + len(loops) > 0 and levels[0][0] > 12
    print("PASS" if ok else "FAIL")
    return 0 if ok else 1


sys.exit(main())
