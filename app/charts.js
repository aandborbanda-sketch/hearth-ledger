// Charts drawn as plain SVG and CSS — no library, no network.
// donutChart: a spending-share donut. monthlyBars: income vs spending bars.

export function donutChart(segments) {
  // segments: [{label, value, color}] — values must be positive.
  const total = segments.reduce((s, x) => s + x.value, 0);
  if (total <= 0) return '<p class="muted">No spending to show yet.</p>';
  const r = 70;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const rings = segments.map((seg) => {
    const frac = seg.value / total;
    const len = Math.max(frac * circ - 2, 0.5);
    const out = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${seg.color}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += frac * circ;
    return out;
  }).join('');
  const legend = segments.map((seg) => {
    const share = Math.round((seg.value / total) * 100);
    return `<li><span><span class="swatch" style="background:${seg.color}"></span>${seg.label}</span><span>${share}%</span></li>`;
  }).join('');
  return `<div class="donut-wrap">
    <svg width="200" height="200" viewBox="0 0 200 200" role="img" aria-label="Spending by category">
      <circle cx="100" cy="100" r="${r}" fill="none" stroke="#eee7d6" stroke-width="34" />
      ${rings}
      <text x="100" y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#14382a">$${Math.round(total).toLocaleString('en-US')}</text>
      <text x="100" y="118" text-anchor="middle" font-size="12" fill="#6b7280">spent in Nov</text>
    </svg>
    <ul class="donut-legend">${legend}</ul>
  </div>`;
}

export function monthlyBars(months) {
  // months: [{month, income, spent}] — two bars per month.
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent)), 1);
  const cols = months.map((m) => {
    const ih = Math.max(Math.round((m.income / max) * 150), 4);
    const sh = Math.max(Math.round((m.spent / max) * 150), 4);
    return `<div class="chart-col">
      <div style="display:flex;align-items:flex-end;justify-content:center;gap:4px;height:150px">
        <div class="col-bar" style="height:${ih}px" title="Income $${m.income.toLocaleString('en-US')}"></div>
        <div class="col-bar spent" style="height:${sh}px" title="Spent $${m.spent.toLocaleString('en-US')}"></div>
      </div>
      <span class="col-label">${m.month}</span>
    </div>`;
  }).join('');
  return `<div class="chart-bars">${cols}</div>
  <div class="legend"><span><span class="swatch" style="background:#2f7d6d"></span>Income</span><span><span class="swatch" style="background:#e8a33d"></span>Spent</span></div>`;
}
