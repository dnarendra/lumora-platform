"""Apply a warm studio backdrop to the exported wall-light photos.

Usage: python tools/studio-wall-lights.py <pageAssets export directory>
Requires ffmpeg and ffprobe on PATH.
"""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

PHOTOS = {
    "90db1f5cc6f6bbc8": "aethel-white",
    "b45e5fbf360e63e9": "maris-green-large",
    "12b5ea4ac0608d28": "solus-linear",
    "d265e20f2f2a0a0f": "nyx-gold",
    "5eaff50aade6badd": "lumina-black",
    "fa64f5c7c3fb6314": "vesper-black",
    "86b9252dea0e1f76": "vesper-white",
    "2713a336c2a2a369": "eclipse-brown",
    "f1342808826ac733": "eclipse-gold",
    "164fea6a013d5eda": "solaria-disc",
    "e84fa911ef2b1a85": "maris-green-small",
    "82a8a66e8322ec66": "celeste-multicolor",
    "17bc8a5ff08fc85c": "celeste-clear",
    "c49b725c55782c2b": "lyra-vertical",
    "2ffbbb436c59121b": "obsidian-gold",
}


def studio_backdrop(rgb, width, height):
    # A continuous tint retains the original shadows and light spill.
    for i in range(width * height):
        x, y = (i % width) / width, (i // width) / height
        glow = max(0, 1 - ((x - .48) ** 2 + (y - .32) ** 2) ** .5 * 1.5)
        r, g, b = rgb[i * 3:i * 3 + 3]
        color = (235 - 30 * y + 12 * glow, 225 - 36 * y + 12 * glow, 210 - 40 * y + 10 * glow)
        rgb[i * 3:i * 3 + 3] = bytes(round(c * channel / 255) for c, channel in zip(color, (r, g, b)))
    return rgb


def main():
    source = Path(sys.argv[1])
    output = Path(__file__).resolve().parents[1] / "public" / "wall-lights"
    output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as temp:
        for image_id, name in PHOTOS.items():
            # The export may use a .jpg suffix for WebP content.
            photo = Path(temp) / "input.webp"
            shutil.copyfile(source / (image_id + ".jpg"), photo)
            dimensions = subprocess.check_output([
                "ffprobe", "-v", "error", "-select_streams", "v:0",
                "-show_entries", "stream=width,height", "-of", "json", str(photo)
            ])
            stream = json.loads(dimensions)["streams"][0]
            width, height = stream["width"], stream["height"]
            raw = subprocess.check_output([
                "ffmpeg", "-v", "error", "-i", str(photo),
                "-f", "rawvideo", "-pix_fmt", "rgb24", "-"
            ])
            rgb = studio_backdrop(bytearray(raw), width, height)
            subprocess.run([
                "ffmpeg", "-v", "error", "-y", "-f", "rawvideo",
                "-pix_fmt", "rgb24", "-s", f"{width}x{height}", "-i", "-",
                "-c:v", "libwebp", "-quality", "90", str(output / (name + ".webp"))
            ], input=rgb, check=True)
            print(name, width, height)


if __name__ == "__main__":
    main()
