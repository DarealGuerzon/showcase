import { Project } from '@/types'
import { Redacted } from '@/components/Redacted'
import { Plate } from '@/components/Plate'
import { shotsFor } from '@/lib/shots'

const VISIBLE_DECISIONS = 3

// A leading integer counts up on entry; values like "3,404 → 975" render as-is.
function OutcomeValue({ value }: { value: string }) {
  const m = value.match(/^(\d[\d,]*)(.*)$/)
  if (!m || /\d/.test(m[2])) return <>{value}</>
  return (
    <>
      {/* The engine holds the visible number at 0 until it scrolls into view. */}
      <span className="sr-only">{value}</span>
      <span aria-hidden data-sc-count={`0 ${m[1]}`}>
        {m[1]}
      </span>
      <span aria-hidden>{m[2]}</span>
    </>
  )
}

// One project as a release entry: metadata rail, then the change notes.
export function Case({ project: p }: { project: Project }) {
  const decisions = p.decisions ?? []
  const shown = decisions.slice(0, VISIBLE_DECISIONS)
  const rest = decisions.slice(VISIBLE_DECISIONS)
  const plainTitle = p.title.replace('[[client]]', 'a client')
  const shots = shotsFor(p.id)
  // Word-only outcomes ("Shipped") read as headings at stat size; they belong in the rail.
  const numeric = p.outcomes.some((o) => /^\d/.test(o.value))

  return (
    <article id={p.id} className={`rel${p.isPeak ? ' rel--peak' : ''}`}>
      <aside className="rel__meta">
        <span className="rel__tag">{p.id}</span>
        {p.status && (
          <span className="rel__status">
            <i aria-hidden /> {p.status}
          </span>
        )}
        <span>{p.typeLabel}</span>
        {p.period && <span>{p.period}</span>}
        {p.credential && <span>{p.credential}</span>}
        {!numeric &&
          p.outcomes.map((o) => (
            <span key={o.label} className="rel__outcome">
              <strong>{o.value}</strong> {o.label}
            </span>
          ))}
      </aside>

      <div className="rel__body">
        <h3 className="rel__title" data-sc-in>
          <Redacted text={p.title} />
        </h3>
        {p.title.includes('[[client]]') && (
          <p className="redaction-note">Client details are redacted on purpose. The engineering is not.</p>
        )}
        <p className="rel__lede">
          <Redacted text={p.description} />
        </p>

        {numeric && (
        <dl className="stats">
          {p.outcomes.map((o) => (
            <div key={o.label}>
              <dt>
                <OutcomeValue value={o.value} />
              </dt>
              <dd>{o.label}</dd>
            </div>
          ))}
        </dl>
        )}

        {shots.length > 0 && <Plate shots={shots} title={plainTitle} />}

        {decisions.length > 0 && (
          <section className="changes" aria-label={`Engineering decisions, ${plainTitle}`}>
            <h4>What I decided</h4>
            <ol>
              {shown.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ol>
            {rest.length > 0 && (
              <details>
                <summary>
                  {rest.length} more decision{rest.length > 1 ? 's' : ''}
                </summary>
                <ol>
                  {rest.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ol>
              </details>
            )}
          </section>
        )}

        <p className="deps">
          <span>Built with</span> {p.stack.join(' · ')}
        </p>
        {p.codePrivateNote && <p className="private-note">{p.codePrivateNote}</p>}
        {(p.liveUrl || p.repoUrl) && (
          <p className="btn-row">
            {p.liveUrl && (
              <a className="btn btn--line" href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                Live site
              </a>
            )}
            {p.repoUrl && (
              <a className="btn btn--line" href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                Source on GitHub
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  )
}
