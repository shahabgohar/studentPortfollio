// Shapes for the hero metamorphosis: plain polygons, resampled to a fixed
// number of points so that any shape can flow into any other.
export type Pt = [number, number]
/** An outer edge plus three cut-outs (a point where a shape has none). */
export type Shape = [Pt[], Pt[], Pt[], Pt[]]

const EDGE = 480
const HOLE = 400

export const clamp = (v: number) => Math.min(1, Math.max(0, v))
export const mix = (a: number, b: number, k: number) => a + (b - a) * k
export const inOut = (v: number) => {
  const c = clamp(v)
  return c < 0.5 ? 4 * c ** 3 : 1 - (-2 * c + 2) ** 3 / 2
}

function arc(cx: number, cy: number, r: number, from: number, to: number, steps = 24): Pt[] {
  return Array.from({ length: steps + 1 }, (_, i): Pt => {
    const a = mix(from, to, i / steps)
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
  })
}

/** Rounded box, clockwise from the top left. `bottom` replaces its lower edge, right to left. */
export function box(x: number, y: number, w: number, h: number, r = 0, bottom: Pt[] = []): Pt[] {
  const q = Math.PI / 2
  return [
    ...arc(x + r, y + r, r, 2 * q, 3 * q),
    ...arc(x + w - r, y + r, r, 3 * q, 4 * q),
    ...arc(x + w - r, y + h - r, r, 0, q),
    ...bottom,
    ...arc(x + r, y + h - r, r, q, 2 * q),
  ]
}
export const circle = (cx: number, cy: number, r: number) => arc(cx, cy, r, 0, Math.PI * 2, 48)

function curve(a: Pt, b: Pt, c: Pt): Pt[] {
  return Array.from({ length: 25 }, (_, i): Pt => {
    const t = i / 24
    const s = 1 - t
    return [s * s * a[0] + 2 * s * t * b[0] + t * t * c[0], s * s * a[1] + 2 * s * t * b[1] + t * t * c[1]]
  })
}

/** n points spread evenly along a closed polygon, starting nearest its top-left corner. */
function resample(p: Pt[], n: number): Pt[] {
  let first = 0
  p.forEach((q, i) => {
    if (q[0] + q[1] < p[first][0] + p[first][1]) first = i
  })
  const ring = [...p.slice(first), ...p.slice(0, first), p[first]]
  const at = [0]
  for (let i = 1; i < ring.length; i++) at.push(at[i - 1] + Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]))
  const total = at[at.length - 1]
  let j = 1
  return Array.from({ length: n }, (_, i): Pt => {
    const d = (i / n) * total
    while (j < at.length - 1 && at[j] < d) j++
    const k = at[j] === at[j - 1] ? 0 : (d - at[j - 1]) / (at[j] - at[j - 1])
    return [mix(ring[j - 1][0], ring[j][0], k), mix(ring[j - 1][1], ring[j][1], k)]
  })
}

export function shape(edge: Pt[], holes: Pt[][] = []): Shape {
  const xs = edge.map((p) => p[0])
  const middle: Pt = [(Math.min(...xs) + Math.max(...xs)) / 2, 100]
  const hole = (i: number) => resample(holes[i] ?? [middle], HOLE)
  return [resample(edge, EDGE), hole(0), hole(1), hole(2)]
}

/**
 * One shape flowing into another. The change runs through it from left to
 * right, with a little overshoot, so it pours instead of cross-fading.
 */
export function flow(a: Shape, b: Shape, t: number): Shape {
  if (t >= 1) return b
  return a.map((ring, r) =>
    ring.map((p, i): Pt => {
      const q = b[r][i]
      const c = clamp((t - 0.4 * clamp((p[0] + q[0]) / 700)) / 0.6)
      const k = inOut(c) + Math.sin(c * Math.PI * 2) * (c > 0.5 ? -0.07 : 0) * (1 - c) * 4
      return [mix(p[0], q[0], k), mix(p[1], q[1], k)]
    }),
  ) as Shape
}

export const toPath = (ring: Pt[]) => `M${ring.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z`

// The eight forms, on a stage 460 wide and 200 tall.
export const WIDE = 460

export function soundWave(t: number): Shape {
  const top: Pt[] = []
  const low: Pt[] = []
  for (let x = 0; x <= WIDE; x += 3) {
    const body = Math.sin((Math.PI * x) / WIDE) ** 0.7
    const voice = 0.5 + 0.5 * Math.sin(x * 0.085 - t * 4) * Math.cos(x * 0.031 + t * 2.3)
    const y = 3 + body * (10 + 84 * voice ** 1.6)
    top.push([x, 100 - y])
    low.unshift([x, 100 + y])
  }
  return shape([...top, ...low])
}

export function bubble(t: number): Shape {
  const dot = (i: number) => circle(68 + i * 58, 78 - 12 * Math.max(0, Math.sin(t * 5 - i * 0.8)), 13)
  return shape(box(0, 4, 252, 148, 30, [[104, 152], [44, 198], [50, 152]]), [dot(0), dot(1), dot(2)])
}

export const card = shape(box(0, 10, 296, 180, 16), [
  circle(76, 100, 36),
  box(140, 74, 124, 15),
  box(140, 111, 84, 15),
])

export const bar = (share: number) => shape(box(0, 56, WIDE * share, 88))

export const receipt = shape(
  box(0, 0, 154, 186, 0, Array.from({ length: 13 }, (_, i): Pt => [154 - (i * 154) / 14 - 11, i % 2 ? 186 : 200])),
  [box(26, 34, 102, 13), box(26, 72, 102, 13), box(26, 110, 60, 13)],
)

export const phone = shape(box(0, 0, 104, 200, 18), [box(10, 22, 84, 148, 3)])
export const tablet = shape(box(0, 10, 250, 180, 18), [box(18, 26, 214, 148, 3)])
export const monitor = shape(
  box(0, 0, 306, 162, 10, [[190, 162], [196, 187], [230, 187], [230, 200], [76, 200], [76, 187], [110, 187], [116, 162]]),
  [box(13, 13, 280, 136, 2)],
)

export const shield = shape(
  [...curve([0, 26], [56, 26], [88, 0]), ...curve([88, 0], [120, 26], [176, 26]), ...curve([176, 26], [184, 150], [88, 200]), ...curve([88, 200], [-8, 150], [0, 26])],
  [[[46, 98], [60, 84], [80, 104], [118, 62], [132, 76], [80, 132]]],
)

export const puzzle = shape([
  [0, 48], [58, 48], ...arc(76, 27, 26, 2.2, 7.22), [94, 48], [152, 48],
  [152, 106], ...arc(173, 124, 26, 3.77, 8.79), [152, 142], [152, 200],
  [94, 200], ...arc(76, 179, 26, 0.94, -4.08), [58, 200], [0, 200],
])
