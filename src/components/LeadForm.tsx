'use client'

import { useState, type FormEvent } from 'react'
import { LEAD_LIMITS, MIN_MESSAGE, TOPICS, type Topic } from '@/lib/leads'
import { LINKS } from '@/lib/links'

type Status = { kind: 'idle' | 'sending' } | { kind: 'sent'; name: string } | { kind: 'error'; message: string }

// Where the visitor came from: the utm_source of a tagged application link, else the referring site.
function leadSource() {
  const utm = new URLSearchParams(location.search).get('utm_source')
  if (utm) return `utm:${utm}`
  try {
    return document.referrer ? new URL(document.referrer).hostname : 'direct'
  } catch {
    return 'direct'
  }
}

export function LeadForm() {
  const [topic, setTopic] = useState<Topic>('quote')
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: leadSource() }),
      })
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !out.ok) throw new Error(out.error || 'Could not send right now.')
      setStatus({ kind: 'sent', name: String(data.name).split(' ')[0] })
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Could not send right now.' })
    }
  }

  if (status.kind === 'sent') {
    return (
      <p className="lead__done" role="status">
        Thanks, {status.name}. Your message is in, and I reply within two working days, usually sooner.
      </p>
    )
  }

  return (
    <form className="lead" onSubmit={submit}>
      <fieldset className="lead__topics">
        <legend>What is it about?</legend>
        {(Object.keys(TOPICS) as Topic[]).map((t) => (
          <label key={t} className="lead__topic">
            <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} />
            <span>{TOPICS[t].label}</span>
          </label>
        ))}
      </fieldset>

      <div className="lead__fields">
        <label>
          Name
          <input name="name" required maxLength={LEAD_LIMITS.name} autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={LEAD_LIMITS.email} autoComplete="email" />
        </label>
        <label>
          <span>
            Company <span className="lead__opt">optional</span>
          </span>
          <input name="company" maxLength={LEAD_LIMITS.company} autoComplete="organization" />
        </label>
        <label className="lead__wide">
          Message
          <textarea
            name="message"
            required
            rows={5}
            minLength={MIN_MESSAGE}
            maxLength={LEAD_LIMITS.message}
            placeholder={TOPICS[topic].prompt}
          />
        </label>
        {/* Honeypot: hidden from people and screen readers; bots fill it and get silently dropped. */}
        <div className="lead__hp" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <div className="lead__foot">
        <button type="submit" className="btn lead__send" disabled={status.kind === 'sending'}>
          {status.kind === 'sending' ? 'Sending…' : 'Send'}
        </button>
        <p className="lead__note">Used only to reply to you. No newsletters, no sharing.</p>
      </div>
      {status.kind === 'error' && (
        <p className="lead__error" role="alert">
          {status.message} Email me at <a href={LINKS.email}>{LINKS.emailAddress}</a> instead.
        </p>
      )}
    </form>
  )
}
