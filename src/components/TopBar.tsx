'use client'

import { useEffect, useState } from 'react'
import { LINKS } from '@/lib/links'
import { nav } from '@/data/projects'

// Sticky release bar: marks the section under the reading line.
export function TopBar() {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-30% 0px -69% 0px' }
    )
    document.querySelectorAll('[data-section]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <header className="bar">
      <a className="bar__mark" href="#top">
        daryl-guerzon
      </a>
      <nav aria-label="Sections">
        <ul className="bar__links">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={n.id === active ? 'true' : undefined}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="btn btn--line" href={LINKS.email}>
        Email me
      </a>
    </header>
  )
}
