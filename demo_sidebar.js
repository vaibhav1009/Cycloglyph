// ═══════════════════════════════════════════════
// SIDEBAR + INSIGHTS + COMPARE (Part 2)
// ═══════════════════════════════════════════════

function updateSidebar(ds,city,cityName,act,tau,safeWins,longest,curBin){
  const gc=v=>getColor(v,ds,city),dir=act.dir,isSafe=v=>dir==='below'?v<=tau:v>=tau;
  const panel=document.getElementById('rec-panel');
  if(longest.length>0){
    const start=ds.labels[longest[0]],end=ds.labels[(longest[longest.length-1]+1)%ds.N];
    const avgV=Math.round(d3.mean(longest.map(i=>city.today[i])));
    let wh='';
    if(safeWins.length>1){wh='<div style="margin-top:6px">';safeWins.forEach(w=>{const ip=w.length===longest.length&&w[0]===longest[0];wh+=`<div class="sw-item"><div class="sw-dot" style="background:${ip?'#00e676':'rgba(0,230,118,0.45)'}"></div>${ds.labels[w[0]]}–${ds.labels[(w[w.length-1]+1)%ds.N]||'end'} (${w.length}${ds.N===24?'h':'mo'})${ip?' ← longest':''}</div>`;});wh+='</div>';}
    panel.className='card rec-card';
    panel.innerHTML=`<div class="rec-header"><span class="rec-icon">${act.icon}</span><span class="rec-act">${act.name}</span></div><div class="rec-window">${start} → ${end}</div><div class="rec-detail">${longest.length}${ds.N===24?'h':'mo'} window · Avg: ${avgV} ${ds.unit}<br>${act.desc}</div>${wh}<div class="rec-thresh">Threshold: τ ${dir==='below'?'≤':'≥'} ${tau} ${ds.unit}</div>`;
  }else{
    panel.className='card rec-card warn';
    panel.innerHTML=`<div class="rec-header"><span class="rec-icon">⚠️</span><span class="rec-act">${act.name}</span></div><div class="rec-window bad">No safe window</div><div class="rec-detail">All ${ds.N===24?'hours':'months'} exceed τ=${tau} ${ds.unit}</div>`;
  }
  const vals=city.today,safeBins=vals.filter(v=>isSafe(v)).length;
  document.getElementById('st-min').textContent=Math.min(...vals);
  document.getElementById('st-max').textContent=Math.max(...vals);
  document.getElementById('st-avg').textContent=Math.round(d3.mean(vals));
  document.getElementById('st-safe').textContent=`${safeBins}/${ds.N}`;
  document.getElementById('st-min').style.color=gc(Math.min(...vals));
  document.getElementById('st-max').style.color=gc(Math.max(...vals));

  document.getElementById('ring-legend-content').innerHTML=`
    <div class="ring-row"><div class="ring-swatch" style="background:rgba(255,255,255,0.18)"></div><div class="ring-text"><strong>Outer Ring</strong><span>${ds.N===24?'30-day':'5-year'} baseline</span></div></div>
    <div class="ring-row"><div class="ring-swatch" style="background:rgba(255,255,255,0.12)"></div><div class="ring-text"><strong>Middle Ring</strong><span>${ds.N===24?'7-day':'3-year'} average</span></div></div>
    <div class="ring-row"><div class="ring-swatch" style="background:rgba(255,255,255,0.22)"></div><div class="ring-text"><strong>Inner Ring</strong><span>Today (solid=observed, dashed=predicted)</span></div></div>
    <div class="ring-row"><div class="ring-swatch" style="background:#00e676;opacity:0.7"></div><div class="ring-text"><strong>Green arcs</strong><span>Safe windows (bright=longest)</span></div></div>`;
  document.getElementById('dev-legend').innerHTML=`
    <div style="font-size:0.6rem;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:0.3rem">Deviation Indicator</div>
    <div class="dev-item"><div class="dev-swatch" style="background:#00bcd4"></div>Today better than baseline</div>
    <div class="dev-item"><div class="dev-swatch" style="background:#ffb300"></div>Today worse than baseline</div>`;

  const cl=document.getElementById('color-legend');
  if(ds.colorScale){cl.innerHTML=ds.colorScale.map(l=>`<div class="aqi-item"><span class="aqi-dot" style="background:${l.color}"></span>${l.label}</div>`).join('');}
  else{cl.innerHTML=`<div class="aqi-item"><span class="aqi-dot" style="background:#2196F3"></span>Cold</div><div class="aqi-item"><span class="aqi-dot" style="background:#E8EAF6"></span>Average</div><div class="aqi-item"><span class="aqi-dot" style="background:#E53935"></span>Hot</div>`;}

  const sl=document.getElementById('source-legend'),shapes={circle:'●',triangle:'▲',square:'■',diamond:'◆'},st=ds.sourceTypes;
  if(st&&Object.keys(st).length>0){sl.innerHTML=Object.values(st).map(s=>`<div class="source-item"><span class="source-mark" style="color:${s.color}">${shapes[s.shape]||'●'}</span>${s.label}</div>`).join('');document.getElementById('source-card').style.display='';}
  else{document.getElementById('source-card').style.display='none';}

  document.getElementById('glyph-legend').innerHTML=`
    <span class="gli"><span class="glsw" style="background:rgba(255,255,255,0.3)"></span>Baseline</span>
    <span class="gli"><span class="glsw" style="background:rgba(255,255,255,0.22)"></span>Short-term avg</span>
    <span class="gli"><span class="glsw" style="background:rgba(255,255,255,0.45)"></span>Today</span>
    <span class="gli"><span class="glsw" style="background:#00e676;opacity:0.7"></span>Safe windows</span>
    <span class="gli"><span class="glsw" style="background:#00bcd4"></span>Better</span>
    <span class="gli"><span class="glsw" style="background:#ffb300"></span>Worse</span>`;
}

function genInsights(ds,city,act,tau,safeWins,longest,curBin){
  const dir=act.dir,isSafe=v=>dir==='below'?v<=tau:v>=tau;
  const curVal=city.today[curBin],baseVal=city.monthly[curBin],diff=Math.round(curVal-baseVal),unit=ds.unit;
  const betterNow=dir==='below'?curVal<baseVal:curVal>baseVal,pct=Math.abs(Math.round((diff/baseVal)*100));
  const ins=[];
  if(betterNow)ins.push({icon:'↓',text:`Now is <strong>${Math.abs(diff)} ${unit} better</strong> than baseline (${pct}% improvement)`,color:'#00bcd4'});
  else if(diff>0)ins.push({icon:'↑',text:`Now is <strong>${diff} ${unit} worse</strong> than baseline (${pct}% above normal)`,color:'#ffb300'});
  else ins.push({icon:'─',text:'Current level matches the historical baseline',color:'var(--text3)'});
  if(safeWins.length>1)ins.push({icon:'◉',text:`<strong>${safeWins.length} safe windows</strong> found — longest is ${longest.length}${ds.N===24?'h':'mo'}`,color:'#00e676'});
  else if(longest.length>0)ins.push({icon:'◉',text:`Best window: <strong>${ds.labels[longest[0]]}–${ds.labels[(longest[longest.length-1]+1)%ds.N]||'end'}</strong> (${longest.length}${ds.N===24?'h':'mo'})`,color:'#00e676'});
  else ins.push({icon:'⚠',text:`No safe window for <strong>${act.name}</strong> at τ=${tau}`,color:'#ffb300'});
  const devBins=city.today.filter((v,i)=>getCatIdx(v,ds)!==getCatIdx(city.monthly[i],ds)).length;
  if(devBins>0)ins.push({icon:'△',text:`Today deviates in <strong>${devBins}/${ds.N} time slots</strong>`,color:'var(--text2)'});
  document.getElementById('insight-bar').innerHTML=ins.map(x=>`<div class="insight-row"><span class="insight-icon" style="color:${x.color}">${x.icon}</span><span>${x.text}</span></div>`).join('');
}

function renderMini(ucKey,actId,tau){
  const ds=DATA[ucKey],act=ds.activities[actId],grid=document.getElementById('mini-grid');grid.innerHTML='';
  document.getElementById('compare-sub').textContent=`${act.icon} ${act.name} | τ=${tau} ${ds.unit}`;
  Object.entries(ds.cities).forEach(([cn,city])=>{
    const W=220,H=220,cx=110,cy=110,wrapper=document.createElement('div');wrapper.className='mini-card';
    const svgEl=document.createElementNS('http://www.w3.org/2000/svg','svg');svgEl.setAttribute('width',W);svgEl.setAttribute('height',H);svgEl.setAttribute('viewBox',`0 0 ${W} ${H}`);wrapper.appendChild(svgEl);
    const svg=d3.select(svgEl),g=svg.append('g').attr('transform',`translate(${cx},${cy})`);
    const R={outerOut:96,outerIn:80,midOut:74,midIn:58,innerOut:52,innerIn:38,label:107,srcR:30};
    const N=ds.N,sw=(2*Math.PI)/N,gc=v=>getColor(v,ds,city);
    g.append('circle').attr('r',R.outerOut+8).attr('fill','none').attr('stroke','rgba(255,255,255,0.04)');
    g.append('circle').attr('r',R.innerIn-6).attr('fill','rgba(0,0,0,0.45)');
    [[city.monthly,R.outerIn,R.outerOut,0.88],[city.weekly,R.midIn,R.midOut,0.85],[city.today,R.innerIn,R.innerOut,1.0]].forEach(([vals,ri,ro,op])=>{
      for(let i=0;i<N;i++){const arc=d3.arc().innerRadius(ri).outerRadius(ro).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.015).cornerRadius(1.5);
        const obs=(vals===city.today)?i<=(ucKey==='temp'?new Date().getMonth():new Date().getHours()):true;
        g.append('path').attr('d',arc()).attr('fill',gc(vals[i])).attr('opacity',obs?op:op*0.4).attr('stroke','rgba(0,0,0,0.15)').attr('stroke-width',0.3);}});
    // safe windows
    const isSafe=v=>act.dir==='below'?v<=tau:v>=tau;const wins=[];let r2=[];
    for(let i=0;i<N;i++){if(isSafe(city.today[i]))r2.push(i);else{if(r2.length){wins.push([...r2]);r2=[];}}}
    if(r2.length)wins.push(r2);
    if(wins.length>=2&&wins[0][0]===0&&wins[wins.length-1].slice(-1)[0]===N-1){const m=[...wins.pop(),...wins[0]];wins.splice(0,1,m);}
    const lng=wins.length>0?wins.reduce((a,b)=>a.length>=b.length?a:b):[];
    wins.forEach(win=>{const ip=win===lng;win.forEach(i=>{const arc=d3.arc().innerRadius(R.innerOut+1).outerRadius(R.innerOut+(ip?5:3)).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.01).cornerRadius(1);
      g.append('path').attr('d',arc()).attr('fill','#00e676').attr('opacity',ip?0.78:0.28);});});
    // time marker + labels + center
    const curBin=ucKey==='temp'?new Date().getMonth():new Date().getHours();
    const a=(curBin+0.5)*sw-Math.PI/2;
    g.append('line').attr('x1',Math.cos(a)*(R.innerIn-8)).attr('y1',Math.sin(a)*(R.innerIn-8)).attr('x2',Math.cos(a)*(R.outerOut+4)).attr('y2',Math.sin(a)*(R.outerOut+4)).attr('stroke','rgba(255,255,255,0.8)').attr('stroke-width',1.5);
    ds.majorLabels.forEach(idx=>{const a2=(idx+0.5)*sw-Math.PI/2;g.append('text').attr('x',Math.cos(a2)*R.label).attr('y',Math.sin(a2)*R.label).attr('text-anchor','middle').attr('dominant-baseline','middle').attr('fill','rgba(255,255,255,0.65)').attr('font-size','7px').attr('font-weight','500').text(ds.labels[idx]);});
    g.append('text').attr('y',-4).attr('text-anchor','middle').attr('fill',gc(city.today[curBin])).attr('font-size','13px').attr('font-weight','700').text(city.today[curBin]);
    g.append('text').attr('y',7).attr('text-anchor','middle').attr('fill','rgba(255,255,255,0.4)').attr('font-size','6.5px').text(ds.unit);
    const lbl=document.createElement('div');lbl.className='mini-label';lbl.textContent=cn;
    const info=document.createElement('div');info.className='mini-info';info.textContent=lng.length>0?`Safe: ${ds.labels[lng[0]]}–${ds.labels[(lng[lng.length-1]+1)%N]||'end'}`:'No safe window';
    wrapper.appendChild(lbl);wrapper.appendChild(info);grid.appendChild(wrapper);
  });
}
