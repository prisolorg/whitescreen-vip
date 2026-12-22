import type { GlassBreak } from './glass-break'

/**
 * A black spot in the panel itself: a pool of dead display with smooth rounded lobes, a violet bleed where
 * it meets the lit picture, and a few single dead pixels. `full: false` is the smaller spot a click adds.
 */
export function drawBlackSpot(target: CanvasRenderingContext2D, hit: GlassBreak, width: number, height: number, { full = true }: { full?: boolean } = {}) {
  let state = (hit.seed * 7919) >>> 0
  const rnd = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const range = (a: number, b: number) => a + rnd() * (b - a)
  const cx = hit.x * width
  const cy = hit.y * height
  // Sized from the area, so it takes up a similar share of a wide laptop and a tall phone.
  const radius = Math.sqrt(width * height) * (full ? range(0.1, 0.135) : range(0.022, 0.05) * hit.size)

  // ---- Smooth 2D noise ----
  const table = Float32Array.from({ length: 4096 }, () => rnd())
  const at = (x: number, y: number) => table[(Math.imul(x, 73856093) ^ Math.imul(y, 19349663)) & 4095]
  const noise = (x: number, y: number) => {
    const x0 = Math.floor(x)
    const y0 = Math.floor(y)
    const u = x - x0
    const v = y - y0
    const su = u * u * (3 - 2 * u)
    const sv = v * v * (3 - 2 * v)
    const top = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * su
    const low = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * su
    return top + (low - top) * sv - 0.5
  }

  // ---- The pool: one main body with lobes run together ----
  const lean = rnd() * 6.283
  const stretch = range(1.05, 1.35)
  const blobs = [{ x: 0, y: 0, r: 0.6 }]
  for (let i = 0; i < (full ? 3 : 1); i++) {
    const a = lean + (i - 1) * range(0.7, 1.5)
    const d = range(0.5, 0.78)
    blobs.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: range(0.2, 0.36) })
  }
  // One or two small round spots beside it.
  for (let i = 0; i < (full ? 1 + Math.floor(rnd() * 2) : 0); i++) {
    const a = lean + Math.PI + range(-1.4, 1.4)
    const d = range(1.15, 1.5)
    blobs.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: range(0.05, 0.1) })
  }
  const turnX = Math.cos(lean)
  const turnY = Math.sin(lean)

  const half = radius * 2.3
  const scale = target.getTransform().a || 1
  const size = Math.max(8, Math.round(Math.min(half * 2 * scale, 900)))
  const layer = document.createElement('canvas')
  layer.width = size
  layer.height = size
  const ctx = layer.getContext('2d')
  if (!ctx) return
  const image = ctx.createImageData(size, size)
  const step = (half * 2) / size / radius
  const soft = Math.max(step * 1.4, 0.012)
  for (let py = 0; py < size; py++)
    for (let px = 0; px < size; px++) {
      const x = (px - size / 2) * step
      const y = (py - size / 2) * step
      if (x * x + y * y > 5) continue
      // Push the shape around so its outline wanders.
      const wx = x + noise(x * 1.5 + 11, y * 1.5) * 0.26 + noise(x * 4 + 3, y * 4 + 40) * 0.05
      const wy = y + noise(x * 1.5, y * 1.5 + 29) * 0.26 + noise(x * 4 + 70, y * 4) * 0.05
      // Longer one way than the other, as a pressed area is.
      const u = (wx * turnX + wy * turnY) / stretch
      const v = (wy * turnX - wx * turnY) * stretch
      const ex = u * turnX - v * turnY
      const ey = u * turnY + v * turnX
      let pull = 0
      for (const b of blobs) {
        const dx = ex - b.x
        const dy = ey - b.y
        const q = (b.r * b.r) / (dx * dx + dy * dy + 1e-6)
        pull += Math.pow(q, 1.5)
      }
      const fray = noise(x * 13 + 5, y * 13) * 0.014 + noise(x * 60, y * 60 + 9) * 0.012
      // Roughly the distance outside the edge; negative is inside.
      const out = Math.pow(pull, -1 / 3) - 1 + fray
      const body = 1 - Math.min(1, Math.max(0, (out + soft) / (soft * 2)))
      // The rim: dark violet hard against the edge, then a thinner blue-violet haze that comes and goes around it.
      const patch = Math.max(0, noise(x * 1.9 + 50, y * 1.9 + 8) + 0.5)
      const o = Math.max(0, out)
      const rim = Math.exp(-o / 0.028) * 0.85
      const haze = o > 0.9 ? 0 : Math.exp(-o / (0.07 + patch * 0.2)) * patch * 0.5
      const alpha = body + (1 - body) * Math.min(0.9, rim + haze)
      if (alpha < 0.004) continue
      const lit = (1 - body) * Math.min(1, o * 11 + 0.2)
      const i = (py * size + px) * 4
      image.data[i] = 1 + lit * 62
      image.data[i + 1] = 1 + lit * 12
      image.data[i + 2] = 2 + lit * 138
      image.data[i + 3] = alpha * 255
    }
  ctx.putImageData(image, 0, 0)

  target.save()
  target.imageSmoothingQuality = 'high'
  target.drawImage(layer, cx - half, cy - half, half * 2, half * 2)

  // ---- Single dead pixels: crisp squares on a pixel grid ----
  const dot = Math.max(1, Math.round((Math.min(width, height) / 800) * 2 * scale) / scale)
  target.fillStyle = '#010102'
  const count = full ? 11 : 2
  for (let i = 0; i < count; i++) {
    const a = rnd() * 6.283
    const d = radius * (1 + rnd() * 1.6)
    const x = Math.round((cx + Math.cos(a) * d) / dot) * dot
    const y = Math.round((cy + Math.sin(a) * d) / dot) * dot
    target.fillRect(x, y, dot, dot)
    if (rnd() < 0.2) target.fillRect(x + dot, y, dot, dot)
  }
  target.restore()
}
