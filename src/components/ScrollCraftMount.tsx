'use client'

import Script from 'next/script'
import { useEffect } from 'react'

declare global {
  interface Window {
    ScrollCraft?: { mount: (root: Element) => { destroy: () => void } }
  }
}

// Loads the scroll-craft engine (public/scrollcraft, unmodified) and drives the
// page's signature move: each .redact bar draws from its own viewport position.
export function ScrollCraftMount() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bars = Array.from(document.querySelectorAll<HTMLElement>('.redact'))
    let frame = 0
    const draw = () => {
      frame = 0
      const vh = innerHeight
      for (const el of bars) {
        const top = el.getBoundingClientRect().top
        // 0 while the word sits below 82% of the viewport, 1 by 60%.
        const r = Math.min(1, Math.max(0, (vh * 0.82 - top) / (vh * 0.22)))
        el.style.setProperty('--r', r.toFixed(3))
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    draw()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <Script
      src="/scrollcraft/scrollcraft.js"
      strategy="afterInteractive"
      onReady={() => {
        window.ScrollCraft?.mount(document.body)
      }}
    />
  )
}
