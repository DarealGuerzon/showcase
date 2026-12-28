import Image from 'next/image'
import { chapters, ledger, ledgerMonths, projects } from '@/data/projects'
import { services, skillGroups } from '@/data/services'
import { LINKS, mailto } from '@/lib/links'
import { Case } from '@/components/Case'
import { CopyEmail } from '@/components/CopyEmail'
import { LeadForm } from '@/components/LeadForm'

export default function HomePage() {
  return (
    <>
      <section id="top" data-section className="hero">
        <div className="hero__grid">
          <div className="hero__copy">
            <h1 className="hero__name">
              Daryl
              <br />
              Guerzon
            </h1>
            <p className="hero__tag">
              <span className="tag-latest">Latest</span>
              <span>v2026.12</span>
              <span className="hero__tag-soft">tagged 23 Dec 2026, Quezon City</span>
            </p>
            <p className="hero__lede">
              Full-stack developer who ships the systems teams run their day on, then stays for day 90.
            </p>
            <ul className="creds" aria-label="Credentials">
              <li className="cred cred--ph100">PH100 2026, brightest minds under 30</li>
              <li className="cred">PhilDev and DICT Ideathon finalist</li>
              <li className="cred">BS Computer Engineering, FEU Tech</li>
            </ul>
            <p className="btn-row">
              <a className="btn btn--solid" href={LINKS.email}>
                Email me
              </a>
              <a className="btn btn--line" href={LINKS.cv} download>
                Download CV
              </a>
              <a className="btn btn--line" href="#quote">
                Request a quote
              </a>
            </p>
          </div>
          <figure className="hero__portrait">
            <Image
              src="/images/DP.png"
              alt="Daryl Guerzon"
              width={1024}
              height={1536}
              priority
              sizes="(max-width: 900px) 80vw, 400px"
            />
            <figcaption>author: Daryl N. Guerzon</figcaption>
          </figure>
        </div>

        <div className="ledger" role="group" aria-labelledby="ledger-title">
          <div className="ledger__head">
            <span id="ledger-title">Sep 2025 to Dec 2026, one row per system</span>
            <span className="ledger__legend">
              <i className="cell cell--build" aria-hidden /> building
              <i className="cell cell--live" aria-hidden /> went live
            </span>
          </div>
          {ledger.map((row, r) => (
            <a key={row.id} className="ledger__row" href={`#${row.id}`} aria-label={`${row.label}, read the release`}>
              <span className="ledger__label">{row.label}</span>
              {ledgerMonths.map((_, i) => (
                <i
                  key={i}
                  aria-hidden
                  style={{ ['--i' as string]: r * 2 + i }}
                  className={`cell${row.live === i ? ' cell--live' : row.build.includes(i) ? ' cell--build' : ''}`}
                />
              ))}
            </a>
          ))}
          <div className="ledger__row ledger__axis" aria-hidden>
            <span />
            {ledgerMonths.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      {chapters.map((ch) => {
        const items = projects.filter((p) => p.chapter === ch.id)
        return (
          <section key={ch.id} id={ch.id} data-section className="group" aria-labelledby={`${ch.id}-h`}>
            <header className="group__head">
              <h2 id={`${ch.id}-h`}>{ch.title}</h2>
              <p>{ch.intro}</p>
              <span className="group__count">{items.length} releases</span>
            </header>
            {items.map((p) => (
              <Case key={p.id} project={p} />
            ))}
          </section>
        )
      })}

      <section id="readme" data-section className="group readme" aria-labelledby="readme-h">
        <header className="group__head">
          <h2 id="readme-h">How I work</h2>
          <p>
            The plan gets written down first, numbers get measured before and after, and a handoff doc ships with the
            code. I use Claude Code and Cursor every day, to move faster, not to skip understanding.
          </p>
        </header>
        <div className="readme__cols">
          <dl className="offers">
            {services.map((s) => (
              <div key={s.id}>
                <dt>
                  {s.title} <span>{s.engagement}</span>
                </dt>
                <dd>{s.description}</dd>
              </div>
            ))}
          </dl>
          <dl className="tools">
            {skillGroups.map((g) => (
              <div key={g.category}>
                <dt>{g.category}</dt>
                <dd>{g.skills.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="close" aria-labelledby="close-h">
        <h2 id="close-h" className="close__ask">
          Ship the next release with me.
        </h2>
        <a className="close__email" href={LINKS.email}>
          {LINKS.emailAddress}
        </a>
        <p className="btn-row">
          <CopyEmail />
          <a className="btn btn--line" href={mailto('[Role] ')}>
            Email about a role
          </a>
          <a className="btn btn--line" href={mailto('[Project] ')}>
            Email about a project
          </a>
        </p>
        <div id="quote" className="close__lead">
          <div>
            <h3 className="close__lead-h">Request a quote or a call</h3>
            <p className="close__lead-sub">Tell me what you need. I reply within two working days.</p>
          </div>
          <LeadForm />
        </div>
        <div className="close__cols">
          <ul className="close__creds">
            <li>
              <strong>PH100 2026.</strong> StellarPH&apos;s annual list of the brightest minds under 30 in the
              Philippines.
            </li>
            <li>
              <strong>PhilDev and DICT Ideathon.</strong> Finalist with PoultryGuard.
            </li>
            <li>
              <strong>FEU Tech.</strong> BS Computer Engineering 2021 to 2025, Elite Scholar, Dean&apos;s Lister, MRSP
              National Robotics champion.
            </li>
          </ul>
          <p className="close__where">
            Full-stack developer at a digital marketing agency since September 2025. Quezon City, Philippines.
            Remote-friendly, 10 to 20 hours a week open for freelance builds.
          </p>
        </div>
        <footer className="close__foot">
          <span>© 2026 Daryl N. Guerzon</span>
          <nav aria-label="Elsewhere">
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={LINKS.cv} download>
              CV
            </a>
          </nav>
        </footer>
      </section>
    </>
  )
}
