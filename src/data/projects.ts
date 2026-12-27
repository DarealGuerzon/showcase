import { Chapter, Project } from '@/types'

// Client rule: no client names, logos, domains or records anywhere in this file.
// Client-identifying spots use [[client]], which renders as a redaction bar.

export const chapters: { id: Chapter; title: string; intro: string }[] = [
  {
    id: 'production',
    title: 'Running in production',
    intro:
      'Five systems real teams run their day on. I built three of them alone, and carry reliability and code review on the other two.',
  },
  {
    id: 'client',
    title: 'Shipped for clients',
    intro: 'Websites and apps for paying clients, small businesses and my own training.',
  },
  {
    id: 'lab',
    title: 'Lab',
    intro: 'AI agents, a thesis that reached a national ideathon, and a kettlebell with a dashboard.',
  },
]

export const nav = [
  { id: 'production', label: 'releases' },
  { id: 'client', label: 'clients' },
  { id: 'lab', label: 'lab' },
  { id: 'readme', label: 'readme' },
]

// Hero ledger, Sep 2025 (0) to Dec 2026 (15). Only verified months are marked:
// `build` = months with commits, `live` = the month it went live.
export const ledgerMonths = ['S', 'O', 'N', 'D', 'J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
export const ledger: { id: string; label: string; build: number[]; live?: number }[] = [
  { id: 'brokerage-crm', label: 'Brokerage CRM', build: [12, 13], live: 14 },
  { id: 'time-attendance', label: 'Time and attendance', build: [13, 14], live: 15 },
  { id: 'signflow', label: 'SignFlow', build: [8, 9], live: 10 },
  { id: 'reporting-platform', label: 'Ad reporting', build: [11, 12, 13, 14, 15] },
  { id: 'website-revamp', label: 'Website rebuild', build: [14], live: 15 },
]

export const projects: Project[] = [
  // I. Systems in production
  {
    id: 'brokerage-crm',
    status: 'Live on real data',
    chapter: 'production',
    isPeak: true,
    title: 'A CRM for [[client]] that replaced six years of Google Sheets',
    typeLabel: 'Client system · Full-stack',
    period: 'Sep to Dec 2026',
    description:
      'An internal CRM and operating system for a real estate brokerage. It follows a property from the first inquiry through listing, marketing, comparable-market pricing, closing, commission and post-close follow-up, and management metrics come from that same flow. Five roles (owner, staff, finance, accountant, agency) sign in with company Google accounts. The team still works in three Google Sheets, so the app syncs with them every hour instead of forcing a cutover. Sole developer, in production on live data since November 2026.',
    decisions: [
      'Three-way, per-field sync instead of overwrite. A sync table stores a hash of every sheet-owned field as of the last run, and a field is written only when the sheet changed since then. An edit made only in the app survives until that sheet cell changes. If both sides changed, the sheet wins, because that is the rule the team already lives by.',
      'Upsert, never delete, with safety stops. A row that disappears from a sheet is counted, not deleted. If a tab returns zero rows, loses more than 10% of its rows, or its missing count jumps, the whole run rolls back. A rehearse mode performs every write, plans a second pass that must produce zero writes (proving idempotency on real data), then rolls back.',
      'The hourly sync runs as a dedicated Postgres role that cannot delete and cannot see the money or auth tables. A failed run opens a GitHub issue that the next good run closes, and a daily watchdog catches the case where the schedule gets silently switched off.',
      'Row-level security is the auth layer, not the app. Lint rules block the service-role client from app code. Roles without money access read views that never select money columns, because RLS filters rows, not columns. Wrapping role checks in sub-selects so they run once per query fixed a pipeline timeout.',
      'Commission and tax are computed in Postgres triggers. The frontend never calculates a peso of either, and every write path is tested as a staff user inside a transaction that always rolls back.',
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase (Postgres + RLS, Auth)', 'Google Sheets API', 'Claude API', 'Tailwind 4', 'shadcn/ui', 'Zod', 'Vitest', 'GitHub Actions', 'Vercel'],
    outcomes: [
      { value: '206', label: 'commits and about 88 PRs in 11 weeks, sole developer' },
      { value: '3', label: 'Google Sheets synced hourly, with write-back to 2' },
      { value: '9,400+', label: 'inquiry rows moved on the first load, plus about 650 listings' },
      { value: '700+', label: 'automated tests across app and database' },
    ],
    codePrivateNote: 'Client work. Code and data stay private; architecture walkthrough on request.',
  },
  {
    id: 'time-attendance',
    status: 'Cut over 7 Dec 2026',
    chapter: 'production',
    title: 'Work-management and time-attendance rebuild',
    typeLabel: 'Internal tool · Legacy rebuild',
    period: 'Oct to Dec 2026',
    description:
      'A ground-up rebuild of a legacy Laravel system whose hours feed payroll: clock in and out, task timers, time corrections, payroll-cutoff reports and invite-only HR admin. Sole developer from first commit to production cutover in about six weeks, including a reconciled import of the legacy MariaDB data. Live since the 7 December 2026 cutover.',
    decisions: [
      'The database is the security boundary. Every table has RLS, and multi-row state changes (clock in, start timer, corrections) are Postgres functions, so each one is a single transaction with one implementation of the rule. Time logic takes a p_now argument so tests can pin the clock.',
      'Unsettled business rules live in settings rows, not code: cutoff windows, the 3 AM auto clock-out, the overlap policy. When HR rules on one later, it is a row update, not a migration.',
      'Invite-only sign-in in three layers: sign-ups off, a before-user-created hook, and profile linking only for confirmed emails. A former employee cannot sign back in through Google, and a stray self-sign-up can never inherit a provisioned profile.',
      'The end-of-day report email goes through the Gmail API from an Edge Function. SMTP ports are blocked there, a free email tier would hit its daily cap, and domain-wide delegation was too broad. Each send is reserved in the audit log first, with a daily limit enforced in SQL.',
      'The migration proves every legacy row went somewhere. Rows that cannot be mapped go to quarantine, secrets and tokens are never migrated, and time totals are reconciled before cutover.',
    ],
    stack: ['React 18', 'TypeScript', 'Vite', 'Tailwind', 'shadcn/ui', 'Supabase (Postgres + RLS, Auth, Edge Functions, pg_cron)', 'pgTAP', 'Vitest', 'Playwright'],
    outcomes: [
      { value: '640', label: 'commits, sole developer' },
      { value: '762', label: 'unit tests, plus 55 pgTAP database suites' },
      { value: '6 wks', label: 'from first commit to production cutover' },
    ],
    codePrivateNote: 'Employer system. Code private; architecture writeup on request.',
  },
  {
    id: 'signflow',
    status: 'In production',
    chapter: 'production',
    title: 'SignFlow: document approval platform',
    typeLabel: 'Internal tool · Full-stack',
    period: 'May to Jul 2026',
    description:
      'A BPM-style approval workflow: submission wizard, multi-approver chains, department routing, PDF signature placement and realtime notifications. Sole builder, from zero to production in two months, iterated across three stakeholder revision rounds.',
    decisions: [
      'OAuth PKCE flow stored in cookies, not localStorage, so the server-side callback can read the code verifier. This is the detail that breaks most OAuth plus SSR implementations.',
      'A 7-table schema with 25 row-level security policies and an is_admin() helper. Authorization lives in the database, not scattered through route handlers.',
      'Rewrote the PDF viewer from an iframe embed to react-pdf for coordinate-accurate signature placement. Traced an SSR crash (DOMMatrix undefined on the server) to the SSR/CSR boundary and fixed it with a client-only dynamic import instead of papering over it.',
      'Every mutation invalidates twice: revalidatePath for the server cache and React Query for the client, so the two caches never drift.',
    ],
    stack: ['Next.js 16 (App Router)', 'React 19', 'TypeScript', 'Supabase (Auth, Postgres, Storage, Realtime)', 'TanStack Query', 'react-pdf', 'Brevo'],
    outcomes: [
      { value: '2 mo', label: 'from zero to production' },
      { value: '25', label: 'row-level security policies' },
      { value: '3', label: 'stakeholder revision rounds' },
    ],
    codePrivateNote: 'Code private; architecture writeup on request.',
  },
  {
    id: 'reporting-platform',
    status: 'Live, team codebase',
    chapter: 'production',
    title: 'Multi-tenant ad reporting platform',
    typeLabel: 'Internal tool · Full-stack',
    description:
      'A reporting platform that serves two audiences from one codebase: a read-only client view and a PIN-gated internal admin view. It now pulls from four ad platforms plus GA4, normalized into one typed contract. It is now a team codebase with six other committers. Since August I wrote 275 of its 778 commits and built the shared PR review gate.',
    decisions: [
      'Four ad platforms, each with its own auth model and response shape, normalized into one typed contract at the integration boundary. Branching per provider through the UI would mean every new feature needs provider-specific code paths.',
      'Snapshot-first serving: reports are served from saved snapshots with provenance headers and a freshness badge. Requests per page load dropped from about 20 to about 6, and paid regeneration stops on a 429. This was the fifth iteration of the caching layer, after request deduplication, stampede-safe stale responses and a capped cron prewarm.',
      'Mount-first instead of a full merge. The portal runs under a second app’s domain through a cookie-stripping middleware rewrite, because the full merge was estimated at 1 to 3 weeks against a 5-day deadline. An env-var kill switch falls back to a redirect in about two minutes.',
      'Paid AI spend is tracked per run with AsyncLocalStorage. AI routes return 402 once over budget, and a reconcile step compares the real invoice against the tracked estimate.',
      'Failed reads never overwrite good data. A partial platform read leaves the stored figures alone, and a PDF export is refused when its data failed to load.',
      'The internal view sits behind a PIN gate that fails closed: the app refuses to boot without the hash configured, with no dev fallback.',
      'One daily digest email instead of one alert per data-pull failure, so the alerts still get read in week ten.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Drizzle ORM', 'Supabase Postgres', 'Upstash Redis', 'Zod', 'Pino', 'Vitest'],
    outcomes: [
      { value: '4', label: 'ad platforms plus GA4 in one typed contract' },
      { value: '20 → 6', label: 'requests per report page load' },
      { value: '275', label: 'of 778 commits since August, on a 7-person codebase' },
    ],
    codePrivateNote: 'Employer system. Code private; architecture writeup on request.',
  },
  {
    id: 'internal-automation',
    status: 'Live, 10 to 20 daily users',
    chapter: 'production',
    title: 'Internal automation platform',
    typeLabel: 'Internal tool · Full-stack',
    description:
      'A multi-user platform that automates ten recurring workflows, with about 90% less manual work and 10 to 20 daily active users. My role grew from feature builder to the person responsible for reliability and releases. Since August I also migrated a standalone Apps Script content pipeline (about 4,700 lines) into the platform.',
    decisions: [
      'The shared API account was hitting zero of its 5,000 hourly calls every hour. Fixed it in three steps: removed a write mirror that made about 3,000 commits a day, restored the cron identity on internal fetches with a wrapper, and cached 404s for two minutes. Cron now has its own GitHub App token, so it never competes with people for quota.',
      'Env Vault for shared production secrets: AES-256-GCM, versioned, with per-key HMAC fingerprints that show add, remove and rotate without decrypting. The audit row is written and awaited before any decrypt, so it fails closed. A daily cron flags keys added to production but missing from the vault.',
      'A 5-layer fallback chain for critical reads (DB mirror, API, build-time seed, health probe). Fixed a path where an upstream API error could silently wipe data; it now fails loudly instead.',
      'Fixed an upload endpoint with no type or size validation and an XSS-prone rendering path, then checked for the same pattern elsewhere instead of patching only the flagged line.',
      'Split a 3,404-line view into a 975-line component plus a data hook with no rewrite and no broken consumers, then repeated the pattern across a large citations view in four small PRs.',
      'Added required PR checks (typecheck, lint, dependency audit) and a CODEOWNERS approval gate. Conventions erode under deadline pressure; a gate does not.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'GitHub API', 'Cron', 'AsyncLocalStorage', 'node:crypto'],
    outcomes: [
      { value: '90%', label: 'less manual work across 10 workflows' },
      { value: '10–20', label: 'daily active users' },
      { value: '3,404 → 975', label: 'lines, one view split without a rewrite' },
    ],
    codePrivateNote: 'Employer system. Code private; sanitized teardown on request.',
  },

  // II. Client and product builds
  {
    id: 'website-revamp',
    status: 'Launched 11 Dec 2026',
    chapter: 'client',
    title: 'Website rebuild for [[client]]',
    typeLabel: 'Freelance · Website revamp',
    period: 'Nov to Dec 2026',
    description:
      'A six-week, fixed-scope rebuild for an Australian-owned business process outsourcing company. Eleven WordPress and Elementor pages became thirteen static Astro pages. Before writing code I audited the old site, recorded baseline speed scores and mapped every old URL. Two design revision rounds and a logo refresh later, it launched on 11 December 2026 on the client’s existing host.',
    decisions: [
      'Shipped to the client’s existing cPanel host instead of my own recommendation of Vercel, because that account also runs their DNS. The cost was a small PHP enquiry handler with a honeypot, header-injection stripping, length limits and an on-domain sender that passes SPF. The client pays nothing extra per month.',
      'Kept the URLs. Matching WordPress’s trailing-slash style meant 9 of 11 old URLs needed no redirect. The rest get real 301s, and old WordPress attack paths now return 404.',
      'Measured first. Old and new sites were scored with the same tool, before development and on launch night, so the comparison is fair. The 11-second mobile load on the contact page came from an embedded map, and the map is gone.',
      'No client-side framework. Fonts are self-hosted at build time, images convert to AVIF and WebP, hashed assets cache for a year while HTML does not, and the only scripts are three small inline ones.',
      'Content is schema-checked, so the build fails if a field is missing. A contrast script checks every text and background pair against WCAG AA and fails the build on a miss.',
    ],
    stack: ['Astro 7', 'Tailwind 4', 'TypeScript', 'Zod content collections', 'PHP 8.2', 'Apache .htaccess', 'GA4', 'Search Console'],
    outcomes: [
      { value: '78 → 100', label: 'mobile PageSpeed, home page' },
      { value: '11s → 0.9s', label: 'mobile LCP, contact page' },
      { value: '90 → 100', label: 'accessibility score, home page' },
    ],
    codePrivateNote: 'Client work. Repository transfers to the client at handover.',
  },
  {
    id: 'wedding-site',
    status: 'Shipped',
    chapter: 'client',
    title: 'Wedding website for a paying client',
    typeLabel: 'Freelance · Client project',
    description:
      'Event details, guest information and RSVP collection for a real wedding, live through the day itself.',
    decisions: [
      'RSVPs trigger a confirmation email through Resend rather than a form-to-spreadsheet service, so guests get an immediate, branded confirmation instead of silence after submitting.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Resend', 'Vercel'],
    outcomes: [{ value: 'Live', label: 'for the actual wedding day' }],
  },
  {
    id: 'bentahub',
    status: 'In use by 5 shops',
    chapter: 'client',
    title: 'BentaHub: POS for small retailers',
    typeLabel: 'Full-stack · Point of sale',
    description:
      'Point of sale for small retailers: product management, real-time sales tracking and automated daily sales reports. Not a demo; five friends use it to run actual businesses.',
    decisions: [
      'Automated end-of-day reporting removes manual reconciliation. Owners get a daily summary without touching a spreadsheet.',
      'Inventory updates in the same transaction as the sale rather than in a separate batch, so stock counts never drift from what was actually sold.',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    outcomes: [
      { value: '5', label: 'real businesses using it day to day' },
      { value: '70%', label: 'less manual inventory tracking' },
    ],
  },
  {
    id: 'fitbuddy',
    status: 'In personal use',
    chapter: 'client',
    title: 'FitBuddy: personal training app',
    typeLabel: 'Full-stack · Personal project',
    description:
      'Workout programming and progress tracking: per-day programs, progressive overload across lifts, estimated one-rep max, weekly volume, adherence streaks and conditioning trends. Weigh-in reminders arrive by web push and email. Built in five days and in active personal use.',
    decisions: [
      'Reminder cron compares Philippine-local dates, not UTC, and checks its secret with a timing-safe comparison.',
      'Unique constraints plus atomic upserts make a double-tapped log impossible to duplicate.',
      'Reps are validated so a missing value is rejected but zero is allowed. A failed set is real data.',
      'Each person picks a profile behind a passcode with signed session tokens, and sees only their own program and lift history.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Supabase', 'Web Push', 'Resend', 'Vitest', 'Vercel'],
    outcomes: [
      { value: '23', label: 'unit tests on the training math' },
      { value: '5 days', label: 'from first commit to a working app' },
    ],
    repoUrl: 'https://github.com/DarealGuerzon/fitbuddy',
  },

  // III. Agents, experiments and hardware
  {
    id: 'merge-pilot',
    status: 'Take-home build',
    chapter: 'lab',
    title: 'Merge Pilot: GitHub PR agent',
    typeLabel: 'AI agent · CLI',
    description:
      'A CLI agent that manages GitHub PR workflows in plain language. It summarizes open PRs, labels stale ones and builds new capabilities at runtime for instructions it has never seen. Built as a take-home technical assessment.',
    decisions: [
      'A novel instruction is decomposed into known API calls, tested, and registered as a named capability. A similar instruction later hits the registry instead of reasoning from scratch, which shows up as fewer API calls on repeat runs.',
    ],
    stack: ['Python', 'Claude (Anthropic SDK)', 'GitHub REST API', 'httpx', 'SQLite'],
    outcomes: [{ value: 'Self-learning', label: 'capability registry; fewer API calls on repeat runs' }],
    repoUrl: 'https://github.com/DarealGuerzon/github-pr-agent',
  },
  {
    id: 'groundwork',
    status: 'Weekend build',
    chapter: 'lab',
    title: 'Groundwork: private RAG assistant',
    typeLabel: 'AI · RAG · Weekend build',
    description:
      'Retrieval-augmented answers over internal documents. A locally run assistant that answers only from indexed sources and never falls back to the model’s general knowledge.',
    decisions: [
      'A strict system prompt limits the model to retrieved context. If the sources do not contain the answer, it says so. That is the mechanism that makes "does not hallucinate" true instead of aspirational.',
    ],
    stack: ['LangChain', 'Pinecone', 'Python'],
    outcomes: [{ value: 'Sources only', label: 'no fallback to general model knowledge' }],
  },
  {
    id: 'poultry-guard',
    status: 'Ideathon finalist',
    chapter: 'lab',
    title: 'PoultryGuard: IoT heat-stress detection',
    typeLabel: 'IoT · Computer vision · Thesis',
    description:
      'Thermal imaging plus YOLO object detection to spot early heat stress in poultry, with software alerts (SMS and email) and a physical alarm. Validated on a pilot farm.',
    decisions: [
      'Cut inference latency from about 5 seconds to about 2. A heat-stress alert that arrives 5 seconds late is not real-time for livestock care.',
      'Two alert paths, because a caretaker who is not looking at their phone still needs to hear the alarm.',
    ],
    stack: ['Python', 'YOLO', 'OpenCV', 'Arduino', 'IoT Cloud', 'C++'],
    outcomes: [
      { value: '90%', label: 'detection accuracy on the pilot farm' },
      { value: '50%', label: 'lower mortality risk' },
      { value: '3×', label: 'faster caretaker response' },
    ],
    credential: 'PhilDev & DICT Ideathon Finalist',
  },
  {
    id: 'motivex',
    status: 'Shipped',
    chapter: 'lab',
    title: 'Motivex: smart kettlebell companion',
    typeLabel: 'IoT · Hardware · Fitness',
    description:
      'An Arduino-connected kettlebell with a web dashboard for weight tracking. I took an AI-scaffolded base to a shipped, branded product, including a post-launch fix in the live Arduino-to-dashboard data pipeline.',
    stack: ['Vite', 'React 18', 'TypeScript', 'Supabase', 'Arduino', 'shadcn/ui'],
    outcomes: [{ value: 'Shipped', label: 'hardware and software, fixed post-launch' }],
    codePrivateNote: 'Shipped product; live demo on request.',
  },
]
