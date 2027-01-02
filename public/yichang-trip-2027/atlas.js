const NS='http://www.w3.org/2000/svg',W=1000,H=650;
export function point(ll,bounds){const [a,s,b,n]=bounds;return [75+(ll[0]-a)/(b-a)*850,80+(n-ll[1])/(n-s)*490]}
export function elevationAt(ll,g){let [a,s,b,n]=g.bounds,x=Math.max(0,Math.min(g.cols-1,(ll[0]-a)/(b-a)*(g.cols-1))),y=Math.max(0,Math.min(g.rows-1,(n-ll[1])/(n-s)*(g.rows-1)));let i=Math.min(g.cols-2,Math.floor(x)),j=Math.min(g.rows-2,Math.floor(y)),tx=x-i,ty=y-j;const v=(x,y)=>g.values[y*g.cols+x];return (v(i,j)*(1-tx)+v(i+1,j)*tx)*(1-ty)+(v(i,j+1)*(1-tx)+v(i+1,j+1)*tx)*ty}
const el=(tag,attrs={},parent)=>{let n=document.createElementNS(NS,tag);for(let [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(parent)parent.append(n);return n};
const line=(pts,project)=>pts.map((p,i)=>(i?'L':'M')+project(p).map(v=>v.toFixed(1)).join(',')).join(' ');
// Follow available river centreline vertices; links across a lock are approximate.
export function riverPath(paths,start,end){
 const vs=[],edges=[],byKey=new Map(),ends=[];
 const dist=(a,b)=>Math.hypot((a[0]-b[0])*.86,a[1]-b[1]);
 const id=p=>{const k=p.map(x=>x.toFixed(5)).join(',');if(!byKey.has(k)){byKey.set(k,vs.length);vs.push(p);edges.push([])}return byKey.get(k)};
 const link=(a,b)=>{if(a===b)return;const d=dist(vs[a],vs[b]);edges[a].push([b,d]);edges[b].push([a,d])};
 for(const way of paths){let prior=id(way[0]);ends.push(prior);for(let i=1;i<way.length;i++){const a=way[i-1],b=way[i],steps=Math.max(1,Math.ceil(dist(a,b)/.0015));for(let k=1;k<=steps;k++){const cur=id([a[0]+(b[0]-a[0])*k/steps,a[1]+(b[1]-a[1])*k/steps]);link(prior,cur);prior=cur}}ends.push(prior)}
 for(const i of ends)for(const j of ends)if(i<j&&dist(vs[i],vs[j])<.005)link(i,j);
 const near=p=>vs.reduce((i,v,j)=>dist(v,p)<dist(vs[i],p)?j:i,0),a=near(start),b=near(end);
 if(dist(start,vs[a])>.025||dist(end,vs[b])>.025)return null;
 const score=vs.map(()=>Infinity),prev=vs.map(()=>-1),done=new Set();score[a]=0;
 while(done.size<vs.length){let u=-1;for(let i=0;i<vs.length;i++)if(!done.has(i)&&(u<0||score[i]<score[u]))u=i;if(u<0||!Number.isFinite(score[u]))break;if(u===b)break;done.add(u);for(const[v,d]of edges[u])if(score[u]+d<score[v]){score[v]=score[u]+d;prev[v]=u}}
 if(!Number.isFinite(score[b]))return null;const out=[];for(let i=b;i>=0;i=prev[i]){out.push(vs[i]);if(i===a)break}return [start,...out.reverse(),end];
}
const surfaceColors=['#b9c2a0','#aab995','#9ba786','#889d7e','#778d70','#627b63'];
export function makeAtlas({svg,viewport,geo,elevation,places,onStop,onStatus}){
 let riverCache=new Map();
 let mode='flat',day,selected=0,view={x:0,y:0,k:1},drag=null,moved=false;
 const coord=ll=>point(ll,geo.bounds);
 const terrainProject=(ll,h=elevationAt(ll,elevation))=>{let [x,y]=coord(ll);return [500+(x-500)*.90+(y-325)*.25,325+(y-325)*.65-(Math.max(0,h)-160)*.135+(x-500)*.09]};
 const project=ll=>mode==='flat'?coord(ll):terrainProject(ll);
 function render(){
  viewport.replaceChildren();viewport.setAttribute('transform', 'translate('+view.x+' '+view.y+') scale('+view.k+')');
  el('rect',{x:-2500,y:-2500,width:6000,height:6000,fill:mode==='flat'?'#dfdfcf':'#d1d7c3'},viewport);
  if(mode==='terrain'){
    const [a,s,b,n]=elevation.bounds;
    const v=(i,j)=>[a+i*(b-a)/(elevation.cols-1),n-j*(n-s)/(elevation.rows-1)];
    for(let j=0;j<elevation.rows-1;j++)for(let i=0;i<elevation.cols-1;i++){
      const vtx=[v(i,j),v(i+1,j),v(i+1,j+1),v(i,j+1)];
      const av=vtx.reduce((s,p)=>s+elevationAt(p,elevation),0)/4;
      let ind=Math.max(0,Math.min(5,Math.floor(av/180)));
      el('polygon',{points:vtx.map(p=>terrainProject(p).join(',')).join(' '),fill:surfaceColors[ind],stroke:'#738469', 'stroke-opacity':.45,'stroke-width':.8},viewport);
    }
  } else {
    // Light longitudinal/latitudinal guide lines and geographic road geometry.
    for(let i=0;i<=10;i++)el('path',{d:'M'+(75+i*85)+',75V570',stroke:'#c5c8b9','stroke-width':.5,'stroke-dasharray':'2 6'},viewport);
    for(let i=0;i<=6;i++)el('path',{d:'M75,'+(80+i*81.67)+'H925',stroke:'#c5c8b9','stroke-width':.5,'stroke-dasharray':'2 6'},viewport);
  }
  for(const pts of geo.water)el('path',{d:line(pts,project)+'Z',fill:'#87aeb0',stroke:'#739b9f','stroke-width':.8,opacity:.72},viewport);
  for(const pts of geo.banks)el('path',{d:line(pts,project),fill:'none',stroke:'#7ea6a7','stroke-width':2.4,opacity:.7},viewport);
  for(const pts of geo.minor)el('path',{d:line(pts,project),fill:'none',stroke:'#7ca4a9','stroke-width':2.1,'stroke-linejoin':'round'},viewport);
  // Real OSM centreline; width is a diagrammatic symbol, not a surveyed bank width.
  for(const pts of geo.river){el('path',{d:line(pts,project),fill:'none',stroke:'#82aeb2','stroke-width':mode==='flat'?14:11,'stroke-linecap':'round','stroke-linejoin':'round'},viewport);el('path',{d:line(pts,project),fill:'none',stroke:'#bed0c8','stroke-width':1.0,'stroke-linecap':'round',opacity:.8},viewport)}
  for(const [type,pts] of geo.roads)el('path',{d:line(pts,project),fill:'none',stroke:type==='secondary'?'#f3f0dd':'#faf5e5','stroke-width':type==='secondary'?1.4:3.2,'stroke-linecap':'round','stroke-linejoin':'round',opacity:type==='secondary'?.65:.88},viewport);
  const names=[['秭归',[110.96,30.861]],['三峡库区',[110.99,30.85]],['长江 · 西陵峡',[111.18,30.805]],['夷陵',[111.29,30.778]],['宜昌市区',[111.32,30.697]],['点军',[111.26,30.676]]];
  for(let [label,ll] of names){let [x,y]=project(ll);let t=el('text',{x,y,fill:'#57695d','font-size':16,'font-family':'system-ui, sans-serif','font-weight':600,'letter-spacing':2,'text-anchor':'middle',opacity:.74,'paint-order':'stroke',stroke:'#e6e7d8','stroke-width':3},viewport);t.textContent=label}
  if(!day)return;
  // Route sequence connectors are deliberately not turn-by-turn navigation.
  for(let i=1;i<day.stops.length;i++){
    const a=places[day.stops[i-1].id].ll,b=places[day.stops[i].id].ll;
    if(a.every((v,j)=>v===b[j]))continue;
    const boat=day.stops[i].mode.includes('游船')||day.stops[i].mode.includes('登船');
    const [x1,y1]=project(a),[x2,y2]=project(b);
    const key=a.join(',')+'|'+b.join(',');if(boat&&!riverCache.has(key))riverCache.set(key,riverPath(geo.river,a,b));const river=boat?riverCache.get(key):null;
    const attrs={d:river?line(river,project):'M'+x1+','+y1+'L'+x2+','+y2,fill:'none',stroke:boat?'#276e78':'#ba4a32','stroke-width':i<=selected?5:3,'stroke-dasharray':river?'':boat?'9 5':'5 7','stroke-linecap':'round',opacity:i<=selected?1:.56};
    el('path',attrs,viewport);
  }
  const byPlace=new Map();day.stops.forEach((s,i)=>{const list=byPlace.get(s.id)||[];list.push(i);byPlace.set(s.id,list)});
  // Repeated stops share the same geographic anchor. Active stop is drawn last.
  for(const [id,list] of [...byPlace.entries()].sort((a,b)=>Number(a[1].includes(selected))-Number(b[1].includes(selected)))){
    const idx=list.includes(selected)?selected:list[0],active=idx===selected,ll=places[id].ll,[x,y]=project(ll),g=el('g',{transform:'translate('+x+','+y+')',role:'button',tabindex:0,'aria-label':(idx+1)+' '+day.stops[idx].title,'data-marker':idx,style:'cursor:pointer'},viewport);
    if(active)el('circle',{r:24,fill:'#b7402c',opacity:.24},g);
    el('circle',{r:active?17:12,fill:active?'#b7402c':'#f5f0db',stroke:active?'#fff6dc':'#a34432','stroke-width':active?3:2},g);
    const num=el('text',{y:active?5:4,'font-size':active?13:11,'text-anchor':'middle',fill:active?'#fff6dc':'#9e3628','font-family':'monospace','font-weight':'700','pointer-events':'none'},g);num.textContent=String(idx+1).padStart(2,'0');
    if(active||id==='lift'||id==='market'||id==='cave'){
      const tx=el('text',{y:active?-27:-21,'font-size':active?18:15,'text-anchor':'middle',fill:active?'#8c2f20':'#384e42','font-weight':'700','font-family':'system-ui, sans-serif',stroke:'#f5f1df','stroke-width':5,'stroke-linejoin':'round','paint-order':'stroke', 'pointer-events':'none'},g);tx.textContent=places[id].name;
    }
    g.addEventListener('click',e=>{if(!moved){e.stopPropagation();onStop(idx)}});
    g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onStop(idx)}});
  }
  onStatus(mode==='flat'?'区域路网 · OSM 2027-01-01 快照':'真实高程 13×7 · 粗采样地形 · 非实景建筑');
 }
 function setView(x,y,k){view={x,y,k};viewport.setAttribute('transform','translate('+x+' '+y+') scale('+k+')')}
 function zoom(f,cx=W/2,cy=H/2){const k=Math.max(.9,Math.min(3.5,view.k*f));setView(cx-(cx-view.x)*k/view.k,cy-(cy-view.y)*k/view.k,k)}
 function fit(){setView(0,0,1)}
 function svgPos(ev){const p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
 svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;moved=false;const p=svgPos(e);drag={id:e.pointerId,x:p.x,y:p.y,vx:view.x,vy:view.y,target:e.target};});
 svg.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const p=svgPos(e),dx=p.x-drag.x,dy=p.y-drag.y;if(Math.hypot(dx,dy)>5){moved=true;svg.setPointerCapture(e.pointerId);setView(drag.vx+dx,drag.vy+dy,view.k)}});
 function end(e){if(!drag||drag.id!==e.pointerId)return;drag=null;if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);setTimeout(()=>moved=false,15)}
 svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
 svg.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const p=svgPos(e);zoom(e.deltaY<0?1.16:.86,p.x,p.y)},{passive:false});
 return {setDay(d,i=0){day=d;selected=i;fit();render()},setStop(i){selected=i;render()},setMode(m){if(mode===m)return;mode=m;fit();render()},zoom,fit};
}
