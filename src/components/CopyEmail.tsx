'use client'

import { useEffect, useState } from 'react'
import { LINKS } from '@/lib/links'

// mailto: does nothing on machines without a mail app; copying always works.
export function CopyEmail({ className = 'btn btn--line' }: { className?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const t = setTimeout(() => setState('idle'), 2000)
    return () => clearTimeout(t)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.emailAddress)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed, select the address' : 'Copy email'}</span>
    </button>
  )
}
