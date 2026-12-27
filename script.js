'use strict';
const $ = selector => document.querySelector(selector);
const paths = {
 arrow:'M4 12h16m-6-6 6 6-6 6', up:'M5 19 19 5M6 5h13v13', back:'M20 12H4m6-6-6 6 6 6',
 folder:'M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20',
 shuffle:'M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-4m4-5c2-3 3-3 5-3h2m-3-3 3 3-3 3',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 book:'M12 6C8 4 6 4 2 5v14q5-2 10 1 5-3 10-1V5q-5-1-10 1v14',
 file:'M5 2h10l4 4v16H5zM14 2v6h5M9 12h6m-6 4h6',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M19 5 5 19',check:'M3 13l6 6L21 5',
 bin:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const logo = `<svg width="50" height="50" viewBox="0 0 52 52" stroke="currentColor" fill="none" aria-hidden="true">${[0,30,60,90,120,150].map(a=>`<ellipse cx="26" cy="26" rx="13" ry="24" transform="rotate(${a} 26 26)"/>`).join('')}<circle cx="26" cy="26" r="3" fill="currentColor"/></svg>`;
const pad = padCase;
const navLinks = {home:'首页',themes:'探索主题',conflicts:'内在冲突档案',theories:'理论观察室'};
function navigation(page){
 const active = ({case:'themes',conflict:'conflicts',theory:'theories'})[page] || page;
 $('#nav').innerHTML = `<a class="brand" href="#home">${logo}<span>内心冲突研究所<small>THE INNER CONFLICT LAB</small></span></a>
 <nav id="links">${Object.entries(navLinks).map(([key,name])=>`<a href="#${key}" ${key===active?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
 <a class="history" href="#records" ${active==='records'?'aria-current="page"':''}>${icon('folder')}探索档案</a>
 <button class="toggle" aria-expanded="false" aria-controls="links" aria-label="切换导航">${icon('menu')}</button>`;
}
// Four parametric line engravings, scaled in the same coordinate system.
function diagram(i){
 let curves='';
 for(let k=0;k<25;k++){
  const t=k/24;
  if(i===0) curves+=`<ellipse cx="${48+44*t}" cy="70" rx="39" ry="${52-14*Math.sin(Math.PI*t)}" transform="rotate(28 70 70)"/>`;
  if(i===1) curves+=`<ellipse cx="70" cy="70" rx="28" ry="64" transform="rotate(${k*7.2} 70 70)"/>`;
  if(i===2) curves+=`<path d="M${12+t*18} ${102-t*72} C48 ${106-t*132} 80 ${-12+165*t} 127 ${47+62*t} Q105 ${93+42*t} ${12+t*18} ${102-t*72}Z"/>`;
  if(i===3) curves+=`<ellipse cx="70" cy="${22+t*96}" rx="${48-34*Math.sin(t*Math.PI)}" ry="12" transform="rotate(-26 70 70)"/>`;
 }
 return `<svg class="diagram" viewBox="0 0 140 140" fill="none" stroke="currentColor" stroke-width=".85" aria-hidden="true">${curves}</svg>`;
}
function heading(cn,en,href='',action=''){
 return `<div class="section-title"><h2>${cn}</h2><small>${en}</small><i></i>${href?`<a href="#${href}">${action} ${icon('arrow')}</a>`:''}</div>`;
}
function topicCards(){
 return `<div class="topics">${topics.map((t,i)=>`<a href="#themes/${t.id}" class="topic tone${i}">
 <div class="mini">THEME ${t.id}${icon('up')}</div><h3>${t.name}</h3><p>${t.keys}</p>
 ${diagram(i)}<span class="count">03 个案例</span></a>`).join('')}</div>`;
}
function home(){
 return `<section class="hero"><div class="wrap lead">
 <div class="plate" aria-hidden="true"><img src="assets/images/duality.webp" alt=""><span>FIG. 01 &nbsp; / &nbsp; INNER CONFLICT</span></div>
 <div class="intro"><small class="eyebrow">THE INNER CONFLICT LAB</small>
 <h1>你以为自己<br><em>了解自己吗？</em></h1>
 <p>走进十二段校园故事，让每一次选择改变后续情节。<br>故事结束后，再从不同的心理学视角回看自己。</p>
 <div class="actions"><a class="btn primary" href="#themes">开始探索 ${icon('arrow')}</a>
 <button class="btn" data-random>${icon('shuffle')} 随机案例</button></div></div></div></section>
 <div class="wrap home">
 ${heading('探索主题','EXPLORATION THEMES','themes','全部案例')}${topicCards()}
 ${heading('精选互动案例','FEATURED CASES','themes','查看全部')}${caseList([cases[4],cases[0],cases[6],cases[9]])}
 <div class="twins">${[['conflicts','folder','CONFLICT FILES','内在冲突档案','从四组相互拉扯的需要，理解矛盾为什么会共存。'],['theories','book','THEORY INDEX','理论观察室','走近五位理论家，看看他们会提出哪些不同的问题。']].map(([key,sym,en,title,copy])=>`<a class="panel" href="#${key}"><small>${icon(sym)} ${en}</small><h2>${title} ${icon('arrow')}</h2><p>${copy}</p></a>`).join('')}</div>
 <div class="ethos"><small>RESEARCH NOTES</small><h2>一种行为，可以有很多种理由。</h2><p>同样一句“我没事”，有时是在等待追问，有时是在争取独处。这里没有标准答案，也不会给你打分。案例取材于校园日常，人物与情节均为虚构，仅供自我探索，不能用于心理诊断。</p></div></div>`;
}

const letters='ABCDE';
const escapeHTML = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function topBlock(en,title,desc,back='',label=''){
 return `${back?`<a class="back" href="#${back}">${icon('back')} ${label}</a>`:''}
 <div class="pageTitle"><small class="eyebrow">${en}</small><h1>${title.split('，').map((part,i,arr)=>'<span>'+part+(i<arr.length-1?'，':'')+'</span>').join('')}</h1>${desc?`<p>${desc}</p>`:''}</div>`;
}
function caseList(list){
 return `<div class="caseList">${list.map(c=>`<a class="entry tone${topics.indexOf(c.topic)}" href="#case/${c.id}">
 <span class="mono">CASE ${c.id}</span><span class="tag">${c.topic.name}</span>
 <strong>${storyName(c)}</strong>${stories[c.id] ? '<small class="duration">'+stories[c.id].acts.length+' 幕</small>' : ''}${icon('arrow')}</a>`).join('')}</div>`;
}
function themes(id){
 const current=topics.find(t=>t.id===id);
 const list=cases.filter(c=>!current||c.topic===current);
 return `<section class="wrap page">${topBlock('CASE INDEX','探索主题','选择一段校园故事。走完每一幕，再回看自己的决定如何影响了后来的人和事。')}
 <div class="filters">${[{name:'全部案例',id:''},...topics].map(t=>`<a href="#themes${t.id?'/'+t.id:''}" ${(current?.id||'')===t.id?'aria-current="page"':''}>${t.name}</a>`).join('')}</div>
 <div class="summary"><span>${current?.desc||'四个主题 · 十二段校园日常'}</span><button data-random="${current?.id||''}">${icon('shuffle')} 随机案例</button></div>
 ${caseList(list)}</section>`;
}
function viewsBlock(file){
 return `${heading('两种理论视角','PERSPECTIVES')}
 <div class="views">${file.views.map(([key,detail])=>{
  const t=theories[key];
  return `<section class="paper"><a class="theoryLink" href="#theory/${key}">${t.name} ${icon('up')}</a><p>${detail}</p></section>`;
 }).join('')}</div>
 <div class="contrast"><b>视角的差异</b><p>${file.diff}</p></div>`;
}
function question(file){
 return `<aside class="question"><small>留给自己的问题 &nbsp; / &nbsp; REFLECTION</small><h2>${file.ask}</h2></aside>`;
}
// 旧版记录使用当时的情境和答案，不能由一次选择推演一条新故事。
function legacyReport(c,r){
 const [label,analysis]=c.options[r.index];
 return `<article class="wrap page reading">
 ${topBlock('ARCHIVE / '+c.id+' · 旧版记录',c.title,formatDate(r.time),'records','返回探索档案')}
 <details open><summary>当时的情境</summary><p>${c.scene}</p></details>
 <section class="paper chosen"><small>当时的选择　/　${letters[r.index]}</small><h3>${label}</h3><p>${analysis}</p></section>
 ${viewsBlock(c)}${question(c)}
 ${r.note?`<div class="paper"><small>我的笔记</small><p class="note">${escapeHTML(r.note)}</p></div>`:''}
 <div class="actions"><a class="btn primary" href="#case/${c.id}">体验新版故事 ${icon('arrow')}</a>
 <a class="btn" href="#conflict/${c.ic}">相关冲突档案</a></div></article>`;
}
function theoryIndex(){
 return `<section class="wrap page">${topBlock('THEORY INDEX','理论观察室','带着一个生活问题，走近五种理解人的方式。')}
 <div class="catalog">${Object.entries(theories).map(([key,t],i)=>`<a class="panel scholar" href="#theory/${key}"><small>TH-${pad(i+1)} &nbsp; / &nbsp; ${t.en}</small><h2>${t.full} ${icon('up')}</h2><p>${t.hook}</p><div class="school">${t.school}</div></a>`).join('')}</div></section>`;
}
function theoryPage(key){
 const t=theories[key];
 return `<article class="wrap page reading">${topBlock(t.en.toUpperCase()+' · '+t.years,t.full,t.school,'theories','理论观察室')}
 <div class="paper"><h2>${t.hook}</h2><p>${t.intro}</p></div>
 ${compareTheory(key)}
 ${heading('核心概念','FIELD NOTES')}
 <div class="terms">${t.terms.map(([name,desc],i)=>`<section><small>${pad(i+1)}</small><div><h3>${name}</h3><p>${desc}</p></div></section>`).join('')}</div>
 ${heading('概念之间的联系','CONNECTIONS')}<p>${t.logic}</p>
 ${heading('回到校园','OBSERVATION')}<p>${t.example}</p>
 <div class="contrast"><b>与其他视角的区别</b><p>${t.contrast}</p></div>
 ${heading('适用案例','CASE INDEX')}${caseList(cases.filter(c=>c.views.some(v=>v[0]===key)))}
 ${heading('原著线索','READING LIST')}<ul class="sources">${t.sources.map(s=>`<li>${s}</li>`).join('')}</ul>
 <a class="back" href="#theories">${icon('back')} 全部理论家</a></article>`;
}

function conflictIndex(){
 return `<section class="wrap page">${topBlock('CONFLICT FILES','内在冲突档案','当两种需要都有道理，我们为什么还会进退两难？')}
 <div class="shelf">${conflicts.map((f,i)=>`<a class="panel tone${i}" href="#conflict/${i+1}"><div class="mini">IC-${pad(i+1)}${icon('up')}</div><h2>${f.title}</h2><p>${f.scene}</p><div class="school">${f.needs.map(n=>n[0]).join('　 / 　')}</div></a>`).join('')}</div></section>`;
}
function conflictPage(num){
 const f=conflicts[num-1];
 return `<article class="wrap page reading">${topBlock('CONFLICT FILE / IC-'+pad(num),f.title,f.scene,'conflicts','内在冲突档案')}
 ${heading('两种需要','NEEDS')}<div class="views">${f.needs.map(([name,desc])=>`<section class="paper"><h3>${name}</h3><p>${desc}</p></section>`).join('')}</div>
 ${heading('拉扯是怎样形成的','MECHANISM')}<p>${f.mechanism}</p>
 ${conflictStudy(num,f)}${question(f)}${heading('相关案例','CASE INDEX')}${caseList(cases.filter(c=>c.ic===num))}</article>`;
}

// 仅访问本站专用键。存储受限时，记录只保留在当前页面的内存中。
const storageKey='inner-conflict-lab.records.v1';
let historyItems=[],available=true,invalid=false;
function loadRecords(){
 let raw;
 try{raw=localStorage.getItem(storageKey)}catch{available=false;return}
 try{
  const arr=JSON.parse(raw||'[]');
  if(!Array.isArray(arr)||!arr.every(validRecord))throw Error();
  historyItems=arr;invalid=false;
 }catch{invalid=true}
}
function writeRecords(list){
 if(available){
  try{
   if(list.length)localStorage.setItem(storageKey,JSON.stringify(list));
   else localStorage.removeItem(storageKey);
  }catch{return false}
 }
 historyItems=list;invalid=false;return true;
}
function save(button){
 if(available)loadRecords();
 const [id,index]=button.dataset.save.split('-');
 const time=Date.now();
 const item={uid:time+'-'+Math.floor(Math.random()*1000000),id,index:Number(index),time,note:$('#note').value.trim()};
 if(button.dataset.path){
  delete item.index;
  item.path=button.dataset.path;
  item.fit=$('input[name="fit"]:checked')?.value||'';
 }
 if(!validRecord(item)||invalid||!writeRecords([item,...historyItems])){
  $('#status').textContent=invalid?'原记录无法读取，为保护原数据未覆盖。可在探索档案清除后再试。':'保存失败，请检查浏览器是否允许存储或是否还有空间。';
  return;
 }
 button.disabled=true;button.innerHTML=icon('check')+' '+(available?'已保存':'已暂存');
 $('#note').readOnly=true;
 document.querySelectorAll('input[name="fit"]').forEach(el=>el.disabled=true);
 $('#status').innerHTML=(available?'已保存到当前浏览器。':'记录已暂存。浏览器限制存储，刷新或关闭页面后记录会消失。')+` <a href="#records/${item.uid}">查看这条记录 →</a>`;
}
const formatDate=time=>new Date(time).toLocaleString('zh-CN',{hour12:false});
function records(uid){
 const r=historyItems.find(r=>r.uid===uid);
 if(r?.path)return report(cases.find(c=>c.id===r.id),r.path,r);
 if(r)return legacyReport(cases.find(c=>c.id===r.id),r);
 const count=new Set(historyItems.map(r=>r.id)).size;
 return `<section class="wrap page reading">${topBlock('PERSONAL ARCHIVE','探索档案',available?'只记录你主动保存的选择与笔记。数据仅存于当前浏览器，不会上传。':'当前浏览器限制了本地存储。记录仅在本页暂存，刷新或关闭后会消失。')}
 ${invalid?'<p role="alert">存在无法识别的本地数据。清除后可重新开始记录。</p>':''}
 <div class="summary"><span>已探索 ${count} / 12 个案例 · ${historyItems.length} 条记录</span>${historyItems.length||invalid?`<button data-clear>${icon('bin')} 清除全部记录</button>`:''}</div>
 ${historyItems.length?`<div class="records">${historyItems.map(r=>{
  const c=cases.find(c=>c.id===r.id);
  return `<a class="panel" href="#records/${r.uid}"><div class="mini">CASE ${r.id} <time>${formatDate(r.time)}</time></div>
  <h2>${r.path?storyName(c):c.title}${icon('arrow')}</h2><p>${savedSummary(c,r)}</p>${r.note?`<p class="note">${escapeHTML(r.note)}</p>`:''}</a>`;
 }).join('')}</div>`:`<div class="empty">${icon('folder')}<h2>还没有保存的探索</h2><p>完成一个案例后，点击“保存本次探索”，就能在这里回顾。</p><a href="#themes" class="btn primary">浏览案例 ${icon('arrow')}</a></div>`}
 <p class="hint" role="status" id="status"></p></section>`;
}
function route(){
 let [page,id,choice]=location.hash.slice(1).split('/');
 let body;
 const c=cases.find(c=>c.id===id);
 if(page==='themes')body=themes(id);
 if(page==='case'&&c){if(available)loadRecords();body=openStory(c,choice);}
 if(page==='conflicts')body=conflictIndex();
 if(page==='conflict'&&/^[1-4]$/.test(id))body=conflictPage(Number(id));
 if(page==='theories')body=theoryIndex();
 if(page==='theory'&&Object.prototype.hasOwnProperty.call(theories,id))body=theoryPage(id);
 if(page==='records'){if(available)loadRecords();body=records(id)}
 if(!body){page='home';body=home()}
 navigation(page);
 $('#content').innerHTML=body;
 document.title=page==='home'?'内心冲突研究所 · THE INNER CONFLICT LAB':$('h1').textContent+' · 内心冲突研究所';
 $('#content').focus({preventScroll:true});
 window.scrollTo(0,0);
}
function toggleMenu(open){
 $('#links').classList.toggle('open',open);
 $('.toggle').setAttribute('aria-expanded',String(open));
 $('.toggle').innerHTML=icon(open?'close':'menu');
}
document.addEventListener('click',event=>{
 const target=event.target.closest('button,a');
 if(target?.matches('.toggle'))return toggleMenu(!$('#links').classList.contains('open'));
 if($('#links').classList.contains('open'))toggleMenu(false);
 if(!target)return;
 if(target.matches('.skip')){event.preventDefault();$('#content').focus();return}
 if(target.matches('a')&&target.hash===location.hash){event.preventDefault();window.scrollTo(0,0)}
 if(target.matches('[data-random]')){
  const pool=cases.filter(c=>!target.dataset.random||target.dataset.random===c.topic.id);
  location.hash='case/'+pool[Math.floor(Math.random()*pool.length)].id;
 }
 if(target.matches('[data-save]'))save(target);
 if(target.matches('[data-clear]')){const d=$('#confirm');d.returnValue='cancel';d.showModal()}
});
$('#confirm').addEventListener('close',e=>{
 if(e.target.returnValue!=='clear')return;
 if(writeRecords([]))route();
 else if($('#status'))$('#status').textContent='清除失败，请检查浏览器的存储权限。';
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#links').classList.contains('open')){toggleMenu(false);$('.toggle').focus()}});
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{if((!e.key||e.key===storageKey)&&location.hash.startsWith('#records'))route()});
route();
