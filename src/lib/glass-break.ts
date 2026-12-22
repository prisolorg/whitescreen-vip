/**
 * Draws broken glass that reads like a macro photo rather than line art. Drawn from scratch, no image files.
 *
 * What makes real broken glass look real, and is modelled here:
 *  - long cracks sweep outwards in gentle curves, and neighbours bend together;
 *  - cross cracks are staggered from wedge to wedge, so they never line up into neat rings;
 *  - a crack swells, thins and fades along its length, and in places shows both faces of the glass;
 *  - little concave webs of splintered glass fill the corners where cracks meet;
 *  - powdered glass clings to the cracks, and the impact itself is crushed.
 */
type P = { x: number; y: number }
/**
 * impact: a hit in the open. hole: a piece knocked out, cracks bending around it. drop: a hit on a corner, long cracks
 * sweeping across. tempered: the pane crazed into small chunks.
 */
export type GlassLook = 'impact' | 'hole' | 'drop' | 'tempered'
export type GlassBreak = { x: number; y: number; seed: number; size: number }

type Curve = { angle: (r: number) => number; from: number; to: number; weight: number }

function mulberry(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Smooth 1D noise, 0 to 1. */
function noise1(rnd: () => number) {
  const v = Array.from({ length: 256 }, rnd)
  return (x: number) => {
    const i = Math.floor(x)
    const f = x - i
    const s = f * f * (3 - 2 * f)
    return v[i & 255] * (1 - s) + v[(i + 1) & 255] * s
  }
}

const makeCanvas = (w: number, h: number) => {
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(w))
  c.height = Math.max(1, Math.round(h))
  return c
}

/** Returns the outline of the missing piece, if there is one. */
export function drawGlassBreak(
  target: CanvasRenderingContext2D,
  hit: GlassBreak,
  width: number,
  height: number,
  { dark = false, shadow = false, full = true, look = 'impact' }: { dark?: boolean; shadow?: boolean; full?: boolean; look?: GlassLook } = {},
): Path2D | undefined {
  const rnd = mulberry(hit.seed * 7919)
  const range = (a: number, b: number) => a + rnd() * (b - a)
  const wave = noise1(rnd)
  const wave2 = noise1(rnd)
  const cx = hit.x * width
  const cy = hit.y * height
  const unit = Math.min(width, height) * (full ? 1 : 0.62 * hit.size)
  const k = Math.max(0.62, Math.min(width, height) / 800)
  const edge = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy)) + 10
  const reach = full ? edge : unit * 0.62

  // Everything is drawn on its own layer first, so the glow and shadow can be made from it.
  const scale = target.getTransform().a || 1
  const layer = makeCanvas(width * scale, height * scale)
  const ctx = layer.getContext('2d')
  if (!ctx) return
  ctx.scale(scale, scale)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const tints = dark ? ['18,20,24', '34,38,44', '8,9,12'] : ['255,255,255', '222,236,240', '240,246,246']
  const ink = (alpha: number, t = rnd()) => `rgba(${tints[t < 0.6 ? 0 : t < 0.88 ? 1 : 2]},${Math.max(0, Math.min(1, alpha))})`
  const inside = (p: P, m = 12) => p.x > -m && p.y > -m && p.x < width + m && p.y < height + m
  // The missing piece: an uneven, stepped outline. Cracks near it take on its shape, further out they relax.
  const hole = look === 'hole' ? unit * 0.23 : 0
  const h1 = rnd() * 6.283
  const h2 = rnd() * 6.283
  // Teeth: corners at uneven angles and depths, joined by straight snaps.
  const teeth: { a: number; r: number }[] = []
  for (let a = 0; a < 6.1; a += range(0.09, 0.42)) teeth.push({ a, r: (0.2 * Math.sin(a * 2 + h1) + 0.1 * Math.sin(a * 3 + h2) + (rnd() - 0.5) * 0.3 + (rnd() < 0.16 ? -0.24 : 0)) })
  const outline = (a: number) => {
    if (!hole) return 0
    const t = ((a % 6.283185) + 6.283185) % 6.283185
    let n = teeth.length - 1
    while (n > 0 && teeth[n].a > t) n--
    const c0 = teeth[n]
    const c1 = teeth[(n + 1) % teeth.length]
    const end = n + 1 < teeth.length ? c1.a : 6.283185
    return hole * (c0.r + ((c1.r - c0.r) * (t - c0.a)) / (end - c0.a))
  }
  const polar = (a: number, r: number): P => {
    const q = hole ? r + outline(a) * Math.max(0, 1 - Math.max(0, r - hole) / (hole * 1.5)) : r
    return { x: cx + Math.cos(a) * q, y: cy + Math.sin(a) * q }
  }
  const fade = (r: number) => (full ? 1 : Math.max(0, 1 - Math.pow(r / reach, 2.2)))

  const speck = (x: number, y: number, size: number, alpha: number) => {
    ctx.fillStyle = ink(alpha)
    if (size < 1.1) ctx.fillRect(x, y, size, size)
    else {
      // Larger grains are splinters, not squares.
      const a = rnd() * 6.283
      ctx.beginPath()
      ctx.moveTo(x + Math.cos(a) * size, y + Math.sin(a) * size)
      ctx.lineTo(x + Math.cos(a + 2) * size * 0.6, y + Math.sin(a + 2) * size * 0.6)
      ctx.lineTo(x + Math.cos(a + 3.7) * size * 0.8, y + Math.sin(a + 3.7) * size * 0.8)
      ctx.fill()
    }
  }

  /** One fracture: an uneven ribbon whose width and brightness drift, with a second glass face and powder. */
  const fracture = (path: P[], weight: number, bright: number, powder = 1, stiff = 1) => {
    if (path.length < 2) return
    const o1 = rnd() * 200
    const o2 = rnd() * 200
    const side = rnd() < 0.5 ? -1 : 1
    let s = 0
    let prev: P | null = null
    let prevFace: P | null = null
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1]
      const b = path[i]
      const len = Math.hypot(b.x - a.x, b.y - a.y)
      if (!len || (!inside(a) && !inside(b))) {
        s += len
        prev = null
        prevFace = null
        continue
      }
      const nx = -(b.y - a.y) / len
      const ny = (b.x - a.x) / len
      const steps = Math.max(1, Math.round(len / (3.2 * k)))
      for (let j = 0; j <= steps; j++) {
        const t = j / steps
        const u = (s + len * t) / k
        const slow = wave(o1 + u / 46)
        const quick = wave2(o2 + u / 7)
        const wobble = ((wave2(o1 + u / 13) - 0.5) * 2.2 * k + (quick - 0.5) * 0.9 * k) * stiff
        const p = { x: a.x + (b.x - a.x) * t + nx * wobble, y: a.y + (b.y - a.y) * t + ny * wobble }
        const swell = slow * slow
        const open = Math.max(0, wave(o2 + u / 60) - 0.52) * 11 * k * weight
        const face = { x: p.x + nx * side * open, y: p.y + ny * side * open }
        const f = fade(Math.hypot(p.x - cx, p.y - cy))
        if (prev && f > 0.02) {
          const alpha = bright * f * (0.16 + swell * 1.05) * (0.62 + quick * 0.6)
          ctx.strokeStyle = ink(alpha)
          ctx.lineWidth = Math.max(0.35, weight * k * (0.4 + swell * 1.7) * (0.65 + quick * 0.7))
          ctx.beginPath()
          ctx.moveTo(prev.x, prev.y)
          ctx.lineTo(p.x, p.y)
          ctx.stroke()
          if (open > 0.8 * k && prevFace) {
            // The far face of the break, with a thin film of light between the two.
            ctx.fillStyle = ink(alpha * 0.16)
            ctx.beginPath()
            ctx.moveTo(prev.x, prev.y)
            ctx.lineTo(p.x, p.y)
            ctx.lineTo(face.x, face.y)
            ctx.lineTo(prevFace.x, prevFace.y)
            ctx.fill()
            ctx.strokeStyle = ink(alpha * (0.3 + quick * 0.4))
            ctx.lineWidth = 0.55 * k
            ctx.beginPath()
            ctx.moveTo(prevFace.x, prevFace.y)
            ctx.lineTo(face.x, face.y)
            ctx.stroke()
          }
          if (rnd() < 0.85 * powder * (0.3 + swell)) {
            const d = (rnd() + rnd() + rnd() - 1.5) * 9 * k
            speck(p.x + nx * d, p.y + ny * d, k * (0.4 + rnd() * rnd() * 1.9), f * range(0.15, 0.85))
          }
          if (swell > 0.45 && rnd() < 0.05 * powder) {
            // A splinter lifting off the edge.
            const l = range(3, 11) * k
            const q = side * range(0.3, 1)
            ctx.strokeStyle = ink(f * range(0.35, 0.9))
            ctx.lineWidth = range(0.4, 1) * k
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.quadraticCurveTo(p.x + ((b.x - a.x) / len) * l * 0.6, p.y + ((b.y - a.y) / len) * l * 0.6, p.x + ((b.x - a.x) / len) * l + nx * q * l * 0.6, p.y + ((b.y - a.y) / len) * l + ny * q * l * 0.6)
            ctx.stroke()
          }
        }
        prev = p
        prevFace = face
      }
      s += len
    }
  }

  /** The concave web of splintered glass in the corner between two cracks. */
  const web = (p: P, a1: number, a2: number, size: number, alpha: number) => {
    if (!inside(p)) return
    const l1 = size * range(0.6, 1.5)
    const l2 = size * range(0.6, 1.5)
    const e1 = { x: p.x + Math.cos(a1) * l1, y: p.y + Math.sin(a1) * l1 }
    const e2 = { x: p.x + Math.cos(a2) * l2, y: p.y + Math.sin(a2) * l2 }
    ctx.fillStyle = ink(alpha * 0.13)
    ctx.beginPath()
    ctx.moveTo(p.x, p.y)
    ctx.lineTo(e1.x, e1.y)
    ctx.quadraticCurveTo(p.x + (e1.x + e2.x - 2 * p.x) * 0.14, p.y + (e1.y + e2.y - 2 * p.y) * 0.14, e2.x, e2.y)
    ctx.fill()
    const strands = 3 + Math.floor(rnd() * 5)
    for (let n = 0; n < strands; n++) {
      const t1 = Math.pow(rnd(), 1.3)
      const t2 = Math.max(0.05, t1 + range(-0.3, 0.3))
      const pull = range(0.05, 0.3)
      const q1 = { x: p.x + (e1.x - p.x) * t1, y: p.y + (e1.y - p.y) * t1 }
      const q2 = { x: p.x + (e2.x - p.x) * t2, y: p.y + (e2.y - p.y) * t2 }
      ctx.strokeStyle = ink(alpha * range(0.3, 1))
      ctx.lineWidth = range(0.4, 1.5) * k * (1.2 - t1 * 0.6)
      ctx.beginPath()
      ctx.moveTo(q1.x, q1.y)
      ctx.quadraticCurveTo(p.x + (q1.x + q2.x - 2 * p.x) * pull, p.y + (q1.y + q2.y - 2 * p.y) * pull, q2.x, q2.y)
      ctx.stroke()
    }
    for (let n = 0; n < 7; n++) {
      const t = rnd()
      const l = rnd()
      speck(p.x + ((e1.x - p.x) * t + (e2.x - p.x) * (1 - t)) * l * 0.8, p.y + ((e1.y - p.y) * t + (e2.y - p.y) * (1 - t)) * l * 0.8, k * range(0.4, 1.7), alpha * range(0.3, 1))
    }
  }

  if (look === 'tempered') {
    // Hundreds of small chunks, tightest around the hit: a jittered grid pulled inwards, cut into nearest-point cells.
    const step = 30 * k
    const cols = Math.ceil((edge * 2) / step) + 4
    const pull = (d: number) => Math.pow(Math.min(1, d / edge), 0.42)
    const pts: P[] = []
    for (let row = 0; row < cols; row++)
      for (let col = 0; col < cols; col++) {
        const dx = (col - cols / 2 + (row % 2) * 0.5 + (rnd() - 0.5) * 0.95) * step
        const dy = (row - cols / 2 + (rnd() - 0.5) * 0.95) * step
        const f = pull(Math.hypot(dx, dy))
        pts.push({ x: cx + dx * f, y: cy + dy * f })
      }
    for (let row = 2; row < cols - 2; row++)
      for (let col = 2; col < cols - 2; col++) {
        const me = row * cols + col
        const c = pts[me]
        if (!inside(c, step * 1.5)) continue
        const big = step * 3
        let cell: { p: P; by: number }[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => ({ p: { x: c.x + x * big, y: c.y + y * big }, by: -1 }))
        for (let dr = -2; dr <= 2; dr++)
          for (let dc = -2; dc <= 2; dc++) {
            const id = me + dr * cols + dc
            if (id === me || !cell.length) continue
            const o = pts[id]
            const mx = (c.x + o.x) / 2
            const my = (c.y + o.y) / 2
            // Chunks run lengthwise away from the hit, so distance along that line counts for less.
            const rl = Math.hypot(mx - cx, my - cy) || 1
            const rx = (mx - cx) / rl
            const ry = (my - cy) / rl
            const along = ((o.x - c.x) * rx + (o.y - c.y) * ry) * 0.62
            const vx = o.x - c.x - rx * along
            const vy = o.y - c.y - ry * along
            const gap = (q: P) => (q.x - mx) * vx + (q.y - my) * vy
            const next: typeof cell = []
            for (let i = 0; i < cell.length; i++) {
              const a = cell[i]
              const b = cell[(i + 1) % cell.length]
              const ga = gap(a.p)
              const gb = gap(b.p)
              // Each corner remembers which neighbour made the side that starts at it.
              if (ga <= 0) next.push(a)
              if (ga <= 0 !== gb <= 0) {
                const t = ga / (ga - gb)
                next.push({ p: { x: a.p.x + (b.p.x - a.p.x) * t, y: a.p.y + (b.p.y - a.p.y) * t }, by: ga <= 0 ? id : a.by })
              }
            }
            cell = next
          }
        if (cell.length < 3) continue
        const size = Math.hypot(cell[0].p.x - c.x, cell[0].p.y - c.y)
        const near = Math.max(0, 1 - Math.hypot(c.x - cx, c.y - cy) / (unit * 0.75))
        const lit = wave(c.x / (90 * k) + 9) * wave2(c.y / (80 * k) + 3)
        // The chunk catches light on one side; most stay almost clear.
        const tilt = rnd() * 6.283
        const g = ctx.createLinearGradient(c.x + Math.cos(tilt) * size, c.y + Math.sin(tilt) * size, c.x - Math.cos(tilt) * size, c.y - Math.sin(tilt) * size)
        const glow = Math.pow(rnd(), 3.5) * 0.5 * (0.25 + lit * 1.5) + near * 0.05
        g.addColorStop(0, ink(glow))
        g.addColorStop(range(0.25, 0.6), ink(glow * 0.18))
        g.addColorStop(1, ink(0))
        ctx.fillStyle = g
        ctx.beginPath()
        cell.forEach((q, i) => (i ? ctx.lineTo(q.p.x, q.p.y) : ctx.moveTo(q.p.x, q.p.y)))
        ctx.fill()
        cell.forEach((q, i) => {
          const b = cell[(i + 1) % cell.length].p
          const len = Math.hypot(b.x - q.p.x, b.y - q.p.y)
          if (q.by > me && len > 1.5) fracture([q.p, b], range(0.45, 1.15), range(0.35, 0.95) + lit * 0.5 + near * 0.2, 0.6, 0.25)
          if (rnd() < 0.22) {
            // Splintered corner where three chunks meet.
            const a1 = Math.atan2(b.y - q.p.y, b.x - q.p.x)
            const prev = cell[(i + cell.length - 1) % cell.length].p
            web(q.p, a1, Math.atan2(prev.y - q.p.y, prev.x - q.p.x), Math.min(len * 0.45, 9 * k), range(0.25, 0.9))
          }
        })
      }
    // A few long cracks run right through the chunks.
    const long = 11 + Math.floor(rnd() * 5)
    for (let i = 0; i < long; i++) {
      const a = ((i + range(0.1, 0.9)) / long) * 6.283
      const bend = range(-0.3, 0.3)
      const own = rnd() * 200
      const path: P[] = []
      const end = edge * range(0.45, 1)
      for (let r = unit * 0.02; r < end; r += 8 * k) path.push(polar(a + (bend * r) / edge + (wave(own + r / (unit * 0.12)) - 0.5) * 0.16, r))
      fracture(path, range(0.8, 1.4), range(0.75, 1.1), 1.3, 0.8)
    }
  } else {
  // ---- Geometry: cracks running out from the hit ----
  const start = hole || unit * 0.012
  const sweep = range(-0.35, 0.35)
  const mains: Curve[] = []
  const count = look === 'drop' ? 54 : look === 'hole' ? 20 + Math.floor(rnd() * 5) : full ? 23 + Math.floor(rnd() * 6) : 11 + Math.floor(rnd() * 5)
  let turn = rnd() * 6.283
  const gaps = Array.from({ length: count }, () => 0.55 + rnd() * rnd() * 1.25)
  const total = gaps.reduce((a, b) => a + b, 0)
  for (const gap of gaps) {
    turn += (gap / total) * 6.283
    const a0 = turn
    const own = rnd() * 200
    mains.push({
      // Neighbours share the slow bend, each adds a small wander of its own.
      angle: (r) => a0 + (sweep * r) / reach + (wave(20 + Math.cos(a0) * 1.3 + 4 + r / (unit * 0.55)) - 0.5) * 0.34 * Math.min(1, r / (unit * 0.4)) + (wave2(own + r / (unit * 0.16)) - 0.5) * 0.035,
      from: hole || start * range(0.3, 2),
      to: rnd() < 0.8 ? reach : unit * range(0.45, 0.95),
      weight: range(0.55, 1.25),
    })
  }
  const walk = (c: Curve, r0: number, r1: number) => {
    const pts: P[] = []
    for (let r = r0; r < r1; r += Math.max(3 * k, r * 0.06)) pts.push(polar(c.angle(r), r))
    pts.push(polar(c.angle(r1), r1))
    return pts
  }

  // Finer cracks between them. They keep a fraction of the gap, so cracks never cross each other.
  const wedges = mains.map((left, i) => {
    const next = mains[(i + 1) % mains.length]
    const wrap = i === mains.length - 1 ? 6.283 : 0
    const at = (f: number, r: number) => left.angle(r) * (1 - f) + (next.angle(r) + wrap) * f
    const kids: Curve[] = []
    const n = Math.round((gaps[i] / total) * (look === 'hole' ? 70 : look === 'drop' ? 210 : full ? 185 : 90))
    for (let j = 0; j < n; j++) {
      const f = (j + range(0.15, 0.85)) / n
      const own = rnd() * 200
      const reachOut = hole + unit * (0.05 + Math.pow(rnd(), 2.6) * (hole ? 0.4 : 0.62))
      kids.push({ angle: (r) => at(f + (wave(own + r / (unit * 0.14)) - 0.5) * (0.7 / n), r), from: hole || start * range(0.4, 3), to: reachOut, weight: range(0.25, 0.7) })
    }
    // Cracks that only open further out, where the glass between two long cracks gives way.
    const late = full ? Math.round((gaps[i] / total) * range(26, 42) * (look === 'drop' ? 2.2 : 1)) : 0
    for (let j = 0; j < late; j++) {
      const f = (j + range(0.25, 0.75)) / late
      const own = rnd() * 200
      const from = hole + unit * range(0.22, look === 'drop' ? 1.5 : 0.75)
      kids.push({ angle: (r) => at(f + (wave(own + r / (unit * 0.3)) - 0.5) * (0.6 / late), r), from, to: rnd() < 0.5 ? reach : from + unit * range(0.15, 0.6), weight: range(0.35, 0.95) })
    }
    return { at, kids, left, gap: gaps[i] / total }
  })

  // ---- Cross cracks: each wedge breaks at its own distances; some carry on from the wedge before ----
  type Cross = { r0: number; r1: number }
  let before: Cross[] = []
  const crosses: Cross[][] = wedges.map(() => {
    const list: Cross[] = []
    let r = hole ? hole * range(1.05, 1.2) : unit * range(0.02, 0.05)
    while (r < reach) {
      const near = before.find((c) => Math.abs(c.r1 - r) < r * 0.16)
      const r0 = near && rnd() < 0.62 ? near.r1 : r
      list.push({ r0, r1: r0 * range(0.88, 1.13) })
      r = Math.max(r, r0) * (1 + range(0.12, look === 'drop' ? 0.3 : hole ? 0.36 : 0.44) * (r < unit * 0.2 ? 0.75 : 0.95))
    }
    before = list
    return list
  })

  // ---- Draw ----
  for (const w of wedges) {
    for (const c of w.kids) {
      const inner = c.from <= Math.max(hole, unit * 0.1)
      fracture(walk(c, c.from, Math.min(reach, c.to)), c.weight, inner ? range(0.4, 0.95) : range(0.45, 0.95), inner ? 0.5 : 0.8)
    }
    fracture(walk(w.left, w.left.from, w.left.to), w.left.weight * 1.25, range(0.8, 1.15), 1.2)
  }

  wedges.forEach((w, i) => {
    for (const c of crosses[i]) {
      const mid = (c.r0 + c.r1) / 2
      if (rnd() > (mid < unit * 0.3 ? 0.62 : 0.86)) continue
      const w0 = w.at(0, mid)
      const w1 = w.at(1, mid)
      const arc = (w1 - w0) * mid
      const bow = range(-0.05, 0.13) * arc
      // Wherever a finer crack is in the way the break hops a little, in or out.
      const hops = w.kids.filter((q) => q.from < mid && q.to > mid).map((q) => (q.angle(mid) - w0) / (w1 - w0)).sort((a, b) => a - b)
      const stopAt = rnd() < 0.24 ? range(0.3, 0.8) : 1
      const rough = rnd() * 200
      const n = Math.max(3, Math.ceil(arc / (9 * k)))
      const path: P[] = []
      let hop = 0
      let h = 0
      for (let j = 0; j <= n; j++) {
        const t = j / n
        if (t > stopAt) break
        const r = c.r0 + (c.r1 - c.r0) * t + Math.sin(t * Math.PI) * bow + (wave(rough + (t * arc) / (24 * k)) - 0.5) * Math.min(16 * k, mid * 0.12)
        while (h < hops.length && hops[h] < t) {
          if (rnd() < 0.4) {
            path.push(polar(w.at(hops[h], r + hop), r + hop))
            hop = (rnd() - 0.5) * Math.min(20 * k, mid * 0.09) * (1 - t)
            path.push(polar(w.at(hops[h], r + hop), r + hop))
          }
          h++
        }
        path.push(polar(w.at(t, r + hop), r + hop))
      }
      const strength = range(0.6, 1.15)
      fracture(path, range(0.5, 1.35), strength, 1.3)
      // Webs where it meets the long cracks.
      const f = fade(mid)
      const ends: [P, number, number][] = [[path[0], w0, 1], [path[path.length - 1], w1, -1]]
      for (const [p, a, dir] of ends) {
        if (dir < 0 && stopAt < 1) continue
        const size = Math.min(19 * k, arc * 0.26) * range(0.3, 1)
        for (const out of [0, Math.PI]) if (rnd() < 0.55) web(p, a + out, a + (dir * Math.PI) / 2, size, f * range(0.3, 0.95))
      }
    }
  })

  if (hole) {
    // The broken rim: a thick bright edge with chips and slivers still hanging on.
    const rim: P[] = []
    for (let a = 0; a <= 6.2832; a += 0.018) rim.push(polar(a, hole))
    fracture(rim, 1.7, 1.25, 2.4, 0.5)
    fracture(rim.map((_, i) => polar(i * 0.018, hole * (1.035 + 0.05 * wave(i / 9)))), 0.7, 0.7, 1.5, 0.6)
    for (let i = 0; i < 90; i++) {
      const a = rnd() * 6.283
      const p = polar(a, hole)
      const away = a + range(-0.5, 0.5)
      const l = range(3, 26) * k * rnd()
      const b = polar(a + range(-0.06, 0.06), hole)
      ctx.fillStyle = ink(range(0.08, 0.6))
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(p.x + Math.cos(away) * l, p.y + Math.sin(away) * l)
      ctx.lineTo(b.x, b.y)
      ctx.fill()
      if (rnd() < 0.5) web(p, a, a + (rnd() < 0.5 ? 1.5 : -1.5), range(6, 22) * k, range(0.4, 1))
    }
  }
  }

  // ---- Crushed impact: splinters and powder, thinning out fast ----
  const crush = unit * 0.085
  const grains = hole ? 0 : Math.round((full ? (look === 'tempered' ? 900 : 2600) : 900) * Math.min(1.6, k))
  for (let i = 0; i < grains; i++) {
    const a = rnd() * 6.283
    const d = Math.pow(rnd(), 1.9) * crush * (1.5 + 0.9 * wave(a * 3))
    const p = polar(a, d)
    const near = 1 - Math.min(1, d / (crush * 1.6))
    if (rnd() < 0.42) {
      const l = range(1.5, 8) * k * (0.5 + near)
      const dir = a + (rnd() < 0.7 ? range(-0.25, 0.25) : range(0.8, 2.2))
      ctx.strokeStyle = ink(range(0.2, 0.95) * (0.35 + near * 0.65))
      ctx.lineWidth = range(0.35, 1.3) * k
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(p.x + Math.cos(dir) * l, p.y + Math.sin(dir) * l)
      ctx.stroke()
    } else speck(p.x, p.y, k * range(0.4, 2.1), range(0.2, 0.95) * (0.3 + near * 0.7))
  }

  // ---- Onto the screen: shadow under the glass, the glass, then a soft camera glow ----
  target.save()
  target.imageSmoothingQuality = 'high'
  const gone = new Path2D()
  if (hole) {
    for (let a = 0; a < 6.2832; a += 0.018) {
      const p = polar(a, hole)
      if (a) gone.lineTo(p.x, p.y)
      else gone.moveTo(p.x, p.y)
    }
    gone.closePath()
    // The glass around it has a faint film of light; where it is gone there is only the dead panel.
    target.fillStyle = dark ? 'rgba(0,0,0,0.03)' : 'rgba(200,220,230,0.028)'
    target.fillRect(0, 0, width, height)
    target.fillStyle = '#020203'
    target.fill(gone)
  }
  if (shadow) {
    const under = makeCanvas(layer.width / 2, layer.height / 2)
    const u = under.getContext('2d')
    if (u) {
      u.drawImage(layer, 0, 0, under.width, under.height)
      u.globalCompositeOperation = 'source-in'
      u.fillStyle = '#000'
      u.fillRect(0, 0, under.width, under.height)
      target.globalAlpha = 0.6
      target.drawImage(under, 1.6 * k, 2 * k, width, height)
      target.globalAlpha = 1
    }
  }
  target.drawImage(layer, 0, 0, width, height)
  if (!dark) {
    // The dust stays out of this, or every grain would turn into a glowing dot.
    target.globalCompositeOperation = 'lighter'
    for (const [div, alpha] of [[4, 0.13], [16, 0.09]] as const) {
      const soft = makeCanvas(width / div, height / div)
      const q = soft.getContext('2d')
      if (!q) continue
      q.imageSmoothingQuality = 'high'
      q.drawImage(layer, 0, 0, soft.width, soft.height)
      target.globalAlpha = alpha
      target.drawImage(soft, 0, 0, width, height)
    }
  }
  target.restore()

  // ---- Dust: everywhere on a full break, clumped rather than even ----
  if (full) {
    ctx.clearRect(0, 0, width, height)
    const dust = Math.round((width * height) / (85 * k * k))
    for (let i = 0; i < dust; i++) {
      const x = rnd() * width
      const y = rnd() * height
      const clump = wave(x / (70 * k)) * wave2(y / (60 * k) + 31)
      if (rnd() > 0.2 + clump * 1.5) continue
      if (hole && Math.hypot(x - cx, y - cy) < hole + outline(Math.atan2(y - cy, x - cx))) continue
      speck(x, y, k * (0.35 + Math.pow(rnd(), 5) * 2), 0.06 + Math.pow(rnd(), 2.5) * 0.75)
    }
    target.drawImage(layer, 0, 0, width, height)
  }
  return hole ? gone : undefined
}
