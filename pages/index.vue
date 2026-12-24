<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, resolveComponent } from "vue";
import { useJsonLd } from "~/composeables/useJsonLd";
import { useMetaTags } from "~/composeables/useMetaTags";

useMetaTags();
useJsonLd();

// Resolve NuxtLink to a real component so <component :is> renders a crawlable
// <a href> during prerender. Passing the string "NuxtLink" does not resolve at
// SSR time and leaks a literal <NuxtLink> element with no href.
const NuxtLinkComp = resolveComponent("NuxtLink");

const showFloatBtnFlg = ref(false);

// The track record as a key-specifications table. Every value and note here
// restates the owner's copy (the site, or his December 2026 outreach deck);
// do not add new claims.
const specs = [
  { param: "Client rating", value: "5.0", unit: "/ 5.0", cond: "Average across 36 client reviews. Clients in 10 countries" },
  { param: "Time to a working demo", value: "14", unit: "days", cond: "Running on your real data, not a mock-up" },
  { param: "Unintended writes", value: "0", unit: "", cond: "Live WhatsApp-to-CRM system, in production" },
  { param: "Shipping software", value: "5+", unit: "years", cond: "" },
  { param: "Pricing model", value: "Fixed", unit: "", cond: "One written quote before work starts. Never hourly" },
];

// Every line below restates something the owner said or the site already
// claims. Sources: consulting + SuiteCRM/Mautic SMS campaigns, WooCommerce
// plugins and native Android are the owner's own words (2026-09-21); approval
// gates, safety auditing and cost ceilings are from his resume; the Store
// add-ons were built at Esper Solutions and are published under that name.
// Odoo modules were added at his request (2026-10-06); he builds on Odoo 19.
// Call operations were added from his outreach deck (2026-12-01).
const services = [
  {
    kind: "Build",
    title: "Call tracking, analytics & voice AI",
    summary:
      "Software for live calling operations: pay-per-call tracking with postbacks and buyer health, AI that labels every call and shows what to fix, and the CRM that runs a floor of AI voice agents.",
    proof: "More than 2 million calls a day run through a CRM I lead.",
    stack: "SuiteCRM, FreeSWITCH, ViciDial, Telnyx, FastAPI, Vue",
  },
  {
    kind: "Build",
    title: "AI engineering",
    to: "/services/ai-development/",
    summary:
      "Assistants, RAG pipelines, and agent workflows that run behind real guardrails: approval gates, dry-run writes, and cost ceilings.",
    proof: "Latest build: WhatsApp leads into a live CRM with 0 unintended writes.",
    stack: "LangChain, FastAPI, OpenAI, Claude",
  },
  {
    kind: "Harden",
    title: "AI prototypes made production-ready",
    summary:
      "A demo that works on a laptop is not a system. I add what is missing: testing against your real data, an approval gate before any live write, safety auditing, and per-run cost ceilings.",
    stack: "Python, FastAPI, LangChain, PostgreSQL",
  },
  {
    kind: "Advise",
    title: "Open-source stack consulting",
    summary:
      "Which tool should run this part of your business? I help you choose the open-source stack, then set it up and extend it.",
    proof: "Example: SuiteCRM with Mautic for a client's SMS campaigns.",
    stack: "SuiteCRM, Mautic, WooCommerce",
  },
  {
    kind: "Build",
    title: "Plugins & custom development",
    summary:
      "WooCommerce plugins, SuiteCRM add-ons, Odoo modules, and other custom extensions for when the off-the-shelf tool stops short.",
    proof: "Two add-ons I built at Esper Solutions are live on the SuiteCRM Store.",
    stack: "WooCommerce, SuiteCRM, Odoo, PHP, Python",
  },
  {
    kind: "Build",
    title: "Apps, backends & automation",
    summary:
      "Vue and Nuxt frontends, hybrid and native Android apps, desktop apps, and the APIs, integrations, and internal tools behind them. Built end to end without a handoff chain.",
    stack: "Vue, Nuxt, React, Quasar, Laravel, Python, Node, Android (Java)",
  },
];

const buildSteps = [
  {
    badge: "Day 0",
    swatch: "bg-primary",
    title: "Book a 30-minute call",
    text: "Bring the manual process that eats your time, or the idea with no build yet. You leave with a plain-language plan for what to automate or build first.",
  },
  {
    badge: "Days 1-2",
    swatch: "bg-primary/40",
    title: "Fixed scope, fixed price",
    text: "You get a written scope with one price and one deadline. No hourly billing, and nothing starts until you approve it.",
  },
  {
    badge: "Days 3-14",
    swatch: "hazard",
    title: "Build behind a dry-run gate",
    text: "I build against your real data with live writes disabled until you approve them. You watch the system work before it can touch anything that matters.",
  },
  {
    badge: "Go-live",
    swatch: "bg-go",
    title: "Deploy, train, hand over",
    text: "Your team gets a walkthrough, documentation, and a handover video. I stay reachable after launch so nobody is left guessing.",
  },
];

// The first rows restate the owner's outreach deck (December 2026), which takes
// its figures from each system's own logs, exports and tests. Employer and team
// work says so, client names stay out, and the signage client must not be
// identifiable (no name, domain or market).
const caseStudies = [
  {
    result: "2M+ calls a day, up to 200K an hour",
    title: "A CRM that runs a live AI calling floor",
    short: "SuiteCRM 8.8 rebuilt as the control panel for a live AI calling operation. I am the lead developer.",
    text: "Lead developer since June 2025, at my employer, for a confidential client: SuiteCRM 8.8 rebuilt as the control panel for a live AI calling operation, with 13 custom modules for agents, voices, scripts, campaigns, servers and calls. It keeps a 54.9M-row (183 GB) live call table fast.",
    href: "/projects/",
  },
  // Restates the "Real-time AI voice-agent platform" card in data/projects.ts
  // (the owner's own copy); he chose to show the stack here on 2026-10-15. On
  // 2026-12-01 he agreed to replace the undated "Thousands of live calls, no
  // human agent" with the deck's seat count. That count is a snapshot from the
  // operation's own sheet at the start of 2026, so keep the date with it. He
  // then left the wording to me: the deck says voices are generated through
  // ElevenLabs and Fish Audio, so the row must not imply the whole speech stack
  // (or all 1,320 seats) runs on self-hosted GPUs.
  {
    result: "1,320 AI voice-agent seats, start of 2026",
    title: "AI voice agents at call-center scale",
    short: "Voice bots that hold live phone calls, spot voicemail and transfer to a person.",
    text: "Voice bots on FreeSWITCH that handle live phone calls in real time: transcription, voicemail detection, dynamic call flows and live transfers. Whisper and Qwen (vLLM) run on self-hosted GPU servers, with voices from F5-TTS, ElevenLabs and Fish Audio. At the start of 2026 the operation ran 1,320 AI voice-agent seats on 69 servers for 15 clients.",
    href: "/projects/",
  },
  {
    result: "36 s → 2.8 s supervisor dashboards",
    title: "AI call analytics that drive fixes",
    short: "AI labels every call, supervisors see what to fix, and 831,510 trap numbers found so far are blocked before redial.",
    text: "On the same operation, the AI labels every call: intent, voicemail, dead air, hang-up, trap line. On one day 19.8% of 1.47M calls hit trap lines (5% to 38% by campaign, and 1.1% on another day), and the 831,510 trap numbers found in call data so far are now blocked before they are dialled again. Supervisor dashboards went from 36 s to 2.8 s on 8.7M call rows, and grouping 100 flagged agents into 36 checks cut QA listening by 64%.",
    href: "/projects/",
  },
  {
    result: "18 alert rules before payouts go wrong",
    title: "Call tracking for pay-per-call",
    short: "My part of a platform built by a team of six: postbacks, tracking numbers, live revenue and alerts.",
    text: "Teleflows is a Ringba-style pay-per-call platform built by a team of six at my company. My part: conversion postbacks with rate limits, no duplicates and a receipt for each sale; Telnyx tracking numbers assigned to publishers and campaigns and synced to the router; live revenue per campaign with a health status for every buyer; and 18 alert rules on routing and revenue.",
    href: "https://teleflows.io/",
  },
  {
    result: "57% → 86% usable AI drafts in 3 weeks",
    title: "A front desk where AI drafts every reply",
    short: "For a private healthcare provider, built and run by me alone. AI drafts, staff approve and send.",
    text: "For a private healthcare provider, built and run by me alone: an agent reads the chat, the client's bookings and payments and the clinic's facts, drafts each reply in the CRM for staff to send, and hands risky messages to a person at once. About half of front-desk replies are now the AI draft, at about $0.04 per email draft. Every chat, email, form and call becomes a CRM deal (244 of 285 were created automatically in 14 days, and the WhatsApp-to-CRM engine has made 0 unintended writes), and bookings are matched to Stripe payments and invoiced in Xero: 100+ invoices in the first month.",
    href: "/projects/",
  },
  {
    result: "Rebuilt in 15 days, 5,000+ tests",
    title: "An AI-first signage SaaS, rebuilt and live",
    short: "For a confidential client: one platform for every customer plus a new Android player, live in production.",
    text: "For a confidential client: one multi-tenant platform for every customer plus a new Android player, 191 commits in 15 days, all mine, built with AI coding agents. Its AI writes screen content, then checks it at every screen size, down to 2018 LG TVs, before it can play. Four screen types run from one backend, and new content reaches a screen 2.9 s after it is published, with a screenshot back.",
    href: "/projects/",
  },
  {
    result: "Reproducible in 1 command",
    title: "Enterprise SuiteCRM migration with a modern UI",
    short: "A brittle deployment moved to versioned Docker Compose, with SSO and six languages.",
    text: "Moved a brittle deployment onto versioned Docker Compose with SSO, calendar sync, and 6-language localization. Operations now run with a single command.",
    href: "/blogs/suitecrm-migration-european-textile-company/",
  },
  {
    result: "Quote to invoice, zero re-entry",
    title: "Sales workflow automation for a US client",
    short: "The sales team stopped re-typing the same data three times. The client review came back 5.0.",
    text: "Automated the quote, order, and invoice pipeline so the sales team stopped re-typing the same data three times. The client review came back 5.0.",
    href: "/blogs/suitecrm-quote-order-invoice-detection/",
  },
];

// The three builds with a before and after worth drawing. The rest stay rows.
const featuredTitles = [
  "A front desk where AI drafts every reply",
  "AI call analytics that drive fixes",
  "An AI-first signage SaaS, rebuilt and live",
];
const [frontDesk, analytics, signage] = featuredTitles.map((t) => caseStudies.find((c) => c.title === t)!);
const otherWork = caseStudies.filter((c) => !featuredTitles.includes(c.title));

const packages = [
  {
    name: "Automation Sprint",
    book: "sprint-1900",
    price: "$1,900",
    tagline: "One painful workflow, automated end to end.",
    duration: "2 weeks",
    features: [
      "Workflow audit and mapping session",
      "One automation built and integrated (CRM, email, WhatsApp, sheets)",
      "Dry-run safety gate before any live writes",
      "Docs plus a handover video",
      "30 days of post-launch support",
    ],
  },
  {
    name: "Custom Build",
    book: "custom-6500",
    price: "$6,500",
    tagline: "A full product or AI system, owned end to end by one engineer.",
    duration: "4-8 weeks",
    features: [
      "Web, mobile, or desktop app, or an applied AI workflow",
      "Design, build, and deploy with no team to coordinate",
      "AI guardrails: human approval, fail-closed writes",
      "Integrations with your existing stack",
      "60 days of post-launch support",
    ],
  },
  {
    name: "CRM Ownership",
    book: "crm-retainer",
    price: "$950",
    per: "/mo",
    tagline: "Your SuiteCRM or Mautic, kept fast, integrated, and improving.",
    duration: "monthly, cancel anytime",
    features: [
      "Small fixes and tweaks handled continuously",
      "One automation improvement shipped every month",
      "Upgrades, monitoring, and backups covered",
      "Priority response when something breaks",
      "No lock-in. The documentation stays yours",
    ],
  },
];

const products = [
  {
    title: "AI Dashlet Generator",
    label: "SuiteCRM add-on",
    url: "https://store.suitecrm.com/addons/ai-dashlet-generator",
    video: "/img/products/ai-dashlet-generator.mp4",
    poster: "/img/products/ai-dashlet-generator-poster.jpg",
    width: 1080,
    height: 512,
    portrait: false,
    alt: "AI Dashlet Generator demo: a text prompt turning into a SuiteCRM dashboard widget",
    summary:
      "Type a prompt, get a SuiteCRM dashboard widget. It replaces manual report configuration with one sentence.",
  },
  {
    title: "Business Card Reader",
    label: "SuiteCRM add-on",
    url: "https://store.suitecrm.com/addons/business-card-reader",
    video: "/img/products/business-card-reader.mp4",
    poster: "/img/products/business-card-reader-poster.jpg",
    width: 400,
    height: 880,
    portrait: true,
    alt: "Business Card Reader demo: scanning a business card and creating a SuiteCRM contact",
    summary:
      "Scans a business card, creates the contact, and queues the follow-up. OCR and QR scanning built for event season.",
  },
];

// Two written references from former/current employers (quoted verbatim from
// the signed letters, dated as stated) and one client review, quoted from the
// public review itself. Do not edit the quotes; the letters and the review are
// the source of truth and referees may be contacted.
const testimonials = [
  {
    client: "Motoki Aoki",
    detail: "CEO, Motocle Inc., Fukuoka, Japan",
    source: "Written reference, June 2023. Full-stack developer at Motocle, 2021 to 2023.",
    quote:
      "His approach to work was characterized by a strong sense of self-management, quick comprehension of requirements, and a work ethic that often reduced the need for extensive communication.",
  },
  {
    client: "Abdul Moeed Khalid",
    detail: "CEO, EsperTech Solutions",
    source: "Written reference. Full Stack Engineer at EsperTech since 2024.",
    quote:
      "His innovative thinking and problem-solving capabilities were instrumental in overcoming technical challenges and achieving project milestones.",
  },
  {
    client: "michaelh622",
    detail: "Client, Germany. CRM & automation",
    source: "One of 36 client reviews, 5.0 average.",
    quote:
      "My request was not so easy to solve and I really could feel that Shahab wanted to bring his best - which he did. […] If you want to have a true coding star that will fight for your result - here you are.",
  },
];

const linkedInUrl = "https://www.linkedin.com/in/shahabgohardev/";

const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shahabgohardev/",
    icon: "ph:linkedin-logo",
  },
  {
    label: "Email",
    href: "mailto:shahab.developer.work@gmail.com?subject=Project%20Inquiry",
    icon: "ph:envelope-simple",
  },
];

const calBookingUrl = "https://cal.com/shahabgohar/build-discussion";

const faqs = [
  {
    q: "We already have a CRM and tools. Do we have to switch?",
    a: "No. I build on top of what you already run. Most projects are integrations and automations around your existing CRM, inbox, WhatsApp, and spreadsheets, not replacements. If your stack genuinely blocks you, I'll say so on the call and tell you the cheapest way out.",
  },
  {
    q: "What happens in the first 14 days?",
    a: "Within 2 days of the call you get a written scope with one price and one deadline, and nothing starts until you approve it. Then I build on your real data, with live writes switched off until you say yes. By day 14 you see a working demo running against your real workflow, not slides.",
  },
  {
    q: "How much of my team's time will this take?",
    a: "About two hours total for a sprint: the 30-minute call, a short follow-up for access and questions, and a demo review. I handle the build, integration, testing, and documentation.",
  },
  {
    q: "Is AI safe to run against our live business data?",
    a: "Only if it's engineered that way, which is the point. My AI builds run behind dry-run gates and fail-closed writes, with human approval where the risk calls for it. One production system I built processed live WhatsApp leads into a CRM with zero unintended writes.",
  },
  {
    q: "What does it cost?",
    a: "Automation sprints start at $1,900, full custom builds at $6,500, and CRM ownership retainers at $950 a month. Every project gets a fixed written quote before work starts. No hourly billing, no surprise invoices.",
  },
];

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    },
  ],
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// The back-to-top button shows between the hero and the closing CTA (where it
// would otherwise sit on top of the footer wordmark). An IntersectionObserver
// does this without a scroll listener or a library.
const hero = ref<HTMLElement | null>(null);
const closing = ref<HTMLElement | null>(null);
let heroObserver: IntersectionObserver | null = null;

onMounted(() => {
  if (localStorage.getItem("shahab-analytics-consent") === "granted") {
    const { gtag } = useGtag();
    gtag("event", "screen_view", {
      app_name: "Shahab Portfolio",
      screen_name: "Home",
    });
  }

  const visible = new Map<Element, boolean>();
  heroObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) visible.set(entry.target, entry.isIntersecting);
    showFloatBtnFlg.value = ![...visible.values()].some(Boolean);
  });
  // The footer is rendered by app.vue, outside this page's template.
  for (const el of [hero.value, closing.value, document.querySelector("footer")]) {
    if (el) {
      visible.set(el, el === hero.value);
      heroObserver.observe(el);
    }
  }
});

onBeforeUnmount(() => heroObserver?.disconnect());
</script>

<template>
  <div class="min-h-[100dvh] bg-secondary font-inter text-primary">

    <button
      v-if="showFloatBtnFlg"
      class="fixed bottom-5 right-5 z-50 hidden h-11 w-11 place-items-center border border-primary bg-secondary text-primary shadow-[4px_4px_0_rgb(var(--c-ink))] transition-colors hover:bg-hot hover:text-[rgb(var(--c-on-hot))] sm:grid"
      aria-label="Scroll to top"
      @click="scrollToTop"
    >
      <Icon name="ph:arrow-up" size="20" />
    </button>

    <main>
      <!-- HERO : poster headline + every service drawn as its own number -->
      <section ref="hero" class="border-b border-primary">
        <div class="mx-auto w-full max-w-page px-5 sm:px-8">
          <div class="flex items-center justify-between gap-4 border-b border-primary/15 py-3">
            <p class="label whitespace-nowrap">
              Shahab Gohar <span class="mx-1.5 text-info" aria-hidden="true">/</span> AI engineering
            </p>
            <p class="label hidden whitespace-nowrap text-primary/70 lg:block">
              Fixed price <span class="mx-1.5 text-info" aria-hidden="true">/</span> Fixed deadline
              <span class="mx-1.5 text-info" aria-hidden="true">/</span> Fail-closed by design
            </p>
          </div>

          <h1 class="display hero-title pt-7 sm:pt-10">
            <!-- The trailing space matters: the lines are display:block spans, so
                 without it the heading's text reads "softwareyour". -->
            <span class="block">I build the <br class="sm:hidden" />software{{ " " }}</span>
            <span class="block">your <br class="sm:hidden" />operations <br class="sm:hidden" />run on.</span>
          </h1>

          <div
            class="grid grid-cols-1 gap-12 pb-14 pt-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-14 lg:pb-20 lg:pt-12"
          >
            <div>
              <!-- A real person, stated plainly: Western buyers look you up before replying. -->
              <div class="flex items-center gap-4">
                <picture>
                  <source srcset="/img/shahab-gohar-160.webp" type="image/webp" />
                  <img
                    src="/img/shahab-gohar-160.jpg"
                    width="80"
                    height="80"
                    alt="Shahab Gohar"
                    decoding="async"
                    class="h-20 w-20 border border-primary object-cover"
                  />
                </picture>
                <div>
                  <p class="wd-88 text-lg font-bold leading-6">Shahab Gohar</p>
                  <p class="mono mt-1 text-primary/70">AI engineer, 5+ years. Based in Pakistan (UTC+5).</p>
                  <a
                    :href="linkedInUrl"
                    target="_blank"
                    rel="noreferrer"
                    class="mono mt-1.5 inline-flex items-center gap-1.5 text-info underline decoration-info/40 underline-offset-4 hover:decoration-info"
                  >
                    <Icon name="ph:linkedin-logo" size="14" />
                    LinkedIn profile
                  </a>
                </div>
              </div>
              <p class="mt-6 max-w-md text-xl leading-8 text-primary/80">
                CRM automation, call tracking, AI call analytics and AI agents,
                at a fixed price, with a working demo on your own data by day 14.
              </p>
              <div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
                <a :href="calBookingUrl" target="_blank" rel="noreferrer" class="btn btn-hot">
                  Book a 30-minute call
                </a>
                <a href="#Start" class="link-arrow">
                  Find your starting point
                  <Icon name="ph:arrow-down" size="16" />
                </a>
              </div>
              <p class="mono mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 text-primary/70">
                <span class="flex gap-0.5 text-info" aria-hidden="true">
                  <Icon v-for="n in 5" :key="n" name="ph:star-fill" size="14" />
                </span>
                5.0 from 36 client reviews
              </p>
              <p class="mono mt-3 text-primary/70">
                Live overlap every weekday: US Eastern mornings, UK and EU afternoons.
              </p>

              <div class="mt-10 hidden border border-primary/25 lg:block">
                <div class="hazard h-1.5" aria-hidden="true"></div>
                <div class="p-5">
                  <p class="label text-primary/80">How I work</p>
                  <ul class="mt-3 grid gap-2 text-[0.9375rem] leading-[1.6] text-primary/80">
                    <li><strong class="font-semibold text-primary">Fixed price.</strong> One written quote, never hourly.</li>
                    <li><strong class="font-semibold text-primary">Demo by day 14.</strong> Running on your real data, not a mock-up.</li>
                    <li><strong class="font-semibold text-primary">Safe by design.</strong> Staging first, and your approval before any live write.</li>
                    <li><strong class="font-semibold text-primary">Yours to keep.</strong> Code, docs and access stay with you.</li>
                  </ul>
                </div>
              </div>
            </div>

            <ServiceSwarm />
          </div>
        </div>
      </section>

      <!-- SCALE : the daily call volume, one dot per call -->
      <CallStream />

      <!-- TRY : the approval gate, hands on -->
      <section id="Try" class="border-b border-primary py-16 lg:py-20">
        <div class="mx-auto grid w-full max-w-page gap-x-14 gap-y-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
          <div class="lg:sticky lg:top-28">
            <h2 class="display text-balance text-[clamp(2.6rem,5vw,4.5rem)]">You approve. Then it saves.</h2>
            <p class="mt-6 max-w-md text-lg leading-8 text-primary/75">
              Try it. This is a simulation with sample data. In real builds, nothing
              is saved until you approve it.
            </p>
          </div>
          <DryRunDemo />
        </div>
      </section>

      <!-- START : pick the problem, get a package, a price and the closest build -->
      <section id="Start" class="border-b border-primary py-16 lg:py-20">
        <div class="mx-auto w-full max-w-page px-5 sm:px-8">
          <SectionHead kicker="Start" title="What is slowing you down?">
            <p>
              Pick the closest one. You get a starting point, a starting price
              and the most similar thing I have built.
            </p>
          </SectionHead>
          <StartFinder class="mt-12" :packages="packages" :booking-url="calBookingUrl" />
          <p class="mt-5 max-w-2xl text-[0.9375rem] leading-6 text-primary/70">
            Exact quote after the first call. If a build won't pay for itself,
            I'll tell you not to do it.
          </p>
        </div>
      </section>

      <!-- SPECS : the track record as a datasheet table -->
      <section aria-labelledby="specs-title" class="border-b border-primary">
        <div class="mx-auto grid w-full max-w-page gap-x-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
          <div class="pt-10 lg:py-12">
            <h2 id="specs-title" class="label text-primary/70">Key specifications</h2>
            <p class="mt-3 hidden max-w-[22ch] text-sm leading-6 text-primary/70 lg:block">
              What each number refers to.
            </p>
          </div>
          <dl class="pb-4 pt-5 lg:py-7">
            <div
              v-for="(spec, i) in specs"
              :key="spec.param"
              class="spec-row grid items-baseline gap-x-6 py-4 lg:py-[1.125rem]"
              :class="i > 0 ? 'border-t border-primary/15' : ''"
            >
              <dt class="spec-param wd-88 text-lg font-bold leading-6">{{ spec.param }}</dt>
              <dd v-if="spec.cond" class="spec-cond text-[0.9375rem] leading-6 text-primary/70">{{ spec.cond }}</dd>
              <dd class="spec-value flex items-baseline justify-end gap-2 whitespace-nowrap text-right">
                <span class="display tabular text-[clamp(2.5rem,4.6vw,3.75rem)] leading-[0.8]">{{ spec.value }}</span>
                <span v-if="spec.unit" class="mono text-primary/70">{{ spec.unit }}</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- WORK : three builds drawn, the rest as rows with the detail folded -->
      <section id="Work" class="border-b border-primary py-16 lg:py-20">
        <div class="mx-auto w-full max-w-page px-5 sm:px-8">
          <SectionHead kicker="Work" title="Recent builds, measured by what they changed." />

          <div class="mt-14 grid gap-px border border-primary bg-primary lg:grid-cols-2">
            <article class="grid gap-x-12 gap-y-8 bg-secondary p-6 sm:p-10 lg:col-span-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
              <div>
                <h3 class="wd-75 text-[clamp(1.9rem,3.4vw,2.75rem)] font-extrabold leading-[1.03] tracking-tight">{{ frontDesk.title }}</h3>
                <p class="mt-4 text-lg leading-7 text-primary/80">{{ frontDesk.short }}</p>
                <details class="more mt-5">
                  <summary>The full story</summary>
                  <p class="mt-3 leading-7 text-primary/75">{{ frontDesk.text }}</p>
                </details>
              </div>
              <figure>
                <div class="grid grid-cols-2 gap-6 sm:gap-10">
                  <div v-for="w in [{ n: 57, when: 'At the start' }, { n: 86, when: 'After 3 weeks' }]" :key="w.n">
                    <p class="display tabular text-[clamp(3.25rem,7vw,5.5rem)]">{{ w.n }}%</p>
                    <p class="mt-2 text-[0.9375rem] text-primary/75">{{ w.when }}</p>
                    <div class="mt-4 grid grid-cols-10 gap-[3px]" aria-hidden="true">
                      <span v-for="c in 100" :key="c" class="aspect-square" :class="c <= w.n ? 'bg-hot' : 'bg-primary/15'"></span>
                    </div>
                  </div>
                </div>
                <figcaption class="mt-4 text-[0.9375rem] leading-6 text-primary/75">AI drafts usable as written, out of every 100.</figcaption>
              </figure>
            </article>

            <article class="flex flex-col bg-secondary p-6 sm:p-10">
              <h3 class="wd-75 text-[clamp(1.75rem,2.7vw,2.25rem)] font-extrabold leading-[1.05] tracking-tight">{{ analytics.title }}</h3>
              <p class="mt-4 leading-7 text-primary/80">{{ analytics.short }}</p>
              <figure class="mt-8">
                <figcaption class="text-[0.9375rem] leading-6 text-primary/75">Supervisor dashboard load time, on 8.7M call rows</figcaption>
                <dl class="mt-4 grid gap-4">
                  <div v-for="b in [{ k: 'Before', v: '36 s', w: 100, c: 'bg-primary/30' }, { k: 'After', v: '2.8 s', w: 7.78, c: 'bg-hot' }]" :key="b.k">
                    <div class="flex items-baseline justify-between gap-4">
                      <dt class="text-[0.9375rem]">{{ b.k }}</dt>
                      <dd class="display tabular text-4xl !normal-case">{{ b.v }}</dd>
                    </div>
                    <div class="mt-1.5 h-5" :class="b.c" :style="{ width: `${b.w}%` }" aria-hidden="true"></div>
                  </div>
                </dl>
              </figure>
              <details class="more mt-7">
                <summary>The full story</summary>
                <p class="mt-3 leading-7 text-primary/75">{{ analytics.text }}</p>
              </details>
            </article>

            <article class="flex flex-col bg-secondary p-6 sm:p-10">
              <h3 class="wd-75 text-[clamp(1.75rem,2.7vw,2.25rem)] font-extrabold leading-[1.05] tracking-tight">{{ signage.title }}</h3>
              <p class="mt-4 leading-7 text-primary/80">{{ signage.short }}</p>
              <figure class="mt-8">
                <div class="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[3px]" aria-hidden="true">
                  <span v-for="d in 15" :key="d" class="h-12 bg-hot"></span>
                </div>
                <figcaption class="mt-2 text-[0.9375rem] leading-6 text-primary/75">Rebuilt in 15 days</figcaption>
                <dl class="mt-6 grid grid-cols-3 gap-4 border-t border-primary/20 pt-5">
                  <div v-for="n in [{ v: '191', k: 'commits, all mine' }, { v: '5,000+', k: 'automated tests' }, { v: '2.9 s', k: 'from publish to screen' }]" :key="n.k" class="flex flex-col-reverse justify-end">
                    <dt class="mt-1.5 text-sm leading-5 text-primary/75">{{ n.k }}</dt>
                    <dd class="display tabular text-[clamp(1.9rem,3.6vw,2.75rem)] !normal-case">{{ n.v }}</dd>
                  </div>
                </dl>
              </figure>
              <details class="more mt-7">
                <summary>The full story</summary>
                <p class="mt-3 leading-7 text-primary/75">{{ signage.text }}</p>
              </details>
            </article>
          </div>

          <ul class="mt-12 border-t border-primary">
            <li
              v-for="item in otherWork"
              :key="item.title"
              class="grid gap-x-10 gap-y-3 border-b border-primary/20 py-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
            >
              <p class="display text-[1.65rem] leading-[0.95] text-info lg:max-w-[17ch]">{{ item.result }}</p>
              <div>
                <h3 class="wd-75 text-[1.6rem] font-extrabold leading-[1.08] tracking-tight">{{ item.title }}</h3>
                <p class="mt-2 max-w-2xl leading-7 text-primary/80">{{ item.short }}</p>
                <details class="more mt-3">
                  <summary>The full story</summary>
                  <p class="mt-3 max-w-2xl leading-7 text-primary/75">{{ item.text }}</p>
                  <component
                    :is="item.href.startsWith('http') ? 'a' : NuxtLinkComp"
                    v-if="item.href !== '/projects/'"
                    :href="item.href.startsWith('http') ? item.href : undefined"
                    :to="item.href.startsWith('http') ? undefined : item.href"
                    class="link-arrow mt-3"
                  >
                    {{ item.href.startsWith('http') ? 'Visit Teleflows' : 'Read the case study' }}
                    <Icon name="ph:arrow-right" size="16" />
                  </component>
                </details>
              </div>
            </li>
          </ul>

          <NuxtLink to="/projects/" class="link-arrow mt-10">
            View all projects
            <Icon name="ph:arrow-right" size="18" />
          </NuxtLink>
        </div>
      </section>

      <!-- SERVICES : compact grid -->
      <section id="Services" class="border-b border-primary py-16 lg:py-20">
        <div class="mx-auto w-full max-w-page px-5 sm:px-8">
          <SectionHead kicker="Services" title="One engineer. The whole build.">
            <p>
              AI, frontend, backend, and the glue between them, so you don't
              coordinate three people to ship one system.
            </p>
            <p class="mt-4">
              One vertical I know especially well is CRM:
              <NuxtLink to="/services/suitecrm-development/" class="font-semibold text-info underline decoration-info/40 underline-offset-4 transition hover:decoration-info">SuiteCRM development</NuxtLink>,
              <NuxtLink to="/services/mautic-suitecrm-integration/" class="font-semibold text-info underline decoration-info/40 underline-offset-4 transition hover:decoration-info">Mautic and SuiteCRM integration</NuxtLink>,
              and <NuxtLink to="/services/salesforce-to-suitecrm-migration/" class="font-semibold text-info underline decoration-info/40 underline-offset-4 transition hover:decoration-info">Salesforce-to-SuiteCRM migration</NuxtLink>.
              I also build
              <NuxtLink to="/services/odoo-development/" class="font-semibold text-info underline decoration-info/40 underline-offset-4 transition hover:decoration-info">custom Odoo modules and integrations</NuxtLink>.
            </p>
          </SectionHead>

          <ul class="mt-12 grid border-t border-primary md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
            <li v-for="service in services" :key="service.title" class="flex flex-col border-b border-primary/20 py-7">
              <h3 class="wd-75 text-[1.6rem] font-extrabold leading-[1.08] tracking-tight">
                <NuxtLink v-if="service.to" :to="service.to" class="underline decoration-hot decoration-2 underline-offset-4 hover:text-info">{{ service.title }}</NuxtLink>
                <template v-else>{{ service.title }}</template>
              </h3>
              <p class="mt-3 flex-1 leading-7 text-primary/75">{{ service.summary }}</p>
              <p class="mono mt-4 text-primary/70">{{ service.stack }}</p>
            </li>
          </ul>
        </div>
      </section>

      <!-- PROCESS : a 14-day ruler -->
      <section id="Process" class="border-b border-primary py-16 lg:py-20">
        <div class="mx-auto w-full max-w-page px-5 sm:px-8">
          <SectionHead kicker="Process" title="Two weeks from first call to working demo.">
            <p>
              A fixed process with a fixed price, built so you see it working
              before it touches your live systems.
            </p>
          </SectionHead>

          <div class="mt-14 hidden md:block" aria-hidden="true">
            <div class="flex h-4 border border-primary">
              <span class="bg-primary" style="flex: 1"></span>
              <span class="bg-primary/40" style="flex: 2"></span>
              <span class="hazard" style="flex: 12"></span>
            </div>
            <div class="mono tabular mt-2 grid grid-cols-[repeat(15,minmax(0,1fr))] text-primary/65">
              <span v-for="d in 15" :key="d" class="border-l border-primary/30 pl-1.5">{{ d - 1 }}</span>
            </div>
          </div>

          <ol class="mt-10 grid border-t border-primary md:mt-8 md:grid-cols-2 lg:grid-cols-4">
            <li
              v-for="(step, i) in buildSteps"
              :key="step.title"
              class="reveal border-b border-primary/20 py-8 md:px-7 md:first:pl-0 lg:border-b-0 lg:py-9"
              :class="[i > 0 ? 'lg:border-l lg:border-primary/20' : '', i % 2 === 1 ? 'md:border-l md:border-primary/20' : 'md:pl-0 lg:pl-7', i === 0 ? 'lg:!pl-0' : '']"
            >
              <p class="label flex items-center gap-3 text-primary/80">
                <span class="h-3 w-6 border border-primary" :class="step.swatch" aria-hidden="true"></span>
                {{ step.badge }}
              </p>
              <h3 class="wd-75 mt-5 text-[1.75rem] font-extrabold leading-[1.05] tracking-tight">{{ step.title }}</h3>
              <p class="mt-4 leading-7 text-primary/75">{{ step.text }}</p>
            </li>
          </ol>
        </div>
      </section>

      <!-- PRICING : one ruled table + the math -->
      <section id="Pricing" class="border-b border-primary py-16 lg:py-20">
        <div class="mx-auto w-full max-w-page px-5 sm:px-8">
          <SectionHead kicker="Pricing" title="Three ways to work with me. All fixed price.">
            <p>
              You know the price and the deadline before anything starts. Exact
              quote after the first call, never hourly. If a build won't pay for
              itself, I'll tell you not to do it.
            </p>
          </SectionHead>

          <div class="mt-14 grid border border-primary lg:grid-cols-3">
            <article
              v-for="(pkg, i) in packages"
              :key="pkg.name"
              class="reveal relative flex flex-col p-7 sm:p-9"
              :class="i > 0 ? 'border-t border-primary lg:border-l lg:border-t-0' : ''"
            >
              <h3 class="label pt-1.5 text-primary/75">{{ pkg.name }}</h3>
              <p class="mt-7 flex items-baseline gap-2">
                <span class="label text-primary/65">from</span>
                <span class="display tabular text-[clamp(3.5rem,6vw,4.75rem)]">{{ pkg.price }}</span>
                <span v-if="pkg.per" class="wd-75 text-2xl font-bold">{{ pkg.per }}</span>
              </p>
              <p class="mono mt-3 uppercase text-primary/70">
                {{ pkg.duration }}
              </p>
              <p class="mt-6 min-h-[3.5rem] text-lg leading-7">{{ pkg.tagline }}</p>
              <ul class="mt-6 grid gap-3 border-t border-primary/20 pt-6">
                <li
                  v-for="feature in pkg.features"
                  :key="feature"
                  class="flex items-start gap-3 text-[0.9375rem] leading-6 text-primary/80"
                >
                  <Icon name="ph:check" class="mt-1 text-info" size="15" />
                  {{ feature }}
                </li>
              </ul>
              <div class="flex-1 pt-9" aria-hidden="true"></div>
              <a
                :href="`${calBookingUrl}?utm_source=portfolio&utm_medium=pricing&utm_campaign=book_a_call&utm_content=${pkg.book}`"
                target="_blank"
                rel="noreferrer"
                class="btn btn-line w-full"
              >
                Book a call
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- PRODUCTS : real footage, loaded on approach -->
      <section id="Products" class="border-b border-primary py-16 lg:py-20">
        <div class="mx-auto w-full max-w-page px-5 sm:px-8">
          <SectionHead kicker="Products" title="Add-ons I built, live on the SuiteCRM Store.">
            <p>
              I built these at Esper Solutions. They are published on the official
              SuiteCRM Store under that name.
            </p>
          </SectionHead>

          <div class="mt-14 grid gap-px border border-primary bg-primary lg:grid-cols-[1.75fr_1fr]">
            <article
              v-for="product in products"
              :key="product.title"
              class="reveal flex flex-col bg-secondary"
            >
              <div
                class="flex flex-1 items-center justify-center border-b border-primary bg-well"
                :class="product.portrait ? 'px-6 py-7' : 'p-4 sm:p-7'"
              >
                <DemoVideo
                  :src="product.video"
                  :poster="product.poster"
                  :width="product.width"
                  :height="product.height"
                  :label="product.alt"
                  class="border border-primary"
                  :class="product.portrait ? 'h-[23rem]' : 'w-full'"
                />
              </div>
              <div class="p-7 sm:p-9">
                <p class="label text-primary/70">{{ product.label }}</p>
                <h3 class="wd-75 mt-3 text-[2rem] font-extrabold leading-[1.05] tracking-tight">{{ product.title }}</h3>
                <p class="mt-4 max-w-md leading-7 text-primary/75">{{ product.summary }}</p>
                <a :href="product.url" target="_blank" rel="noreferrer" class="link-arrow mt-6">
                  View on the Store
                  <Icon name="ph:arrow-up-right" size="16" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- PROOF : one loud quote, two quiet ones -->
      <section id="Proof" class="border-b border-primary py-16 lg:py-20">
        <div class="mx-auto w-full max-w-page px-5 sm:px-8">
          <SectionHead kicker="Proof" title="What employers and clients say.">
            <p>Two written references from the companies I have worked for, and one of 36 client reviews with a 5.0 average.</p>
          </SectionHead>

          <div class="mt-14 grid gap-px border border-primary bg-primary lg:grid-cols-[1.5fr_1fr]">
            <figure class="reveal flex flex-col justify-between bg-secondary p-7 sm:p-11 lg:row-span-2">
              <blockquote
                class="wd-75 text-balance text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-tight"
              >
                <span class="display mb-2 block text-[5rem] leading-[0.6] text-hot" aria-hidden="true">&ldquo;</span>
                {{ testimonials[0].quote }}
              </blockquote>
              <figcaption class="mt-10 flex items-center gap-4">
                <span class="display grid h-12 w-12 place-items-center bg-primary text-xl text-secondary">
                  {{ testimonials[0].client.charAt(0) }}
                </span>
                <div>
                  <p class="font-semibold">{{ testimonials[0].client }}</p>
                  <p class="text-sm text-primary/80">{{ testimonials[0].detail }}</p>
                  <p class="mono mt-1 text-primary/70">{{ testimonials[0].source }}</p>
                </div>
              </figcaption>
            </figure>
            <figure
              v-for="review in testimonials.slice(1)"
              :key="review.client"
              class="reveal flex flex-col justify-between bg-secondary p-7 sm:p-9"
            >
              <blockquote class="text-lg leading-8 text-primary/85">&ldquo;{{ review.quote }}&rdquo;</blockquote>
              <figcaption class="mt-7 flex items-center gap-4">
                <span class="display grid h-10 w-10 place-items-center border border-primary text-lg">
                  {{ review.client.charAt(0) }}
                </span>
                <div>
                  <p class="font-semibold">{{ review.client }}</p>
                  <p class="text-sm text-primary/80">{{ review.detail }}</p>
                  <p class="mono mt-1 text-primary/70">{{ review.source }}</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- FAQ : every answer visible -->
      <section id="FAQ" class="border-b border-primary py-16 lg:py-20">
        <div class="mx-auto w-full max-w-page px-5 sm:px-8">
          <SectionHead kicker="FAQ" title="Common questions." />

          <dl class="mt-14 border-t border-primary">
            <div
              v-for="faq in faqs"
              :key="faq.q"
              class="reveal grid gap-x-10 gap-y-4 border-b border-primary/20 py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-10"
            >
              <dt class="wd-75 text-[1.6rem] font-extrabold leading-[1.1] tracking-tight">{{ faq.q }}</dt>
              <dd class="leading-7 text-primary/75">{{ faq.a }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- CTA : inverted poster block behind hazard tape -->
      <section id="Contact" ref="closing" class="bg-primary text-secondary">
        <div class="hazard h-3" aria-hidden="true"></div>
        <div class="mx-auto w-full max-w-page px-5 py-20 sm:px-8 lg:py-28">
          <p class="label text-secondary/70">Start here</p>
          <h2 class="display text-balance mt-7 max-w-[15ch] text-[clamp(3rem,9vw,8rem)]">
            Bring me the process that <span class="stamp">costs you the most.</span>
          </h2>
          <div class="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
            <div>
              <div class="flex items-start gap-6">
                <picture class="hidden shrink-0 sm:block">
                  <source srcset="/img/shahab-gohar-480.webp" type="image/webp" />
                  <img
                    src="/img/shahab-gohar-480.jpg"
                    width="160"
                    height="160"
                    alt="Shahab Gohar"
                    loading="lazy"
                    decoding="async"
                    class="h-32 w-32 border border-secondary/40 object-cover"
                  />
                </picture>
                <p class="max-w-xl text-xl leading-8 text-secondary/80">
                  Send a manual process that costs hours, a half-broken system, or
                  an idea with no build yet. You'll get a straight answer on what
                  to build first. I take on a small number of builds at a time.
                </p>
              </div>
              <div class="mt-8 flex flex-wrap items-center gap-4">
                <a :href="calBookingUrl" target="_blank" rel="noreferrer" class="btn btn-hot !shadow-[4px_4px_0_rgb(var(--c-paper))]">
                  Book a call
                </a>
                <a
                  v-for="link in contactLinks"
                  :key="link.label"
                  :href="link.href"
                  target="_blank"
                  rel="noreferrer"
                  class="btn border-secondary/40 text-secondary hover:border-secondary hover:bg-secondary hover:text-primary"
                >
                  <Icon :name="link.icon" size="17" />
                  {{ link.label }}
                </a>
              </div>
            </div>
            <ContactForm id="Brief" />
          </div>
        </div>
      </section>
    </main>

  </div>
</template>

<style scoped>
/* Spec rows: parameter + condition stack on phones, sit side by side on desktop,
   with the value always pinned to the right edge like a datasheet column. */
.spec-row {
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas:
    'param value'
    'cond value';
}

.spec-param {
  grid-area: param;
}

.spec-cond {
  grid-area: cond;
}

.spec-value {
  grid-area: value;
  align-self: center;
}

@media (min-width: 768px) {
  .spec-row {
    grid-template-columns: minmax(0, 4fr) minmax(0, 6fr) minmax(7rem, auto);
    grid-template-areas: 'param cond value';
  }
}

/* Folded case-study detail: a text link that opens, with a 44px target. */
.more > summary {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.6rem;
  cursor: pointer;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: rgb(var(--c-ink) / 0.35);
  text-underline-offset: 0.3em;
  list-style: none;
}

.more > summary::-webkit-details-marker {
  display: none;
}

.more > summary::after {
  content: '+';
  display: inline-block;
  font-size: 1.25em;
  line-height: 1;
}

.more[open] > summary::after {
  content: '\2212';
}

.more > summary:hover {
  color: rgb(var(--c-signal));
}

/* Five stacked lines on phones, two on wider screens. */
.hero-title {
  font-size: 14.4vw;
}

@media (min-width: 640px) {
  .hero-title {
    /* the vh term keeps the demo in view on short laptop screens */
    font-size: min(8.15vw, 6.7rem, 15.5vh);
  }
}
</style>
