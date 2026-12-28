// Shared sidebar for the Timekeeper screens. Usage: <aside class="side" data-on="Dashboard|My time|Task time report|Business rules"></aside>
(() => {
  const side = document.currentScript.previousElementSibling
  const on = side.dataset.on
  const i = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
  const ico = {
    dash: i('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'),
    proj: i('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    task: i('<path d="m3 7 2 2 4-4M3 17l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'),
    content: i('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>'),
    people: i('<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>'),
    rep: i('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    set: i('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  }
  const groups = [
    ['Dashboard', ico.dash, []],
    ['Projects', ico.proj, []],
    ['Tasks', ico.task, []],
    ['Content', ico.content, []],
    ['Employees', ico.people, ['Directory', 'People admin']],
    ['Reports', ico.rep, ['Task time report', 'My time', 'Time corrections']],
    ['Settings', ico.set, ['Business rules', 'Notifications']],
  ]
  const owner = (g) => g[0] === on || g[2].includes(on)
  side.innerHTML = `
    <div class="side__brand"><span class="side__logo"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg></span>Timekeeper</div>
    ${groups.map((g) => `
      <div class="nav ${g[0] === on ? 'is-on' : owner(g) ? 'is-open' : ''}" ${g[0] === on ? 'style="background:rgb(255 255 255 / 0.09);color:#fff"' : ''}>${g[1]}${g[0]}${g[2].length ? `<svg class="nav__count" style="width:12px;height:12px;color:#6c7f9c;${owner(g) ? 'transform:rotate(180deg)' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>` : ''}</div>
      ${owner(g) ? g[2].map((s) => `<div class="sub ${s === on ? 'is-on' : ''}">${s}</div>`).join('') : ''}`).join('')}
    <div class="side__foot">
      <span class="avatar" style="background:#2fb39f;color:#10213d">${side.dataset.who || 'MM'}</span>
      <div><div style="font-weight:600;color:#fff">${side.dataset.name || 'Margarete Mendoza'}</div><div class="faint" style="font-size:11px">${side.dataset.role || 'Strategist · Paid social'}</div></div>
    </div>
    <div class="ver">v4.2.0 · Asia/Manila</div>`
})()
