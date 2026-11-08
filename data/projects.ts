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
  // Restored 2026-10-15 at the owner's request, exactly as written in July. It
  // stays geo-hidden on /projects (hideInPK), but the homepage Work row that
  // restates it is shown to every visitor; he chose that knowingly.
  {
    title: 'Real-time AI voice-agent platform',
    category: 'AI',
    tagline: 'Autonomous phone calls on FreeSWITCH + self-hosted GPU inference',
    result: 'Thousands of live calls handled end to end, no human agent',
    description:
      'A self-hosted conversational voicebot that autonomously handles thousands of live phone calls in real time. FreeSWITCH handles SIP/RTP and media while a Python engine runs transcription, voicemail detection, dynamic call flows, and live transfers on a self-hosted ASR/VAD/TTS/LLM stack (Whisper, F5-TTS, Qwen via vLLM) across a fleet of Hetzner GPU servers.',
    tags: ['FreeSWITCH', 'Python', 'vLLM', 'F5-TTS', 'Hetzner GPU'],
    hideInPK: true,
  },
  // Added 2026-11-08 at the owner's request: the owner is lead developer of this platform.
  // The client stays unnamed and its customers are never named. Features only restate
  // what the platform publishes; nothing from its unreleased revamp plan.
  {
    title: 'Cloud digital signage platform',
    category: 'Full-stack',
    tagline: 'Screens across retail chains that change content on their own',
    description:
      'Lead developer across the whole platform for a cloud signage product used by national retail chains. Content is scheduled by day, time and date. Android and LG webOS players keep playing offline. Canva designs sync to playlists. One dashboard shows live status, connection health and remote screenshots, and proof-of-play and uptime reports export to PDF and Excel.',
    tags: ['Android', 'LG webOS', 'Scheduling', 'Canva', 'Reporting'],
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
    href: 'https://imaginesignage.com/',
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
