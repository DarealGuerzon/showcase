import { Service, SkillGroup } from '@/types'

export const services: Service[] = [
  {
    id: 'internal-tools',
    title: 'Internal tools and CRMs',
    engagement: 'Project or retainer',
    description:
      'The system your team runs its day on: approval workflows, CRMs, admin panels, client portals, reporting dashboards. Next.js and Supabase, with row-level security, tests and a handoff doc. If your team lives in Google Sheets, I can sync with them instead of forcing a cutover.',
  },
  {
    id: 'automation',
    title: 'Workflow automation',
    engagement: 'Project work',
    description:
      'Data syncs between the tools you already pay for, scheduled reports, approval chains, email routing and webhook integrations. Built with n8n or custom code, and built to fail loudly instead of silently.',
  },
  {
    id: 'websites',
    title: 'Website rebuilds',
    engagement: 'Fixed scope',
    description:
      'Moving a slow WordPress or Elementor site to something fast without losing what it ranks for: baseline scores first, every old URL mapped, measured again at launch.',
  },
]

export const skillGroups: SkillGroup[] = [
  { category: 'Core', skills: ['TypeScript', 'React 18/19', 'Next.js 14–16', 'Astro', 'Node.js', 'Tailwind CSS'] },
  {
    category: 'Data and backend',
    skills: ['Supabase (Auth, Postgres, Edge Functions, Realtime)', 'PostgreSQL + RLS', 'pgTAP', 'Drizzle ORM', 'Redis / Upstash', 'Google Sheets and Gmail APIs', 'MongoDB'],
  },
  {
    category: 'Reliability',
    skills: ['Vitest', 'Playwright', 'Structured logging', 'Caching (snapshots, dedup, prewarm)', 'GitHub Actions', 'CODEOWNERS and PR gates', 'Vercel'],
  },
  { category: 'Automation and AI', skills: ['n8n', 'Webhooks', 'Cron', 'Claude API', 'RAG', 'Arduino / IoT'] },
  { category: 'AI tooling', skills: ['Claude Code', 'Cursor', 'Codex'] },
]
