<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// The owner's "2M+ calls a day, up to 200K an hour" made visible: one dot per
// call, at the real average rate. Both rates are plain arithmetic on those two
// figures, and the note under the canvas says it is an estimate, not a feed.
const RATES = {
  average: { perSecond: 2_000_000 / 86_400, label: 'Average day', about: 23 },
  peak: { perSecond: 200_000 / 3_600, label: 'Peak hour', about: 56 },
} as const
type Mode = keyof typeof RATES

// The server side of the same operation. Restates the owner's resume and deck;
// seat and server counts are a start-of-2026 snapshot, so keep the date.
const serverFacts = [
  { value: '200K', text: 'calls an hour at peak' },
  { value: '69', text: 'servers running 1,320 AI voice-agent seats, at the start of 2026' },
  { value: '54.9M', text: 'rows (183 GB) in the live call table, kept fast by nightly archiving' },
]

const mode = ref<Mode>('average')
const total = ref(0)
const canvas = ref<HTMLCanvasElement | null>(null)
const rate = computed(() => RATES[mode.value])
const shown = computed(() => Math.floor(total.value).toLocaleString('en-US'))

interface Dot { x: number; y: number; v: number }
let dots: Dot[] = []
let due = 0
let last = 0
let frame = 0
let ticker: ReturnType<typeof setInterval> | undefined
let sizer: ResizeObserver | undefined
let watcher: IntersectionObserver | undefined
let width = 0
let height = 0
let still = false
let onScreen = false

const GATE = 0.62 // where the CRM line sits, as a share of the width

function spawn(x = -4) {
  dots.push({ x, y: 10 + Math.random() * (height - 20), v: width * (0.16 + Math.random() * 0.12) })
}

// Start with a full stream, so the first frame is not an empty box.
function fill() {
  dots = []
  if (!width) return
  const count = Math.round(rate.value.perSecond * 4.5)
  for (let i = 0; i < count; i++) spawn(Math.random() * width)
}

function draw() {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  if (!el || !ctx) return
  const css = getComputedStyle(el)
  const hot = `rgb(${css.getPropertyValue('--c-hot').trim().split(/\s+/).join(',')})`
  ctx.clearRect(0, 0, width, height)
  const gate = Math.round(width * GATE)
  for (const passed of [false, true]) {
    ctx.fillStyle = passed ? hot : css.color
    ctx.globalAlpha = passed ? 1 : 0.5
    for (const d of dots) {
      if (d.x >= gate !== passed) continue
      const size = passed ? 6 : 4
      ctx.fillRect(d.x - size / 2, d.y - size / 2, size, size)
    }
  }
  ctx.globalAlpha = 1
  ctx.fillStyle = css.color
  ctx.fillRect(gate, 0, 2, height)
}

function step(now: number) {
  const dt = Math.min(0.1, (now - last) / 1000)
  last = now
  due += dt * rate.value.perSecond
  while (due >= 1) {
    spawn()
    due -= 1
  }
  for (const d of dots) d.x += d.v * dt
  dots = dots.filter((d) => d.x < width + 6)
  draw()
  frame = requestAnimationFrame(step)
}

function run() {
  cancelAnimationFrame(frame)
  if (still || !onScreen) return
  last = performance.now()
  frame = requestAnimationFrame(step)
}

function setMode(next: Mode) {
  mode.value = next
  if (still) {
    fill()
    draw()
  }
}

onMounted(() => {
  still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // The counter runs on wall-clock time, so it stays right while off screen.
  let counted = performance.now()
  ticker = setInterval(() => {
    const now = performance.now()
    total.value += ((now - counted) / 1000) * rate.value.perSecond
    counted = now
  }, still ? 1000 : 90)

  const el = canvas.value
  if (!el) return
  sizer = new ResizeObserver(() => {
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    width = el.clientWidth
    height = el.clientHeight
    el.width = width * ratio
    el.height = height * ratio
    el.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0)
    fill()
    draw()
  })
  sizer.observe(el)
  watcher = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    run()
  })
  watcher.observe(el)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearInterval(ticker)
  sizer?.disconnect()
  watcher?.disconnect()
})
</script>

<template>
  <section aria-labelledby="scale-title" class="bg-primary text-secondary">
    <div class="mx-auto w-full max-w-page px-5 pb-12 pt-14 sm:px-8 lg:pb-16 lg:pt-20">
      <div class="grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <h2 id="scale-title" class="display text-balance text-[clamp(2.6rem,6.4vw,5.5rem)]">
          2 million calls a day run through a CRM I lead.
        </h2>
        <div>
          <p class="text-lg leading-7 text-secondary/80">Since you opened this page, that is about</p>
          <p class="display tabular mt-2 text-[clamp(3.5rem,8vw,6.5rem)] text-hot" data-count>{{ shown }}</p>
          <p class="mt-1 text-lg leading-7 text-secondary/80">calls.</p>
        </div>
      </div>

      <div class="relative mt-10">
        <canvas
          ref="canvas"
          class="block h-48 w-full border-y border-secondary/30 sm:h-60"
          role="img"
          :aria-label="`Animation: about ${rate.about} dots a second, one per call, crossing a line marked CRM.`"
        ></canvas>
        <span class="mono pointer-events-none absolute left-0 top-2 bg-primary pr-2" aria-hidden="true">Calls</span>
        <span class="mono pointer-events-none absolute left-[62%] top-2 ml-2 bg-primary px-1.5" aria-hidden="true">CRM</span>
      </div>

      <div class="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <p class="max-w-xl text-[0.9375rem] leading-6 text-secondary/75">
          One dot is one call, about {{ rate.about }} a second. This is an estimate from the daily
          and peak-hour totals, not a live feed. The operation belongs to a confidential client
          of my employer; I am the lead developer.
        </p>
        <div class="flex shrink-0 border border-secondary/50" role="group" aria-label="Call rate">
          <button
            v-for="(r, key) in RATES"
            :key="key"
            type="button"
            class="min-h-[2.75rem] px-4 text-sm font-semibold transition-colors"
            :class="mode === key ? 'bg-secondary text-primary' : 'hover:bg-secondary/15'"
            :aria-pressed="mode === key"
            @click="setMode(key)"
          >
            {{ r.label }}
          </button>
        </div>
      </div>

      <div class="mt-12 border-t border-secondary/30 pt-8">
        <h3 class="wd-75 text-[clamp(1.6rem,2.7vw,2.25rem)] font-extrabold leading-[1.05] tracking-tight">
          I also keep the system behind those calls fast.
        </h3>
        <dl class="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-3">
          <div v-for="fact in serverFacts" :key="fact.value" class="flex flex-col-reverse justify-end">
            <dt class="mt-2 max-w-[30ch] text-[0.9375rem] leading-6 text-secondary/80">{{ fact.text }}</dt>
            <dd class="display tabular text-[clamp(3rem,5.5vw,4.5rem)]">{{ fact.value }}</dd>
          </div>
        </dl>
        <p class="mt-7 max-w-2xl leading-7 text-secondary/80">
          Call search no longer scans the whole table, and supervisor dashboards
          load in 2.8 seconds instead of 36.
        </p>
      </div>
    </div>
  </section>
</template>
