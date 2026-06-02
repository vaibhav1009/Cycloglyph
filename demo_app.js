// ═══════════════════════════════════════════════
// INTERACTIVE GLYPH RENDERER (Tab 3)
// ═══════════════════════════════════════════════
const CG={
  W:560,H:560,cx:280,cy:280,
  R:{outerOut:238,outerIn:198,devOuter:245,devInner:240,midOut:188,midIn:150,innerOut:140,innerIn:102,label:255,srcR:92},
  ringCount:3,

  init(id){
    const c=d3.select(`#${id}`);c.html('');
    this.svg=c.append('svg').attr('width',this.W).attr('height',this.H).attr('viewBox',`0 0 ${this.W} ${this.H}`);
    this.g=this.svg.append('g').attr('transform',`translate(${this.cx},${this.cy})`);
    const defs=this.svg.append('defs');
    const glow=defs.append('filter').attr('id','glow').attr('x','-30%').attr('y','-30%').attr('width','160%').attr('height','160%');
    glow.append('feGaussianBlur').attr('stdDeviation','3').attr('result','b');
    const mg=glow.append('feMerge');mg.append('feMergeNode').attr('in','b');mg.append('feMergeNode').attr('in','SourceGraphic');
    this.L={bg:this.g.append('g'),outer:this.g.append('g'),dev:this.g.append('g'),mid:this.g.append('g'),safeAll:this.g.append('g'),inner:this.g.append('g'),sources:this.g.append('g'),markers:this.g.append('g'),labels:this.g.append('g'),center:this.g.append('g')};
    return this;
  },

  render(ucKey,cityName,actId,tau){
    const ds=DATA[ucKey],city=ds.cities[cityName],act=ds.activities[actId],N=ds.N;
    const sw=(2*Math.PI)/N,gc=v=>getColor(v,ds,city),R=this.R;
    const showMid=this.ringCount===3;
    Object.values(this.L).forEach(l=>l.selectAll('*').remove());

    // Background
    this.L.bg.append('circle').attr('r',R.outerOut+15).attr('fill','none').attr('stroke','rgba(255,255,255,0.04)').attr('stroke-width',1);
    this.L.bg.append('circle').attr('r',R.innerIn-8).attr('fill','rgba(0,0,0,0.5)').attr('stroke','rgba(255,255,255,0.07)').attr('stroke-width',0.5);
    [R.outerIn,R.midIn,R.innerIn].forEach(r=>{this.L.bg.append('circle').attr('r',r).attr('fill','none').attr('stroke','rgba(255,255,255,0.05)').attr('stroke-width',0.5);});

    // Outer ring
    for(let i=0;i<N;i++){
      const arc=d3.arc().innerRadius(R.outerIn).outerRadius(R.outerOut).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.013).cornerRadius(2);
      this.L.outer.append('path').attr('d',arc()).attr('fill',gc(city.monthly[i])).attr('opacity',0.88).attr('stroke','rgba(0,0,0,0.2)').attr('stroke-width',0.4)
        .datum({i,val:city.monthly[i],ring:'Baseline'}).on('mouseover',(e,d)=>this.tip(e,d,ds)).on('mouseout',()=>d3.select('.tip').remove());
    }

    // Middle ring
    if(showMid){for(let i=0;i<N;i++){
      const arc=d3.arc().innerRadius(R.midIn).outerRadius(R.midOut).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.013).cornerRadius(2);
      this.L.mid.append('path').attr('d',arc()).attr('fill',gc(city.weekly[i])).attr('opacity',0.88).attr('stroke','rgba(0,0,0,0.2)').attr('stroke-width',0.4)
        .datum({i,val:city.weekly[i],ring:'Short-term Avg'}).on('mouseover',(e,d)=>this.tip(e,d,ds)).on('mouseout',()=>d3.select('.tip').remove());
    }}

    // Deviation indicators
    for(let i=0;i<N;i++){
      const oCat=getCatIdx(city.monthly[i],ds),iCat=getCatIdx(city.today[i],ds);
      if(oCat===iCat)continue;
      const better=act.dir==='above'?(iCat>oCat):(iCat<oCat);
      const arc=d3.arc().innerRadius(R.devInner).outerRadius(R.devOuter).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.02).cornerRadius(1);
      this.L.dev.append('path').attr('d',arc()).attr('fill',better?'#00bcd4':'#ffb300').attr('opacity',0.75);
    }

    // Inner ring
    const curBin=ucKey==='temp'?new Date().getMonth():new Date().getHours();
    for(let i=0;i<N;i++){
      const obs=i<=curBin;
      const arc=d3.arc().innerRadius(R.innerIn).outerRadius(R.innerOut).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.013).cornerRadius(2);
      const p=this.L.inner.append('path').attr('d',arc()).attr('fill',gc(city.today[i])).attr('opacity',obs?1.0:0.42).attr('stroke','rgba(255,255,255,0.12)').attr('stroke-width',0.5)
        .datum({i,val:city.today[i],ring:'Today',observed:obs}).on('mouseover',(e,d)=>this.tip(e,d,ds)).on('mouseout',()=>d3.select('.tip').remove());
      if(!obs)p.attr('stroke-dasharray','3,2').attr('stroke','rgba(255,255,255,0.35)');
    }

    // Safe windows
    const dir=act.dir,isSafe=v=>dir==='below'?v<=tau:v>=tau;
    const safeWins=[];let run=[];
    for(let i=0;i<N;i++){if(isSafe(city.today[i]))run.push(i);else{if(run.length){safeWins.push([...run]);run=[];}}}
    if(run.length)safeWins.push(run);
    if(safeWins.length>=2&&safeWins[0][0]===0&&safeWins[safeWins.length-1].slice(-1)[0]===N-1){const m=[...safeWins.pop(),...safeWins[0]];safeWins.splice(0,1,m);}
    const longest=safeWins.length>0?safeWins.reduce((a,b)=>a.length>=b.length?a:b):[];
    safeWins.forEach(win=>{const isPri=win===longest;win.forEach(i=>{
      const arc=d3.arc().innerRadius(R.innerOut+2).outerRadius(R.innerOut+(isPri?7:5)).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.01).cornerRadius(1);
      this.L.safeAll.append('path').attr('d',arc()).attr('fill','#00e676').attr('opacity',isPri?0.78:0.28);
    });});

    // Source marks
    if(city.sources){for(let i=0;i<N;i++){
      const src=ds.sourceTypes[city.sources[i]];if(!src)continue;
      const angle=(i+0.5)*sw-Math.PI/2,r=R.srcR,x=Math.cos(angle)*r,y=Math.sin(angle)*r,sz=3;
      if(src.shape==='circle')this.L.sources.append('circle').attr('cx',x).attr('cy',y).attr('r',sz).attr('fill',src.color).attr('opacity',0.82);
      else if(src.shape==='triangle')this.L.sources.append('polygon').attr('points',`${x},${y-sz*1.2} ${x-sz},${y+sz*0.8} ${x+sz},${y+sz*0.8}`).attr('fill',src.color).attr('opacity',0.82);
      else if(src.shape==='square')this.L.sources.append('rect').attr('x',x-sz).attr('y',y-sz).attr('width',sz*2).attr('height',sz*2).attr('fill',src.color).attr('opacity',0.82).attr('rx',0.5);
      else if(src.shape==='diamond')this.L.sources.append('polygon').attr('points',`${x},${y-sz*1.3} ${x+sz},${y} ${x},${y+sz*1.3} ${x-sz},${y}`).attr('fill',src.color).attr('opacity',0.82);
    }}

    // Current time marker
    const angle=(curBin+0.5)*sw-Math.PI/2;
    this.L.markers.append('line').attr('x1',Math.cos(angle)*(R.innerIn-12)).attr('y1',Math.sin(angle)*(R.innerIn-12)).attr('x2',Math.cos(angle)*(R.outerOut+5)).attr('y2',Math.sin(angle)*(R.outerOut+5)).attr('stroke','rgba(255,255,255,0.85)').attr('stroke-width',2);
    const mr=(R.innerIn+R.innerOut)/2;
    this.L.markers.append('circle').attr('cx',Math.cos(angle)*mr).attr('cy',Math.sin(angle)*mr).attr('r',7).attr('fill','white').attr('stroke','#111').attr('stroke-width',2).style('filter','url(#glow)');
    this.L.markers.append('circle').attr('cx',Math.cos(angle)*mr).attr('cy',Math.sin(angle)*mr).attr('r',3).attr('fill','#111');

    // Labels
    ds.majorLabels.forEach(idx=>{const a=(idx+0.5)*sw-Math.PI/2;
      this.L.labels.append('text').attr('x',Math.cos(a)*R.label).attr('y',Math.sin(a)*R.label).attr('text-anchor','middle').attr('dominant-baseline','middle').attr('fill','rgba(255,255,255,0.72)').attr('font-size',N===12?'11px':'10px').attr('font-weight','500').text(ds.labels[idx]);
    });

    // Center
    const curVal=city.today[curBin];
    this.L.center.append('text').attr('y',-24).attr('text-anchor','middle').attr('fill','rgba(255,255,255,0.9)').attr('font-size','15px').attr('font-weight','600').text(cityName);
    this.L.center.append('text').attr('y',10).attr('text-anchor','middle').attr('fill',gc(curVal)).attr('font-size','30px').attr('font-weight','700').text(curVal);
    this.L.center.append('text').attr('y',26).attr('text-anchor','middle').attr('fill','rgba(255,255,255,0.45)').attr('font-size','9px').text(`Current ${ds.unit}`);
    this.L.center.append('text').attr('y',46).attr('text-anchor','middle').attr('fill','rgba(255,255,255,0.7)').attr('font-size','10px').text(`${act.icon} ${act.name}`);

    return {safeWins,longest,curBin};
  },

  tip(event,d,ds){
    d3.select('.tip').remove();
    const obs=d.observed!==undefined?(d.observed?'✓ Observed':'◐ Predicted'):'';
    const t=d3.select('body').append('div').attr('class','tip');
    t.html(`<strong>${ds.labels[d.i]}</strong> <span style="float:right;font-size:10px;opacity:0.6">${d.ring}</span><br><span style="font-size:18px;font-weight:700">${d.val} ${ds.unit}</span>${obs?`<br><span style="font-size:10px">${obs}</span>`:''}`);
    t.style('left',(event.clientX+14)+'px').style('top',(event.clientY-10)+'px');
  }
};
