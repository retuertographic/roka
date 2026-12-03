"""Regenera src/components/sites/roka/data/image-sizes.ts con las dimensiones de public/.

Uso: python3 scripts/image-sizes.py  (requiere Pillow)
"""
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..")
PUBLIC = os.path.join(ROOT, "public")
OUT = os.path.join(ROOT, "src/components/sites/roka/data/image-sizes.ts")

sizes = {}
SKIP = {"_img", "estudio-vinilo"}  # variantes generadas en el build y estudio estático
for root, dirs, files in os.walk(PUBLIC):
    dirs[:] = [d for d in dirs if d not in SKIP]
    for f in files:
        if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
            p = os.path.join(root, f)
            sizes["/" + os.path.relpath(p, PUBLIC)] = Image.open(p).size

lines = [
    "// Generado por scripts/image-sizes.py: dimensiones reales de las imágenes de public/.",
    "// Permiten reservar el hueco exacto antes de que cargue cada foto (sin saltos de maquetación, CLS).",
    "",
    "export const IMAGE_SIZES: Record<string, readonly [number, number]> = {",
]
lines += [f'  "{k}": [{w}, {h}],' for k, (w, h) in sorted(sizes.items())]
lines += [
    "}",
    "",
    "/** `width`/`height` reales de una imagen de public/ (4:3 si no se conoce). */",
    "export function imageSize(src: string, fallback: readonly [number, number] = [1200, 900]) {",
    "  const [width, height] = IMAGE_SIZES[src] ?? fallback",
    "  return { width, height }",
    "}",
    "",
]
with open(OUT, "w") as fh:
    fh.write("\n".join(lines))
print(f"{len(sizes)} imágenes")
