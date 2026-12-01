export interface Project {
  title: string
  category: 'AI' | 'Full-stack' | 'CRM & automation'
  tagline: string
  /** Optional: only state an outcome the owner has actually given. */
  result?: string
  description: string
  tags: string[]
  href?: string
  featured?: boolean
  /** When true, this project is stripped from the HTML for visitors in Pakistan (handled by the Netlify edge function `geo-hide`). */
  hideInPK?: boolean
}

export const projects: Project[] = [
  {
    title: 'AI Lead-Automation Platform',
    category: 'AI',
    tagline: 'WhatsApp → CRM, powered by LLM extraction',
    result: '0 unintended writes against a live production CRM',
    description:
      'Reads inbound WhatsApp conversations and turns them into structured, deduplicated CRM deals for a private healthcare provider: fully automated, with no human in the loop. A provider-agnostic LLM engine extracts 13 fields from each chat; a Vue 3 dashboard adds a "why the AI decided" inspector and a fail-closed live/dry-run write gate.',
    tags: ['FastAPI', 'Vue 3', 'LiteLLM', 'PostgreSQL', 'HubSpot'],
    featured: true,
  },
  // The next four restate the owner's outreach deck (2026-12-01), which takes its
  // figures from each system's own logs, exports, audits and tests. Keep client
  // names out, and keep the "offline test" wording on the intent-model figure.
  {
    title: 'Front-desk AI for a private healthcare provider',
    category: 'AI',
    tagline: 'AI drafts every reply; staff approve and send',
    result: '57% → 86% of AI drafts usable as written, after 3 weeks of audits',
    description:
      "Built and run by me alone since June 2026. An agent reads the full chat, the client's bookings and payments and the clinic's facts, plus voice notes and PDFs, then drafts each reply in the CRM for staff to send. It alerts staff at once to risky or crisis messages and hands tricky cases to a person with a reason. About half of front-desk replies are now the AI draft, at $0.04 per email draft, and 86% of new CRM deals are created automatically (244 of 285 in 14 days).",
    tags: ['AI agents', 'CRM', 'Stripe', 'Xero'],
  },
  {
    title: 'AI call analytics on a live calling operation',
    category: 'AI',
    tagline: 'Every call labelled: intent, voicemail, dead air, hang-up, trap line',
    result: '831,510 trap numbers found in call data so far, now blocked before redial',
    description:
      "On an operation running 2M+ calls a day, 19.8% of one day's 1.47M calls hit trap lines (5% to 38% by campaign; 1.1% on another day). Supervisor dashboards went from 36 s to 2.8 s on 8.7M call rows. Grouping 100 flagged agents into 36 checks cut QA listening by 64% and found 8 bad voice and script pairs across 45 agents. In one day, 1,170 call outcomes were corrected, including 864 calls marked 'voicemail' that were trap lines. The intent model scored 90% accuracy at 0.4 s in an offline test before it went live.",
    tags: ['Python', 'LLM classification', 'MySQL', 'Dashboards'],
  },
  {
    title: 'AI content pipeline',
    category: 'AI',
    tagline: 'Campaign data → expert-reviewed articles',
    result: 'Agents + RAG running safely in production',
    description:
      'A full-stack AI pipeline (FastAPI, Vue 3, PostgreSQL, LangChain) that turns campaign data into expert-reviewed, SEO-optimized articles, with human approval gates, safety auditing, and per-run cost ceilings.',
    tags: ['FastAPI', 'LangChain', 'Vue 3'],
    href: '/services/ai-development/',
  },
  {
    title: 'AI voice-agent campaign portal',
    category: 'AI',
    tagline: 'Manage AI calling agents at campaign scale',
    result: 'Per-agent voices, scripts & noise profiles',
    description:
      'A management portal for AI calling campaigns: each campaign runs multiple servers with restart and configuration controls, plus AI voice agents with per-agent voice generation, call scripts, and noise profiles.',
    tags: ['Vue', 'Voice AI', 'Campaign ops'],
  },
  // The next two are described only as far as the owner has described them
  // (2026-09-22). Add a result line once he supplies a number.
  {
    title: 'Customer-facing WhatsApp chatbot',
    category: 'AI',
    tagline: 'Talks to customers directly on WhatsApp',
    description:
      'A chatbot that handles customer conversations directly on WhatsApp.',
    tags: ['WhatsApp', 'Chatbot'],
  },
  {
    title: 'Voice agent with intent-based call routing',
    category: 'AI',
    tagline: 'Script-based call flows, chosen by detected intent',
    description:
      'A voice agent that detects what the caller wants and routes the conversation through the matching script-based flow. Built and running end to end as a local build; production deployment is set up per client, on servers sized to their call volume.',
    tags: ['Voice AI', 'Intent detection'],
  },
  // Restored 2026-10-15 at the owner's request, exactly as written in July.
  // Shown to every visitor since 2026-12-01: the owner chose to stop hiding
  // his call-operation work from visitors in Pakistan. Also on 2026-12-01 he
  // agreed to replace the undated "thousands of live calls ... no human agent"
  // with the deck's seat count (the operation's own sheet, start of 2026).
  {
    title: 'Real-time AI voice-agent platform',
    category: 'AI',
    tagline: 'Autonomous phone calls on FreeSWITCH + self-hosted GPU inference',
    result: '1,320 AI voice-agent seats at the start of 2026',
    description:
      'A self-hosted conversational voicebot that autonomously handles live phone calls in real time. FreeSWITCH handles SIP/RTP and media while a Python engine runs transcription, voicemail detection, dynamic call flows, and live transfers on a self-hosted ASR/VAD/TTS/LLM stack (Whisper, F5-TTS, Qwen via vLLM) across a fleet of Hetzner GPU servers. Voices are also generated and cloned through ElevenLabs and Fish Audio. At the start of 2026 the live AI calling operation it serves had 1,320 AI voice-agent seats on 69 servers for 15 clients.',
    tags: ['FreeSWITCH', 'Python', 'vLLM', 'F5-TTS', 'Hetzner GPU'],
  },
  // Added 2026-11-08 at the owner's request: the owner is lead developer of this platform.
  // The client is confidential: never name it, link its domain or name its market.
  // The rebuild figures restate his outreach deck (2026-12-01), where he says the
  // rebuilt platform is live in production; no screen or client counts exist.
  {
    title: 'Cloud digital signage platform',
    category: 'Full-stack',
    tagline: 'An AI-first signage SaaS, rebuilt in 15 days',
    result: 'Rebuilt in 15 days with 5,000+ automated tests, live in production',
    description:
      'Lead developer across the whole platform, rebuilt as one multi-tenant platform for every customer plus a new Android player: 191 commits in 15 days, all mine, built with AI coding agents. Its AI writes screen content, then checks it at every screen size, old TVs included, before it can play. Four screen types run from one backend, down to 2018 LG TVs, and new content reaches a screen 2.9 s after it is published, with a screenshot back. Players keep playing offline, and proof-of-play and uptime reports export to PDF and Excel.',
    tags: ['Android', 'LG webOS', 'AI agents', 'Multi-tenant', 'Reporting'],
  },
  {
    title: 'Pay-per-call call tracking (Teleflows)',
    category: 'Full-stack',
    tagline: 'Every call to the buyer who pays',
    result: 'My part of a platform built by a team of six',
    description:
      'Teleflows is a Ringba-style pay-per-call platform built by a team of six at my company. My part: conversion postbacks that buyers send securely, with rate limits, no duplicates and a receipt for each one; tracking numbers bought through Telnyx, assigned to publishers and campaigns and synced to the router; live revenue per campaign with a health status for every buyer; and 18 alert rules on routing and revenue, so problems show before payouts go wrong.',
    tags: ['FreeSWITCH', 'Telnyx', 'Go', 'Kafka', 'TimescaleDB', 'FastAPI', 'Vue'],
    href: 'https://teleflows.io/',
  },
  {
    title: 'Call-tracking & analytics platform',
    category: 'Full-stack',
    tagline: 'Real-time performance-marketing dashboards',
    result: 'Live campaign & call-flow analytics',
    description:
      'A Vue 3 front end on a Python FastAPI backend for a performance-marketing call-tracking platform: real-time campaign and call-flow dashboards built for high-volume data.',
    tags: ['Vue 3', 'FastAPI', 'Analytics'],
  },
  {
    title: 'Digital signage CMS & player platform',
    category: 'Full-stack',
    tagline: 'Design, schedule & broadcast to networked screens',
    result: 'Multi-tenant CMS driving Windows & Android players',
    description:
      'A multi-tenant digital signage platform for designing multi-zone layouts, managing media, and scheduling content across a fleet of networked displays. Built the CodeIgniter/MySQL sync APIs and multi-tenant backend, a jQuery admin dashboard with a drag-and-drop layout editor and resumable uploads, and native Windows (.NET/WPF) and Android (Java) players that sync in real time with the CMS.',
    tags: ['PHP', 'CodeIgniter', 'MySQL', '.NET/WPF', 'Java'],
  },
  // Restates the owner's outreach deck (2026-12-01). Employer work, shown with the
  // employer's agreement; the operation's client stays unnamed. The seat and
  // server counts are a snapshot from the start of 2026, so keep the date.
  {
    title: 'CRM for a live AI calling operation',
    category: 'CRM & automation',
    tagline: 'SuiteCRM 8.8, rebuilt as the control panel for an AI calling floor',
    result: '2M+ calls a day, up to 200K an hour at peak',
    description:
      'Lead developer since June 2025, at my employer, for a confidential client. 13 custom CRM modules cover AI agents, voices, scripts, prompts, campaigns, servers, calls and the archive. Voices are generated and cloned through ElevenLabs and Fish Audio and converted to 8 kHz for phone audio, and a control center spreads phone lines across campaigns and servers and logs every change. Nightly archiving keeps a 54.9M-row (183 GB) live call table fast. At the start of 2026 it ran 1,320 AI voice-agent seats on 69 servers for 15 clients.',
    tags: ['SuiteCRM 8.8', 'ViciDial', 'FreeSWITCH', 'ElevenLabs', 'MySQL'],
  },
  // Description is the owner's own wording (2026-09-25). The system is built for
  // Ireland and the UK (EUR/GBP, one Stripe account per region) and more
  // practitioners get added over time, so don't pin it to a practitioner count.
  // "100+ invoices" was checked against the live system: 103 between 31 Aug and 24 Sep 2026.
  {
    title: 'Payment reconciliation & invoicing automation',
    category: 'CRM & automation',
    tagline: 'Calendar bookings → Stripe payments → Xero invoices',
    result: '100+ Xero invoices created automatically in the first month',
    description:
      "Designed and built the billing backbone for a multi-practitioner therapy clinic operating across two countries. The system mirrors each practitioner's Google Calendar, matches every booking to its Stripe payment across multiple accounts and currencies, produces the clinic's monthly settlement record, and auto-generates the corresponding Xero invoices, replacing a manual, spreadsheet-by-hand process. It runs unattended in production against live financial data, with a human-in-the-loop dashboard for the ambiguous cases and safeguards that make double-invoicing impossible.",
    tags: ['Stripe', 'Xero', 'Google Calendar', 'FastAPI', 'Vue 3'],
  },
  {
    title: 'Enterprise CRM platform migration',
    category: 'CRM & automation',
    tagline: 'Brittle container → reproducible system',
    result: 'Reproducible CRM in one command',
    description:
      'Migrated a brittle deployment into a versioned, reproducible platform on Docker Compose: SSO, auto-provisioned calendar sync, 6-language localization, and one-command operations.',
    tags: ['SuiteCRM 8', 'Docker', 'SSO'],
    href: '/blogs/suitecrm-migration-european-textile-company/',
  },
  {
    title: 'White-labelled CRM product',
    category: 'CRM & automation',
    tagline: 'A re-themed CRM the client sells as their own',
    result: 'Sellable, branded product with custom add-ons',
    description:
      'Heavily customized SuiteCRM 8 into a fully white-labelled CRM: a modern Angular UI, re-themed detail/edit and legacy views, and custom add-on modules, delivered as a finished product the client now resells under their own brand.',
    tags: ['SuiteCRM 8', 'Angular', 'White-label'],
  },
  {
    title: 'Marketing → CRM lead sync',
    category: 'CRM & automation',
    tagline: 'Marketing leads land in sales instantly',
    result: 'White-labelled CRM resold by the client',
    description:
      'Automated, real-time lead and contact sync from Mautic into the CRM: no manual CSV imports, no missed follow-ups. The partner now resells a white-labelled CRM with the integration built in.',
    tags: ['Mautic', 'Integration', 'CRM'],
  },
  {
    title: 'Sales workflow automation',
    category: 'CRM & automation',
    tagline: 'Quote → order → invoice',
    result: 'End-to-end sales flow automated',
    description:
      "Automated a US client's quote-to-invoice pipeline so the sales team converts quotes to orders to invoices without manual re-entry. Client review: 5.0.",
    tags: ['CRM', 'Automation'],
  },
]

export const publishedProducts = [
  {
    title: 'AI Dashlet Generator',
    blurb: 'AI module that builds CRM dashboard widgets from plain-English prompts.',
    url: 'https://store.suitecrm.com/addons/ai-dashlet-generator',
  },
  {
    title: 'Business Card Reader',
    blurb: 'Lead-capture tool: business cards → contacts via OCR and QR scanning.',
    url: 'https://store.suitecrm.com/addons/business-card-reader',
  },
]
