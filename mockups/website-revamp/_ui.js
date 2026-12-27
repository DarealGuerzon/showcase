// Shared bits for the scorecard screens: header and a Lighthouse-style gauge.
window.tone = (s) => (s >= 90 ? '#2fcf78' : s >= 50 ? '#f5a524' : '#f2554b')
window.gauge = (score, size, stroke = 7, font) => {
  const r = 50 - stroke, c = 2 * Math.PI * r, col = tone(score)
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="${r}" fill="${col}" fill-opacity=".08" stroke="${col}" stroke-opacity=".18" stroke-width="${stroke}"/>
    <circle cx="50" cy="50" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round"
      stroke-dasharray="${(score / 100) * c} ${c}" transform="rotate(-90 50 50)"/>
    <text x="50" y="50" dy=".35em" text-anchor="middle" fill="${col}" font-family="Geist Mono, monospace" font-weight="500" font-size="${font || 30}">${score}</text>
  </svg>`
}
window.header = (on) => {
  const tabs = ['Scores', 'URL map', 'Build checks', 'Search']
  document.getElementById('hdr').innerHTML = `
    <div class="logo"><i><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0e1113" stroke-width="3" stroke-linecap="round"><path d="M4 20V12M10 20V6M16 20v-9M22 20H2"/></svg></i>Launch scorecard</div>
    <span class="proj"><span style="width:7px;height:7px;border-radius:50%;background:#2fcf78"></span>Site rebuild · 13 pages <span class="faint">&#9662;</span></span>
    <nav class="tabs">${tabs.map((t) => `<span class="tab ${t === on ? 'is-on' : ''}">${t}</span>`).join('')}</nav>
    <div class="hdr__right"><span class="badge" style="background:var(--good-soft);color:var(--good)"><i class="dot"></i>Live since 11 Dec 2026</span><span class="btn">Share report</span></div>`
}
