<script setup lang="ts">
import { computed, ref } from 'vue'

// "Which of these is you?": one choice gives a visitor the matching package,
// its starting price and the closest build. Prices and durations come from the
// packages passed in; every proof line restates a case study on this page.
interface Pack { name: string; book: string; price: string; per?: string; duration: string }
const props = defineProps<{ packages: Pack[]; bookingUrl: string }>()

const options = [
  {
    id: 'retyping',
    pain: 'My team re-types the same data between tools',
    build: 'One workflow, automated end to end between the tools you already use.',
    book: 'sprint-1900',
    proof: 'Quote to invoice, zero re-entry',
    detail: 'A US client’s sales team stopped typing the same data three times.',
  },
  {
    id: 'inbox',
    pain: 'Leads and replies pile up in WhatsApp or the inbox',
    build: 'One channel read, sorted and written to your CRM, behind your approval.',
    book: 'sprint-1900',
    proof: '244 of 285 CRM deals created automatically',
    detail: 'In 14 days, for a private healthcare provider’s front desk.',
  },
  {
    id: 'calls',
    pain: 'We run high call volume and can’t see what goes wrong',
    build: 'Every call labelled, with dashboards that show what to fix first.',
    book: 'custom-6500',
    proof: 'Supervisor dashboards from 36 s to 2.8 s',
    detail: 'On 8.7M call rows, in a live AI calling operation.',
  },
  {
    id: 'crm',
    pain: 'Our CRM is slow, outdated or nobody owns it',
    build: 'Your SuiteCRM or Mautic kept fast, upgraded and improved every month.',
    book: 'crm-retainer',
    proof: 'A 54.9M-row call table kept fast',
    detail: '183 GB, live, in the SuiteCRM 8.8 system I lead.',
  },
  {
    id: 'prototype',
    pain: 'I have an idea or an AI prototype that isn’t live',
    build: 'The full product, tested on your real data and deployed.',
    book: 'custom-6500',
    proof: 'A signage SaaS rebuilt in 15 days',
    detail: 'With 5,000+ automated tests, and live in production.',
  },
]

const picked = ref(options[0].id)
const choice = computed(() => options.find((o) => o.id === picked.value) ?? options[0])
const pack = computed(() => props.packages.find((p) => p.book === choice.value.book) ?? props.packages[0])
const bookHref = computed(
  () =>
    `${props.bookingUrl}?utm_source=portfolio&utm_medium=finder&utm_campaign=${choice.value.id}&utm_content=${pack.value.book}`,
)

// ContactForm reads this and starts the brief with the visitor's own choice.
const briefSeed = useState('brief-seed', () => '')
const seedBrief = () => {
  briefSeed.value = `${choice.value.pain}.\n\nTools we use today: \nWhat should happen instead: `
}
</script>

<template>
  <div class="grid border border-primary lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
    <fieldset class="lg:grid lg:auto-rows-fr border-b border-primary lg:border-b-0 lg:border-r">
      <legend class="sr-only">What is slowing you down?</legend>
      <label
        v-for="(o, i) in options"
        :key="o.id"
        class="flex min-h-[4rem] cursor-pointer items-center gap-4 px-5 py-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-4 has-[:focus-visible]:outline-info sm:px-7 lg:min-h-[5.25rem]"
        :class="[i > 0 ? 'border-t border-primary/20' : '', picked === o.id ? 'bg-primary text-secondary' : 'hover:bg-well']"
      >
        <input v-model="picked" type="radio" name="start" :value="o.id" class="sr-only" />
        <span
          class="h-3.5 w-3.5 shrink-0 border border-current"
          :class="picked === o.id ? 'bg-hot' : ''"
          aria-hidden="true"
        ></span>
        <span class="wd-88 text-[1.0625rem] font-bold leading-6 sm:text-lg">{{ o.pain }}</span>
      </label>
    </fieldset>

    <div class="flex flex-col bg-raised p-6 sm:p-9" aria-live="polite">
      <p class="text-[0.9375rem] text-primary/70">Start with</p>
      <h3 class="wd-75 mt-1 text-[2rem] font-extrabold leading-[1.05] tracking-tight">{{ pack.name }}</h3>
      <p class="mt-3 max-w-lg text-lg leading-7 text-primary/80 lg:min-h-[3.5rem]">{{ choice.build }}</p>

      <dl class="mt-6 grid grid-cols-2 border-y border-primary/20">
        <div class="py-5 pr-4">
          <dt class="text-sm text-primary/70">From</dt>
          <dd class="display tabular mt-2 text-[clamp(2.75rem,5vw,4rem)]">
            {{ pack.price }}<span v-if="pack.per" class="text-[0.45em]">{{ pack.per }}</span>
          </dd>
        </div>
        <div class="border-l border-primary/20 py-5 pl-5">
          <dt class="text-sm text-primary/70">Time</dt>
          <dd class="wd-75 mt-2 text-2xl font-extrabold leading-tight first-letter:uppercase">{{ pack.duration }}</dd>
        </div>
      </dl>

      <div class="mt-6 lg:min-h-[5.5rem]">
        <p class="text-sm text-primary/70">Closest thing I have built</p>
        <p class="wd-88 mt-1.5 text-xl font-bold leading-7">{{ choice.proof }}</p>
        <p class="mt-1 text-[0.9375rem] leading-6 text-primary/75">{{ choice.detail }}</p>
      </div>

      <div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
        <a :href="bookHref" target="_blank" rel="noreferrer" class="btn btn-hot">Book a 30-minute call</a>
        <a href="#Brief" class="link-arrow" @click="seedBrief">
          Write it down instead
          <Icon name="ph:arrow-down" size="16" />
        </a>
      </div>
    </div>
  </div>
</template>
