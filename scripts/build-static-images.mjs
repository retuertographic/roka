// Genera variantes WebP de las imágenes de public/ para el build estático (GitHub Pages),
// donde no existe el optimizador de imágenes de Next. Salida: public/_img/<ruta>-<ancho>.webp
// El loader src/lib/image-loader.ts elige la variante con la misma regla de anchos.
import { readdir, mkdir, stat } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const PUBLIC = path.resolve("public")
const OUT = path.join(PUBLIC, "_img")
export const WIDTHS = [384, 640, 828, 1080, 1200, 1600, 1920]

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (p !== OUT && e.name !== "estudio-vinilo") yield* walk(p)
    } else if (/\.(jpe?g|png|webp)$/i.test(e.name)) yield p
  }
}

let n = 0
for await (const file of walk(PUBLIC)) {
  const { width } = await sharp(file).metadata()
  const widths = [...WIDTHS.filter((w) => w < width), Math.min(width, 1920)]
  const rel = path.relative(PUBLIC, file).replace(/\.\w+$/, "")
  await mkdir(path.dirname(path.join(OUT, rel)), { recursive: true })
  for (const w of new Set(widths)) {
    const dest = path.join(OUT, `${rel}-${w}.webp`)
    if (await stat(dest).catch(() => null)) continue
    await sharp(file).resize({ width: w }).webp({ quality: 75 }).toFile(dest)
    n++
  }
}
console.log(`${n} variantes WebP generadas en public/_img`)
