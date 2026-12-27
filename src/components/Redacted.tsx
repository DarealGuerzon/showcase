import { Fragment } from 'react'

// Renders [[client]] as a censor bar. The DOM only ever holds the word "redacted".
export function Redacted({ text }: { text: string }) {
  const parts = text.split('[[client]]')
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && (
            <span className="redact">
              <span className="sr-only">client name redacted</span>
              <span aria-hidden>redacted</span>
            </span>
          )}
        </Fragment>
      ))}
    </>
  )
}
