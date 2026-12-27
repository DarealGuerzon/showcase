'use client'

import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'

// Screenshot plate: one lead image plus a thumbnail strip; any image opens the lightbox.
export function Plate({ shots, title }: { shots: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)),
    [shots.length]
  )

  useEffect(() => {
    if (open === null) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
    }
  }, [open, close, step])

  const alt = (i: number) => `${title}, mockup ${i + 1} of ${shots.length}`

  return (
    <figure className="plate" data-sc-in>
      <div className="plate__frame">
        <button className="plate__lead" onClick={() => setOpen(0)} aria-label={`Enlarge ${alt(0)}`}>
          <Image src={shots[0]} alt={alt(0)} width={1600} height={1000} sizes="(max-width: 1100px) 100vw, 70vw" />
        </button>
      </div>
      {shots.length > 1 && (
        <div className="plate__strip">
          {shots.slice(1).map((src, i) => (
            <button key={src} className="plate__thumb" onClick={() => setOpen(i + 1)} aria-label={`Enlarge ${alt(i + 1)}`}>
              <Image src={src} alt="" width={240} height={150} sizes="120px" />
            </button>
          ))}
        </div>
      )}
      <figcaption>
        Recreated interface with fictional sample data. {shots.length} images; select one to enlarge.
      </figcaption>

      {open !== null &&
        createPortal(
          <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt(open)} onClick={close}>
            <Image
              src={shots[open]}
              alt={alt(open)}
              width={2400}
              height={1500}
              sizes="92vw"
              onClick={(e) => e.stopPropagation()}
            />
            <button className="lightbox__close" onClick={close} autoFocus>
              Close
            </button>
            {shots.length > 1 && (
              <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => step(-1)}>Prev</button>
                <span>
                  {open + 1} / {shots.length}
                </span>
                <button onClick={() => step(1)}>Next</button>
              </div>
            )}
          </div>,
          document.body
        )}
    </figure>
  )
}
