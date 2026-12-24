<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  WIDE, bar, bubble, card, flow, inOut, mix, monitor, phone, puzzle, receipt, shield, soundWave, tablet, toPath,
  type Shape,
} from '~/utils/morph'

// One orange shape that never cuts, only changes: each service melts into the
// next. Every figure restates a case study on this page or in data/projects.ts.
// The call-analytics bar is drawn to scale (36 s against 2.8 s); keep it so.
interface Service {
  name: string
  from: number
  to: number
  decimals?: number
  suffix?: string
  early?: string // the line while the number is still on its old value
  benefit: string
  detail: string
  need: string
  form: (t: number) => Shape
}

const MORPH = 1.25 // seconds to turn from one form into the next
const HOLD = 5.6 // seconds per service
const COUNT = { start: 1.3, length: 1.1 } // when the number, and the bar, move
const counted = (t: number) => inOut((t - COUNT.start) / COUNT.length)

const services: Service[] = [
  {
    name: 'Voice AI',
    from: 0,
    to: 1320,
    benefit: 'AI voice-agent seats on live phone calls.',
    detail: 'Start of 2026, in the calling operation whose CRM I lead.',
    need: 'We want AI voice agents on our phone calls',
    form: soundWave,
  },
  {
    name: 'AI front desk',
    from: 57,
    to: 86,
    suffix: '%',
    early: 'of AI replies were good to send, at the start.',
    benefit: 'of AI replies are good to send as written.',
    detail: 'Up from 57% in 3 weeks, for a private healthcare provider.',
    need: 'We want AI to draft replies to our customers',
    form: bubble,
  },
  {
    name: 'CRM automation',
    from: 0,
    to: 244,
    benefit: 'of 285 new CRM deals created automatically.',
    detail: 'From chats, emails, forms and calls, in 14 days.',
    need: 'We want leads and messages to reach our CRM on their own',
    form: () => card,
  },
  {
    name: 'Call analytics',
    from: 36,
    to: 2.8,
    decimals: 1,
    early: 'seconds to load a dashboard, before.',
    benefit: 'seconds to load a dashboard. It used to take 36.',
    detail: 'On 8.7M call rows, so supervisors see what to fix first.',
    need: 'We want to see what goes wrong on our calls',
    form: (t) => bar(mix(1, 2.8 / 36, counted(t))),
  },
  {
    name: 'Billing',
    from: 0,
    to: 100,
    suffix: '+',
    benefit: 'invoices made automatically in month one.',
    detail: 'Each booking matched to its Stripe payment, then invoiced in Xero.',
    need: 'We want bookings, payments and invoices to match on their own',
    form: () => receipt,
  },
  {
    name: 'Apps & platforms',
    from: 0,
    to: 15,
    benefit: 'days to rebuild a whole signage platform, now live.',
    detail: '191 commits and 5,000+ automated tests.',
    need: 'We want a web, mobile or desktop app built',
    form: (t) =>
      t < 3 ? flow(phone, tablet, (t - 1.9) / 0.9) : flow(tablet, monitor, (t - 3.1) / 0.9),
  },
  {
    name: 'Safe AI',
    from: 0,
    to: 0,
    benefit: 'unintended writes to a live CRM.',
    detail: 'Every build starts behind a gate. Nothing goes live until you approve it.',
    need: 'We have an AI prototype that has to be safe to use',
    form: () => shield,
  },
  {
    name: 'CRM & plugins',
    from: 0,
    to: 1,
    benefit: 'command now runs a whole company’s SuiteCRM.',
    detail: 'SuiteCRM, Mautic and Odoo: setup, moves, add-ons and plugins.',
    need: 'We need help with our CRM, or a plugin for it',
    form: () => puzzle,
  },
]

const at = ref(0)
const running = ref(true)
const moves = ref(true) // false when the visitor asks for reduced motion
const value = ref(services[0].to)
const landed = ref(true)
const service = computed(() => services[at.value])
const shown = computed(() => {
  const digits = service.value.decimals ?? 0
  return value.value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
})
const line = computed(() => (landed.value ? service.value.benefit : service.value.early ?? service.value.benefit))

const stage = ref<SVGSVGElement | null>(null)
const opening = soundWave(0).map(toPath) // prerendered, so there is a picture before JavaScript
const scale = ref(0) // opacity of the 36-second outline

let touring = true // stops once the visitor picks a service
let clock = 99
let before: Shape | null = null
let now: Shape = soundWave(0)
let raf = 0
let last = 0
let visible = false

function paint() {
  const next = service.value.form(clock)
  now = before && clock < MORPH ? flow(before, next, clock / MORPH) : next
  stage.value?.querySelectorAll('path').forEach((el, i) => el.setAttribute('d', toPath(now[i])))
}

function step(time: number) {
  clock += Math.min(0.05, (time - last) / 1000)
  last = time
  const { from, to } = service.value
  value.value = mix(from, to, counted(clock))
  landed.value = clock > COUNT.start + COUNT.length * 0.6
  scale.value = service.value.name === 'Call analytics' ? inOut((clock - MORPH) / 0.3) : 0
  if (touring && clock >= HOLD) show((at.value + 1) % services.length)
  paint()
  raf = requestAnimationFrame(step)
}

function wake() {
  cancelAnimationFrame(raf)
  if (!visible || !running.value || !moves.value) return
  last = performance.now()
  raf = requestAnimationFrame(step)
}

function show(i: number) {
  at.value = i
  if (moves.value) {
    before = now
    clock = 0
    scale.value = 0
    landed.value = false
    value.value = services[i].from
  } else {
    clock = 99
    value.value = services[i].to
    scale.value = services[i].name === 'Call analytics' ? 1 : 0
    paint()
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

let watcher: IntersectionObserver | undefined
onMounted(() => {
  moves.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  clock = 2.4 // the page opens on a finished number, already talking
  watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    wake()
  })
  watcher.observe(stage.value!)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  watcher?.disconnect()
})
</script>

<template>
  <section class="morph" aria-label="What I build, with a real number for each service">
    <svg ref="stage" class="block w-full overflow-visible" :viewBox="`0 0 ${WIDE} 200`" aria-hidden="true">
      <rect x="0" y="56" :width="WIDE" height="88" fill="none" stroke="rgb(var(--c-ink))" stroke-width="1.5" :opacity="scale" />
      <path v-for="(d, i) in opening" :key="i" :d="d" :fill="i ? 'rgb(var(--c-paper))' : 'rgb(var(--c-hot))'" />
    </svg>

    <p class="display tabular mt-8 text-[8.5rem] sm:text-[13rem] lg:text-[clamp(12rem,18vw,15rem)]" data-number>{{ shown }}{{ service.suffix }}</p>
    <div class="mt-6 min-h-[8.5rem] sm:min-h-[6rem]">
      <p class="wd-75 text-[1.75rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2rem]">{{ line }}</p>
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
