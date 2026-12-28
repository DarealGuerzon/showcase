import { NextResponse } from 'next/server'
import { LEAD_LIMITS as LIMITS, MIN_MESSAGE, TOPICS, type Topic } from '@/lib/leads'

// Lead form endpoint: validate, drop bots, then forward to the Google Apps Script that appends to the Leads sheet.
// The Apps Script URL stays server-side so bots cannot skip these checks by posting to Google directly.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// shortcut: in-memory, per server instance, resets on cold start; move to Upstash/KV if spam gets through.
const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: Request) {
  const url = process.env.LEAD_WEBHOOK_URL
  const secret = process.env.LEAD_WEBHOOK_SECRET
  if (!url || !secret) {
    console.error('lead: LEAD_WEBHOOK_URL or LEAD_WEBHOOK_SECRET not set')
    return NextResponse.json({ ok: false, error: 'Form is not configured yet.' }, { status: 503 })
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many messages. Try again in a few minutes.' }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: humans never see this field. Pretend success so bots don't retry.
  if (str(body.website, 200)) return NextResponse.json({ ok: true })

  const topic = str(body.topic, 20)
  const lead = {
    topic: (Object.hasOwn(TOPICS, topic) ? topic : '') as Topic | '',
    name: str(body.name, LIMITS.name),
    email: str(body.email, LIMITS.email),
    company: str(body.company, LIMITS.company),
    message: str(body.message, LIMITS.message),
    source: str(body.source, LIMITS.source),
  }
  if (!lead.topic || !lead.name || !EMAIL.test(lead.email) || lead.message.length < MIN_MESSAGE) {
    return NextResponse.json(
      { ok: false, error: 'Pick a topic and add your name, a valid email and a short message.' },
      { status: 400 }
    )
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, ...lead, topicLabel: TOPICS[lead.topic].label }),
      signal: AbortSignal.timeout(10_000),
    })
    const out = (await res.json().catch(() => null)) as { ok?: boolean } | null
    if (!res.ok || !out?.ok) throw new Error(`webhook ${res.status}`)
  } catch (err) {
    console.error('lead: forward failed', err)
    return NextResponse.json({ ok: false, error: 'Could not send right now.' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
