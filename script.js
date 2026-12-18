const ingredients = [
  {id:'black-tea',name:'Чёрный чай',group:'base',color:'#4c302c',tint:'#ead9cf',note:'насыщенность и плотный чайный вкус'},
  {id:'green-tea',name:'Зелёный чай',group:'base',color:'#788356',tint:'#e4e6d3',note:'свежую растительную ноту и лёгкую терпкость'},
  {id:'earl-grey',name:'Эрл Грей',group:'base',color:'#5c413a',tint:'#eadbd3',note:'крепкий чайный вкус и аромат бергамота'},
  {id:'ceylon',name:'Чёрный чай цейлонский',group:'base',color:'#674438',tint:'#ecded0',note:'яркий, чистый чайный вкус'},
  {id:'assam',name:'Чёрный чай ассам',group:'base',color:'#634036',tint:'#e9d9cf',note:'плотность и солодовые оттенки'},
  {id:'sencha',name:'Зелёный чай сенча',group:'base',color:'#6c8652',tint:'#e0e9d2',note:'свежий травяной вкус'},
  {id:'jasmine',name:'Зелёный чай с\u00a0жасмином',group:'base',color:'#78865d',tint:'#e7ead8',note:'нежный цветочный аромат жасмина'},
  {id:'oolong',name:'Улун',group:'base',color:'#806c48',tint:'#e9e1d1',note:'округлый вкус с цветочными и древесными оттенками'},
  {id:'pu-erh',name:'Пуэр',group:'base',color:'#66443b',tint:'#e9d9d3',note:'густой вкус с землистыми оттенками'},
  {id:'white-tea',name:'Белый чай',group:'base',color:'#9c9676',tint:'#efebdf',note:'деликатный, мягкий чайный вкус'},
  {id:'rooibos',name:'Ройбуш',group:'base',color:'#b6683b',tint:'#f3dfd2',note:'сладковатый древесный вкус'},
  {id:'chamomile',name:'Ромашка',group:'base',color:'#c6a755',tint:'#f5ecd0',note:'нежный цветочный аромат'},
  {id:'hibiscus',name:'Каркаде',group:'base',color:'#a73350',tint:'#efd6dd',note:'кислую ягодную ноту и рубиновый цвет настоя'},
  {id:'ivan-tea',name:'Иван-чай',group:'base',color:'#84674d',tint:'#e9d8ca',note:'мягкую травяную глубину и лёгкую терпкость'},
  {id:'gunpowder',name:'Зелёный чай ганпаудер',group:'base',color:'#646f4f',tint:'#dfe3d1',note:'яркий травяной вкус с дымным оттенком'},
  {id:'mate',name:'Мате',group:'base',color:'#819060',tint:'#e5ead7',note:'яркую травяную горчинку'},
  {id:'buckwheat',name:'Гречишный чай',group:'base',color:'#aa8053',tint:'#eee3d1',note:'тёплый ореховый аромат'},
  {id:'ginger',name:'Имбирь',group:'add',color:'#bc8d4a',tint:'#f2e3cc',note:'согревающую пряность и лёгкую остроту'},
  {id:'mint',name:'Мята',group:'add',color:'#64835e',tint:'#dcebd8',note:'прохладную свежесть в аромате'},
  {id:'thyme',name:'Чабрец',group:'add',color:'#7a7951',tint:'#e7e5d4',note:'пряный травяной аромат'},
  {id:'sea-buckthorn',name:'Облепиха',group:'add',color:'#d47c29',tint:'#fae4cd',note:'солнечную кислинку и фруктовую яркость'},
  {id:'raspberry',name:'Малина',group:'add',color:'#bf405f',tint:'#f5dce3',note:'мягкий сладковатый ягодный аромат'},
  {id:'orange',name:'Апельсин',group:'add',color:'#dc8d31',tint:'#f7e5ce',note:'цитрусовую свежесть и аромат цедры'},
  {id:'blueberry',name:'Черника',group:'add',color:'#5d4b68',tint:'#e3dce9',note:'тёмную ягодную ноту'},
  {id:'rosehip',name:'Шиповник',group:'add',color:'#a44f35',tint:'#efd9cf',note:'фруктовую кислинку и округлый вкус'},
  {id:'strawberry',name:'Клубника',group:'add',color:'#c75150',tint:'#f7dfda',note:'сладкий ягодный аромат'},
  {id:'red-currant',name:'Красная смородина',group:'add',color:'#bd3e4c',tint:'#f1d8dc',note:'чистую освежающую кислинку'},
  {id:'black-currant',name:'Чёрная смородина',group:'add',color:'#54405a',tint:'#e7dce8',note:'выразительный ягодный аромат'},
  {id:'lingonberry',name:'Брусника',group:'add',color:'#ae4151',tint:'#f1dbe0',note:'терпкую лесную кислинку'},
  {id:'linden',name:'Липовый цвет',group:'add',color:'#b6a45a',tint:'#f2efd7',note:'нежный цветочный аромат'},
  {id:'lemon-balm',name:'Мелисса',group:'add',color:'#759456',tint:'#e5ecd6',note:'мягкую лимонно-травяную свежесть'},
  {id:'ivan-flowers',name:'Цветы иван-чая',group:'add',color:'#a26394',tint:'#eedcea',note:'лёгкую цветочную ноту'}
];
const byId = Object.fromEntries(ingredients.map(i=>[i.id,i]));
// Вкусовые ограничения для сухой смеси по массе: база преобладает, яркие добавки остаются акцентами.
// Ориентиры: Shanti Tea (3:1), Teapro (70/20/10), Programming Librarian (не маскировать основу).
const MIN_BASE_TOTAL = 75;
const ADD_MAX = {
  ginger: 5, mint: 8, thyme: 5, 'sea-buckthorn': 12, raspberry: 15,
  orange: 10, blueberry: 15, rosehip: 12, strawberry: 15,
  'red-currant': 12, 'black-currant': 12, lingonberry: 10,
  linden: 10, 'lemon-balm': 8, 'ivan-flowers': 8
};
const BREW_PROFILES = {
  'black-tea': [95,'3–4 мин',3], 'green-tea': [80,'2–3 мин',2],
  'earl-grey': [95,'3–4 мин',3], ceylon: [95,'3–4 мин',3], assam: [95,'3–4 мин',3],
  sencha: [80,'2–3 мин',2], jasmine: [80,'2–3 мин',2], oolong: [85,'3–4 мин',3],
  'pu-erh': [95,'3–4 мин',3], 'white-tea': [80,'3–4 мин',3],
  rooibos: [95,'5–6 мин',5], chamomile: [95,'5–6 мин',5], hibiscus: [95,'5–6 мин',5],
  'ivan-tea': [95,'5–6 мин',5], gunpowder: [80,'2–3 мин',2],
  mate: [75,'4–5 мин',4], buckwheat: [95,'3–5 мин',3]
};
let selected = [];
let ratios = {};
let step = 1;
let volume = 250;
const HISTORY_KEY = 'tea-builder-blends-v1';
const recommendations = [
  {title:'Марокканская мята',ratios:{gunpowder:92,mint:8}},
  {title:'Чёрный чай с апельсином',ratios:{'black-tea':90,orange:10}},
  {title:'Ройбуш с апельсином',ratios:{rooibos:90,orange:10}},
  {title:'Каркаде с шиповником',ratios:{hibiscus:88,rosehip:12}}
];
let blendHistory = [];
try { blendHistory = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch (_) {}
if (!Array.isArray(blendHistory)) blendHistory = [];
function validBlend(blend){
  if (!blend || !Array.isArray(blend.ids) || !blend.ratios || !blend.ids.length || blend.ids.length > 7) return false;
  if (new Set(blend.ids).size !== blend.ids.length || blend.ids.some(id=>!byId[id])) return false;
  const bases=blend.ids.filter(id=>byId[id].group==='base');
  const adds=blend.ids.filter(id=>byId[id].group==='add');
  return bases.length>=1 && bases.length<=2 && adds.length<=5 &&
    blend.ids.every(id=>Number.isInteger(blend.ratios[id]) && blend.ratios[id]>=1 && (byId[id].group==='base' || blend.ratios[id]<=ADD_MAX[id])) &&
    blend.ids.reduce((sum,id)=>sum+blend.ratios[id],0)===100 &&
    bases.reduce((sum,id)=>sum+blend.ratios[id],0)>=MIN_BASE_TOTAL;
}
function blendKey(blend){return blend.ids.slice().sort().map(id=>`${id}:${blend.ratios[id]}`).join('|');}
function saveBlend(){
  const blend={ids:[...selected],ratios:{...ratios}};
  if (!validBlend(blend)) return;
  blendHistory=[blend,...blendHistory.filter(item=>validBlend(item) && blendKey(item)!==blendKey(blend))].slice(0,6);
  try { localStorage.setItem(HISTORY_KEY,JSON.stringify(blendHistory)); } catch (_) {}
}
function openBlend(blend){
  if (!validBlend(blend)) return;
  selected=[...blend.ids].sort((a,b)=>(byId[a].group==='base'?0:1)-(byId[b].group==='base'?0:1));
  ratios={...blend.ratios};
  volume=250;
  renderCards();
  go(3,false);
}
function blendUrl(blend){
  const page=window.location.href.split(/[?#]/)[0];
  return `${page}?blend=${encodeURIComponent(JSON.stringify(blend))}`;
}
function variantCard(blend,title){
  const lead=blend.ids.find(id=>byId[id].group==='base');
  return `<span class="variant-photo"><img src="assets/${lead}.jpg" alt="" loading="lazy"></span><span class="variant-copy"><strong>${title}</strong><small>${blend.ids.map(id=>`${byId[id].name} ${blend.ratios[id]}%`).join(' · ')}</small></span><span class="variant-open" aria-hidden="true">Открыть</span>`;
}
function renderVariants(){
  const current=blendKey({ids:selected,ratios});
  const past=blendHistory.filter(item=>validBlend(item) && blendKey(item)!==current).slice(0,4);
  $('pastVariants').innerHTML=past.length?past.map(blend=>`<a class="variant-card" href="${blendUrl(blend)}" target="_blank" rel="noopener" aria-label="Открыть в новой вкладке прошлый вариант: ${blend.ids.map(id=>byId[id].name).join(', ')}">${variantCard(blend,blend.ids.map(id=>byId[id].name).slice(0,2).join(' и '))}</a>`).join(''):'<p class="variants-empty">Здесь появятся смеси, к которым вы захотите вернуться.</p>';
  $('recommendedVariants').innerHTML=recommendations.map(item=>{
    const blend={ids:Object.keys(item.ratios),ratios:item.ratios};
    return `<a class="variant-card" href="${blendUrl(blend)}" target="_blank" rel="noopener" aria-label="Открыть в новой вкладке рекомендованный вариант: ${item.title}">${variantCard(blend,item.title)}</a>`;
  }).join('');
}
const $ = id => document.getElementById(id);
const icons = {
  plus: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5.5 12.5l4.3 4.3L18.5 8" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

function renderCards(){
  for(const [group,container] of [['base',$('bases')],['add',$('additions')]]){
    container.innerHTML = ingredients.filter(i=>i.group===group).map(i=>`<button class="card ${selected.includes(i.id)?'selected':''}" type="button" data-id="${i.id}" aria-pressed="${selected.includes(i.id)}" style="--tint:${i.tint}"><span class="card-name">${i.name}</span><img src="assets/${i.id}.jpg" alt="" loading="lazy"><span class="badge" aria-hidden="true">${selected.includes(i.id)?icons.check:icons.plus}</span></button>`).join('');
  }
  document.querySelectorAll('.card').forEach(button=>{
    button.addEventListener('click',()=>toggle(button.dataset.id));
    button.addEventListener('pointermove',event=>{
      const rect=button.getBoundingClientRect();
      button.style.setProperty('--px',`${event.clientX-rect.left}px`);
      button.style.setProperty('--py',`${event.clientY-rect.top}px`);
    });
  });
}
function distribute(weights,total){
  if(!weights.length)return [];
  const sum=weights.reduce((a,b)=>a+b,0)||weights.length;
  const raw=weights.map(w=>total*(w||1)/sum);
  const base=raw.map(Math.floor);
  let rest=total-base.reduce((a,b)=>a+b,0);
  const order=raw.map((v,i)=>({i,frac:v-base[i]})).sort((a,b)=>b.frac-a.frac);
  for(let j=0;j<rest;j++)base[order[j].i]++;
  return base;
}
function bounds(id){
  if(byId[id].group==='add')return [1,ADD_MAX[id]];
  return selected.filter(x=>byId[x].group==='base').length===1?[MIN_BASE_TOTAL,100]:[20,80];
}
function feasible(fixedId,fixedValue){
  const sum=(ids,side)=>ids.reduce((total,id)=>total+(id===fixedId?fixedValue:bounds(id)[side]),0);
  const bases=selected.filter(id=>byId[id].group==='base');
  const adds=selected.filter(id=>byId[id].group==='add');
  const low=Math.max(MIN_BASE_TOTAL,sum(bases,0),100-sum(adds,1));
  const high=Math.min(sum(bases,1),100-sum(adds,0));
  return {low,high,ok:low<=high};
}
function feasibleRange(id){
  const [min,max]=bounds(id);
  let low=null,high=null;
  for(let value=min;value<=max;value++){
    if(feasible(id,value).ok){if(low===null)low=value;high=value;}
  }
  return [low??ratios[id],high??ratios[id]];
}
function allocateBounded(ids,total,preferred,fixedId){
  const values={};
  for(const id of ids){
    const [min,max]=id===fixedId?[preferred[id],preferred[id]]:bounds(id);
    values[id]=Math.max(min,Math.min(max,preferred[id]??min));
  }
  let delta=total-ids.reduce((sum,id)=>sum+values[id],0);
  while(delta!==0){
    const direction=Math.sign(delta);
    const candidates=ids.filter(id=>{
      const [min,max]=id===fixedId?[preferred[id],preferred[id]]:bounds(id);
      return direction>0?values[id]<max:values[id]>min;
    });
    if(!candidates.length)throw new Error('Недопустимые границы пропорций');
    const shares=distribute(candidates.map(id=>Math.max(1,preferred[id]??1)),Math.abs(delta));
    let changed=0;
    candidates.forEach((id,index)=>{
      const [min,max]=id===fixedId?[preferred[id],preferred[id]]:bounds(id);
      const room=direction>0?max-values[id]:values[id]-min;
      const amount=Math.min(room,shares[index]);
      values[id]+=direction*amount;changed+=amount;
    });
    if(!changed){values[candidates[0]]+=direction;changed=1;}
    delta-=direction*changed;
  }
  return values;
}
function resetRatios(){
  const bases=selected.filter(id=>byId[id].group==='base');
  const adds=selected.filter(id=>byId[id].group==='add');
  ratios={};
  if(!selected.length)return;
  if(!bases.length){
    const values=distribute(adds.map(()=>1),100);
    adds.forEach((id,index)=>ratios[id]=values[index]);
    return;
  }
  const addCapacity=adds.reduce((sum,id)=>sum+ADD_MAX[id],0);
  const addTotal=Math.min(25,addCapacity);
  const baseTotal=100-addTotal;
  const baseWeights=bases.length===2?[7,3]:[1];
  const baseValues=distribute(baseWeights,baseTotal);
  bases.forEach((id,index)=>ratios[id]=baseValues[index]);
  const addPreferred=Object.fromEntries(adds.map(id=>[id,Math.max(1,Math.floor(addTotal/adds.length))]));
  Object.assign(ratios,allocateBounded(adds,addTotal,addPreferred));
}
function toggle(id){
  const group=byId[id].group;
  const count=selected.filter(x=>byId[x].group===group).length;
  if(selected.includes(id)){
    if(group==='base'&&count===1)return;
    selected=selected.filter(x=>x!==id);
  }else{
    if(count>=(group==='base'?2:5))return;
    if(group==='base')selected.splice(count,0,id);
    else selected.push(id);
  }
  resetRatios();renderCards();updateFooter();
  if(step===2){renderSliders();renderCharts();}
}
function setRatio(id,value){
  const [min,max]=feasibleRange(id);
  const target=Math.max(min,Math.min(max,Math.round(Number(value))));
  const limits=feasible(id,target);
  const bases=selected.filter(x=>byId[x].group==='base');
  const adds=selected.filter(x=>byId[x].group==='add');
  const old={...ratios,[id]:target};
  const previousBaseTotal=bases.reduce((sum,x)=>sum+(ratios[x]||0),0);
  const baseTotal=Math.max(limits.low,Math.min(limits.high,previousBaseTotal));
  ratios={...allocateBounded(bases,baseTotal,old,id),...allocateBounded(adds,100-baseTotal,old,id)};
  document.querySelectorAll('.slider-row').forEach(row=>{
    const item=row.dataset.id,input=row.querySelector('input'),[rowMin,rowMax]=feasibleRange(item);
    input.min=rowMin;input.max=rowMax;input.value=ratios[item];input.disabled=rowMin===rowMax;
    row.querySelector('strong').textContent=ratios[item]+'%';
  });
  $('sum').textContent=selected.reduce((sum,x)=>sum+ratios[x],0)+'%';
  renderCharts();updateFooter();
}
function wedge(cx,cy,r,start,end){
  if(end-start>=359.999)return `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
  const p=a=>[cx+r*Math.cos((a-90)*Math.PI/180),cy+r*Math.sin((a-90)*Math.PI/180)];
  const [x1,y1]=p(start),[x2,y2]=p(end);
  return `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${end-start>180?1:0} 1 ${x2} ${y2} Z"/>`;
}
function chartSvg(prefix){
  if(!selected.length)return '';
  let angle=0,defs='',parts='',lines='';
  selected.forEach((id,j)=>{
    const size=ratios[id]/100*360;
    const shape=wedge(250,250,222,angle,angle+size);
    defs+=`<clipPath id="${prefix}-slice-${j}" clipPathUnits="userSpaceOnUse">${shape}</clipPath>`;
    parts+=`<g clip-path="url(#${prefix}-slice-${j})"><image href="assets/${id}.jpg" x="28" y="28" width="444" height="444" preserveAspectRatio="xMidYMid slice"/><rect x="28" y="28" width="444" height="444" fill="${byId[id].color}" opacity=".1"/></g>`;
    if(selected.length>1){
      const a=angle*Math.PI/180-Math.PI/2;
      lines+=`<line x1="250" y1="250" x2="${250+222*Math.cos(a)}" y2="${250+222*Math.sin(a)}" stroke="white" stroke-width="6"/>`;
    }
    angle+=size;
  });
  return `<svg viewBox="0 0 500 500" aria-hidden="true"><defs>${defs}<clipPath id="${prefix}-bowl"><circle cx="250" cy="250" r="222"/></clipPath></defs><circle cx="250" cy="250" r="238" fill="#fffdf8" stroke="#e1d9cf" stroke-width="6"/><g clip-path="url(#${prefix}-bowl)">${parts}${lines}</g><circle cx="250" cy="250" r="222" fill="none" stroke="#ffffff" stroke-width="9"/></svg>`;
}
function renderCharts(){$('chart2').innerHTML=chartSvg('proportions');$('chart3').innerHTML=chartSvg('result');}
function renderSliders(){
  const bases=selected.filter(id=>byId[id].group==='base').length;
  const additions=selected.length-bases;
  const baseShare=selected.filter(id=>byId[id].group==='base').reduce((sum,id)=>sum+ratios[id],0);
  $('ratioTip').textContent=additions
    ? `Начните с ${baseShare}% основ и ${100-baseShare}% добавок. Яркие ягоды и пряности лучше добавлять понемногу.`
    : bases===2
      ? 'Начните с 70% ведущей основы и 30% второй, затем подстройте вкус.'
      : 'Одна основа составляет 100% смеси. Добавки можно выбрать на предыдущем шаге.';
  $('sliders').innerHTML=selected.map(id=>{
    const [min,max]=feasibleRange(id);
    return `<div class="slider-row" data-id="${id}"><div class="slider-top"><span class="swatch" style="background:${byId[id].color}"></span><span>${byId[id].name}</span><strong>${ratios[id]}%</strong></div><input type="range" min="${min}" max="${max}" value="${ratios[id]}" ${min===max?'disabled':''} aria-label="Доля: ${byId[id].name}"></div>`;
  }).join('');
  document.querySelectorAll('.slider-row input').forEach(input=>input.addEventListener('input',()=>setRatio(input.closest('.slider-row').dataset.id,input.value)));
  $('sum').textContent='100%';
  renderSuggestions();
}
function renderSuggestions(){
  const box=$('step2Suggestions');
  const adds=selected.filter(id=>byId[id].group==='add');
  if(adds.length>=5){box.innerHTML='';return;}
  const bases=selected.filter(id=>byId[id].group==='base');
  const green=['green-tea','sencha','jasmine','gunpowder','white-tea','oolong'];
  const dark=['black-tea','earl-grey','ceylon','assam','pu-erh','mate'];
  let ideas;
  if(bases.includes('hibiscus')) ideas=[['rosehip','Смягчит яркую кислинку'],['raspberry','Добавит мягкий ягодный аромат'],['orange','Освежит фруктовый вкус']];
  else if(bases.some(id=>green.includes(id))) ideas=[['mint','Подчеркнёт свежесть'],['orange','Добавит лёгкую цитрусовую ноту'],['raspberry','Даст мягкий ягодный акцент']];
  else if(bases.some(id=>dark.includes(id))) ideas=[['orange','Освежит плотный вкус'],['ginger','Добавит тёплую пряность'],['black-currant','Усилит ягодный аромат']];
  else if(bases.includes('rooibos')) ideas=[['orange','Раскроет природную сладость'],['ginger','Добавит мягкое тепло'],['strawberry','Дополнит сладковатый вкус']];
  else ideas=[['orange','Добавит фруктовую свежесть'],['mint','Сделает аромат прохладнее'],['rosehip','Добавит мягкую кислинку']];
  const available=ideas.filter(([id])=>!selected.includes(id)).slice(0,3);
  box.innerHTML=available.length?`<h3>Чем дополнить вкус</h3><div class="suggestion-list">${available.map(([id,why])=>`<button type="button" class="suggestion" data-suggestion="${id}"><span class="swatch" style="background:${byId[id].color}"></span><span><strong>${byId[id].name}</strong><small>${why}</small></span><b>Добавить</b></button>`).join('')}</div>`:'';
  document.querySelectorAll('[data-suggestion]').forEach(button=>button.addEventListener('click',()=>toggle(button.dataset.suggestion)));
}
function renderResult(){
  const ranked=[...selected].sort((a,b)=>ratios[b]-ratios[a]);
  $('resultList').innerHTML=selected.map(id=>`<div class="result-line"><span class="swatch" style="background:${byId[id].color}"></span><span class="ingredient-name">${byId[id].name}<small class="ingredient-role">${byId[id].group==='base'?'основа':'добавка'}</small></span><strong>${ratios[id]}%</strong></div>`).join('');
  $('properties').innerHTML=selected.map(id=>`<div class="property"><strong>${byId[id].name}:</strong> привносит ${byId[id].note}.</div>`).join('');
  const bases=selected.filter(id=>byId[id].group==='base').sort((a,b)=>ratios[b]-ratios[a]);
  const additions=selected.filter(id=>byId[id].group==='add').sort((a,b)=>ratios[b]-ratios[a]);
  const main=byId[bases[0]];
  const character=[`Основной вкус задаёт ${main.name.toLowerCase()} (${ratios[main.id]}%). Этот ингредиент привносит ${main.note}.`];
  if(bases.length===2){
    const second=byId[bases[1]];
    character.push(`Вторая основа — ${second.name.toLowerCase()} (${ratios[second.id]}%): она добавляет ${second.note}.`);
  }
  if(additions.length){
    const accent=byId[additions[0]];
    character.push(`Самый заметный акцент — ${accent.name.toLowerCase()} (${ratios[accent.id]}%). Этот ингредиент привносит ${accent.note}.`);
    if(additions.length>1)character.push(`Остальные добавки — ${additions.slice(1).map(id=>byId[id].name.toLowerCase()).join(', ')} — поддерживают аромат, не перекрывая основы.`);
  }else character.push('Вкус остаётся сосредоточенным на выбранных основах, без ягодных и травяных акцентов.');
  $('taste').textContent=character.join(' ');
  const fact=window.TEA_FACTS.find(f=>f.ids.includes(ranked[0]))||window.TEA_FACTS.find(f=>ranked.some(id=>f.ids.includes(id)))||window.TEA_FACTS[0];
  $('factText').textContent=fact.text;
  renderBrew();
}
function renderBrew(){
  const bases=selected.filter(id=>byId[id].group==='base');
  const anchor=bases.map(id=>({id,profile:BREW_PROFILES[id]})).sort((a,b)=>a.profile[0]-b.profile[0]||a.profile[2]-b.profile[2])[0];
  const [temperature,time]=anchor.profile;
  document.querySelectorAll('.volume-options button').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.volume)===volume)));
  $('waterAmount').textContent=`${volume} мл`;
  const totalCentigrams=Math.round(volume*1.25);
  $('teaAmount').textContent=`${(totalCentigrams/100).toLocaleString('ru-RU',{maximumFractionDigits:2})} г`;
  $('brewTemperature').textContent=`${temperature} °C`;
  $('brewTime').textContent=time;
  const parts=selected.map((id,index)=>({id,index,raw:totalCentigrams*ratios[id]/100}));
  const centigrams=parts.map(part=>Math.floor(part.raw));
  let remainder=totalCentigrams-centigrams.reduce((sum,n)=>sum+n,0);
  const byRemainder=[...parts].sort((a,b)=>(b.raw-Math.floor(b.raw))-(a.raw-Math.floor(a.raw)));
  for(let i=0;i<remainder;i++)centigrams[byRemainder[i].index]++;
  $('ingredientGrams').innerHTML=selected.map((id,index)=>`<div><span>${byId[id].name}</span><strong>${(centigrams[index]/100).toFixed(2).replace('.',',')} г</strong></div>`).join('');
}
function fitResultChart(){
  const chart=$('chart3');
  if(window.innerWidth<=900){chart.style.width='';return;}
  const available=chart.parentElement.getBoundingClientRect().width;
  const nearby=document.querySelector('#step3 .result').getBoundingClientRect().height;
  chart.style.width=`${Math.max(1,Math.floor(Math.min(available,nearby,560)))}px`;
}
function updateFooter(){
  const count=selected.length;
  $('selectionCount').textContent=count?`Выбрано: ${count} ${count===1?'ингредиент':count<5?'ингредиента':'ингредиентов'}`:'Пока ничего не выбрано';
  $('selectionNames').textContent=count?selected.map(id=>byId[id].name).join(' · '):'Начните с чайной основы';
  $('miniChart').innerHTML=count?chartSvg('mini'):'';
  $('bottomInner').classList.toggle('has-back',step!==1);
  $('backFooter').hidden=step===1;
  $('backFooter').textContent=step===2?'Изменить состав':'Изменить пропорции';
  $('next').disabled=step===1?!selected.some(id=>byId[id].group==='base'):false;
  $('next').textContent=step===3?'Новый чай':'Далее';
}
function go(next,scroll=true){
  step=next;
  for(let n=1;n<=3;n++)$('step'+n).classList.toggle('hidden',n!==step);
  $('stepCount').textContent=`Шаг ${step} из 3`;
  $('stepTitle').textContent=['','Выберите состав','Пропорции','Ваш чай'][step];
  document.querySelectorAll('.stepper span').forEach((el,j)=>el.classList.toggle('active',j<step));
  if(step===2){renderSliders();renderCharts();}
  if(step===3){renderResult();renderCharts();fitResultChart();saveBlend();renderVariants();}
  updateFooter();if(scroll)window.scrollTo({top:0,behavior:'smooth'});
}
$('next').addEventListener('click',()=>{
  if(step===1){if(selected.some(id=>byId[id].group==='base'))go(2);}
  else if(step===2)go(3);
  else{selected=[];ratios={};volume=250;renderCards();go(1);}
});
$('backFooter').addEventListener('click',()=>go(step-1));
document.querySelectorAll('.volume-options button').forEach(button=>button.addEventListener('click',()=>{
  volume=Number(button.dataset.volume);
  renderBrew();
}));
window.addEventListener('resize',()=>{if(step===3)fitResultChart();});
renderCards();updateFooter();
try {
  const saved=new URLSearchParams(window.location.search).get('blend');
  if(saved)openBlend(JSON.parse(saved));
} catch (_) {}
