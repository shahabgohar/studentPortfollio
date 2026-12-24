<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

// The hero's working model of the offer. A message arrives, the words that
// matter fly out of it into a CRM record, a reply is drafted, and then it all
// stops until the visitor approves. Approved records land in the CRM row.
// Prerendered complete and waiting for approval, so it reads without JS.
// Sample data only: no prices, and nothing that resembles a real client.

interface Part { t: string; k?: string }
interface Scenario {
  channel: string
  icon: string
  from: string
  parts: Part[]
  fields: { k: string; v: string }[]
  reply: string
  saves: string
  card: string
}

const scenarios: Scenario[] = [
  {
    channel: 'WhatsApp',
    icon: 'ph:whatsapp-logo',
    from: 'Sara, 09:41',
    parts: [
      { t: 'Hi, this is ' },
      { t: 'Sara', k: 'Contact' },
      { t: ' from ' },
      { t: 'Northwind Logistics', k: 'Company' },
      { t: '. Our team of ' },
      { t: '12', k: 'Team' },
      { t: ' re-types every ' },
      { t: 'WhatsApp order', k: 'Need' },
      { t: ' by hand. Can you help? We’d like to start in ' },
      { t: 'March', k: 'Start' },
      { t: '.' },
    ],
    fields: [
      { k: 'Contact', v: 'Sara' },
      { k: 'Company', v: 'Northwind Logistics' },
      { k: 'Need', v: 'WhatsApp orders into CRM' },
      { k: 'Team', v: '12 people' },
      { k: 'Start', v: 'March' },
    ],
    reply: 'Hi Sara, yes, we can help with that. Are you free for a short call on Thursday?',
    saves: '1 contact and 1 deal',
    card: 'New deal',
  },
  {
    channel: 'Email',
    icon: 'ph:envelope-simple',
    from: 'M. Keller, 14:02',
    parts: [
      { t: 'Approved. Please go ahead with quote ' },
      { t: 'Q-1184', k: 'Quote' },
      { t: ' for ' },
      { t: '250 units', k: 'Quantity' },
      { t: '. Invoice our ' },
      { t: 'Hamburg office', k: 'Bill to' },
      { t: ', ' },
      { t: 'net 30', k: 'Terms' },
      { t: ' as usual. ' },
      { t: 'M. Keller', k: 'Contact' },
    ],
    fields: [
      { k: 'Contact', v: 'M. Keller' },
      { k: 'Quote', v: 'Q-1184' },
      { k: 'Quantity', v: '250 units' },
      { k: 'Bill to', v: 'Hamburg office' },
      { k: 'Terms', v: 'Net 30' },
    ],
    reply: 'Thank you. Your order is confirmed and the invoice is on its way to Hamburg.',
    saves: '1 order and 1 draft invoice',
    card: 'Order and invoice',
  },
  {
    channel: 'Phone call',
    icon: 'ph:phone',
    from: 'Call transcript, 16:20',
    parts: [
      { t: 'Hello, it’s ' },
      { t: 'Priya', k: 'Contact' },
      { t: ' at ' },
      { t: 'Atlas Freight', k: 'Company' },
      { t: '. I missed someone’s call about the ' },
      { t: 'renewal', k: 'About' },
      { t: '. Could you ring me back ' },
      { t: 'Tuesday', k: 'Day' },
      { t: ' at ' },
      { t: '10', k: 'Time' },
      { t: '?' },
    ],
    fields: [
      { k: 'Contact', v: 'Priya' },
      { k: 'Company', v: 'Atlas Freight' },
      { k: 'About', v: 'Renewal' },
      { k: 'Day', v: 'Tuesday' },
      { k: 'Time', v: '10:00' },
    ],
    reply: 'Hi Priya, sorry we missed each other. I’ll call you on Tuesday at 10.',
    saves: '1 contact and 1 call-back task',
    card: 'Call-back task',
  },
]

type Phase = 'reading' | 'gate' | 'saving' | 'finished'
type Outcome = 'saved' | 'rejected'

const index = ref(0)
const phase = ref<Phase>('gate')
const taken = ref(scenarios[0].fields.length) // fields already filled in
const lit = ref<string[]>(scenarios[0].fields.map((f) => f.k)) // words highlighted
const outcomes = ref<Outcome[]>([])
const intro = ref(true) // CSS-only first paint, until the script takes over

const root = ref<HTMLElement | null>(null)
const s = computed(() => scenarios[index.value])
const savedCount = computed(() => outcomes.value.filter((o) => o === 'saved').length)

const status = computed(() => {
  if (phase.value === 'reading') return `Reading the ${s.value.channel === 'Email' ? 'email' : s.value.channel === 'WhatsApp' ? 'message' : 'call'}…`
  if (phase.value === 'finished') {
    return savedCount.value
      ? `Done. ${savedCount.value} of 3 saved, and nobody typed a thing.`
      : 'Done. You rejected all 3, so nothing was saved.'
  }
  if (phase.value === 'saving') {
    return outcomes.value.at(-1) === 'saved' ? `Saved ${s.value.saves}.` : 'Rejected. Nothing was saved.'
  }
  return `Ready to save ${s.value.saves}. Nothing happens until you approve.`
})

let still = false
let run = 0 // bumped to abandon a sequence that is no longer wanted
let watcher: IntersectionObserver | undefined
const ghosts = new Set<HTMLElement>()

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
const find = (selector: string) => root.value?.querySelector<HTMLElement>(selector) ?? null

// Moves a small label from one element to another inside the card.
async function fly(from: HTMLElement | null, to: HTMLElement | null, text: string, ms: number) {
  const box = root.value
  if (!box || !from || !to) return
  const base = box.getBoundingClientRect()
  const a = from.getBoundingClientRect()
  const b = to.getBoundingClientRect()
  const ghost = document.createElement('span')
  ghost.className = 'ghost'
  ghost.textContent = text
  ghost.setAttribute('aria-hidden', 'true')
  box.appendChild(ghost)
  ghosts.add(ghost)
  const x0 = a.left - base.left
  const y0 = a.top - base.top
  const x1 = b.left - base.left
  const y1 = b.top - base.top
  try {
    await ghost.animate(
      [
        { transform: `translate(${x0}px, ${y0}px) scale(1)` },
        { transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 26}px) scale(1.12)`, offset: 0.5 },
        { transform: `translate(${x1}px, ${y1}px) scale(1)` },
      ],
      { duration: ms, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'both' },
    ).finished
  } catch {
    // cancelled: the element is removed below
  }
  ghost.remove()
  ghosts.delete(ghost)
}

async function read() {
  const mine = ++run
  intro.value = false
  if (still) {
    taken.value = s.value.fields.length
    lit.value = s.value.fields.map((f) => f.k)
    phase.value = 'gate'
    return
  }
  phase.value = 'reading'
  taken.value = 0
  lit.value = []
  await nextTick()
  await wait(650)
  for (const [i, field] of s.value.fields.entries()) {
    if (mine !== run) return
    lit.value = [...lit.value, field.k]
    await wait(110)
    if (mine !== run) return
    const word = s.value.parts.find((p) => p.k === field.k)?.t ?? field.v
    await fly(find(`[data-word="${field.k}"]`), find(`[data-field="${field.k}"]`), word, 430)
    if (mine !== run) return
    taken.value = i + 1
  }
  await wait(250)
  if (mine === run) phase.value = 'gate'
}

async function decide(outcome: Outcome) {
  if (phase.value !== 'gate') return
  const mine = ++run
  const slot = index.value
  intro.value = false
  phase.value = 'saving'
  if (outcome === 'saved' && !still) {
    await fly(find('[data-record]'), find(`[data-slot="${slot}"]`), s.value.card, 560)
    if (mine !== run) return
  }
  outcomes.value = [...outcomes.value, outcome]
  await wait(still ? 1600 : 1100)
  if (mine !== run) return
  if (slot === scenarios.length - 1) {
    phase.value = 'finished'
    return
  }
  index.value = slot + 1
  await read()
}

function restart() {
  outcomes.value = []
  index.value = 0
  read()
}

onMounted(() => {
  still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (still || !root.value) {
    intro.value = false
    return
  }
  // Play the first message once the card is actually in view.
  watcher = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      watcher?.disconnect()
      if (phase.value === 'gate' && !outcomes.value.length) read()
    },
    { threshold: 0.35 },
  )
  watcher.observe(root.value)
})

onBeforeUnmount(() => {
  run++
  watcher?.disconnect()
  for (const ghost of ghosts) ghost.remove()
})
</script>

<template>
  <section
    ref="root"
    class="demo relative border border-primary bg-raised shadow-[8px_8px_0_rgb(var(--c-ink))]"
    aria-label="Interactive demo: a message becomes a CRM record once you approve it"
  >
    <div class="grid sm:grid-cols-2">
      <!-- The message, on ink -->
      <div class="flex flex-col bg-primary p-5 text-secondary sm:p-6">
        <p class="flex items-center gap-2.5 font-semibold">
          <Icon :name="s.icon" size="20" class="text-hot" />
          {{ s.channel }}
        </p>
        <div :key="index" class="bubble mt-4 bg-secondary p-4 text-[1.0625rem] leading-[1.6] text-primary min-h-[12rem] sm:min-h-[13.5rem]" :class="{ 'bubble--in': !intro }">
          <template v-for="(p, i) in s.parts" :key="i"><mark
            v-if="p.k"
            class="word"
            :class="{ 'word--lit': lit.includes(p.k) }"
            :data-word="p.k"
          >{{ p.t }}</mark><template v-else>{{ p.t }}</template></template>
        </div>
        <p class="mt-3 text-sm text-secondary/75">{{ s.from }}</p>
      </div>

      <!-- What the AI understood -->
      <div class="flex flex-col p-5 sm:p-6" data-record>
        <p class="font-semibold">What the AI understood</p>
        <dl class="mt-3 border-t border-primary/20">
          <div
            v-for="(f, i) in s.fields"
            :key="`${index}-${f.k}`"
            class="grid min-h-[2.6rem] grid-cols-[5rem_minmax(0,1fr)] items-center gap-3 border-b border-primary/20"
          >
            <dt class="text-sm text-primary/70">{{ f.k }}</dt>
            <dd class="relative font-semibold leading-5" :data-field="f.k">
              <span :class="[i < taken ? 'value--on' : 'invisible', { 'value--intro': intro }]" :style="{ '--i': i }">{{ f.v }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <!-- The decision -->
    <div class="border-t border-primary">
      <div class="tape" :class="{ 'tape--armed': phase === 'gate', 'tape--open': phase === 'saving' && outcomes.at(-1) === 'saved' }" aria-hidden="true"></div>
      <div class="p-5 sm:p-6">
        <div class="min-h-[6.75rem] sm:min-h-[4.75rem] transition-opacity duration-300" :class="phase === 'reading' ? 'opacity-0' : 'opacity-100'">
          <template v-if="phase !== 'finished'">
            <p class="text-sm text-primary/70">Reply, drafted for you</p>
            <p class="mt-1 text-[1.0625rem] leading-7">{{ s.reply }}</p>
          </template>
          <p v-else class="wd-75 text-[1.75rem] font-extrabold leading-tight" role="status">{{ status }}</p>
        </div>

        <div class="mt-4 flex flex-wrap items-center gap-3">
          <template v-if="phase !== 'finished'">
            <button
              type="button"
              class="btn btn-hot !px-6 aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
              :aria-disabled="phase !== 'gate'"
              @click="decide('saved')"
            >
              <Icon name="ph:check" size="16" />
              Approve
            </button>
            <button
              type="button"
              class="btn btn-line aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
              :aria-disabled="phase !== 'gate'"
              @click="decide('rejected')"
            >
              Reject
            </button>
          </template>
          <template v-else>
            <a href="#Start" class="btn btn-hot">Get this for my team</a>
            <button type="button" class="btn btn-line" @click="restart">
              <Icon name="ph:arrow-clockwise" size="16" />
              Run it again
            </button>
          </template>
        </div>
        <p class="mt-4 min-h-[3rem] sm:min-h-[1.5rem] text-[0.9375rem] leading-6 text-primary/75" :class="{ invisible: phase === 'finished' }" aria-live="polite">{{ status }}</p>
      </div>
    </div>

    <!-- Where approved records land -->
    <div class="border-t border-primary bg-well p-5 sm:px-6">
      <p class="font-semibold">Your CRM</p>
      <ol class="mt-3 grid grid-cols-3 gap-2.5">
        <li
          v-for="(sc, i) in scenarios"
          :key="sc.channel"
          :data-slot="i"
          class="slot flex min-h-[4.25rem] flex-col justify-center border p-3 leading-5"
          :class="
            outcomes[i] === 'saved'
              ? 'slot--saved border-primary bg-raised'
              : 'border-dashed border-primary/40 text-primary/70'
          "
        >
          <template v-if="outcomes[i] === 'saved'">
            <span class="flex items-center gap-1.5 text-sm font-bold text-go"><Icon name="ph:check-circle" size="16" /> Saved</span>
            <span class="mt-1 text-sm font-semibold">{{ sc.card }}</span>
          </template>
          <span v-else-if="outcomes[i] === 'rejected'" class="text-sm">Rejected, not saved</span>
          <span v-else class="text-sm">{{ i === index ? 'Waiting for you' : sc.channel }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.word {
  background: transparent;
  color: inherit;
  padding: 0.05em 0.08em;
  margin: 0 -0.08em;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  transition: background-color 160ms ease, color 160ms ease;
}

.word--lit {
  background: rgb(var(--c-hot));
  color: rgb(var(--c-on-hot));
  font-weight: 600;
}

/* Created by script, so it carries no scope attribute. */
.demo :deep(.ghost) {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 10;
  padding: 0.1em 0.4em;
  background: rgb(var(--c-hot));
  color: rgb(var(--c-on-hot));
  box-shadow: 3px 3px 0 rgb(var(--c-on-hot));
  font-weight: 700;
  line-height: 1.4;
  white-space: nowrap;
  pointer-events: none;
  will-change: transform;
}

.tape {
  position: relative;
  height: 10px;
  overflow: hidden;
  background: rgb(var(--c-ink));
}

.tape::before {
  content: '';
  position: absolute;
  inset: 0 -60px;
  background-image: repeating-linear-gradient(-45deg, rgb(var(--c-hot)) 0 9px, rgb(var(--c-on-hot)) 9px 18px);
}

.tape--open::before {
  background: rgb(var(--c-go));
}

@keyframes tape-crawl {
  to {
    transform: translateX(25.456px);
  }
}

@keyframes land {
  0% {
    transform: scale(1.12);
  }
  60% {
    transform: scale(0.97);
  }
  100% {
    transform: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .tape--armed::before {
    animation: tape-crawl 1.4s linear infinite;
  }

  .bubble--in {
    animation: rise-in 380ms cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  .slot--saved {
    animation: land 420ms cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  /* First paint without the script: values appear on their own a little later.
     The script normally takes over first and removes this class. */
  .value--intro {
    display: inline-block;
    animation: rise-in 420ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
    animation-delay: calc(1600ms + var(--i) * 110ms);
  }
}
</style>
