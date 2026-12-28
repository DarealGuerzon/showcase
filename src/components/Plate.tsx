'use client'

import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'

// Lead and lightbox share one `sizes`, so both resolve to the same cached file.
const SIZES = '(max-width: 1100px) 100vw, 92vw'

// Screenshot plate: thumbnails switch the lead image in place; the lead opens the lightbox.
export function Plate({ shots, title }: { shots: string[]; title: string }) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  // First hover/focus starts loading the hidden shots, so switching and zooming are instant.
  const [warm, setWarm] = useState(false)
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

  // Closing the lightbox leaves the plate on the shot the visitor was viewing.
  useEffect(() => {
    if (open !== null) setActive(open)
  }, [open])

  const alt = (i: number) => `${title}, mockup ${i + 1} of ${shots.length}`

  return (
    <figure className="plate" data-sc-in onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)}>
      <div className="plate__frame">
        <button className="plate__lead" onClick={() => setOpen(active)} aria-label={`Enlarge ${alt(active)}`}>
          {shots.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={alt(i)}
              hidden={i !== active}
              width={1600}
              height={1000}
              sizes={SIZES}
              loading={i === 0 || warm ? 'eager' : 'lazy'}
            />
          ))}
        </button>
      </div>
      {shots.length > 1 && (
        <div className="plate__strip">
          {shots.map((src, i) => (
            <button
              key={src}
              className="plate__thumb"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={`Show ${alt(i)}`}
            >
              <Image src={src} alt="" width={240} height={150} sizes="120px" />
            </button>
          ))}
        </div>
      )}
      <figcaption>
        Recreated interface with fictional sample data. {shots.length} images; pick a thumbnail to switch, select the
        image to enlarge.
      </figcaption>

      {open !== null &&
        createPortal(
          <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt(open)} onClick={close}>
            {/* All shots stay mounted; Prev/Next only toggles which one is visible. */}
            {shots.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={alt(i)}
                hidden={i !== open}
                width={2400}
                height={1500}
                sizes={SIZES}
                loading="eager"
                onClick={(e) => e.stopPropagation()}
              />
            ))}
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
