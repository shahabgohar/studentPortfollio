<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// One orange square, the one from the logo, acts out each service on a single
// line. Every figure restates a case study on this page or in data/projects.ts.
// The two bars (front desk, call analytics) are drawn to scale; keep them so.

// What is on the stage: the square, the line it stands on, and one outline.
// x is a centre, b is a bottom edge, both in pixels.
interface Pose {
  x: number; b: number; w: number; h: number
  line: number
  gx: number; gb: number; gw: number; gh: number; g: number
}
interface Service {
  name: string
  from: number
  to: number
  decimals?: number
  suffix?: string
  benefit: string
  detail: string
  need: string
  still: number // the moment shown to visitors who prefer no motion
  act: (t: number, w: number, h: number) => Partial<Pose>
}

const S = 64
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const inOut = (v: number) => ((v = clamp(v)), v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2)
const out = (v: number) => 1 - (1 - clamp(v)) ** 3
const fall = (v: number) => clamp(v) ** 2
const mix = (a: number, b: number, k: number) => a + (b - a) * k

const services: Service[] = [
  {
    name: 'Voice AI',
    from: 0,
    to: 1320,
    benefit: 'AI voice-agent seats on live phone calls.',
    detail: 'Start of 2026, in the calling operation whose CRM I lead.',
    need: 'We want AI voice agents on our phone calls',
    still: 0.25,
    // It talks.
    act: (t, w, h) => {
      const loud = Math.abs(Math.sin(t * 6.5) * Math.sin(t * 2.1 + 0.9))
      const tall = 20 + loud * h * 0.86
      return { x: w / 2, w: S, h: tall, b: h / 2 + tall / 2, line: h / 2 }
    },
  },
  {
    name: 'AI front desk',
    from: 57,
    to: 86,
    suffix: '%',
    benefit: 'of AI replies are good to send as written.',
    detail: 'Up from 57% in 3 weeks, for a private healthcare provider.',
    need: 'We want AI to draft replies to our customers',
    still: 9,
    // It grows from 57% to 86% of the full width.
    act: (t, w, h) => {
      const wide = (w - 2) * mix(0.57, 0.86, inOut((t - 0.8) / 1.2))
      return { x: 1 + wide / 2, w: wide, h: S, gx: w / 2, gb: h - 1, gw: w - 2, gh: S, g: 1 }
    },
  },
  {
    name: 'CRM automation',
    from: 0,
    to: 244,
    benefit: 'of 285 new CRM deals created automatically.',
    detail: 'From chats, emails, forms and calls, in 14 days.',
    need: 'We want leads and messages to reach our CRM on their own',
    still: 0.45,
    // It drops into its slot, again and again.
    act: (t, w, h) => {
      const p = t % 1.5
      const squash = Math.sin(clamp((p - 0.42) / 0.22) * Math.PI) * 0.22
      const gone = inOut((p - 0.95) / 0.35)
      return {
        x: w / 2, w: S * (1 + squash), h: S * (1 - squash) * (1 - gone), b: mix(-4, h - 1, fall(p / 0.42)),
        gx: w / 2, gb: h - 1, gw: S + 16, gh: S + 8, g: 1,
      }
    },
  },
  {
    name: 'Call analytics',
    from: 36,
    to: 2.8,
    decimals: 1,
    benefit: 'seconds to load dashboards that took 36.',
    detail: 'On 8.7M call rows, so supervisors see what to fix first.',
    need: 'We want to see what goes wrong on our calls',
    still: 9,
    // The wait, to scale: 36 seconds wide, then 2.8.
    act: (t, w, h) => {
      const wide = (w - 2) * mix(1, 2.8 / 36, inOut((t - 0.8) / 1.2))
      return { x: 1 + wide / 2, w: wide, h: S, gx: w / 2, gb: h - 1, gw: w - 2, gh: S, g: 1 }
    },
  },
  {
    name: 'Billing',
    from: 0,
    to: 100,
    suffix: '+',
    benefit: 'invoices made automatically in month one.',
    detail: 'Each booking matched to its Stripe payment, then invoiced in Xero.',
    need: 'We want bookings, payments and invoices to match on their own',
    still: 0.75,
    // Sheets come out of the line and go off to be sent.
    act: (t, w, h) => {
      const p = t % 1.7
      const tall = h * 0.62
      return { x: mix(w / 2, w + tall, fall((p - 0.95) / 0.6)), w: tall * 0.71, h: tall * out(p / 0.65) }
    },
  },
  {
    name: 'Apps & platforms',
    from: 0,
    to: 15,
    benefit: 'days to rebuild a whole signage platform, now live.',
    detail: '191 commits and 5,000+ automated tests.',
    need: 'We want a web, mobile or desktop app built',
    still: 3.4,
    // Phone, tablet, big screen.
    act: (t, w, h) => {
      const sizes = [[0.3, 0.6], [0.58, 0.78], [1.42, 0.8]]
      const n = Math.floor(t / 1.25)
      const k = n ? inOut((t % 1.25) / 0.45) : 1
      const a = sizes[(n + 2) % 3]
      const b = sizes[n % 3]
      return { x: w / 2, w: mix(a[0], b[0], k) * h, h: mix(a[1], b[1], k) * h }
    },
  },
  {
    name: 'Safe AI',
    from: 0,
    to: 0,
    benefit: 'unintended writes to a live CRM.',
    detail: 'Every build starts behind a gate. Nothing goes live until you approve it.',
    need: 'We have an AI prototype that has to be safe to use',
    still: 0.42,
    // It runs at the gate and never gets through.
    act: (t, w, h) => {
      const p = t % 1.6
      const wall = w * 0.66
      const flat = Math.sin(clamp((p - 0.4) / 0.2) * Math.PI) * 0.35
      const wide = S * (1 - flat)
      const start = w * 0.2
      const front = p < 0.5 ? mix(start, wall, fall(p / 0.42)) : mix(wall, start, out((p - 0.6) / 0.8))
      return { x: front - wide / 2, w: wide, h: S * (1 + flat * 0.5), gx: wall + 2, gb: h - 1, gw: 1, gh: h - 4, g: 1 }
    },
  },
  {
    name: 'CRM & plugins',
    from: 0,
    to: 1,
    benefit: 'command now runs a whole company’s SuiteCRM.',
    detail: 'SuiteCRM, Mautic and Odoo: setup, moves, add-ons and plugins.',
    need: 'We need help with our CRM, or a plugin for it',
    still: 3,
    // A cursor: types one command, then waits.
    act: (t, w, h) => {
      const typed = Math.min(9, Math.floor(Math.max(0, t - 0.7) / 0.13))
      const off = t > 2 && t % 1 > 0.55
      return { x: w * 0.2 + typed * w * 0.055, w: S * 0.6, h: off ? 0 : S, b: h - 18 }
    },
  },
]

const HOLD = 5.2 // seconds per service
const BLEND = 0.55 // seconds to turn from one act into the next

const at = ref(0)
const running = ref(true)
const moves = ref(true) // false when the visitor asks for reduced motion
const value = ref(services[0].to)
const service = computed(() => services[at.value])
const shown = computed(() => {
  const digits = service.value.decimals ?? 0
  return value.value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
})

const stage = ref<SVGSVGElement | null>(null)
const square = ref<SVGRectElement | null>(null)
const ground = ref<SVGLineElement | null>(null)
const ghost = ref<SVGRectElement | null>(null)

let width = 0
let height = 0
let touring = true // stops for good once the visitor picks a service
let clock = 0
let before: Pose | null = null
let pose: Pose | null = null
let raf = 0
let last = 0
let visible = false

function paint(t: number) {
  if (!width) return
  const a = service.value.act(t, width, height)
  // Whatever an act leaves out rests: the outline waits, unseen, behind the square.
  const next: Pose = {
    x: width / 2, b: height - 1, w: S, h: S, line: height - 1,
    gx: a.x ?? width / 2, gb: height - 1, gw: a.w ?? S, gh: a.h ?? S, g: 0, ...a,
  }
  if (before && t < BLEND) {
    const k = inOut(t / BLEND)
    for (const key of Object.keys(next) as (keyof Pose)[]) next[key] = mix(before[key], next[key], k)
  }
  pose = next
  const box = (el: SVGRectElement | null, x: number, b: number, w: number, h: number) => {
    el?.setAttribute('x', `${x - w / 2}`)
    el?.setAttribute('y', `${b - h}`)
    el?.setAttribute('width', `${Math.max(0, w)}`)
    el?.setAttribute('height', `${Math.max(0, h)}`)
  }
  box(square.value, next.x, next.b, next.w, next.h)
  box(ghost.value, next.gx, next.gb, next.gw, next.gh)
  ghost.value?.setAttribute('opacity', `${next.g}`)
  ground.value?.setAttribute('y1', `${next.line}`)
  ground.value?.setAttribute('y2', `${next.line}`)
}

function step(now: number) {
  clock += Math.min(0.05, (now - last) / 1000)
  last = now
  const { from, to } = service.value
  value.value = mix(from, to, inOut((clock - 0.8) / 1.2))
  if (touring && clock >= HOLD) show((at.value + 1) % services.length)
  paint(clock)
  raf = requestAnimationFrame(step)
}

function wake() {
  cancelAnimationFrame(raf)
  if (!visible || !running.value || !moves.value) return
  last = performance.now()
  raf = requestAnimationFrame(step)
}

function show(i: number) {
  before = pose
  at.value = i
  clock = 0
  value.value = moves.value ? services[i].from : services[i].to
  if (!moves.value) {
    before = null
    paint(services[i].still)
  }
}

function pick(i: number) {
  touring = false
  running.value = true
  show(i)
  wake()
}
function toggle() {
  running.value = !running.value
  if (running.value) touring = true
  wake()
}

// ContactForm reads this and starts the brief with the visitor's own choice.
const briefSeed = useState('brief-seed', () => '')
const seedBrief = () => {
  briefSeed.value = `${service.value.need}.\n\nTools we use today: \nWhat should happen instead: `
}

let sizer: ResizeObserver | undefined
let watcher: IntersectionObserver | undefined
onMounted(() => {
  moves.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  clock = 2 // the page opens on a finished number, already talking
  sizer = new ResizeObserver(() => {
    const r = stage.value!.getBoundingClientRect()
    width = r.width
    height = r.height
    before = null
    paint(moves.value ? clock : service.value.still)
  })
  sizer.observe(stage.value!)
  watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    wake()
  })
  watcher.observe(stage.value!)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  sizer?.disconnect()
  watcher?.disconnect()
})
</script>

<template>
  <section class="one-square" aria-label="What I build, with a real number for each service">
    <!-- The prerendered pose is Voice AI mid-word, so there is a picture before JavaScript. -->
    <svg ref="stage" class="block h-44 w-full overflow-hidden sm:h-60" aria-hidden="true">
      <line ref="ground" x1="0" x2="100%" y1="50%" y2="50%" stroke="rgb(var(--c-ink))" stroke-width="2" />
      <rect ref="ghost" x="50%" y="50%" width="0" height="0" fill="none" stroke="rgb(var(--c-ink))" stroke-width="2" opacity="0" />
      <rect ref="square" x="45%" y="20%" width="10%" height="60%" fill="rgb(var(--c-hot))" />
    </svg>

    <p class="display tabular mt-8 text-[8.5rem] sm:text-[13rem] lg:text-[clamp(12rem,18vw,15rem)]" data-number>{{ shown }}{{ service.suffix }}</p>
    <div class="mt-6 min-h-[8.5rem] sm:min-h-[6rem]">
      <p class="wd-75 text-[1.75rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2rem]">{{ service.benefit }}</p>
      <p class="mt-2.5 leading-6 text-primary/70">{{ service.detail }}</p>
    </div>
    <div class="mt-4 flex items-center justify-between gap-6">
      <a href="#Brief" class="link-arrow" @click="seedBrief">
        I need this
        <Icon name="ph:arrow-down" size="16" />
      </a>
      <button v-if="moves" type="button" class="min-h-[2.75rem] px-1 text-[0.9375rem] text-primary/70 hover:text-primary" @click="toggle">
        {{ running ? 'Pause' : 'Play' }}
      </button>
    </div>

    <ul class="mt-6 grid grid-cols-2 gap-x-6 sm:grid-cols-4">
      <li v-for="(s, i) in services" :key="s.name">
        <button
          type="button"
          class="flex min-h-[2.75rem] w-full items-center gap-2.5 text-left text-[0.9375rem] transition-colors"
          :class="at === i ? 'font-semibold text-primary' : 'text-primary/65 hover:text-primary'"
          :aria-pressed="at === i"
          @click="pick(i)"
        >
          <span class="h-2 w-2 shrink-0" :class="at === i ? 'bg-hot' : 'bg-primary/20'" aria-hidden="true"></span>
          {{ s.name }}
        </button>
      </li>
    </ul>
  </section>
</template>
