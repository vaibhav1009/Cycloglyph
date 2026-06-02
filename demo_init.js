// ═══════════════════════════════════════════════
// TAB SWITCHING
// ═══════════════════════════════════════════════
let variantsRendered = false;
let interactiveInit  = false;

function switchTab(tab) {
  document.querySelectorAll('.tab-view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`tab-${tab}`).classList.add('active');
  document.querySelector(`.tab-btn[onclick="switchTab('${tab}')"]`).classList.add('active');

  if (tab === 'showcase') renderShowcase();
  if (tab === 'variants' && !variantsRendered) {
    setTimeout(() => { renderVariantButtons(); selectVariant(0); variantsRendered = true; }, 0);
  }
  if (tab === 'interactive' && !interactiveInit) {
    setTimeout(() => { App.initInteractive(); interactiveInit = true; }, 0);
  }
}

// ═══════════════════════════════════════════════
// SHOWCASE TAB (Fig 1)
// ═══════════════════════════════════════════════
function renderShowcase() {
  if (document.querySelector('#showcase-glyph svg')) return;
  drawGlyph('showcase-glyph', {
    city: DELHI_S, size: 480, rings: 2, currentBin: 9,
    safeTau: 75, safeDir: 'below', lowerIsBetter: true,
    showSources: false, emptyFuture: false, showDeviation: false, darkBg: true
  });
  document.getElementById('showcase-legends').innerHTML = `
    <div class="leg-card"><h4>AQI Color Scale</h4><div class="leg-grid">
      ${AQI_LEVELS.map(l => `<div class="leg-item"><span class="leg-dot" style="background:${l.color}"></span>${l.label}</div>`).join('')}
    </div></div>
    <div class="leg-card"><h4>Features</h4><div style="display:flex;flex-direction:column;gap:4px">
      <div class="leg-item"><span class="leg-sw" style="background:#00a651;opacity:0.8"></span>Safe window (AQI ≤ 75)</div>
      <div class="leg-item"><span class="leg-sw" style="background:rgba(255,255,255,0.4)"></span>Outer: 30-day baseline</div>
      <div class="leg-item"><span class="leg-sw" style="background:rgba(255,255,255,0.6)"></span>Inner: Today's values</div>
    </div></div>`;
}

// ═══════════════════════════════════════════════
// VARIANTS TAB — button-selector with full detail view
// ═══════════════════════════════════════════════

const VARIANT_DEFS = [
  {
    id: 'aqi', accent: '#8b3a97',
    label: 'Air Quality',
    sublabel: 'Delhi · 24h AQI',
    desc: 'Three concentric rings compare 30-day baseline (outer), 7-day average (middle), and today (inner). Cyan arcs mark hours that improved vs baseline; amber marks worsening. Green arcs highlight the safe window (AQI ≤ 75) — the best time for outdoor activity.',
    glyph: { city: DELHI_S, size: 380, rings: 3, currentBin: 9, safeTau: 75, safeDir: 'below', lowerIsBetter: true, showSources: true, emptyFuture: false, showDeviation: true, darkBg: true },
    levels: AQI_LEVELS,
    sources: DELHI_S.sources,
    extraLegend: null,
    stats: [
      { label: 'Current AQI', value: '135', color: '#f29d38' },
      { label: 'Safe window', value: '6–8 AM', color: '#00e676' },
      { label: 'Peak pollution', value: '8–9 PM', color: '#e8423f' },
      { label: 'Vs 30-day avg', value: '−12%', color: '#00bcd4' }
    ]
  },
  {
    id: 'temp', accent: '#ef5350',
    label: 'Temperature',
    sublabel: 'London · Monthly',
    desc: 'A 12-month glyph using a diverging blue–white–red scale anchored at the annual mean (13°C). Source annotations mark seasonal weather regimes. Green arcs highlight months above 18°C — ideal for outdoor activities.',
    glyph: { city: LONDON_S, size: 380, rings: 2, currentBin: 1, safeTau: 18, safeDir: 'above', lowerIsBetter: false, showSources: true, emptyFuture: false, showDeviation: false, darkBg: true },
    levels: [{ color: TEMP_COLORS.cold, label: 'Below annual mean' }, { color: TEMP_COLORS.mid, label: 'Annual mean' }, { color: TEMP_COLORS.hot, label: 'Above annual mean' }],
    sources: LONDON_S.sources,
    isTempLegend: true,
    stats: [
      { label: 'Current', value: '5°C', color: '#42a5f5' },
      { label: 'Annual mean', value: '13°C', color: '#bdbdbd' },
      { label: 'Warm months', value: 'Jun–Aug', color: '#00e676' },
      { label: 'Peak temp', value: '22°C Jul', color: '#ef5350' }
    ]
  },
  {
    id: 'server', accent: '#f29d38',
    label: 'CPU Load',
    sublabel: 'Web Server · 24h',
    desc: 'CPU utilization over 24 hours. A midday spike to 98% is immediately visible. The deviation band flags hours exceeding the baseline. Two separate safe windows (early morning + late evening) show ideal maintenance slots.',
    glyph: { city: SERVER_S, size: 380, rings: 2, currentBin: 14, safeTau: 85, safeDir: 'below', lowerIsBetter: true, showSources: false, emptyFuture: false, showDeviation: true, darkBg: true },
    levels: LOAD_LEVELS,
    sources: null,
    stats: [
      { label: 'Current load', value: '92%', color: '#ef5350' },
      { label: 'Peak CPU', value: '98% noon', color: '#d50000' },
      { label: 'Safe window', value: '1–5 AM', color: '#00e676' },
      { label: 'Vs baseline', value: '+14%', color: '#f9a825' }
    ]
  },
  {
    id: 'energy', accent: '#42a5f5',
    label: 'Energy Usage',
    sublabel: 'Smart Home · kWh/hr',
    desc: 'Hourly electricity consumption for a smart home. Morning wake-up and evening peaks are clearly visible. The safe window (green) marks off-peak hours below 2 kWh — ideal for running dishwashers, laundry, or EV charging at lower tariff rates.',
    glyph: { city: ENERGY_S, size: 380, rings: 2, currentBin: 9, safeTau: 2.0, safeDir: 'below', lowerIsBetter: true, showSources: false, emptyFuture: false, showDeviation: true, darkBg: true },
    levels: ENERGY_LEVELS,
    sources: null,
    stats: [
      { label: 'Current', value: '1.6 kWh', color: '#66bb6a' },
      { label: 'Peak usage', value: '4.2 kWh 6PM', color: '#ef5350' },
      { label: 'Off-peak window', value: '0–5 AM', color: '#00e676' },
      { label: 'Daily total', value: '~50 kWh', color: '#42a5f5' }
    ]
  },
  {
    id: 'traffic', accent: '#ffd600',
    label: 'Traffic Flow',
    sublabel: 'Mumbai · Congestion',
    desc: 'Urban traffic congestion index over 24 hours. Two sharp peaks at morning (8–9 AM) and evening (6–7 PM) rush hours reach gridlock. The glyph instantly reveals free-flow windows for deliveries, emergency vehicles, or commute planning.',
    glyph: { city: TRAFFIC_S, size: 380, rings: 2, currentBin: 9, safeTau: 40, safeDir: 'below', lowerIsBetter: true, showSources: false, emptyFuture: false, showDeviation: true, darkBg: true },
    levels: TRAFFIC_LEVELS,
    sources: null,
    stats: [
      { label: 'Current', value: '50%', color: '#ffd600' },
      { label: 'Peak gridlock', value: '95% at 6PM', color: '#d50000' },
      { label: 'Free-flow hours', value: '1–5 AM', color: '#00e676' },
      { label: 'AM rush peak', value: '92% 8AM', color: '#ff6d00' }
    ]
  },
  {
    id: 'heartrate', accent: '#e53935',
    label: 'Heart Rate',
    sublabel: 'Wearable · 24h BPM',
    desc: 'Heart rate from a wearable device over 24 hours. Deep-sleep resting dips to 51 BPM are clearly visible, while a morning workout spike (110 BPM) and evening exercise session (120 BPM) stand out. The safe window highlights optimal resting periods below 80 BPM for recovery assessment.',
    glyph: { city: HR_S, size: 380, rings: 2, currentBin: 9, safeTau: 80, safeDir: 'below', lowerIsBetter: true, showSources: false, emptyFuture: false, showDeviation: true, darkBg: true },
    levels: HR_LEVELS,
    sources: null,
    stats: [
      { label: 'Current BPM', value: '85', color: '#fdd835' },
      { label: 'Resting low', value: '51 BPM 3AM', color: '#1565C0' },
      { label: 'Peak spike', value: '120 BPM 6PM', color: '#e53935' },
      { label: 'Recovery zone', value: '10PM–6AM', color: '#00e676' }
    ]
  },
  {
    id: 'noise', accent: '#66bb6a',
    label: 'Noise Level',
    sublabel: 'Mumbai · Decibels',
    desc: 'Urban noise pollution over 24 hours measured in decibels. Morning and evening rush hours push levels above 80 dB (harmful range), while the pre-dawn window (1–5 AM) drops below 40 dB. Crucial for urban planning, health studies, and identifying quiet hours for residential zones.',
    glyph: { city: NOISE_S, size: 380, rings: 2, currentBin: 9, safeTau: 55, safeDir: 'below', lowerIsBetter: true, showSources: false, emptyFuture: false, showDeviation: true, darkBg: true },
    levels: NOISE_LEVELS,
    sources: null,
    stats: [
      { label: 'Current', value: '68 dB', color: '#fdd835' },
      { label: 'Peak noise', value: '85 dB 6PM', color: '#c62828' },
      { label: 'Quiet window', value: '1–5 AM', color: '#00e676' },
      { label: 'Avg daytime', value: '69 dB', color: '#f57c00' }
    ]
  }
];

let activeVariantIdx = 0;

function renderVariantButtons() {
  const row = document.getElementById('variant-btn-row');
  row.innerHTML = '';
  VARIANT_DEFS.forEach((v, i) => {
    const btn = document.createElement('button');
    btn.className = 'v-sel-btn' + (i === 0 ? ' active' : '');
    btn.id = `vbtn-${v.id}`;
    btn.innerHTML = `<span class="v-sel-dot" style="background:${v.accent}"></span>${v.label}<span class="v-sel-sub">${v.sublabel}</span>`;
    btn.onclick = () => selectVariant(i);
    row.appendChild(btn);
  });
}

function selectVariant(idx) {
  activeVariantIdx = idx;
  const v = VARIANT_DEFS[idx];

  // Update button states
  document.querySelectorAll('.v-sel-btn').forEach((b, i) => b.classList.toggle('active', i === idx));

  // Render glyph
  const gc = document.getElementById('v-detail-glyph');
  gc.innerHTML = '';
  const glyphDiv = document.createElement('div');
  glyphDiv.id = 'v-active-glyph';
  gc.appendChild(glyphDiv);
  drawGlyph('v-active-glyph', v.glyph);

  // Stats
  const statsEl = document.getElementById('v-detail-stats');
  statsEl.innerHTML = v.stats.map(s => `
    <div class="v-stat-item">
      <div class="v-stat-val" style="color:${s.color}">${s.value}</div>
      <div class="v-stat-lbl">${s.label}</div>
    </div>`).join('');

  // Description
  document.getElementById('v-detail-desc').textContent = v.desc;

  // Color legend
  const legEl = document.getElementById('v-detail-legend');
  if (v.isTempLegend) {
    legEl.innerHTML = [
      { color: TEMP_COLORS.cold, label: 'Below annual mean' },
      { color: TEMP_COLORS.mid,  label: 'Annual mean', border: '1px solid #888' },
      { color: TEMP_COLORS.hot,  label: 'Above annual mean' }
    ].map(l => `<div class="v-leg-item"><span class="v-leg-dot" style="background:${l.color};border:${l.border||'none'}"></span>${l.label}</div>`).join('');
  } else {
    legEl.innerHTML = v.levels.map(l =>
      `<div class="v-leg-item"><span class="v-leg-dot" style="background:${l.color}"></span>${l.label}</div>`
    ).join('');
  }

  // Source legend
  const srcEl = document.getElementById('v-detail-sources');
  if (v.sources) {
    const marks = { circle: '●', triangle: '▲', square: '■', diamond: '◆' };
    const seen = new Set();
    const unique = v.sources.filter(s => s && !seen.has(s) && seen.add(s));
    srcEl.innerHTML = '<div class="v-src-title">Source Annotations</div>' + unique.map(k => {
      const s = SOURCE_TYPES[k]; if (!s) return '';
      return `<div class="v-leg-item"><span style="color:${s.color};font-size:1rem;margin-right:4px">${marks[s.shape]||'●'}</span>${s.label}</div>`;
    }).join('');
    srcEl.style.display = 'flex';
  } else {
    srcEl.innerHTML = '';
    srcEl.style.display = 'none';
  }
}

// ═══════════════════════════════════════════════
// INTERACTIVE TAB (Fig 3 — clickable drill-down)
// ═══════════════════════════════════════════════
let drillLevel = 'year';
let drillMonthIdx = 9; // 9 = Oct
let drillDayIdx = 17;  // 17 = 18th

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const App = {
  initInteractive() { this.renderDrillDown(); },

  renderDrillDown() {
    const wrap = document.getElementById('drill-wrap');
    wrap.innerHTML = '';

    // Breadcrumb
    let currentMonthName = MONTH_NAMES[drillMonthIdx];
    let currentDayNum = drillDayIdx + 1;

    let bc = `<div class="drill-breadcrumb">`;
    bc += `<span class="bc-item ${drillLevel==='year'?'bc-active':''}" onclick="drillTo('year')">Year View</span>`;
    if (drillLevel === 'month' || drillLevel === 'day') {
      bc += `<span class="bc-sep">›</span><span class="bc-item ${drillLevel==='month'?'bc-active':''}" onclick="drillTo('month')">${currentMonthName} 2025</span>`;
    }
    if (drillLevel === 'day') {
      bc += `<span class="bc-sep">›</span><span class="bc-item bc-active">${currentMonthName} ${currentDayNum}</span>`;
    }
    bc += `</div>`;
    wrap.innerHTML = bc;

    const gDiv = document.createElement('div');
    gDiv.className = 'drill-interactive-glyph';
    gDiv.id = 'drill-active';
    wrap.appendChild(gDiv);

    const info = document.createElement('div');
    info.className = 'drill-info';
    wrap.appendChild(info);

    const leg = document.createElement('div');
    leg.className = 'drill-legend';
    wrap.appendChild(leg);
    leg.innerHTML = `<div class="leg-card"><h4>AQI Color Scale</h4><div class="leg-grid">
      ${AQI_LEVELS.map(l=>`<div class="leg-item"><span class="leg-dot" style="background:${l.color}"></span>${l.label}</div>`).join('')}
    </div></div>`;

    if (drillLevel === 'year') {
      drawGlyph('drill-active', { city:DELHI_YEAR, size:460, rings:2, currentBin:9, safeTau:null, showSources:false, emptyFuture:false, showDeviation:false, hideCurrentMarker:true, darkBg:true });
      info.innerHTML = `<div class="drill-hint">Click any month segment to drill into daily AQI detail</div>`;
      this.addClickZones(DELHI_YEAR, 460, 'month');
    } else if (drillLevel === 'month') {
      const dynamicMonth = { ...DELHI_OCT, name: `${MONTH_NAMES[drillMonthIdx].substring(0,3)} 2025` };
      drawGlyph('drill-active', { city:dynamicMonth, size:460, rings:2, currentBin:17, safeTau:null, showSources:false, emptyFuture:false, showDeviation:false, hideCurrentMarker:true, darkBg:true });
      info.innerHTML = `<div class="drill-hint">Click any day segment to drill into hourly AQI detail for ${MONTH_NAMES[drillMonthIdx]}</div>`;
      this.addClickZones(dynamicMonth, 460, 'day');
    } else {
      const dynamicDay = { ...DELHI_OCT18, name: `${currentDayNum} ${MONTH_NAMES[drillMonthIdx].substring(0,3)}` };
      drawGlyph('drill-active', { city:dynamicDay, size:460, rings:2, currentBin:9, safeTau:100, safeDir:'below', lowerIsBetter:true, showSources:false, emptyFuture:false, showDeviation:false, darkBg:true });
      info.innerHTML = `<div class="drill-hint">Hourly AQI for ${MONTH_NAMES[drillMonthIdx]} ${currentDayNum} — green arc indicates the safe window (AQI ≤ 100)</div>`;
    }
  },

  addClickZones(cityData, size, nextLevel) {
    const N = cityData.N, sw = (2*Math.PI)/N;
    const svgEl = document.querySelector('#drill-active svg');
    if (!svgEl) return;
    const g = d3.select(svgEl).select('g');
    const rIn = size*0.196, rOut = size*0.418;
    for (let i = 0; i < N; i++) {
      const arc = d3.arc().innerRadius(rIn).outerRadius(rOut).startAngle(i*sw).endAngle((i+1)*sw);
      g.append('path').attr('d', arc())
        .attr('fill','transparent').attr('cursor','pointer')
        .on('mouseover', function(){ d3.select(this).attr('fill','rgba(0,230,118,0.18)'); })
        .on('mouseout',  function(){ d3.select(this).attr('fill','transparent'); })
        .on('click', () => { 
          if (nextLevel === 'month') drillMonthIdx = i;
          if (nextLevel === 'day') drillDayIdx = i;
          drillLevel = nextLevel; 
          App.renderDrillDown(); 
        });
    }
  }
};

function drillTo(level) { drillLevel = level; App.renderDrillDown(); }

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => { renderShowcase(); });
