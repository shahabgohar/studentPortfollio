<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// One swarm of squares that redraws itself into the number behind each service.
// The squares are the data: 1,320 seats are 1,320 squares, 191 commits are 191
// squares, and `key` tells the visitor what one square stands for. Every figure
// restates a case study on this page or in data/projects.ts; if a number
// changes there, change it (and the square count) here.
type Cell = { x: number; y: number; s: number; hot?: boolean }
type Draw = (w: number, h: number) => Cell[]
interface Scene {
  name: string
  short: string
  from: number
  to: number
  decimals?: number
  suffix?: string
  unit?: string
  benefit: string
  detail: string
  key: string
  labels?: { text: string; left: string }[]
  need: string
  before: Draw
  after: Draw
  live?: (c: Cell, i: number, t: number, w: number, h: number) => Partial<Cell>
}

// A block of n squares, filled column by column and centred on (cx, cy).
function block(n: number, rows: number, pitch: number, cx: number, cy: number, hot: (i: number) => boolean): Cell[] {
  const cols = Math.ceil(n / rows)
  return Array.from({ length: n }, (_, i) => ({
    x: cx + (Math.floor(i / rows) - (cols - 1) / 2) * pitch,
    y: cy + ((i % rows) - (rows - 1) / 2) * pitch,
    s: pitch * 0.78,
    hot: hot(i),
  }))
}

// Repeatable scatter, so a resize does not reshuffle the picture.
const noise = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453
  return v - Math.floor(v)
}
const scatter = (n: number, x0: number, x1: number, h: number, s: number): Cell[] =>
  Array.from({ length: n }, (_, i) => ({ x: x0 + noise(i, 1) * (x1 - x0), y: 14 + noise(i, 2) * (h - 28), s }))

// Pictures on a grid: [column, row, hot].
type Px = [number, number, boolean?]
function picture(px: Px[], w: number, h: number): Cell[] {
  const cols = Math.max(...px.map((p) => p[0])) + 1
  const rows = Math.max(...px.map((p) => p[1])) + 1
  const pitch = Math.min((w * 0.86) / cols, (h - 16) / rows)
  return px.map(([c, r, hot]) => ({
    x: w / 2 + (c - (cols - 1) / 2) * pitch,
    y: h / 2 + (r - (rows - 1) / 2) * pitch,
    s: pitch * 0.8,
    hot,
  }))
}
const frame = (cols: number, rows: number): Px[] => {
  const out: Px[] = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) if (!r || !c || r === rows - 1 || c === cols - 1) out.push([c, r])
  return out
}
const run = (c0: number, r: number, n: number, hot = false): Px[] =>
  Array.from({ length: n }, (_, i): Px => [c0 + i, r, hot])

// 60 squares of outline + 4 lines of 10 = 100 invoices.
const invoice: Px[] = [...frame(14, 18), ...[4, 7, 10, 13].flatMap((r) => run(2, r, 10, true))]
// 84 of frame + 85 of play button + 8 of stem + 14 of foot = 191 commits.
const screen: Px[] = [
  ...frame(28, 16),
  ...Array.from({ length: 13 }, (_, r) => run(8, r + 1, 13 - Math.abs(6 - r) * 2, true)).flat(),
  ...[16, 17].flatMap((r) => run(12, r, 4)),
  ...run(7, 18, 14),
]
const prompt: Px[] = [
  ...Array.from({ length: 13 }, (_, r) => run(8 - Math.abs(6 - r), r, 4)).flat(),
  ...[11, 12].flatMap((r) => run(15, r, 11, true)),
]

// Voice: a waveform whose bars add up to exactly 1,320 squares.
const SEATS = 1320
const BARS = 80
const bars = (() => {
  const shape = Array.from({ length: BARS }, (_, i) => {
    const x = i / (BARS - 1)
    return 0.12 + Math.sin(Math.PI * x) * (0.35 + 0.65 * Math.abs(Math.sin(x * 19) * Math.cos(x * 7.3)))
  })
  const sum = shape.reduce((a, b) => a + b, 0)
  const out = shape.map((v) => Math.floor((v / sum) * SEATS))
  let left = SEATS - out.reduce((a, b) => a + b, 0)
  for (let i = BARS >> 1; left > 0; i = (i + 7) % BARS, left--) out[i]++
  return out
})()
const wave: Draw = (w, h) => {
  const pitch = Math.min((w - 8) / BARS, (h - 10) / Math.max(...bars) / 1.12)
  return bars.flatMap((n, b) =>
    Array.from({ length: n }, (_, k) => ({
      x: w / 2 + (b - (BARS - 1) / 2) * pitch,
      y: h / 2 + (k - (n - 1) / 2) * pitch,
      s: pitch * 0.74,
    })),
  )
}

const GATE = 0.62
const gate = (w: number, h: number): Cell[] => {
  const n = 22
  const pitch = h / n
  return Array.from({ length: n * 2 }, (_, i) => ({
    x: w * GATE + (i % 2) * pitch,
    y: (Math.floor(i / 2) + 0.5) * pitch,
    s: pitch * 0.96,
    hot: (Math.floor(i / 2) + (i % 2)) % 2 === 0,
  }))
}
const WRITES = 240

const scenes: Scene[] = [
  {
    name: 'Voice AI',
    short: '1,320 seats',
    from: 0,
    to: SEATS,
    benefit: 'AI voice-agent seats on live phone calls.',
    detail: 'Start of 2026, in the calling operation whose CRM I lead.',
    key: '1 square = 1 AI agent seat',
    need: 'We want AI voice agents on our phone calls',
    before: (w, h) => scatter(SEATS, 0, w, h, 3),
    after: wave,
    // The wave breathes like speech while a caller's turn sweeps across it.
    live: (c, i, t, w, h) => ({
      y: h / 2 + (c.y - h / 2) * (0.89 + 0.11 * Math.sin(t * 5 + (c.x / w) * 22)),
      hot: Math.abs(c.x / w - ((t * 0.28) % 1.3) + 0.15) < 0.13,
    }),
  },
  {
    name: 'AI front desk',
    short: '86% ready',
    from: 57,
    to: 86,
    suffix: '%',
    benefit: 'of AI replies are good to send as written.',
    detail: 'Up from 57% in 3 weeks, for a private healthcare provider.',
    key: '1 square = 1 in every 100 AI drafts',
    need: 'We want AI to draft replies to our customers',
    before: (w, h) => block(100, 10, (h - 12) / 10, w / 2, h / 2, (i) => i < 57),
    after: (w, h) => block(100, 10, (h - 12) / 10, w / 2, h / 2, (i) => i < 86),
  },
  {
    name: 'CRM automation',
    short: '244 of 285',
    from: 0,
    to: 244,
    unit: 'of 285',
    benefit: 'new CRM deals created automatically.',
    detail: 'From chats, emails, forms and calls, in 14 days. Nobody typed them in.',
    key: '1 square = 1 new deal',
    labels: [{ text: 'Coming in', left: '0%' }, { text: 'In the CRM', left: '46%' }],
    need: 'We want leads and messages to reach our CRM on their own',
    before: (w, h) => scatter(285, 8, w * 0.36, h, Math.min(9, w / 48)),
    after: (w, h) => {
      const s = Math.min(9, w / 48)
      return [
        ...block(244, 14, Math.min((w * 0.5) / 18, (h - 50) / 14), w * 0.73, h / 2 + 12, () => true),
        ...scatter(285, 8, w * 0.36, h, s).slice(244),
      ]
    },
  },
  {
    name: 'Call analytics',
    short: '36 s → 2.8 s',
    from: 36,
    to: 2.8,
    decimals: 1,
    unit: 'seconds',
    benefit: 'to load dashboards that used to take 36.',
    detail: 'On 8.7M call rows, so supervisors see what to fix first.',
    key: '1 square = a tenth of a second',
    need: 'We want to see what goes wrong on our calls',
    before: (w, h) => block(360, 10, Math.min((w - 8) / 36, (h - 20) / 10), w / 2, h / 2, () => false),
    after: (w, h) =>
      block(360, 10, Math.min((w - 8) / 36, (h - 20) / 10), w / 2, h / 2, (i) => i < 28).map((c, i) =>
        i < 28 ? c : { ...c, s: c.s * 0.2 },
      ),
  },
  {
    name: 'Billing',
    short: '100+ invoices',
    from: 0,
    to: 100,
    suffix: '+',
    benefit: 'invoices made automatically in month one.',
    detail: 'Each booking matched to its Stripe payment, then invoiced in Xero.',
    key: '1 square = 1 invoice',
    need: 'We want bookings, payments and invoices to match on their own',
    before: (w, h) => block(100, 5, Math.min(w / 22, h / 7), w / 2, h / 2, () => false),
    after: (w, h) => picture(invoice, w, h),
  },
  {
    name: 'Apps & platforms',
    short: '15 days',
    from: 0,
    to: 15,
    unit: 'days',
    benefit: 'to rebuild a whole signage platform, now live.',
    detail: '191 commits and 5,000+ automated tests.',
    key: '1 square = 1 commit',
    need: 'We want a web, mobile or desktop app built',
    before: (w, h) => scatter(191, 0, w, h, 6),
    after: (w, h) => picture(screen, w, h),
  },
  {
    name: 'Safe AI',
    short: '0 unintended writes',
    from: 0,
    to: 0,
    benefit: 'unintended writes to a live CRM.',
    detail: 'Every build starts behind a gate. Nothing goes live until you approve it.',
    key: 'Illustration of the approval gate',
    labels: [{ text: 'What the AI wants to do', left: '0%' }, { text: 'Your live data', left: '70%' }],
    need: 'We have an AI prototype that has to be safe to use',
    before: (w, h) => [...gate(w, h), ...scatter(WRITES, 0, w * 0.4, h, 6)],
    after: (w, h) => {
      const pitch = Math.min((w * 0.5) / 20, (h - 50) / 12)
      const right = w * GATE - pitch * 1.6
      return [
        ...gate(w, h),
        ...Array.from({ length: WRITES }, (_, i) => ({
          x: right - Math.floor(i / 12) * pitch,
          y: h / 2 + 12 + ((i % 12) - 5.5) * pitch,
          s: pitch * 0.72,
        })),
      ]
    },
    // The queue keeps pushing at the gate and never gets through.
    live: (c, i, t) =>
      i < 44 ? {} : { x: c.x - Math.abs(Math.sin(t * 2.2 + ((i - 44) % 12) * 0.9)) * (5 + Math.floor((i - 44) / 12) * 0.5) },
  },
  {
    name: 'CRM & plugins',
    short: '1 command',
    from: 0,
    to: 1,
    unit: 'command',
    benefit: 'now runs a whole company’s SuiteCRM.',
    detail: 'SuiteCRM, Mautic and Odoo: setup, moves, add-ons and plugins.',
    key: 'Illustration of a command line',
    need: 'We need help with our CRM, or a plugin for it',
    before: (w, h) => scatter(prompt.length, 0, w, h, 8),
    after: (w, h) => picture(prompt, w, h),
    live: (c, i, t) => (i >= 52 && t % 1.1 > 0.6 ? { s: 0 } : {}),
  },
]

const BUILD = 1.5 // seconds in the "before" picture
const HOLD = 6.5 // seconds per service
const COUNT = SEATS

const at = ref(0)
const playing = ref(true)
const moves = ref(true) // false when the visitor asks for reduced motion
const value = ref(scenes[0].to)
const scene = computed(() => scenes[at.value])
const shown = computed(() =>
  value.value.toLocaleString('en-US', {
    minimumFractionDigits: scene.value.decimals ?? 0,
    maximumFractionDigits: scene.value.decimals ?? 0,
  }),
)

const root = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
let bar: HTMLElement | null = null

// Particles live outside Vue's reactivity: 1,320 of them move every frame.
interface P { x: number; y: number; s: number; hot: boolean; fx: number; fy: number; fs: number; to: Cell; wait: number; bend: number }
const ps: P[] = []
let cells: Cell[] = []
let width = 0
let height = 0
let clock = 0 // seconds into the current service
let moved = 0 // seconds since the last re-form
let built = false
let raf = 0
let last = 0
let visible = false
const mouse = { x: -999, y: -999 }

const TRAVEL = 0.85
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function form(draw: Draw, instant = false) {
  cells = draw(width, height)
  moved = instant ? 99 : 0
  for (let i = 0; i < COUNT; i++) {
    // Squares a picture does not need fold into the ones it does.
    const home = cells[i % cells.length]
    const to = i < cells.length ? home : { ...home, s: 0 }
    const p = (ps[i] ??= { x: to.x, y: to.y, s: 0, hot: false, fx: 0, fy: 0, fs: 0, to, wait: 0, bend: 0 })
    p.fx = p.x
    p.fy = p.y
    p.fs = p.s
    p.to = to
    p.wait = noise(i, 3) * 0.45
    p.bend = (noise(i, 4) - 0.5) * 0.7
  }
}

function paint() {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  if (!el || !ctx) return
  const css = getComputedStyle(el)
  const hot = `rgb(${css.getPropertyValue('--c-hot').trim().split(/\s+/).join(',')})`
  const live = moves.value && built ? scene.value.live : undefined
  ctx.clearRect(0, 0, width, height)
  for (let i = 0; i < COUNT; i++) {
    const p = ps[i]
    const k = ease(Math.min(1, Math.max(0, (moved - p.wait) / TRAVEL)))
    const to = live && i < cells.length ? { ...p.to, ...live(p.to, i, clock, width, height) } : p.to
    const dx = to.x - p.fx
    const dy = to.y - p.fy
    const arc = Math.sin(Math.PI * k) * p.bend
    p.x = p.fx + dx * k - dy * arc
    p.y = p.fy + dy * k + dx * arc
    p.s = p.fs + (to.s - p.fs) * k
    if (k > 0.5) p.hot = !!to.hot
  }
  for (const pass of [false, true]) {
    ctx.fillStyle = pass ? hot : css.color
    for (const p of ps) {
      if (p.hot !== pass || p.s < 0.3) continue
      let { x, y } = p
      const mx = x - mouse.x
      const my = y - mouse.y
      const d = Math.hypot(mx, my)
      if (d < 70 && d > 0) {
        const push = ((1 - d / 70) * 26) / d
        x += mx * push
        y += my * push
      }
      ctx.fillRect(x - p.s / 2, y - p.s / 2, p.s, p.s)
    }
  }
}

function progress() {
  if (bar) bar.style.transform = `scaleX(${Math.min(1, clock / HOLD)})`
}

function step(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  clock += dt
  moved += dt
  if (!built && clock >= BUILD) {
    built = true
    form(scene.value.after)
  }
  const { from, to } = scene.value
  value.value = from + (to - from) * ease(Math.min(1, Math.max(0, (clock - BUILD) / 1.2)))
  if (playing.value) {
    progress()
    if (clock >= HOLD) show((at.value + 1) % scenes.length)
  }
  paint()
  raf = requestAnimationFrame(step)
}

function wake() {
  cancelAnimationFrame(raf)
  if (!visible || !moves.value) return
  last = performance.now()
  raf = requestAnimationFrame(step)
}

function show(i: number) {
  at.value = i
  clock = 0
  if (moves.value) {
    built = false
    value.value = scenes[i].from
    form(scenes[i].before)
  } else {
    built = true
    value.value = scenes[i].to
    form(scenes[i].after, true)
    paint()
  }
}

// Choosing a service stops the tour there; Play carries on from it.
function pick(i: number) {
  playing.value = false
  show(i)
  // On a phone the picture can be above the screen when a service is tapped.
  if (canvas.value!.getBoundingClientRect().top < 64)
    root.value!.scrollIntoView({ behavior: moves.value ? 'smooth' : 'auto', block: 'start' })
}
function toggle() {
  playing.value = !playing.value
  if (playing.value && clock >= HOLD) clock = HOLD - 0.4
}

function point(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || !moves.value) return
  const r = canvas.value!.getBoundingClientRect()
  mouse.x = e.clientX - r.left
  mouse.y = e.clientY - r.top
}
const unpoint = () => (mouse.x = mouse.y = -999)

// ContactForm reads this and starts the brief with the visitor's own choice.
const briefSeed = useState('brief-seed', () => '')
const seedBrief = () => {
  briefSeed.value = `${scene.value.need}.\n\nTools we use today: \nWhat should happen instead: `
}

let sizer: ResizeObserver | undefined
let watcher: IntersectionObserver | undefined
onMounted(() => {
  moves.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!moves.value) playing.value = false
  const el = canvas.value!
  sizer = new ResizeObserver(() => {
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    width = el.clientWidth
    height = el.clientHeight
    el.width = width * ratio
    el.height = height * ratio
    el.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0)
    const first = !ps.length
    if (first) {
      // The first picture is already standing when the page opens.
      built = true
      clock = BUILD + 1.2
    }
    form(built ? scene.value.after : scene.value.before, true)
    paint()
  })
  sizer.observe(el)
  watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    wake()
  })
  watcher.observe(root.value!)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  sizer?.disconnect()
  watcher?.disconnect()
})
</script>

<template>
  <section
    ref="root"
    class="swarm scroll-mt-20 border border-primary bg-primary text-secondary shadow-[8px_8px_0_rgb(var(--c-hot))]"
    aria-label="What I build, with a real number for each service"
  >
    <div class="p-5 sm:p-7">
      <div class="flex min-h-[2.75rem] items-center justify-between gap-4">
        <p class="wd-88 text-lg font-bold">{{ scene.name }}</p>
        <button
          v-if="moves"
          type="button"
          class="min-h-[2.75rem] border border-secondary/50 px-4 text-sm font-semibold transition-colors hover:bg-secondary/15"
          @click="toggle"
        >
          {{ playing ? 'Pause' : 'Play' }}
        </button>
      </div>

      <div class="relative mt-4" @pointermove="point" @pointerleave="unpoint">
        <canvas ref="canvas" class="block h-56 w-full sm:h-72" aria-hidden="true"></canvas>
        <span
          v-for="l in scene.labels"
          :key="l.text"
          class="pointer-events-none absolute top-0 bg-primary pr-2 text-sm font-semibold"
          :style="{ left: l.left }"
          aria-hidden="true"
        >{{ l.text }}</span>
      </div>
      <p class="mt-3 text-sm text-secondary/70">{{ scene.key }}</p>

      <div class="mt-5 min-h-[13rem] sm:min-h-[11rem]">
        <p class="flex items-baseline gap-3 whitespace-nowrap">
          <span class="display tabular text-[clamp(4rem,8vw,6.5rem)] text-hot" data-number>{{ shown }}{{ scene.suffix }}</span>
          <span v-if="scene.unit" class="wd-75 text-2xl font-extrabold sm:text-3xl">{{ scene.unit }}</span>
        </p>
        <p class="wd-88 mt-3 text-xl font-bold leading-7">{{ scene.benefit }}</p>
        <p class="mt-1.5 text-[0.9375rem] leading-6 text-secondary/80">{{ scene.detail }}</p>
      </div>
      <a href="#Brief" class="btn btn-hot mt-4" @click="seedBrief">I need this</a>
    </div>

    <ul class="grid grid-cols-2 gap-px border-t border-secondary/30 bg-secondary/30 sm:grid-cols-4">
      <li v-for="(s, i) in scenes" :key="s.name" class="bg-primary">
        <button
          type="button"
          class="relative block h-full min-h-[4.25rem] w-full px-4 py-3 text-left transition-colors"
          :class="at === i ? 'bg-secondary text-primary' : 'hover:bg-secondary/15'"
          :aria-pressed="at === i"
          @click="pick(i)"
        >
          <span class="wd-88 block font-bold leading-5">{{ s.name }}</span>
          <span class="mt-1 block text-sm" :class="at === i ? 'text-primary/70' : 'text-secondary/70'">{{ s.short }}</span>
          <span
            v-if="at === i && playing"
            :ref="(el) => (bar = el as HTMLElement | null)"
            class="absolute inset-x-0 bottom-0 h-1 origin-left bg-hot"
            style="transform: scaleX(0)"
            aria-hidden="true"
          ></span>
        </button>
      </li>
    </ul>
  </section>
</template>
