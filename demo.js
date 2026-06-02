// ═══════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════
const DATA = {
  aqi: {
    cities: {
      Delhi: {
        monthly:[280,260,240,210,180,140,110,100,130,160,190,220,250,270,280,290,300,310,320,330,340,330,310,295],
        weekly:[270,250,230,200,165,120,90,85,115,150,180,210,240,260,275,285,295,305,315,325,335,325,305,285],
        today:[260,240,215,185,150,95,55,48,80,135,175,205,240,265,280,290,300,310,325,340,345,330,315,290],
        sources:['c','c','c','c','t','t','t','t','t','t','i','i','i','i','i','c','t','t','t','c','c','c','c','c']
      },
      Mumbai: {
        monthly:[120,115,110,105,95,80,65,60,70,85,100,110,125,130,135,140,145,150,155,150,145,140,135,125],
        weekly:[115,110,105,100,90,75,58,55,65,80,95,105,120,125,130,136,140,145,150,145,140,135,130,120],
        today:[110,105,98,92,82,68,45,42,58,75,92,100,115,122,128,134,138,142,148,142,138,132,128,118],
        sources:['t','t','c','c','t','t','t','t','t','t','i','i','i','i','t','t','t','t','t','c','c','c','c','t']
      },
      Tokyo: {
        monthly:[38,35,32,28,25,22,20,18,22,28,32,36,40,42,45,48,42,38,35,32,30,28,26,24],
        weekly:[40,37,34,30,27,24,22,20,24,30,34,38,42,44,47,50,44,40,37,34,32,30,28,26],
        today:[36,32,28,24,22,20,18,16,20,26,30,34,38,41,44,47,44,40,36,32,30,28,26,22],
        sources:['t','t','c','c','t','t','t','t','t','i','i','i','i','i','t','t','t','t','t','c','c','c','t','t']
      },
      Bangalore: {
        monthly:[80,75,70,65,55,45,35,30,40,55,65,75,85,90,95,100,105,110,108,105,100,95,90,85],
        weekly:[75,72,68,62,52,42,32,28,38,52,62,72,82,88,92,96,100,106,104,100,96,92,88,82],
        today:[72,68,62,58,48,38,28,25,35,48,58,68,78,85,90,94,98,104,100,98,94,88,84,78],
        sources:['t','c','c','c','t','t','t','t','t','t','i','i','i','i','t','t','t','t','t','c','c','c','c','t']
      }
    },
    N:24, labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),
    majorLabels:[0,3,6,9,12,15,18,21],
    activities:{
      running:{name:'Running',icon:'🏃',threshold:75,dir:'below',desc:'High ventilation rate'},
      cycling:{name:'Cycling',icon:'🚴',threshold:100,dir:'below',desc:'Moderate exertion'},
      walking:{name:'Walking',icon:'🚶',threshold:150,dir:'below',desc:'Light activity'},
      children:{name:"Children's Play",icon:'👶',threshold:50,dir:'below',desc:'Sensitive group'}
    },
    colorScale:[
      {max:50,color:'#00e400',label:'Good (0–50)'},
      {max:100,color:'#ffff00',label:'Moderate (51–100)'},
      {max:150,color:'#ff7e00',label:'Sensitive (101–150)'},
      {max:200,color:'#ff0000',label:'Unhealthy (151–200)'},
      {max:300,color:'#8f3f97',label:'Very Unhealthy (201–300)'},
      {max:999,color:'#7e0023',label:'Hazardous (301+)'}
    ],
    sourceTypes:{t:{label:'Traffic',color:'#e74c3c',shape:'circle'},i:{label:'Industrial',color:'#3498db',shape:'triangle'},c:{label:'Construction',color:'#f39c12',shape:'square'}},
    unit:'AQI'
  },
  temp: {
    cities: {
      London:{monthly:[5,6,9,12,15,18,20,20,17,13,9,6],weekly:[6,7,10,13,16,19,21,21,18,14,10,7],today:[5,7,10,12,15,18,21,20,17,13,9,6],sources:['s','s','d','d','d','h','h','h','d','d','s','s']},
      Delhi:{monthly:[12,15,22,30,36,38,34,33,32,28,20,14],weekly:[14,17,24,31,37,39,35,34,33,29,21,15],today:[15,18,25,31,37,38,34,33,32,28,21,16],sources:['d','d','d','h','h','h','m','m','m','d','d','d']},
      Shimla:{monthly:[2,4,9,15,20,22,20,19,18,14,9,4],weekly:[3,5,10,16,21,23,21,20,19,15,10,5],today:[4,6,11,16,21,22,20,19,18,14,10,5],sources:['s','s','d','d','d','m','m','m','m','d','d','s']},
      Jaipur:{monthly:[14,17,23,30,38,41,35,32,31,28,22,16],weekly:[16,19,25,31,39,42,36,33,32,29,23,17],today:[17,20,26,31,39,41,35,32,31,28,23,18],sources:['d','d','d','h','h','h','m','m','m','d','d','d']}
    },
    N:12, labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    majorLabels:[0,1,2,3,4,5,6,7,8,9,10,11],
    activities:{
      cool:{name:'Prefer Cool',icon:'❄️',threshold:15,dir:'below',desc:'Below 15°C comfortable'},
      warm:{name:'Prefer Warm',icon:'☀️',threshold:18,dir:'above',desc:'Above 18°C comfortable'},
      hiking:{name:'Hiking',icon:'🥾',threshold:30,dir:'below',desc:'Max comfortable temp'}
    },
    colorScale:null,
    sourceTypes:{d:{label:'Dry Season',color:'#F9A825',shape:'circle'},h:{label:'Hot / Dry',color:'#E53935',shape:'triangle'},m:{label:'Monsoon',color:'#1E88E5',shape:'square'},s:{label:'Snowfall',color:'#B3E5FC',shape:'diamond'}},
    unit:'°C'
  },
  server: {
    cities: {
      'Web Server':{monthly:[20,15,12,10,12,22,40,58,72,82,86,85,83,80,78,76,74,72,70,65,56,46,36,26],weekly:[22,16,13,11,14,24,44,62,76,84,88,87,85,82,80,78,76,74,72,68,60,50,40,28],today:[18,14,11,9,11,20,36,54,68,78,88,90,98,95,92,88,82,76,72,68,58,48,38,22],sources:null},
      'DB Server':{monthly:[30,25,20,18,20,28,42,58,72,80,84,82,80,78,76,74,72,70,68,62,55,48,40,35],weekly:[32,27,22,20,22,30,45,62,75,82,86,84,82,80,78,76,74,72,70,65,58,52,44,38],today:[28,22,18,16,18,26,40,55,68,76,82,80,85,80,78,76,72,68,65,60,55,48,42,32],sources:null},
      'API Gateway':{monthly:[15,12,10,8,10,18,32,50,65,78,84,82,80,78,76,74,72,70,68,62,55,46,36,22],weekly:[18,14,12,10,12,20,35,54,68,80,86,84,82,80,78,76,74,72,70,65,58,50,40,25],today:[14,11,9,8,10,16,28,45,62,74,86,92,95,88,82,78,72,68,64,60,52,44,36,20],sources:null}
    },
    N:24, labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),
    majorLabels:[0,3,6,9,12,15,18,21],
    activities:{
      safe:{name:'Safe Operation',icon:'🖥️',threshold:85,dir:'below',desc:'CPU < 85% normal ops'},
      maintenance:{name:'Maintenance Window',icon:'🔧',threshold:50,dir:'below',desc:'Low load for updates'},
      critical:{name:'Overload Alert',icon:'🚨',threshold:95,dir:'above',desc:'Near-crash detection'}
    },
    colorScale:[{max:50,color:'#00e676',label:'Idle (0–50%)'},{max:75,color:'#ffd54f',label:'Normal (51–75%)'},{max:85,color:'#ff9800',label:'Busy (76–85%)'},{max:999,color:'#f44336',label:'Overload (86%+)'}],
    sourceTypes:{}, unit:'%'
  }
};

// Showcase standalone data
const AQI_LEVELS=[{max:50,color:'#00a651',label:'Good (0-50)'},{max:100,color:'#e8d44d',label:'Moderate (51-100)'},{max:150,color:'#f29d38',label:'Sensitive (101-150)'},{max:200,color:'#e8423f',label:'Unhealthy (151-200)'},{max:300,color:'#8b3a97',label:'Very Unhealthy (201-300)'},{max:999,color:'#7e0023',label:'Hazardous (301+)'}];
const LOAD_LEVELS=[{max:50,color:'#00a651',label:'Idle (0-50%)'},{max:75,color:'#e8d44d',label:'Normal (51-75%)'},{max:85,color:'#f29d38',label:'Busy (76-85%)'},{max:999,color:'#e8423f',label:'Overload (86%+)'}];
const TEMP_COLORS={cold:'#1565C0',mid:'#ECEFF1',hot:'#B71C1C'};

const SOURCE_TYPES={t:{label:'Traffic',color:'#c0392b',shape:'circle'},i:{label:'Industrial',color:'#2980b9',shape:'triangle'},c:{label:'Construction',color:'#e67e22',shape:'square'},d:{label:'Mild / Dry',color:'#f9a825',shape:'circle'},h:{label:'Hot',color:'#c0392b',shape:'triangle'},m:{label:'Monsoon',color:'#1565C0',shape:'square'},s:{label:'Cold / Snow',color:'#5C6BC0',shape:'diamond'}};

// Standalone city data for variants/showcase
const DELHI_S={name:'Delhi',N:24,unit:'AQI',labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),majorLabels:[0,3,6,9,12,15,18,21],monthly:[280,260,240,210,180,140,110,100,130,160,190,220,250,270,280,290,300,310,320,330,340,330,310,295],weekly:[270,250,230,200,165,120,90,85,115,150,180,210,240,260,275,285,295,305,315,325,335,325,305,285],today:[260,240,215,185,150,95,55,48,80,135,175,205,240,265,280,290,300,310,325,340,345,330,315,290],sources:['c','c','c','c','t','t','t','t','t','t','i','i','i','i','i','c','t','t','t','c','c','c','c','c'],colorFn:v=>{for(const l of AQI_LEVELS)if(v<=l.max)return l.color;return'#7e0023';},catFn:v=>{for(let i=0;i<AQI_LEVELS.length;i++)if(v<=AQI_LEVELS[i].max)return i;return AQI_LEVELS.length-1;}};

function tempColorFn(mean,maxDev){return v=>{const dev=v-mean;const t=Math.max(-1,Math.min(1,dev/maxDev));if(t<0)return d3.interpolateRgb(TEMP_COLORS.mid,TEMP_COLORS.cold)(-t);return d3.interpolateRgb(TEMP_COLORS.mid,TEMP_COLORS.hot)(t);};}
function tempCatFn(mn,mx,n){return v=>Math.min(n-1,Math.max(0,Math.floor((v-mn)/((mx-mn)/n))));}

const LON_M=[5,6,9,12,16,19,22,21,18,14,9,6],LON_T=[4,5,10,10,17,22,20,23,21,13,8,7],LON_W=[6,7,10,13,17,20,23,22,19,15,10,7];
const LON_MEAN=d3.mean(LON_M),LON_MAXDEV=Math.max(...LON_M.map(v=>Math.abs(v-LON_MEAN)));
const LONDON_S={name:'London',N:12,unit:'°C',labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],majorLabels:[0,1,2,3,4,5,6,7,8,9,10,11],monthly:LON_M,weekly:LON_W,today:LON_T,sources:['s','s','d','d','d','d','h','h','d','d','s','s'],colorFn:tempColorFn(LON_MEAN,LON_MAXDEV),catFn:tempCatFn(Math.min(...LON_M,...LON_T)-0.1,Math.max(...LON_M,...LON_T)+0.1,8)};

const TOKYO_S={name:'Tokyo',N:24,unit:'AQI',labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),majorLabels:[0,3,6,9,12,15,18,21],monthly:[38,35,32,28,25,22,20,18,22,28,35,42,48,55,60,58,52,46,42,38,35,32,30,36],weekly:[40,37,34,30,27,24,22,20,24,30,38,46,52,58,62,60,54,48,44,40,37,34,32,38],today:[36,32,28,24,22,20,18,16,20,26,32,40,null,null,null,null,null,null,null,null,null,null,null,null],sources:['t','t','c','c','t','t','t','t','t','i','i','i','i','i','t','t','t','t','c','c','c','c','c','t'],colorFn:v=>{for(const l of AQI_LEVELS)if(v<=l.max)return l.color;return'#7e0023';},catFn:v=>{for(let i=0;i<AQI_LEVELS.length;i++)if(v<=AQI_LEVELS[i].max)return i;return AQI_LEVELS.length-1;}};

const SERVER_S={name:'Web Server',N:24,unit:'% CPU',labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),majorLabels:[0,3,6,9,12,15,18,21],monthly:[20,15,12,10,12,22,40,58,72,80,83,82,80,78,76,74,72,68,60,50,40,32,28,24],weekly:[22,16,13,11,14,24,44,62,76,82,86,84,82,80,78,76,74,70,64,54,44,36,30,26],today:[18,14,11,9,11,20,36,54,68,78,86,90,98,95,92,88,82,72,62,50,40,32,24,20],sources:null,colorFn:v=>{for(const l of LOAD_LEVELS)if(v<=l.max)return l.color;return'#e8423f';},catFn:v=>{for(let i=0;i<LOAD_LEVELS.length;i++)if(v<=LOAD_LEVELS[i].max)return i;return LOAD_LEVELS.length-1;}};

// Drill-down data
const DELHI_YEAR={name:'Delhi',N:12,unit:'AQI',labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],majorLabels:[0,1,2,3,4,5,6,7,8,9,10,11],monthly:[315,285,240,190,150,120,105,115,160,225,300,330],today:[305,275,230,182,142,110,100,108,155,218,295,325],sources:null,weekly:null,colorFn:DELHI_S.colorFn,catFn:DELHI_S.catFn};
const DELHI_OCT={name:'Oct 2025',N:30,unit:'AQI',labels:Array.from({length:30},(_,i)=>`${i+1}`),majorLabels:[0,4,9,14,19,24,29],monthly:[170,180,190,200,205,210,215,225,230,235,240,245,250,255,260,265,265,270,275,280,285,290,295,300,300,305,305,310,315,320],today:[160,172,185,196,200,208,212,220,228,232,236,240,245,250,255,262,264,268,275,285,290,292,298,302,300,308,308,312,318,322],sources:null,weekly:null,colorFn:DELHI_S.colorFn,catFn:DELHI_S.catFn};
const DELHI_OCT18={name:'18 Oct',N:24,unit:'AQI',labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),majorLabels:[0,3,6,9,12,15,18,21],monthly:[230,220,210,200,185,170,155,145,160,180,200,220,240,255,260,265,265,260,255,250,245,240,235,232],today:[215,205,195,180,165,145,120,95,110,160,190,215,235,250,258,262,258,250,240,230,222,215,210,208],sources:null,colorFn:DELHI_S.colorFn,catFn:DELHI_S.catFn};

// ═══════════════════════════════════════════════
// COLOR HELPERS (interactive)
// ═══════════════════════════════════════════════
function getColor(val,ds,cityData){
  if(ds.colorScale){for(const l of ds.colorScale)if(val<=l.max)return l.color;return ds.colorScale[ds.colorScale.length-1].color;}
  const mn=Math.min(...cityData.monthly),mx=Math.max(...cityData.monthly);
  const t=(val-mn)/(mx-mn+0.001);
  if(t<0.5)return d3.interpolateRgb('#2196F3','#E8EAF6')(t/0.5);
  return d3.interpolateRgb('#E8EAF6','#E53935')((t-0.5)/0.5);
}
function getCatIdx(val,ds){
  if(ds.colorScale){for(let i=0;i<ds.colorScale.length;i++)if(val<=ds.colorScale[i].max)return i;return ds.colorScale.length-1;}
  return Math.min(4,Math.floor(val/10));
}

// ═══════════════════════════════════════════════
// STANDALONE GLYPH RENDERER (Showcase + Variants)
// ═══════════════════════════════════════════════
function drawGlyph(containerId,opts){
  const city=opts.city,N=city.N,size=opts.size||400,cx=size/2,cy=size/2;
  const rings=opts.rings||2,curBin=opts.currentBin!==undefined?opts.currentBin:9;
  const safeDir=opts.safeDir||'below',emptyFut=opts.emptyFuture||false;
  const showSrc=opts.showSources||false,loBetter=opts.lowerIsBetter!==false;
  const showDev=opts.showDeviation!==false;
  const hlBin=(opts.highlightBin!==undefined&&opts.highlightBin!==null)?opts.highlightBin:null;
  const hideCur=opts.hideCurrentMarker||false;
  const colorFn=city.colorFn,catFn=city.catFn;
  const darkBg=opts.darkBg||false;
  const monthly=city.monthly.slice(0,N),weekly=city.weekly?city.weekly.slice(0,N):[],today=city.today.slice(0,N);
  const sources=city.sources?city.sources.slice(0,N):null;
  const s=size;let R;
  if(rings===3){R={outerOut:s*0.418,outerIn:s*0.360,devOut:s*0.442,devIn:s*0.430,midOut:s*0.312,midIn:s*0.256,innerOut:s*0.212,innerIn:s*0.155,hlIn:s*0.223,hlOut:s*0.236,labelR:s*0.462,srcR:s*0.118};}
  else{R={outerOut:s*0.418,outerIn:s*0.346,devOut:s*0.442,devIn:s*0.430,innerOut:s*0.290,innerIn:s*0.196,hlIn:s*0.303,hlOut:s*0.320,labelR:s*0.462,srcR:s*0.155};}
  const sw=(2*Math.PI)/N,pad=Math.round(size*0.06);
  const container=d3.select(`#${containerId}`);container.html('');
  const svg=container.append('svg').attr('width',size+2*pad).attr('height',size+2*pad).attr('viewBox',`${-pad} ${-pad} ${size+2*pad} ${size+2*pad}`).style('display','block');
  if(darkBg)svg.style('background','transparent');else svg.style('background','transparent');
  const g=svg.append('g').attr('transform',`translate(${cx},${cy})`);
  const bgFill=darkBg?'rgba(0,0,0,0.4)':'#f7f7f7',bgStroke=darkBg?'rgba(255,255,255,0.06)':'#e0e0e0';
  const outerStroke=darkBg?'rgba(255,255,255,0.06)':'#d8d8d8',sepStroke=darkBg?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.08)';
  const labelFill=darkBg?'rgba(255,255,255,0.7)':'#444',centerFill=darkBg?'rgba(255,255,255,0.9)':'#222';
  const markerStroke=darkBg?'rgba(255,255,255,0.85)':'#333',markerFill=darkBg?'#eee':'#222';
  g.append('circle').attr('r',R.outerOut+6).attr('fill','none').attr('stroke',outerStroke).attr('stroke-width',0.6);
  g.append('circle').attr('r',R.innerIn-5).attr('fill',bgFill).attr('stroke',bgStroke).attr('stroke-width',0.5);
  const sepRs=rings===3?[R.outerIn,R.midIn,R.innerIn]:[R.outerIn,R.innerIn];
  sepRs.forEach(r=>{g.append('circle').attr('r',r).attr('fill','none').attr('stroke',sepStroke).attr('stroke-width',0.5);});

  function drawRing(vals,rIn,rOut,alpha){
    for(let i=0;i<N;i++){const v=vals[i];if(v===null||v===undefined)continue;
      const arc=d3.arc().innerRadius(rIn).outerRadius(rOut).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.014).cornerRadius(2);
      const p=g.append('path').attr('d',arc()).attr('fill',colorFn(v)).attr('opacity',alpha).attr('stroke','rgba(255,255,255,0.55)').attr('stroke-width',0.5);
      p.on('mouseover',e=>{showTip(e,city.labels[i],v,city.unit);}).on('mouseout',()=>{d3.select('.tip').remove();});
    }
  }
  drawRing(monthly,R.outerIn,R.outerOut,0.92);
  if(rings===3&&weekly.length)drawRing(weekly,R.midIn,R.midOut,0.92);

  if(showDev){for(let i=0;i<N;i++){const mv=monthly[i],tv=today[i];if(mv===null||tv===null||tv===undefined)continue;
    const mCat=catFn(mv),tCat=catFn(tv);if(mCat===tCat)continue;
    const isBetter=loBetter?(tCat<mCat):(tCat>mCat);const devColor=isBetter?'#00acc1':'#f9a825';
    const arc=d3.arc().innerRadius(R.devIn).outerRadius(R.devOut).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.018).cornerRadius(1);
    g.append('path').attr('d',arc()).attr('fill',devColor).attr('opacity',0.8);
  }}

  for(let i=0;i<N;i++){const v=today[i],obs=(i<=curBin);
    if(emptyFut&&!obs){const arc=d3.arc().innerRadius(R.innerIn).outerRadius(R.innerOut).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.014).cornerRadius(2);
      g.append('path').attr('d',arc()).attr('fill',darkBg?'rgba(255,255,255,0.1)':'#d8d8d8').attr('opacity',0.55).attr('stroke',darkBg?'rgba(255,255,255,0.2)':'#aaa').attr('stroke-width',0.7).attr('stroke-dasharray','3,2');
    }else if(v!==null&&v!==undefined){const arc=d3.arc().innerRadius(R.innerIn).outerRadius(R.innerOut).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.014).cornerRadius(2);
      const p=g.append('path').attr('d',arc()).attr('fill',colorFn(v)).attr('opacity',obs?1.0:0.38).attr('stroke',obs?'rgba(255,255,255,0.45)':'#888').attr('stroke-width',obs?0.5:0.8).attr('stroke-dasharray',obs?'none':'3,2');
      p.on('mouseover',e=>{showTip(e,city.labels[i],v,city.unit+(obs?' (Observed)':' (Predicted)'));}).on('mouseout',()=>{d3.select('.tip').remove();});
    }
  }

  if(opts.safeTau!==null&&opts.safeTau!==undefined){const tau=opts.safeTau;
    const isSafe=v=>{if(v===null||v===undefined)return false;return safeDir==='below'?v<=tau:v>=tau;};
    const wins=[];let run=[];
    for(let i=0;i<N;i++){if(emptyFut&&i>curBin)continue;if(isSafe(today[i])){run.push(i);}else{if(run.length){wins.push([...run]);run=[];}}}
    if(run.length)wins.push(run);
    if(!emptyFut&&wins.length>=2&&wins[0][0]===0&&wins[wins.length-1].slice(-1)[0]===N-1){const merged=[...wins.pop(),...wins[0]];wins.splice(0,1,merged);}
    if(wins.length>0){const longest=wins.reduce((a,b)=>a.length>=b.length?a:b);
      wins.forEach(win=>{const isPri=(win===longest);win.forEach(i=>{const arc=d3.arc().innerRadius(R.hlIn).outerRadius(R.hlOut).startAngle(i*sw).endAngle((i+1)*sw).padAngle(0.01).cornerRadius(1);
        g.append('path').attr('d',arc()).attr('fill','#00a651').attr('opacity',isPri?0.82:0.30);});});
    }
  }

  if(showSrc&&sources){const srcR=R.srcR;for(let i=0;i<N;i++){const src=SOURCE_TYPES[sources[i]];if(!src)continue;
    const angle=(i+0.5)*sw-Math.PI/2,x=Math.cos(angle)*srcR,y=Math.sin(angle)*srcR,sz=3;
    if(src.shape==='circle')g.append('circle').attr('cx',x).attr('cy',y).attr('r',sz).attr('fill',src.color).attr('opacity',0.9);
    else if(src.shape==='triangle')g.append('polygon').attr('points',`${x},${y-sz*1.3} ${x-sz},${y+sz*0.8} ${x+sz},${y+sz*0.8}`).attr('fill',src.color).attr('opacity',0.9);
    else if(src.shape==='square')g.append('rect').attr('x',x-sz).attr('y',y-sz).attr('width',sz*2).attr('height',sz*2).attr('fill',src.color).attr('opacity',0.9).attr('rx',1);
    else if(src.shape==='diamond')g.append('polygon').attr('points',`${x},${y-sz*1.4} ${x+sz},${y} ${x},${y+sz*1.4} ${x-sz},${y}`).attr('fill',src.color).attr('opacity',0.9);
  }}

  if(!hideCur){const curAngle=(curBin+0.5)*sw-Math.PI/2;
    g.append('line').attr('x1',Math.cos(curAngle)*(R.innerIn-10)).attr('y1',Math.sin(curAngle)*(R.innerIn-10)).attr('x2',Math.cos(curAngle)*(R.outerOut+4)).attr('y2',Math.sin(curAngle)*(R.outerOut+4)).attr('stroke',markerStroke).attr('stroke-width',1.4);
    const mr=(R.innerIn+R.innerOut)/2;
    g.append('circle').attr('cx',Math.cos(curAngle)*mr).attr('cy',Math.sin(curAngle)*mr).attr('r',4.5).attr('fill',markerFill).attr('stroke',darkBg?'#111':'#fff').attr('stroke-width',1.8);
  }

  if(hlBin!==null){const hlArc=d3.arc().innerRadius(R.innerIn-3).outerRadius(R.outerOut+3).startAngle(hlBin*sw).endAngle((hlBin+1)*sw).padAngle(0.008).cornerRadius(4);
    g.append('path').attr('d',hlArc()).attr('fill','none').attr('stroke','#1565C0').attr('stroke-width',2.4).attr('stroke-dasharray','5,3').attr('opacity',0.95);}

  city.majorLabels.forEach(idx=>{if(idx>=N)return;const angle=(idx+0.5)*sw-Math.PI/2;
    g.append('text').attr('x',Math.cos(angle)*R.labelR).attr('y',Math.sin(angle)*R.labelR).attr('text-anchor','middle').attr('dominant-baseline','middle').attr('fill',labelFill).attr('font-size',N<=12?'10px':'9px').attr('font-weight','500').attr('font-family','Inter,sans-serif').text(city.labels[idx]);});

  g.append('text').attr('y',-20).attr('text-anchor','middle').attr('font-family','Inter,sans-serif').attr('fill',centerFill).attr('font-size',size>=400?'15px':'12px').attr('font-weight','600').text(city.name);
  const curVal=today[curBin]!==null&&today[curBin]!==undefined?today[curBin]:'?';
  g.append('text').attr('y',size>=400?10:6).attr('text-anchor','middle').attr('font-family','Inter,sans-serif').attr('fill',typeof curVal==='number'?colorFn(curVal):(darkBg?'#888':'#888')).attr('font-size',size>=400?'30px':'22px').attr('font-weight','700').text(curVal);
  g.append('text').attr('y',size>=400?27:20).attr('text-anchor','middle').attr('font-family','Inter,sans-serif').attr('fill',darkBg?'rgba(255,255,255,0.5)':'#888').attr('font-size',size>=400?'11px':'9px').text(city.unit);
}

function showTip(event,label,val,unit){
  d3.select('.tip').remove();
  const t=d3.select('body').append('div').attr('class','tip');
  t.html(`<strong>${label}</strong><br><span style="font-size:16px;font-weight:700">${val} ${unit}</span>`);
  t.style('left',(event.clientX+14)+'px').style('top',(event.clientY-10)+'px');
}

// ── New variant: Smart Home Energy (kWh/hour) ──
const ENERGY_LEVELS=[{max:0.5,color:'#1a237e',label:'Very Low (< 0.5)'},{max:1.0,color:'#42a5f5',label:'Low (0.5-1.0)'},{max:2.0,color:'#66bb6a',label:'Normal (1.0-2.0)'},{max:3.5,color:'#ffa726',label:'High (2.0-3.5)'},{max:999,color:'#ef5350',label:'Peak (> 3.5)'}];
const ENERGY_S={name:'Home',N:24,unit:'kWh',labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),majorLabels:[0,3,6,9,12,15,18,21],monthly:[0.3,0.2,0.2,0.2,0.3,0.8,1.6,2.1,1.8,1.4,1.2,1.5,1.8,1.4,1.3,1.6,2.2,3.1,3.8,3.4,2.8,2.0,1.2,0.6],weekly:[0.4,0.3,0.2,0.2,0.4,0.9,1.7,2.2,1.9,1.5,1.3,1.6,1.9,1.5,1.4,1.7,2.3,3.2,3.9,3.5,2.9,2.1,1.3,0.7],today:[0.3,0.2,0.2,0.2,0.4,1.0,1.8,2.4,2.0,1.6,1.4,1.7,2.0,1.6,1.5,1.8,2.6,3.6,4.2,3.8,3.0,2.2,1.4,0.7],sources:null,colorFn:v=>{for(const l of ENERGY_LEVELS)if(v<=l.max)return l.color;return'#ef5350';},catFn:v=>{for(let i=0;i<ENERGY_LEVELS.length;i++)if(v<=ENERGY_LEVELS[i].max)return i;return ENERGY_LEVELS.length-1;}};

// ── New variant: Urban Traffic Congestion (%) ──
const TRAFFIC_LEVELS=[{max:20,color:'#00c853',label:'Free flow (0-20%)'},{max:40,color:'#aeea00',label:'Light (21-40%)'},{max:60,color:'#ffd600',label:'Moderate (41-60%)'},{max:80,color:'#ff6d00',label:'Heavy (61-80%)'},{max:999,color:'#d50000',label:'Gridlock (81%+)'}];
const TRAFFIC_S={name:'Mumbai',N:24,unit:'Congestion %',labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),majorLabels:[0,3,6,9,12,15,18,21],monthly:[5,4,4,5,10,35,72,88,65,45,42,48,55,50,48,52,68,90,85,65,45,30,18,8],weekly:[6,5,4,6,12,38,75,90,68,48,44,50,57,52,50,55,72,92,88,68,48,32,20,9],today:[4,3,3,4,8,32,68,92,70,50,46,52,60,54,50,58,74,95,90,70,50,34,20,7],sources:null,colorFn:v=>{for(const l of TRAFFIC_LEVELS)if(v<=l.max)return l.color;return'#d50000';},catFn:v=>{for(let i=0;i<TRAFFIC_LEVELS.length;i++)if(v<=TRAFFIC_LEVELS[i].max)return i;return TRAFFIC_LEVELS.length-1;}};

// -- New variant: Heart Rate (BPM) 24h wearable --
const HR_LEVELS=[{max:60,color:'#1565C0',label:'Resting (< 60 BPM)'},{max:80,color:'#43a047',label:'Normal (60-80)'},{max:100,color:'#fdd835',label:'Elevated (81-100)'},{max:130,color:'#fb8c00',label:'Active (101-130)'},{max:999,color:'#e53935',label:'High (> 130)'}];
const HR_S={name:'User',N:24,unit:'BPM',labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),majorLabels:[0,3,6,9,12,15,18,21],monthly:[58,55,54,53,55,62,75,88,82,78,74,72,76,80,78,74,72,85,95,88,78,70,64,60],weekly:[60,56,55,54,56,64,78,90,84,80,76,74,78,82,80,76,74,88,98,90,80,72,66,62],today:[56,53,52,51,54,60,72,95,110,85,78,74,80,92,82,76,70,82,120,105,82,68,62,58],sources:null,colorFn:v=>{for(const l of HR_LEVELS)if(v<=l.max)return l.color;return'#e53935';},catFn:v=>{for(let i=0;i<HR_LEVELS.length;i++)if(v<=HR_LEVELS[i].max)return i;return HR_LEVELS.length-1;}};

// -- New variant: Noise Pollution (dB) 24h urban --
const NOISE_LEVELS=[{max:40,color:'#1b5e20',label:'Quiet (< 40 dB)'},{max:55,color:'#66bb6a',label:'Moderate (40-55)'},{max:70,color:'#fdd835',label:'Loud (56-70)'},{max:85,color:'#f57c00',label:'Very Loud (71-85)'},{max:999,color:'#c62828',label:'Harmful (> 85)'}];
const NOISE_S={name:'Mumbai',N:24,unit:'dB',labels:Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`),majorLabels:[0,3,6,9,12,15,18,21],monthly:[38,34,32,33,40,55,68,75,72,65,62,64,66,64,62,65,70,78,76,68,58,50,44,40],weekly:[40,36,34,35,42,58,70,78,74,67,64,66,68,66,64,67,72,80,78,70,60,52,46,42],today:[36,32,30,31,38,52,65,82,78,68,65,67,72,70,66,68,74,85,82,72,62,54,46,38],sources:null,colorFn:v=>{for(const l of NOISE_LEVELS)if(v<=l.max)return l.color;return'#c62828';},catFn:v=>{for(let i=0;i<NOISE_LEVELS.length;i++)if(v<=NOISE_LEVELS[i].max)return i;return NOISE_LEVELS.length-1;}};
