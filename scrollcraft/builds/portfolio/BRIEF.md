# BRIEF: Daryl Guerzon portfolio, December 2026 rebuild

**Self-authored under explicit creative delegation.** On 2026-12-22 Daryl chose
"Delegate to Claude" for creative direction. The decisions he made himself are
marked as his. Everything else is an authored decision bound by `PRODUCT.md`.

## What Daryl decided himself

- Use the scroll-craft skill, and make the site "look more modern and better".
- Add two new projects: a real estate CRM connected to several Google Sheets,
  and a website revamp.
- Redact client data: **fully anonymous**. No client names, logos, domains or
  records anywhere on the site.
- Add "Stellar PH 100 2026" as a **hero credential badge**. He gave no further
  details, so the badge shows the name and year and nothing invented.
- Keep Next.js and port the scroll-craft engine into it, instead of a standalone
  HTML build.
- Refresh the existing project details, which are months out of date.

## The eight topics (authored)

1. **Vibe:** a case file you can trust. Engineering casebook, printed and dense,
   restrained. References: a well-typeset court filing, a field notebook, the
   colophon page of a technical book.
   *Evidence:* PRODUCT.md says "voice is factual and engineering-forward".
2. **Journey:** who he is in one line, then the systems running in production,
   then client builds, then experiments and hardware, then how he works, then
   how to reach him.
3. **Energy curve:** quiet title page. The production chapter is dense and the
   loudest. Client and experiment chapters run lighter and faster. The colophon
   is quiet again.
4. **Feeling and the one moment:** see the curve below. The moment to remember
   is watching a real production CRM get redacted in front of you. The page
   names the client's industry, then a censor bar draws across the name.
5. **What no other site does:** the portfolio redacts its own client work in
   plain view, and that redaction is itself the proof of discretion.
6. **Range:** editorial and dense, not premium-minimal. Cool paper ground,
   cobalt accent, hard cuts to an ink ground for chapter breaks.
7. **One world or distinct scenes:** distinct chapters. This is a casebook, not
   a journey through a place.
8. **Assets on hand:** real screenshots for nine of the older projects in
   `public/images`, the portrait `DP.jpg`, and the CV PDF. Nothing is generated.
   The two new client projects ship text-only, because the CRM has no safe demo
   mode and the revamp's client branding appears on every page.

## Grammar

**Chaptered editorial (uniqueness.md 2.2).** A portfolio for skeptical,
time-boxed readers is long-form substance. The engineering decisions are the
product, and they read best as typeset prose.

Why the other seven grammars lost:
- **Filmic one-shot:** there is no single emotional arc. There are fifteen
  separate pieces of evidence.
- **Live surface:** most of the work is private. A fake running dashboard
  breaks the honesty rule.
- **Continuous world:** there is no geography to travel through.
- **Typographic poster:** the proof lives in dense detail, not in one sentence.
- **Gallery:** close, but gallery labels forbid argument, and the decisions
  are an argument.
- **Split stage:** there is no two-sided comparison.
- **Rhythmic cutlist:** too fast for a reader who has to judge depth.

## Journey

| # | Beat | What the visitor learns or feels |
|---|---|---|
| 1 | Recognition | A real person with a named credential, who builds production systems |
| 2 | Substance | Three systems that real teams run on, with numbers |
| 3 | Peak | A live brokerage CRM, redacted in front of them |
| 4 | Range | Client sites and products for real businesses |
| 5 | Curiosity | Experiments, AI agents, hardware |
| 6 | Trust | How he works, and what he offers |
| 7 | Commitment | One action: email him |

## Feeling curve (written before the score)

- **Title page:** composed respect. Caused by a large name set on bare paper,
  one plain claim, and the Stellar PH 100 badge.
- **Chapter I intertitle:** a breath before the weight. A hard cut to ink.
- **Chapter I spreads:** conviction. Real figures counting up inside the prose.
- **CRM spread (PEAK):** "oh, he actually protects the client". A censor bar
  draws across the client name while the engineering detail stays fully
  readable. It gets the largest span on the page.
- **Chapter II, client builds:** warmth. Paper ground, the human projects.
- **Chapter III, experiments:** play. Hardware, agents, a thesis.
- **Chapter IV, method:** quiet trust. Prose, no cards.
- **Colophon:** resolve. Small type, portrait, one email link set as running
  text.

**Peak:** "He showed me a CRM running a real brokerage, and redacted the client
right in front of me." It lives in Chapter I.

**Tell-someone sentence:** "It's the site where the developer blacks out his own
client names while he shows you how the system works."

**Authored silence:** the chapter intertitles. They are deliberate full-stops,
not dead scroll.

## Score

| Beat | Device | Why this one |
|---|---|---|
| Title page | `flow` + `in` (stagger) | Editorial hero is type on paper, no media |
| Chapter intertitles | `reveal` (wipe) | A hard change of ground is a chapter turn |
| Production spreads | `count` + `flow` | Real figures carry the claim inside prose |
| CRM peak | signature: redaction bars on `--sc-p` | The bespoke move |
| Media columns | `parallax` inside the column only | Depth without bleeding media under type |
| Close | `flow` + `in` | Colophon: quiet, holds, no button island |

Device families: flow/in, reveal, count, parallax, plus the signature. No
`scrub`, `spotlight` or `magnet`, because editorial bans them. No pinned
crossfade type. No continuous `drift`: grounds change as hard cuts per chapter.

## Signature move

**Live redaction.** Client-identifying words are typeset as `<span
class="redact">`. A censor bar scales across each one, driven by that spread's
scroll progress (`--sc-p`). The text under each bar is the literal word
"redacted", so the DOM never contains client data. Screen readers announce
"client name redacted". With reduced motion, the bars are drawn from the start.
