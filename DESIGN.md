---
name: Daryl Guerzon, Release Ledger
description: A personal portfolio set as a living changelog. Ink black ground, one committed PH100 purple, bone type.
colors:
  ink-black: "#0d0c11"
  ink-surface: "#17151e"
  bone: "#f1ece4"
  dusk-lilac: "#b9b1c7"
  ph100-purple: "#7b2cff"
  purple-text: "#ab84ff"
  live-violet: "#9157ff"
  lilac-mist: "#eadfff"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(4.2rem, 1.6rem + 8vw, 9.25rem)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.4rem + 4.5vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline-close:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 1.2rem + 6vw, 7.5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 1.2rem + 2.2vw, 3.25rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  stat:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 1.4rem + 1.4vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  lede:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 0.95rem + 1.1vw, 1.9rem)"
    fontWeight: 400
    lineHeight: 1.22
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.78rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  cell: "2px"
  stamp: "3px"
  control: "4px"
  image: "6px"
  plate: "8px"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 4.5vw, 4rem)"
  bar: "3.5rem"
  release: "clamp(3rem, 6vw, 5rem)"
  chapter: "clamp(4rem, 9vw, 8rem)"
  close: "clamp(4rem, 10vw, 8rem)"
components:
  button-solid:
    backgroundColor: "{colors.ph100-purple}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 1.25rem"
    height: "2.875rem"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 1.25rem"
    height: "2.875rem"
  button-line-hover:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink-black}"
  release-stamp:
    backgroundColor: "{colors.ph100-purple}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.stamp}"
    padding: "0.3rem 0.65rem"
  cred-pill:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.8rem"
  cred-pill-ph100:
    backgroundColor: "{colors.ph100-purple}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.8rem"
  ledger-cell-live:
    backgroundColor: "{colors.live-violet}"
    rounded: "{rounded.cell}"
    height: "1.15rem"
  release-peak:
    backgroundColor: "{colors.ph100-purple}"
    textColor: "{colors.white}"
    padding: "clamp(3rem, 6vw, 5rem) 0"
  close:
    backgroundColor: "{colors.ph100-purple}"
    textColor: "{colors.white}"
    padding: "clamp(4rem, 10vw, 8rem) clamp(1rem, 4.5vw, 4rem) 2rem"
  plate-frame:
    backgroundColor: "{colors.ink-surface}"
    rounded: "{rounded.plate}"
---

# Design System: Daryl Guerzon, Release Ledger

## Overview

**Creative North Star: "The Living Changelog"**

The page is Daryl's release history. His name is the latest release, stamped `Latest v2026.12` directly beneath it; every system he shipped is an entry with a metadata rail, change notes ("What I decided"), and a dependency line ("Built with"). The first viewport is a person, then proof: name, portrait on a purple slab, PH100 pill, and a sixteen-month ledger where each row links to its release. A recruiter or client meets the person, sees shipping, reads releases, and emails him.

The world is ink black with bone type and one committed purple, the PH100 purple, which marks what went live. It is dense where evidence lives (ledger, metadata rails, stat strips) and loud only at three moments: the name, the peak release on a full-bleed purple field, and the closing ask on purple. It refuses the dev-portfolio card grid and the dark-neon hero: there are no cards around releases, no glows, no gradients.

Technically, the vendored ScrollCraft engine (`src/app/scrollcraft.css`, `public/scrollcraft/`, unmodified) is the base layer: it supplies resets, focus rings, selection, easing and duration tokens, and the reveal/count-up behaviors. Every visual token below is the override in `src/app/globals.css`; never document or edit the engine's own palette as the system.

**Key Characteristics:**
- Ink black ground, bone type, one purple. Purple means "went live" or "this is the person".
- One grotesk (Bricolage Grotesque) carries every voice; JetBrains Mono is reserved for release metadata.
- Releases are rows separated by hairlines, never cards.
- Client names are redacted as drawn censor bars; the engineering is not.
- Imagery is recreated HTML mockups with fictional data and embedded provenance, never production screenshots.

## Colors

A near-monochrome dark world with one saturated violet that is spent deliberately.

### Primary
- **PH100 Purple** (`ph100-purple`): the committed field. Full-bleed ground of the peak release and the closing section, the hero portrait slab bleeding off the top-right edge, the `Latest` release stamp, the PH100 credential pill, the solid button, the skip link, and (through the engine's `--sc-accent`) focus rings and text selection on black. Text on it is white.
- **Purple Text** (`purple-text`): the purple re-tuned to read as text on ink black (6.4:1). Release ids in the rail, chapter release counts, link hover, the "N more decisions" toggle, engagement and tool category labels. Never use PH100 Purple itself for small text on black.
- **Live Violet** (`live-violet`): the "went live" cell in the ledger and the status dot in each release rail. A lighter step of the purple so a single cell reads against black at 1.15rem.

### Neutral
- **Ink Black** (`ink-black`): page ground, top bar, and the inverse ink on purple fields (status dot, redaction bar, link hover, selection background).
- **Ink Surface** (`ink-surface`): the only raised tone; behind mockup plates and thumbnails while they load.
- **Bone** (`bone`): primary type, the redaction bar on black, the line button's hover fill, and (at 72%) the "building" ledger cell.
- **Dusk Lilac** (`dusk-lilac`): secondary text, tinted toward the purple rather than flat gray. Rails, intros, captions, stat labels.
- **Lilac Mist** (`lilac-mist`): secondary text on purple fields; replaces Dusk Lilac inside the peak release and the close.
- **Hairlines** (bone at 12% and 22% via `color-mix`, from the engine): section and release dividers, decision-list rules, thumbnail borders. On purple fields the hairline becomes white at 22% to 30%.

### Named Rules
**The Went-Live Rule.** Purple marks what shipped or who shipped it: the live month, the live status, the latest release, the PH100 credential, the peak release, the ask. It never decorates a neutral element.

**The Two Fields Rule.** The purple full-bleed *field* appears exactly twice per page: the peak release (`isPeak`, one project) and the close. The hero portrait slab is the only other purple area, and it is a contained slab, not a section ground.

**The Ink Selection Rule.** On a purple field, selection is ink black with white text, focus rings are white, and every ink-on-black device (status dot, redaction bar) flips to ink black.

## Typography

**Display Font:** Bricolage Grotesque (variable, with system-ui fallback), loaded via `next/font` as `--font-display`
**Body Font:** Bricolage Grotesque (same family; its optical sizes hold from the 148px name to 15px body)
**Label/Mono Font:** JetBrains Mono (400, 600), loaded as `--font-mono`

**Character:** a warm, slightly quirky grotesk that can shout at 800 weight with tight negative tracking, paired with a mono that reads as version control output: tags, dates, versions, statuses.

### Hierarchy
- **Display** (800, clamp to 9.25rem, 0.84): the name only, set on two lines with a slight negative left offset.
- **Headline** (800, clamp to 5.75rem, 0.92): chapter headings ("Running in production", "Lab", "How I work"). The closing ask runs a step larger (to 7.5rem, 0.9, max 12ch).
- **Title** (750, clamp to 3.25rem, 1.02, max 24ch): each release title.
- **Stat** (800, clamp to 2.75rem, 1, tabular numerals): numeric outcomes; a leading integer counts up on entry.
- **Lede** (400, clamp to 1.9rem, 1.22, max 30ch): the one-line hero lede.
- **Body** (400, 1.125rem, 1.6, 68 to 72ch): release descriptions and decision text.
- **Label** (mono, 0.7 to 0.875rem): release stamp, ledger, release rail, credential pills, captions, "Built with" line, footer.

### Named Rules
**The Mono Is Metadata Rule.** JetBrains Mono sets only release metadata: ids, dates, versions, statuses, counts, stack lists, captions. Buttons, headings, body and the decision toggle use the display face.

**The Stamp After The Name Rule.** Nothing sits above a heading. The release stamp follows the name; chapter counts follow the chapter intro; the release rail sits beside the title, not over it. No eyebrows or kickers.

## Layout

A single scrolling page with a sticky 3.5rem top bar and a fluid side gutter (`gutter`). There is no max-width container; content runs gutter to gutter and the purple fields bleed past it.

- **Hero:** two columns (`1fr` and `minmax(18rem, 34%)`). The portrait slab pulls out with a negative right margin to touch the viewport edge. The ledger spans full width beneath: a 12rem label column plus 16 equal month cells, an axis row of month initials, and a legend (building / went live).
- **Chapters:** a two-column head (heading left, intro and release count right, bottom-aligned), then releases.
- **Release:** a 13rem sticky metadata rail beside a body column, separated from the previous release by a hairline and `release` vertical padding.
- **Readme and close:** two-column grids that collapse to one.

**Responsive:** at 900px the hero stacks and the portrait slab becomes a full-width row bleeding both edges, the ledger label column shrinks to 7.5rem. At 800px chapter heads, readme and close stack; releases reorder to title, then rail (now a wrapping inline row, not sticky), then body. At 640px the top bar drops section links and keeps the mark and Email me.

**Rhythm:** chapters open with `chapter` top padding; releases breathe on `release`; inside a release, blocks sit 1.5rem apart.

## Elevation & Depth

Flat. Depth comes from the purple fields interrupting the black, from hairlines, and from the one raised tone (Ink Surface) behind imagery. The engine's elevation scale is not used.

### Shadow Vocabulary
- **Portrait lift** (`box-shadow: 0 18px 40px -18px rgb(20 0 50 / 0.6)`): only on the hero portrait, to separate the photo from the purple slab.

The peak release uses `box-shadow: 0 0 0 100vmax` with `clip-path: inset(0 -100vmax)` as a full-bleed technique, not as elevation.

### Named Rules
**The No-Card Rule.** Releases, offers and tools are separated by hairlines and space, never by raised boxes. Only imagery gets a surface.

## Shapes

Small, tight corners that read as UI rather than softness: 2px on ledger cells and redaction bars, 3px on the release stamp and ledger rows, 4px on buttons and thumbnails, 6px on the portrait and lightbox image, 8px on the plate frame. The only round form is the credential pill (999px) and the 0.55rem status dot. Borders are 1px hairlines for structure and 1.5px `currentColor` strokes for line buttons and pills.

## Components

### Buttons
Confident and plain, set in the display face.
- **Shape:** 4px corners, 2.875rem min height (2.25rem in the top bar), 1.25rem side padding.
- **Solid:** PH100 Purple with white text; one per context (the hero Email me).
- **Line:** 1.5px `currentColor` stroke, transparent; fills bone with ink text on hover. Used for Download CV, Live site, Source on GitHub, and the top bar Email me.
- **States:** press nudges down 1px; color transitions use the engine's fast duration (160ms) and ease-out (`cubic-bezier(0.23, 1, 0.32, 1)`). Focus is the engine ring: 2px purple, 3px offset; white on purple fields.

### Release Stamp and Credential Pills
- **Release stamp:** a purple 3px-cornered `Latest` chip followed by the version (`v2026.12`) and a soft "tagged" date line, all mono, directly under the name.
- **Credential pills:** mono, 999px, 1.5px bone stroke at 40%. The PH100 pill alone is filled purple with white text.

### Navigation
A sticky ink-black bar with a bottom hairline: mono `daryl-guerzon` mark, section links in Dusk Lilac, and a line-button Email me at the right. The section under the reading line (observed at 30% from the top) gets bone text with a 2px purple underline offset 0.45em.

### Release Ledger (signature)
One row per production system across sixteen months. Cells are 1.15rem, 2px corners: empty at bone 9%, building at bone 72%, went live in Live Violet. Each row is a link to its release; hover turns the label Purple Text and the building cells solid bone. On load, filled cells scale in from 20% width over 900ms with a 22ms per-cell stagger, skipped under reduced motion.

### Release Entry
- **Rail (mono):** release id in Purple Text, status with a Live Violet dot, type, period, credential. Word-only outcomes ("Shipped", "Live for the actual wedding day") also go here, display face, value in bone.
- **Body:** title, redaction note when the title is redacted, description, then a stat strip only when at least one outcome is numeric, then the plate, then decisions, then "Built with".
- **Stat strip:** auto-fit columns (min 11rem) above a hairline; value in Stat type, label in Dusk Lilac.
- **Decisions ("What I decided"):** an unnumbered list; each item has a 1px left hairline and 1rem indent. The first three show; the rest sit behind an underlined Purple Text "N more decisions" toggle.
- **Peak variant:** the same entry on the full-bleed purple field, with Lilac Mist as secondary text and inverse ink devices.

### Redaction Bar (signature)
`[[client]]` in project copy renders as a mono, uppercase, half-size span whose DOM text is only "redacted" (plus a screen-reader "client name redacted"). A bone bar (ink black on purple) covers it and draws from left to right as it scrolls from 82% to 60% of the viewport height; under reduced motion it is simply drawn. A redacted title is followed by a mono note with a small bar glyph: "Client details are redacted on purpose. The engineering is not."

### Plate (imagery)
A lead image (16:10, top-anchored) in an 8px Ink Surface frame, a scrolling strip of 8rem thumbnails at 70% opacity (full on hover/focus), and a mono caption that always states "Recreated interface with fictional sample data." Any image opens a lightbox (ink at 95%, keyboard arrows and Escape).

**Imagery system:** every plate image is produced by `mockups/render.mjs` from HTML in `mockups/<project-id>/` (shared primitives in `mockups/_kit/kit.css`, per-project `_theme.css`, numbered screens, and a `hero.html` composite that leads). Screens render at 1440x900, the hero at 1600x1000, at 2x, to `public/images/projects/<id>/`. Each JPEG carries a provenance comment ("HTML recreation with fictional sample data, not a production screenshot"). Mockup rules: no real client or employer data of any kind; show real features and the decisions listed in the project data; fill the frame; each product has its own font and palette (no Inter, no purple-to-blue gradients, no neon glow, no emoji); no em dashes or lorem ipsum. Projects without a safe de-branded demo ship without a plate.

### Close
The second purple field: the ask at headline-close size ("Ship the next release with me."), the email as a large underlined link (3px underline) that turns ink black on hover, credentials and availability in two columns over a white hairline, and a mono footer.

## Do's and Don'ts

### Do:
- **Do** put the release stamp after the name and keep every heading free of anything stacked above it.
- **Do** route outcomes by type: numeric outcomes get the stat strip; word-only outcomes go in the metadata rail.
- **Do** write client names as `[[client]]` so they render as a redaction bar whose DOM text is only "redacted".
- **Do** use Purple Text (`#ab84ff`), not PH100 Purple, for small purple text on ink black.
- **Do** flip inverse devices on purple fields: ink black selection, white focus rings, ink black status dots and redaction bars, Lilac Mist secondary text.
- **Do** caption every mockup as a recreated interface with fictional data, and render it through `mockups/render.mjs` so provenance is embedded.
- **Do** respect reduced motion: ledger cells appear without animation and redaction bars are drawn outright.

### Don't:
- **Don't** add a third purple field; the peak release and the close are the only full-bleed purple grounds.
- **Don't** number or badge decision lists; they are unnumbered with a left hairline.
- **Don't** set buttons, headings or body copy in JetBrains Mono.
- **Don't** wrap releases in cards, add glows, or use gradients; the world is flat ink, hairlines and one purple.
- **Don't** ship a real client name, logo, domain, person or record anywhere, including inside mockup images.
- **Don't** use production screenshots or the official PH100 cards (they print the employer's name) as imagery.
- **Don't** re-theme by editing `scrollcraft.css`; override its `--sc-*` tokens in `globals.css`.
