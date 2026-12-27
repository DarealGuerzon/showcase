# Project mockups

Recreated interfaces for the portfolio, built as HTML and rendered to images.
They are **illustrations with fictional sample data**, not production
screenshots. The portfolio labels them that way.

```
node mockups/render.mjs              # render every project
node mockups/render.mjs bentahub     # render one project
```

Output: `public/images/projects/<project>/<file>.jpg` at 2x. Screens render at
1440x900 and `hero.html` at 1600x1000. Use `<meta name="mockup-size"
content="390x844">` to override the size (for example, a phone screen). Files
that start with `_` are partials and are never rendered.

## Folder layout

```
mockups/
  _kit/kit.css          shared primitives (app shell, cards, tables, badges, hero frame)
  <project-id>/         folder name = the project's id in src/data/projects.ts
    _theme.css          project fonts, colours, overrides
    01-<screen>.html    2 or 3 full screens, numbered in display order
    hero.html           the lead composite; renders last and <img>s the screens
```

`bentahub/` is the reference. Match its quality bar.

## Rules

1. **No real client or employer data, ever.** Use no client names, employer
   names, people, emails, phone numbers, addresses, domains, logos or real
   records. Invent everything, and keep the invented data plausible: Philippine
   peso and local names where the product is Philippine, realistic magnitudes,
   real-looking timestamps. Client systems get a neutral product name, for
   example "Brokerage OS" or "Approvals". Hero URL bars use neutral hosts such
   as `crm.example.com` or `app.example.com`.
2. **Show the real product.** Base each screen on the actual features, routes,
   nav labels and states in the project's repo and in `src/data/projects.ts`. A
   mockup exists to make a real engineering decision visible: a sync log, an
   RLS-scoped view, an audit trail, a fallback state. Pick screens that prove
   the decisions listed in projects.ts.
3. **Fill the frame.** No half-empty canvas. Use dense, believable content
   that is still readable at thumbnail size.
4. **Each product looks like itself.** Pick a font from Google Fonts and a
   palette per project in `_theme.css`. Avoid Inter (it reads as no decision),
   purple-to-blue AI gradients, neon glow and emoji. Use inline SVG for icons
   and charts.
5. **Copy:** no em dashes, no lorem ipsum.
6. **Hero composite:** the browser frame (`.browser`) holds the main screen as
   `<img src="../../public/images/projects/<id>/01-x.jpg">`. Add one or two
   `.float` panels that spotlight the project's signature decision. Floats may
   overlap the frame. Never cover the main screen's headline area. A phone
   frame (`.phone`) is allowed for mobile-first products.
7. **Look at every render.** Read the jpg after rendering. Fix clipping,
   overflow, empty regions and unreadable text, then render again.
