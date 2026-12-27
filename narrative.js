'use strict';
const lensLimits = {
 adler:'从行动的目标理解补偿，要看不同场合里反复出现的追求。一次较劲或一次拒绝，无法说明一个人的生活风格。',
 horney:'用趋向、对抗、远离观察关系时，要区分灵活变通和不得不如此。一次退让不足以推断基本焦虑。',
 rogers:'自我概念与体验的落差，需要当事人自己辨认。旁观者无法替你认定某种感觉才是真心。',
 fromm:'群体规范会影响愿望，但相同的选择也能出于独立判断。要把时间、机会和资源的现实限制算进去。',
 winnicott:'这里借用自发性与适应的概念观察当下。得体的回应本身不能说明假自我占了上风，也不能反推家庭经历。'
};
function storyName(c){return stories[c.id]?.title || c.title}
function validPath(s,path,complete=false){
 return !!s && typeof path==='string' && /^[0-4]*$/.test(path) &&
   (complete?path.length===s.acts.length:path.length<=s.acts.length) &&
   [...path].every((v,i)=>s.acts[i].choices[+v]);
}
function optionsFor(s,prefix){
 const {choices,branch}=s.acts[prefix.length];
 if(!branch)return choices;
 const change=branch.values[prefix[branch.source]];
 const promise=s.promise && prefix.length===3 && prefix[0]==='2';
 return choices.map((o,i)=>{
  if(promise)return {...o,label:s.promise[i]};
  if(change.slot!==i)return o;
  return {...o,label:change.label,consequence:o.consequence+(change.after?'|'+change.after:'')};
 });
}
const chosenPath=(s,path)=>[...path].map((v,i)=>optionsFor(s,path.slice(0,i))[+v]);
const playLink=(c,path='')=>'#case/'+c.id+(path?'/p'+path:'');
function sceneText(body){
 return body.split('|').filter(Boolean).map(line=>{
   if(line.startsWith('>'))return '<blockquote>'+line.slice(1)+'</blockquote>';
   if(line.startsWith('!'))return '<p class="thought">'+line.slice(1)+'</p>';
   if(line.startsWith('@'))return '<div class="artifact">'+line.slice(1)+'</div>';
   return '<p>'+line+'</p>';
 }).join('');
}
function storyline(s,path){
 const n=path.length, a=s.acts[n], prev=chosenPath(s,path).pop();
 const callback=s.callbacks?.[n]?.[path[n-1]];
 const echo=n===s.acts.length-1?s.echo[path[0]]:'';
 // Consequences belong to the selected branch. Distant echoes recall the opening decision.
 return (prev?'<div class="consequence">'+sceneText(prev.consequence)+'</div>':'')+
  sceneText([callback,a.body,echo].filter(Boolean).join('|'));
}
function actPage(c,path){
 const s=stories[c.id], n=path.length,a=s.acts[n];
 const back=n?playLink(c,path.slice(0,-1)):'#themes/'+c.topic.id;
 return `<article class="wrap page reading story">
 <div class="folio"><a class="back" href="${back}">${icon('back')}${n?'回到上一幕':'返回'+c.topic.name}</a><small>CASE ${c.id}　/　${s.mode}</small></div>
 <h1>${storyName(c)}</h1>
 <div class="steps" aria-label="第${n+1}幕，共${s.acts.length}幕">${s.acts.map((v,i)=>`<i class="${i<=n?'on':''}"></i>`).join('')}<small>ACT ${pad(n+1)} / ${pad(s.acts.length)}</small></div>
 <section class="paper manuscript"><small>${a.place}</small><h2>${a.title}</h2>${storyline(s,path)}</section>
 <h2 class="prompt">${a.question}</h2>
 <div class="options">${optionsFor(s,path).map((o,i)=>`<a class="option" href="${playLink(c,path+i)}"><span>${letters[i]}</span>${o.label}${icon('arrow')}</a>`).join('')}</div>
 <div class="folio end"><p class="hint">${n===s.acts.length-1?'选择后阅读结局与完整报告':'选择将影响后续情节，可回到上一幕改选'}</p>${n?`<a class="back" href="${playLink(c)}">重新开始</a>`:''}</div></article>`;
}
function dialogue(views,talk){
 return `${heading('理论之间的对话','DIALOGUE')}
 <p class="hint">以下为依据理论思想构建的模拟对话，均非人物原话或历史记录。</p>
 <div class="conversation">${talk.map((line,i)=>`<div><b>${theories[views[i%2][0]].name}视角</b><p>${line}</p></div>`).join('')}</div>`;
}
function journey(c,path,readOnly){
 const s=stories[c.id];
 return chosenPath(s,path).map((o,i)=>`<section class="track">
  <div class="folio"><small>ACT ${pad(i+1)}　/　${s.acts[i].title}</small>${readOnly?'':`<a class="back" href="${playLink(c,path.slice(0,i))}">从这里改选</a>`}</div>
  <h3>${letters[path[i]]} · ${o.label}</h3><p><b>可能想守住的部分　</b>${o.need}</p><p>${o.reading}</p>
  <details><summary>回看这一幕</summary><div class="manuscript">${storyline(s,path.slice(0,i))}</div></details></section>`).join('');
}
function comparePath(s,path,choices){
 const first=choices[0],middle=choices[1],last=choices[choices.length-1];
 const pair=s.links?.[path[0]][path[path.length-1]];
 // 三幕故事由开场与最后的具体行动方向决定比较；四幕故事有独立的首尾组合解读。
 const connection=pair||s.compare[path[0]][path[2]];
 const pivot=s.middle[path[1]];
 return `<div class="paper synthesis"><small>从开场到结尾</small><h3 class="needs"><span>${first.need}</span> <em>↔</em> <span>${last.need}</span></h3><p>${connection}</p>
 <p><b>第二幕 · ${middle.need}</b><br>${pivot}</p>
 ${choices.length===4?`<p><b>第三幕 · ${choices[2].need}</b><br>${s.turn[path[2]]}</p>`:''}
 <div class="contrast"><b>这几种需要为什么会相遇？</b><p>${s.bridge}</p></div></div>`;
}
function readingRoom(c,s,path){
 return `${heading('从开场读到尾声','CLOSE READING')}
 <div class="paper focus"><h3>${s.acts[0].choices[path[0]].label}</h3>
 <p>${s.focus[path[0]]}</p>
 ${c.views.map(([key,analysis],i)=>`<section><a class="theoryLink" href="#theory/${key}">${theories[key].name} ${icon('up')}</a><p>${analysis}</p><p><b>回到尾声　</b>${s.notes[path[path.length-1]][i]}</p><p class="limit">${lensLimits[key]}</p></section>`).join('')}
 <div class="contrast"><b>两种解释的分岔</b><p>${c.diff}</p></div></div>
 ${dialogue(c.views,s.talk)}`;
}
function reportForm(c,path,record){
 if(record)return `<section class="paper"><small>我对这份解读的看法</small><p>${record.fit||'未标记'}</p><p class="note">${escapeHTML(record.note)||'当时没有留下笔记。'}</p></section>`;
 return `<div class="saveArea">
 <fieldset><legend>这份解读贴近你吗？</legend>${fitOptions.map(v=>`<label><input type="radio" name="fit" value="${v}"> ${v}</label>`).join('')}</fieldset>
 <label for="note">我的理解 <span>选填，最多 1500 字</span></label>
 <textarea id="note" rows="4" maxlength="1500" placeholder="如果不符合，我想补充的是……"></textarea>
 <div class="actions"><button class="btn primary" data-save="${c.id}" data-path="${path}">${icon('folder')} 保存完整报告</button><a href="${playLink(c)}" class="btn">重新探索</a></div>
 <p class="hint" id="status" role="status">${available?'只保存在当前浏览器。离开页面前请保存笔记。':'当前浏览器不允许访问存储，只能暂存至本页关闭或刷新。'}</p></div>`;
}
const fitOptions=['很贴近','部分符合','不符合','还说不清'];
function report(c,path,record){
 const s=stories[c.id],choices=chosenPath(s,path), last=choices[choices.length-1];
 const ic=conflicts[c.ic-1];
 const questions=[c.ask,s.extra,s.questions[path[path.length-1]]];
 return `<article class="wrap page reading report">
 ${topBlock('EXPLORATION REPORT / '+c.id,storyName(c),record?formatDate(record.time):'',record?'records':playLink(c,path.slice(0,-1)).slice(1),record?'返回探索档案':'回到最后一幕')}
 <section class="question ending"><small>尾声　/　EPILOGUE</small>${sceneText(last.consequence)}</section>
 <p class="hint">以下是根据这条故事路径提出的假设。你可以保留、质疑或改写它们。一次选择不足以判断人格或心理状况。</p>
 ${heading('跨幕探索报告','CONNECTIONS')}${comparePath(s,path,choices)}
 ${heading('你的故事轨迹','CHOICE LOG')}${journey(c,path,!!record)}
 ${readingRoom(c,s,path)}
 <aside class="question"><small>留给自己的三个问题　/　REFLECTION</small><ol>${questions.map(q=>'<li>'+q+'</li>').join('')}</ol></aside>
 ${reportForm(c,path,record)}
 ${heading('继续探索','RELATED FILE')}
 <a class="entry" href="#conflict/${c.ic}"><span class="mono">IC-${pad(c.ic)}</span><strong>${ic.title}</strong>${icon('arrow')}</a>
 <div class="actions"><a class="btn" href="#case/${record?c.id:pad(Number(c.id)%cases.length+1)}">${record?'再探索一次':'下一个案例'} ${icon('arrow')}</a><a class="btn" href="#records">探索档案</a></div></article>`;
}
function openStory(c,segment){
 const s=stories[c.id];
 if(!s)return themes(c.topic.id);
 let path=segment?.startsWith('p')?segment.slice(1):'';
 if(!validPath(s,path))path='';
 return path.length===s.acts.length?report(c,path):actPage(c,path);
}
function validRecord(r){
 if(!r||typeof r.id!=='string'||typeof r.uid!=='string'||!/^\d+-\d+$/.test(r.uid)||typeof r.note!=='string'||!Number.isFinite(r.time))return false;
 const c=cases.find(v=>v.id===r.id);
 if(!c)return false;
 if(r.path!==undefined)return validPath(stories[c.id],r.path,true)&&(r.fit===''||fitOptions.includes(r.fit));
 return Number.isInteger(r.index)&&!!c.options[r.index];
}
function savedSummary(c,r){
 if(!r.path)return `旧版单次选择 · ${letters[r.index]} · ${c.options[r.index][0]}`;
 const labels=chosenPath(stories[c.id],r.path).map((o,i)=>letters[r.path[i]]+' · '+o.label);
 return labels.join('<br>');
}

function compareTheory(key){

 return `${heading('同一幕，五种读法','OBSERVATION')}
 <section class="paper experiment"><small>共同情境　/　排练结束以后</small><p>${commonScene}</p>
 <div class="filters">${Object.entries(theories).map(([id,t])=>`<button type="button" data-lens="${id}" aria-pressed="${id===key}">${t.name}</button>`).join('')}</div>
 <div aria-live="polite" id="observation">${observationText(key)}</div></section>`;
}
function observationText(key){
 const [q,idea,fact1,ans1,fact2,ans2]=observations[key];
 return `<h3>${theories[key].name}会关注什么？</h3><p><b>${q}</b></p><p>${idea}</p>
 <p class="limit">改变一个细节，展开查看解释如何变化。</p>
 ${[[fact1,ans1],[fact2,ans2]].map(([fact,ans])=>`<details><summary>${fact}</summary><p>${ans}</p></details>`).join('')}
 <div class="contrast"><b>解释边界</b><p>${lensLimits[key]}</p></div>`;
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-lens]');
 if(!button)return;
 document.querySelectorAll('[data-lens]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
 document.querySelector('#observation').innerHTML=observationText(button.dataset.lens);
});
function conflictStudy(num,f){
 const v=variations[num-1];
 const headings=[['我会多说一些','我仍然不想说'],['这样已经足够','似乎还缺了什么'],['我可能会改变决定','我的决定不会变'],['仍然很难忍受','压力已经小了很多']][num-1];
 return `<div class="contrast"><b>冲突如何延续</b><p>${v.chain}</p></div>
 ${viewsBlock(f)}
 ${heading('换一个条件再想','THOUGHT EXPERIMENT')}
 <section class="paper experiment"><h3>${v.fork}</h3><p>${v.test}</p>
 ${headings.map((h,i)=>`<details><summary>${h}</summary><p>${i?v.less:v.more}</p></details>`).join('')}</section>
 ${dialogue(f.views,v.talk)}`;
}
