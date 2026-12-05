// Minimal SVG chart helpers: line, horizontal bar, dumbbell.
(function () {
// Thin marks, recessive grid, hover tooltips, data-table fallback.
const NS = 'http://www.w3.org/2000/svg';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const resolveVars = (html, el) => {
  const cs = getComputedStyle(el.closest('.viz-root') || el);
  return html.replace(/var\((--[\w-]+)\)/g, (m, n) => cs.getPropertyValue(n).trim() || m);
};

function tipFor(el) {
  const root = el.closest('.viz-root');
  let tip = root.querySelector(':scope > .tip');
  if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; root.appendChild(tip); }
  return {
    show(html, evt) {
      tip.innerHTML = html; tip.style.opacity = 1;
      const r = root.getBoundingClientRect();
      let x = evt.clientX - r.left + 14, y = evt.clientY - r.top + 14;
      const w = tip.offsetWidth;
      if (x + w > r.width - 8) x = evt.clientX - r.left - w - 14;
      tip.style.left = x + 'px'; tip.style.top = y + 'px';
    },
    hide() { tip.style.opacity = 0; }
  };
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}

/* ---------- Line chart ---------- */
function lineChart(el, { labels, series, yMax, yFmt = v => v, unit = '', marker }) {
  const W = 560, H = 250, m = { t: 14, r: 64, b: 28, l: 40 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const max = yMax || niceMax(Math.max(...series.flatMap(s => s.values)));
  const x = i => m.l + (labels.length === 1 ? iw / 2 : i * iw / (labels.length - 1));
  const y = v => m.t + ih - v / max * ih;
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(el.dataset.title || 'Line chart')}">`;
  for (let k = 0; k <= 4; k++) {
    const v = max * k / 4, yy = y(v);
    svg += `<line x1="${m.l}" x2="${W - m.r}" y1="${yy}" y2="${yy}" stroke="var(--grid)" stroke-width="1"/>`;
    svg += `<text x="${m.l - 8}" y="${yy + 4}" text-anchor="end">${yFmt(v)}</text>`;
  }
  labels.forEach((l, i) => { if (i % Math.ceil(labels.length / 6) === 0 || i === labels.length - 1) svg += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${esc(l)}</text>`; });
  if (marker) {
    const mx = x(marker.index);
    svg += `<line x1="${mx}" x2="${mx}" y1="${m.t}" y2="${m.t + ih}" stroke="var(--text-secondary)" stroke-width="1" stroke-dasharray="3 3"/>`;
    svg += `<text x="${mx + 5}" y="${m.t + 10}">${esc(marker.label)}</text>`;
  }
  series.forEach(s => {
    const d = s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('');
    svg += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" ${s.dashed ? 'stroke-dasharray="5 4"' : ''}/>`;
    const li = s.values.length - 1;
    svg += `<circle cx="${x(li)}" cy="${y(s.values[li])}" r="4" fill="${s.color}" stroke="var(--surface-1)" stroke-width="2"/>`;
    svg += `<text class="lbl" x="${x(li) + 9}" y="${y(s.values[li]) + 4}">${yFmt(s.values[li])}${unit}</text>`;
  });
  svg += `<line class="xh" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" stroke="var(--text-secondary)" stroke-width="1" opacity="0"/>`;
  svg += `<rect class="hit" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/></svg>`;
  el.innerHTML = resolveVars(svg, el);
  const tip = tipFor(el), s = el.querySelector('svg'), xh = s.querySelector('.xh');
  s.querySelector('.hit').addEventListener('mousemove', evt => {
    const pt = s.createSVGPoint(); pt.x = evt.clientX; pt.y = evt.clientY;
    const p = pt.matrixTransform(s.getScreenCTM().inverse());
    const i = Math.max(0, Math.min(labels.length - 1, Math.round((p.x - m.l) / iw * (labels.length - 1))));
    xh.setAttribute('x1', x(i)); xh.setAttribute('x2', x(i)); xh.setAttribute('opacity', .5);
    tip.show(`<b>${esc(labels[i])}</b><br>` + series.map(se => `${esc(se.name)}: <b>${yFmt(se.values[i])}${unit}</b>`).join('<br>'), evt);
  });
  s.querySelector('.hit').addEventListener('mouseleave', () => { tip.hide(); xh.setAttribute('opacity', 0); });
}

/* ---------- Horizontal bar ---------- */
function hbarChart(el, { rows, color, fmt = v => v, max }) {
  const W = 460, rowH = 34, m = { t: 4, r: 52, b: 4, l: 150 };
  const H = m.t + m.b + rows.length * rowH, iw = W - m.l - m.r;
  const mx = max || Math.max(...rows.map(r => r.value));
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(el.dataset.title || 'Bar chart')}">`;
  svg += `<line x1="${m.l}" x2="${m.l}" y1="${m.t}" y2="${H - m.b}" stroke="var(--grid)"/>`;
  rows.forEach((r, i) => {
    const yy = m.t + i * rowH, bh = Math.min(16, rowH - 14), w = Math.max(2, r.value / mx * iw), by = yy + (rowH - bh) / 2;
    svg += `<text x="${m.l - 10}" y="${yy + rowH / 2 + 4}" text-anchor="end">${esc(r.label)}</text>`;
    svg += `<path d="M${m.l},${by} h${w - 4} a4,4 0 0 1 4,4 v${bh - 8} a4,4 0 0 1 -4,4 h${-(w - 4)} z" fill="${r.color || color}"/>`;
    svg += `<text class="lbl" x="${m.l + w + 7}" y="${yy + rowH / 2 + 4}">${fmt(r.value)}</text>`;
    svg += `<rect class="hit" data-i="${i}" x="0" y="${yy}" width="${W}" height="${rowH}" fill="transparent"/>`;
  });
  el.innerHTML = resolveVars(svg + '</svg>', el);
  const tip = tipFor(el);
  el.querySelectorAll('.hit').forEach(h => {
    h.addEventListener('mousemove', e => { const r = rows[+h.dataset.i]; tip.show(`<b>${esc(r.label)}</b><br>${fmt(r.value)}${r.note ? ' · ' + esc(r.note) : ''}`, e); });
    h.addEventListener('mouseleave', () => tip.hide());
  });
}

/* ---------- Dumbbell (before → after) ---------- */
function dumbbell(el, { rows, names, colors, fmt = v => v + '%', min = 0, max = 100, threshold }) {
  const W = 520, rowH = 40, m = { t: 22, r: 44, b: 22, l: 160 };
  const H = m.t + m.b + rows.length * rowH, iw = W - m.l - m.r;
  const x = v => m.l + (v - min) / (max - min) * iw;
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(el.dataset.title || 'Dumbbell chart')}">`;
  for (let v = min; v <= max; v += 20) {
    svg += `<line x1="${x(v)}" x2="${x(v)}" y1="${m.t - 6}" y2="${H - m.b}" stroke="var(--grid)"/>`;
    svg += `<text x="${x(v)}" y="${H - 6}" text-anchor="middle">${v}%</text>`;
  }
  if (threshold != null) {
    svg += `<line x1="${x(threshold)}" x2="${x(threshold)}" y1="${m.t - 10}" y2="${H - m.b}" stroke="var(--text-primary)" stroke-width="1" stroke-dasharray="4 3"/>`;
    svg += `<text x="${x(threshold)}" y="${m.t - 12}" text-anchor="middle" class="lbl">Gate ${threshold}%</text>`;
  }
  rows.forEach((r, i) => {
    const yy = m.t + i * rowH + rowH / 2;
    svg += `<text x="${m.l - 12}" y="${yy + 4}" text-anchor="end">${esc(r.label)}</text>`;
    svg += `<line x1="${x(r.a)}" x2="${x(r.b)}" y1="${yy}" y2="${yy}" stroke="var(--grid)" stroke-width="4" stroke-linecap="round"/>`;
    if (r.gate != null) svg += `<line x1="${x(r.gate)}" x2="${x(r.gate)}" y1="${yy - 11}" y2="${yy + 11}" stroke="var(--text-primary)" stroke-width="2"/>`;
    svg += `<text class="lbl" x="${x(Math.max(r.a, r.b, r.gate ?? 0)) + 10}" y="${yy + 4}">${fmt(r.b)}</text>`;
    svg += `<circle cx="${x(r.a)}" cy="${yy}" r="6" fill="${colors[0]}" stroke="var(--surface-1)" stroke-width="2"/>`;
    svg += `<circle cx="${x(r.b)}" cy="${yy}" r="6" fill="${colors[1]}" stroke="var(--surface-1)" stroke-width="2"/>`;
    svg += `<rect class="hit" data-i="${i}" x="0" y="${yy - rowH / 2}" width="${W}" height="${rowH}" fill="transparent"/>`;
  });
  el.innerHTML = resolveVars(svg + '</svg>', el);
  const tip = tipFor(el);
  el.querySelectorAll('.hit').forEach(h => {
    h.addEventListener('mousemove', e => { const r = rows[+h.dataset.i]; tip.show(`<b>${esc(r.label)}</b><br>${esc(names[0])}: ${fmt(r.a)}<br>${esc(names[1])}: <b>${fmt(r.b)}</b>${r.gate != null ? '<br>Gate: ' + fmt(r.gate) : ''}`, e); });
    h.addEventListener('mouseleave', () => tip.hide());
  });
}

/* ---------- Table view + TOC ---------- */
function bindTableToggles() {
  document.querySelectorAll('.table-toggle').forEach(btn => {
    const target = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const open = target.classList.toggle('show');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Hide data table' : 'Show data table';
    });
  });
}

function bindToc() {
  const links = [...document.querySelectorAll('.toc a')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { links.forEach(l => l.classList.remove('active')); map.get(en.target.id)?.classList.add('active'); } });
  }, { rootMargin: '-30% 0px -65% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

window.Charts = { lineChart, hbarChart, dumbbell, bindTableToggles, bindToc };
})();
