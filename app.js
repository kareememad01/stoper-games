'use strict';
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
window.ENGINES=window.ENGINES||[{id:'snake',name:'الثعبان',icon:'',cat:'أكشن',how:'حرّك الثعبان بالأسهم أو أزرار اللمس أو السحب، وكُل الطعام لتكبر. لا تصطدم بالحائط أو بنفسك!'},{id:'g2048',name:'2048',icon:'',cat:'ألغاز',how:'حرّك البلاطات بالأسهم أو الأزرار. البلاطات المتشابهة تندمج وتتضاعف. هل تصل إلى 2048؟'},{id:'memory',name:'الذاكرة',icon:'',cat:'ذكاء',how:'اقلب بطاقتين في كل مرة وابحث عن الأزواج المتطابقة بأقل عدد من المحاولات.'},{id:'ttt',name:'إكس أو',icon:'❌',cat:'ذكاء',how:'العب ضد الذكاء الاصطناعي. اصنع صفًا من ثلاثة رموز X قبل خصمك!'},{id:'reaction',name:'سرعة رد الفعل',icon:'⚡',cat:'سرعة',how:'انتظر حتى يصبح اللون أخضر ثم اضغط بأسرع ما يمكن. 5 جولات.'},{id:'breakout',name:'كسر الطوب',icon:'',cat:'أكشن',how:'حرّك المضرب بالماوس أو اللمس أو الأسهم، واكسر كل الطوب بالكرة.'},{id:'math',name:'تحدي الحساب',icon:'➗',cat:'رياضيات',how:'أجب عن 10 مسائل حسابية واختر الإجابة الصحيحة.'},{id:'word',name:'لعبة الحروف',icon:'',cat:'كلمات',how:'أكمل الكلمة العربية باختيار الحرف الناقص الصحيح.'},{id:'color',name:'مطابقة الألوان',icon:'',cat:'سرعة',how:'اختر لون الحبر الذي كُتبت به الكلمة، وليس معنى الكلمة!'},{id:'sliding',name:'البازل المنزلق',icon:'',cat:'ألغاز',how:'اضغط على بلاطة بجانب الفراغ لتحريكها، ورتّب الأرقام.'},{id:'mines',name:'كاسحة الألغام',icon:'',cat:'ألغاز',how:'اكشف الخانات الآمنة واستخدم وضع العلم لوضع  على الألغام.'},{id:'whack',name:'اضرب الخلد',icon:'',cat:'سرعة',how:'اضرب الخلد  كلما ظهر من الحفرة قبل أن يختفي!'},{id:'simon',name:'سايمون يقول',icon:'',cat:'ذكاء',how:'شاهد تسلسل الألوان والأصوات ثم كرّره بنفس الترتيب.'},{id:'typing',name:'سرعة الكتابة',icon:'⌨',cat:'كلمات',how:'اكتب الكلمة الظاهرة بسرعة. كم كلمة تكتب في 30 ثانية؟'},{id:'aim',name:'تدريب التصويب',icon:'',cat:'سرعة',how:'اضغط على الهدف كلما ظهر. أصِب 20 هدفًا بأسرع وقت!'},{id:'runner',name:'عدّاء النيون',icon:'',cat:'أكشن',how:'اسحب لتغيير المسار والقفز والانزلاق. اجمع العملات وتجنب الحواجز والقطارات!'},{id:'racer',name:'سباق النيون',icon:'',cat:'سباق',how:'حرّك السيارة وتجاوز الحواجز واجمع العملات دون اصطدام!'},{id:'platformer',name:'مغامرة المنصات',icon:'',cat:'مغامرة',how:'اقفز بين المنصات واجمع العملات واصل إلى العلم '},{id:'fruit',name:'تقطيع الفاكهة',icon:'',cat:'أكشن',how:'اسحب لتقطيع الفاكهة وتجنب القنابل !'},{id:'bubble',name:'فقاعات ملونة',icon:'',cat:'ألغاز',how:'صوّب وأطلق الفقاعة واجمع 3 من نفس اللون!'},{id:'hill',name:'تسلق التلال',icon:'',cat:'سباق',how:'البنزين والفرامل فوق التلال، اجمع العملات والوقود ولا تنقلب!'},{id:'chess',name:'شطرنج',icon:'',cat:'ذكاء',how:'العب الشطرنج ضد الذكاء الاصطناعي. اضغط قطعة لترى حركاتها القانونية، وكش ملك للفوز!'},{id:'domino',name:'دومينو',icon:'',cat:'ألعاب طاولة',how:'طابق أرقام الدومينو مع طرفي السلسلة ضد الكمبيوتر، واسحب من المخزون عند الحاجة.'},{id:'basra',name:'كوتشينة بصرة',icon:'',cat:'كوتشينة',how:'العب ورقة لتأخذ أوراقًا بنفس الرقم أو مجموعها يساوي ورقتك. الأكثر أوراقًا يفوز!'}]; const THEME_VARIANTS=[
['النيون',['#7C3AED','#C8FF00']],['الفضاء',['#1e3a8a','#06b6d4']],['الغابة',['#14532d','#4ade80']],['الغروب',['#9d174d','#fb923c']],['المحيط',['#0c4a6e','#22d3ee']],['الحلوى',['#db2777','#f9a8d4']],['الذهب',['#92400e','#facc15']],['الثلج',['#155e75','#a5f3fc']],['النار',['#7f1d1d','#f97316']],['الملكي',['#4c1d95','#e879f9']]];
const DIFFS=['سهل','متوسط','صعب','خبير'];
const FOODS=['','','','','','','','','',''];
const BASE_CATALOG=[];
for(let i=0;i<2400;i++){
 const eng=ENGINES[i%ENGINES.length];
 const v=Math.floor(i/ENGINES.length);
 const theme=THEME_VARIANTS[v%THEME_VARIANTS.length];
 const diff=Math.min(3,Math.floor(v/25));
 const level=v+1;
 BASE_CATALOG.push({id:'g'+(i+1),engine:eng.id,icon:eng.icon,cat:eng.cat,
  title:eng.name+' '+theme[0],theme:theme[0],grad:theme[1],diff:diff,diffName:DIFFS[diff],level:level,
  seed:i+1,food:FOODS[v%FOODS.length],
  sub:'المستوى '+level+' • '+DIFFS[diff],
  search:(eng.name+' '+theme[0]+' '+eng.cat+' '+DIFFS[diff]+' مستوى '+level+' '+eng.id).toLowerCase()}); 
}
let catalog=BASE_CATALOG.slice();
let settings={},customGames=[],announcements=[];
let activeCat='الكل',query='',shown=60,currentGame=null,cleanupGame=null,currentScore=0;
let favs=new Set(store.get('stoper-favs',[]));
let recent=store.get('stoper-recent',[]);
let best=store.get('stoper-best',{});
let dismissed=new Set(store.get('stoper-dismissed',[]));
let readNotifs=new Set(store.get('stoper-read',[]));
let soundOn=store.get('stoper-sound',true);
window.STOPER_PAUSED=false;
let audioCtx=null;
function beep(freq){if(!soundOn)return;try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();
 const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq||600;o.type='sine';
 g.gain.setValueAtTime(0.08,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.15);
 o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+0.16)}catch(e){}}
let toastTimer=null;
function toast(text){const t=$('toast');t.textContent=text;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

const ENGINE_ART={snake:'<path d="M4 18c6-9 10 3 16-6"/><circle cx="20" cy="10" r="2.6"/>',g2048:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><path d="M16.5 13v7M13 16.5h7"/>',memory:'<rect x="4" y="5" width="9" height="14" rx="2"/><rect x="11" y="5" width="9" height="14" rx="2"/><circle cx="15.5" cy="12" r="2"/>',ttt:'<path d="M9 4v16M15 4v16M4 9h16M4 15h16"/>',reaction:'<path d="M13 2 5 13h6l-1 9 8-11h-6l1-9Z"/>',breakout:'<rect x="3" y="4" width="8" height="4" rx="1"/><rect x="13" y="4" width="8" height="4" rx="1"/><rect x="8" y="10" width="8" height="4" rx="1"/><circle cx="12" cy="17" r="2"/><path d="M6 21h12"/>',math:'<path d="M5 6h14M12 3v6M6 15h12M6 19h12"/>',word:'<path d="M5 19 12 5l7 14M7.5 14h9"/>',color:'<circle cx="12" cy="12" r="8"/><circle cx="9" cy="10" r="1.6"/><circle cx="15" cy="10" r="1.6"/><circle cx="12" cy="15" r="1.6"/>',sliding:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><path d="M16.5 13v7M13 16.5h7"/>',mines:'<circle cx="12" cy="13" r="6"/><path d="M12 3v4M5 6l3 3M19 6l-3 3"/>',whack:'<path d="m14 4 6 6-3 3-6-6 3-3ZM11 10 4 17l3 3 7-7"/>',simon:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',typing:'<rect x="3" y="7" width="18" height="11" rx="2"/><path d="M7 11h.01M11 11h.01M15 11h.01M7 15h10"/>',aim:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',runner:'<circle cx="14" cy="4.5" r="2.2"/><path d="m13 8-4 4 3 3-1 6M9 12l-4 2M12 15l4 2 1 4M13 8l4 3"/>',racer:'<path d="M5 16 7 9h10l2 7M5 16h14M5 16v3M19 16v3"/><circle cx="8" cy="19" r="1.6"/><circle cx="16" cy="19" r="1.6"/>',platformer:'<path d="M3 19h7M13 14h8M6 9h6"/><circle cx="9" cy="5" r="2"/>',fruit:'<circle cx="12" cy="14" r="6"/><path d="M12 8c0-3 2-4 5-4 0 3-2 4-5 4ZM4 4l5 5"/>',bubble:'<circle cx="9" cy="10" r="5"/><circle cx="16" cy="15" r="4"/><circle cx="17" cy="7" r="2.6"/>',hill:'<path d="M3 18c5-7 9 2 13-4 2-3 4-3 5-1M6 18h.01M17 18h.01"/><path d="M7 14l2-4h6l2 4"/>',chess:'<path d="M8 21h8M9 21v-4h6v4M10 17c-2-4 1-5 1-8l-2-2 4-3 1 3h3l-1 4c1 2 0 4-2 6"/>',domino:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 12h10"/><circle cx="12" cy="7.5" r="1.4"/><circle cx="10" cy="16.5" r="1.3"/><circle cx="14" cy="16.5" r="1.3"/>',basra:'<rect x="5" y="4" width="11" height="16" rx="2"/><path d="M9 4v16M12 9l1.2 2.4L16 12l-2.8.6L12 15l-1.2-2.4L8 12l2.8-.6L12 9Z"/>'}; function cardEl(g){const card=document.createElement('div');card.className='card';card.setAttribute('role','button');card.tabIndex=0;card.style.animationDelay=((parseInt(g.id.slice(1))||1)%12*35)+'ms';
 function cardEl(g){const card=document.createElement('div');card.className='card';card.tabIndex=0;card.setAttribute('role','button');
 card.setAttribute('aria-label','العب '+g.title+' '+g.sub);
 card.style.animationDelay=((parseInt(g.id.slice(1))||1)%12*35)+'ms';
 card.innerHTML='<span class="art" style="background:linear-gradient(145deg,'+g.grad[0]+','+g.grad[1]+')"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ENGINE_ART[g.engine]||'<path d="M8 5v14l11-7z"/>')+'</svg><span class="playov"><svg viewBox="0 0 24 24" fill="#0B0B10" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></span>'+
  '<button type="button" class="fav'+(favs.has(g.id)?' on':'')+'" aria-label="المفضلة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.9 5c1.7 0 3.2.9 4.1 2.3C12.9 5.9 14.4 5 16.1 5c2.5 0 4.4 2 4.4 4.6 0 3.7-3.5 6.9-8.5 10.9Z"/></svg></button>'+
  '<span class="meta"><b>'+esc(g.title)+'</b><span class="chips"><small>مستوى '+g.level+'</small><small>'+esc(g.cat)+'</small><small>'+esc(g.diffName)+'</small></span></span>';
 const open=()=>{location.hash='#/game/'+g.id};
 card.addEventListener('click',open);
 card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
 card.querySelector('.fav').addEventListener('click',e=>{e.stopPropagation();toggleFav(g.id)});
 return card;
}
function toggleFav(id){
 if(favs.has(id)){favs.delete(id);toast(' أُزيلت من المفضلة')}
 else{favs.add(id);toast('أُضيفت إلى المفضلة');bumpStat('favs')}
 store.set('stoper-favs',[...favs]);renderAll(false);updateGameFavBtn();
}
function filtered(){
 let list=catalog;
 if(activeCat==='المفضلة')list=list.filter(g=>favs.has(g.id));
 else if(activeCat!=='الكل')list=list.filter(g=>g.cat===activeCat);
 if(query){const q=query.trim().toLowerCase();list=list.filter(g=>g.search.includes(q)||g.title.toLowerCase().includes(q))}
 return list;
}
function renderGrid(){
 const list=filtered(),grid=$('grid');grid.innerHTML='';
 const slice=list.slice(0,shown);
 slice.forEach((g,i)=>{
  if(i===24){const ad=document.createElement('div');ad.className='ad-slot';ad.dataset.ad='grid';ad.style.margin='0';ad.style.minHeight='100%';
   ad.innerHTML='<div><b> مساحة إعلانية</b>مكان مخصص للإعلانات</div>';grid.append(ad);applyAd(ad)}
  grid.append(cardEl(g));
 });
 $('emptyState').hidden=list.length>0;
 $('gridCount').textContent='('+list.length+' لعبة)';
 $('countLine').textContent=list.length?'عرض '+Math.min(shown,list.length)+' من '+list.length+' لعبة قابلة للعب':'';
 $('loadMore').hidden=shown>=list.length;
 $('gridTitle').firstChild.textContent=query?' نتائج البحث ':activeCat==='الكل'?' كل الألعاب ':' '+activeCat+' ';
}
function renderRail(id,games){const r=$(id);r.innerHTML='';games.forEach(g=>r.append(cardEl(g)))}
function renderRails(){
 const flagships=['chess','domino','basra','runner','racer','platformer','fruit','bubble','hill'].map(id=>catalog.find(g=>g.engine===id&&(g.level||1)===1)).filter(Boolean);const trending=[...flagships,...[0,17,34,51,68,85].map(i=>catalog[i%catalog.length]).filter(Boolean)];
 renderRail('trendRail',trending);
 const favGames=catalog.filter(g=>favs.has(g.id));
 $('favSec').hidden=!favGames.length;renderRail('favRail',favGames.slice(0,20));
 const recGames=recent.map(id=>catalog.find(g=>g.id===id)).filter(Boolean);
 $('recentSec').hidden=!recGames.length;renderRail('recentRail',recGames.slice(0,20));
}
function renderChips(){
 const cats=['الكل',...new Set(catalog.map(g=>g.cat)),'المفضلة'];
 const box=$('chips');box.innerHTML='';
 cats.forEach(c=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=c;
  b.setAttribute('aria-pressed',String(c===activeCat));
  b.onclick=()=>{activeCat=c;shown=60;renderChips();renderGrid();$('gridSec').scrollIntoView({behavior:'smooth',block:'start'})};
  box.append(b)});
}
function renderCounts(){
 $('heroCount').textContent=catalog.length;
 $('statGames').textContent=' '+catalog.length+' لعبة';
}
function renderAll(resetShown=true){if(resetShown)shown=60;[renderCounts,renderChips,renderRails,renderGrid].forEach(f=>{try{f()}catch(e){console.warn(e)}})}

const UI_THEMES=[['dark','داكن ليموني','linear-gradient(135deg,#0B0B10,#C8FF00)'],['light','فاتح','linear-gradient(135deg,#fff,#ffb703)'],['purple','بنفسجي','linear-gradient(135deg,#2a1152,#c77dff)'],['ocean','محيط','linear-gradient(135deg,#06384a,#00d4ff)'],['sunset','غروب','linear-gradient(135deg,#47162e,#ff9e00)'],['forest','غابة','linear-gradient(135deg,#0f3823,#7be382)'],['candy','حلوى','linear-gradient(135deg,#ffe0ef,#ff4d9d)'],['gold','ذهبي','linear-gradient(135deg,#221c10,#f5c542)']];
function renderThemes(){
 const box=$('swatches');box.innerHTML='';const cur=document.documentElement.dataset.theme;
 UI_THEMES.forEach(([id,name,bg])=>{const b=document.createElement('button');b.type='button';b.className='swatch';
  b.setAttribute('aria-pressed',String(id===cur));b.innerHTML='<i style="background:'+bg+'"></i>'+name;
  b.onclick=()=>{document.documentElement.dataset.theme=id;try{localStorage.setItem('stoper-theme',id)}catch(e){}
   renderThemes();toast(' تم تطبيق سمة '+name);beep(700)};
  box.append(b)});
}
function togglePanel(id){['themePanel','bellPanel'].forEach(p=>{if(p!==id)$(p).hidden=true});$(id).hidden=!$(id).hidden}

function updateGameFavBtn(){
 if(!currentGame)return;
 $('gameFavBtn').textContent=favs.has(currentGame.id)?'في المفضلة':' المفضلة';
}
let progress=store.get('stoper-progress',{}); let starsMap=store.get('stoper-stars',{}); function starsFor(n){return n>=120?3:n>=80?2:n>=35?1:0} function nextLevelGame(g){return catalog.find(x=>x.engine===g.engine&&(x.level||1)===(g.level||1)+1)} function showComplete(g,n){  const stars=starsFor(n);  if(stars>(starsMap[g.id]||0)){starsMap[g.id]=stars;store.set('stoper-stars',starsMap)}  const unlocked=Math.max(progress[g.engine]||1,(g.level||1)+1);  progress[g.engine]=unlocked;store.set('stoper-progress',progress);  const old=document.getElementById('completeOverlay');if(old)old.remove();  const ov=document.createElement('div');ov.id='completeOverlay';  ov.style.cssText='position:absolute;inset:0;background:rgba(5,5,12,.78);display:grid;place-items:center;z-index:20;padding:16px';  const next=nextLevelGame(g);  ov.innerHTML='<div style="background:var(--surface);border:2px solid var(--accent);border-radius:24px;padding:26px;text-align:center;max-width:400px;width:100%;box-shadow:var(--shadow)">'+  '<div style="font-size:46px">'+(stars?'':'')+'</div><h2 style="margin:6px 0">'+(stars?'أكملت المستوى '+(g.level||1)+'!':'انتهت الجولة')+'</h2>'+  '<div style="font-size:38px;letter-spacing:6px">'+''.repeat(stars)+'☆'.repeat(3-stars)+'</div>'+  '<p style="color:var(--muted);font-weight:800">النقاط: '+n+' • أفضل نتيجة: '+(best[g.id]||n)+'<br> المستوى المفتوح لك: '+unlocked+'</p>'+  '<div style="display:flex;gap:9px;justify-content:center;flex-wrap:wrap">'+  (next?'<button type="button" class="gbtn" id="nextLevelBtn">المستوى التالي ⏭</button>':'')+  '<button type="button" class="tool" id="replayBtn"> العب مجددًا</button>'+  '<button type="button" class="tool" id="closeCompleteBtn">إغلاق</button></div></div>';  $('stage').append(ov);beep(stars?990:220);if(stars&&!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<42;i++){const c=document.createElement('i');c.textContent=['','','','',''][i%5];c.style.cssText='position:absolute;top:-30px;left:'+(Math.random()*96)+'%;font-size:'+(14+Math.random()*16)+'px;font-style:normal;pointer-events:none;transition:transform '+(1.4+Math.random())+'s ease-in,opacity 1.8s;z-index:21';$('stage').append(c);requestAnimationFrame(()=>{c.style.transform='translateY(520px) rotate('+(Math.random()*540-270)+'deg)';c.style.opacity='0'});setTimeout(()=>c.remove(),2600)}}  const nb=ov.querySelector('#nextLevelBtn');if(nb)nb.onclick=()=>{location.hash='#/game/'+next.id};  ov.querySelector('#replayBtn').onclick=()=>openGame(g);  ov.querySelector('#closeCompleteBtn').onclick=()=>ov.remove(); } function showLevelSelect(g){const old=document.getElementById('levelSelect');if(old)old.remove();const unlocked=progress[g.engine]||1;const ov=document.createElement('div');ov.id='levelSelect';ov.className='modal';let btns='';for(let lv=1;lv<=100;lv++){const entry=catalog.find(x=>x.engine===g.engine&&(x.level||1)===lv);const st=entry?(starsMap[entry.id]||0):0;const locked=lv>unlocked;btns+='<button type="button" data-lv="'+lv+'" '+(locked?'disabled':'')+' style="min-height:52px;border-radius:13px;border:2px solid '+(lv===(g.level||1)?'var(--accent)':'var(--border)')+';background:'+(locked?'var(--bg)':'var(--card)')+';color:'+(locked?'var(--muted)':'var(--text)')+';font-weight:900;cursor:'+(locked?'not-allowed':'pointer')+'">'+(locked?'':lv)+(st?'<br><small>'+''.repeat(st)+'</small>':'')+'</button>'}ov.innerHTML='<div class="box" style="max-width:640px;max-height:88vh;overflow:auto;text-align:start"><h2> مستويات '+esc(g.title.split(' ')[0])+' — 100 مستوى</h2><p>المفتوح لك حتى المستوى '+unlocked+' من 100. أكمل مستوى لفتح التالي وجمع النجوم </p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px">'+btns+'</div><p style="text-align:center;margin-top:16px"><button type="button" class="btn ghost" id="closeLevels">إغلاق</button></p></div>';document.body.append(ov);ov.querySelector('#closeLevels').onclick=()=>ov.remove();ov.addEventListener('click',e=>{if(e.target===ov)ov.remove()});ov.querySelectorAll('button[data-lv]').forEach(b=>{b.onclick=()=>{const entry=catalog.find(x=>x.engine===g.engine&&(x.level||1)===Number(b.dataset.lv));ov.remove();if(entry)location.hash='#/game/'+entry.id}})} function renderLevelHud(g){  let hud=document.getElementById('levelHud');  if(!hud){hud=document.createElement('div');hud.id='levelHud';   hud.style.cssText='display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-bottom:12px;font-weight:900';   const wrap=document.querySelector('.stagewrap');wrap.insertBefore(hud,$('stage'))}  const stars=starsMap[g.id]||0;  hud.innerHTML='<span class="chip" aria-pressed="true"> المستوى '+(g.level||1)+'</span>'+  '<span class="chip">'+esc(g.diffName||'')+'</span>'+  '<span class="chip">'+(''.repeat(stars)||'☆☆☆')+'</span>'+  '<span class="chip"> مفتوح حتى المستوى '+(progress[g.engine]||1)+' من 100</span><button type="button" class="chip" id="levelsBtn" aria-pressed="true"> المستويات ١٠٠</button>';const lb=document.getElementById('levelsBtn');if(lb)lb.onclick=()=>showLevelSelect(g); } function openGame(g){
 if(cleanupGame){try{cleanupGame()}catch(e){}cleanupGame=null}
 currentGame=g;currentScore=0;window.STOPER_PAUSED=false;$('pauseBtn').textContent='إيقاف مؤقت';
 $('homeView').hidden=true;$('gameView').hidden=false;window.scrollTo({top:0});
 $('gameTitle').textContent=g.title;
 $('gameCat').textContent=g.cat+' • '+g.sub;
 const eng=ENGINES.find(e=>e.id===g.engine);
 $('gameHow').textContent=g.how||(eng?eng.how:'العب واستمتع!');
 $('bestLine').textContent=best[g.id]?' أفضل نتيجة لك: '+best[g.id]:' لا توجد نتيجة بعد — كن أول من يسجل رقمًا!';
 $('scoreBox').textContent='النقاط: 0';renderLevelHud(g);
 document.title=g.title+' | STOPER Games';
 updateGameFavBtn();
 recent=[g.id,...recent.filter(id=>id!==g.id)].slice(0,30);store.set('stoper-recent',recent);
 const api={
  score(n){currentScore=n;$('scoreBox').textContent='النقاط: '+n;
   if(n>(best[g.id]||0)){best[g.id]=n;store.set('stoper-best',best);$('bestLine').textContent=' أفضل نتيجة لك: '+n}},
  done(n){api.score(n);showComplete(g,n);renderLevelHud(g)},beep};
 const stage=$('stage');stage.innerHTML='';
 if(g.embed){
  const f=document.createElement('iframe');f.src=g.embed;f.title=g.title;
  f.style.cssText='width:100%;height:520px;border:0;border-radius:16px;background:#000';
  f.setAttribute('allowfullscreen','');f.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups');
  stage.append(f);
 }else{
  const startEng=()=>{if(currentGame===g&&window.startEngine)cleanupGame=startEngine(g.engine,stage,{seed:g.seed||1,diff:g.diff||0,level:g.level||1,grad:g.grad||['#7C3AED','#C8FF00'],food:g.food},api)};if(window.startEngine)startEng();else{stage.innerHTML='<div class="gmsg">⏳ جارٍ تحميل اللعبة…</div>';const sc=document.createElement('script');sc.src='games.js';sc.onload=()=>{const b=document.createElement('script');b.src='board.js';b.onload=startEng;b.onerror=startEng;document.body.append(b)};sc.onerror=()=>{stage.innerHTML='<div class="gmsg">تعذّر تحميل اللعبة، تحقق من الاتصال وحاول مجددًا</div>'};document.head.append(sc)}
 }
 const related=catalog.filter(x=>x.id!==g.id&&(x.engine===g.engine||x.cat===g.cat)).slice(0,14);
 renderRail('relatedRail',related);
 bumpPlay(g);
}
function closeGame(){
 if(cleanupGame){try{cleanupGame()}catch(e){}cleanupGame=null}
 currentGame=null;$('gameView').hidden=true;$('homeView').hidden=false;
 document.title='STOPER Games | العب 2400 لعبة مجانية';renderRails();renderGrid();
}
function router(){
 const m=location.hash.match(/^#\/game\/(.+)$/);
 if(m){const g=catalog.find(x=>x.id===decodeURIComponent(m[1]));if(g){openGame(g);return}}
 closeGame();
}

const FIREBASE_CONFIG={apiKey:'AIzaSyCu8pPamtRvcWsY4kyZqbbfjAfHoNJTUrI',authDomain:'stoper-games.firebaseapp.com',projectId:'stoper-games',storageBucket:'stoper-games.firebasestorage.app',messagingSenderId:'395902917199',appId:'1:395902917199:web:65fc8e2acbfa15d050a83a'};
let db=null;
try{if(window.firebase){firebase.initializeApp(FIREBASE_CONFIG);db=firebase.firestore()}}catch(e){db=null}
function cairoDate(offsetDays=0){const d=new Date(Date.now()+offsetDays*864e5);return d.toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'})}
function incDoc(ref,field,extra={}){
 if(!db)return;const inc=firebase.firestore.FieldValue.increment(1);
 ref.set(Object.assign({},extra,{[field]:inc}),{merge:true}).catch(()=>{});
}
function bumpStat(field){
 if(!db)return;
 incDoc(db.collection('stats').doc('total'),field);
 incDoc(db.collection('stats').doc('day-'+cairoDate()),field,{date:cairoDate()});
}
function bumpPlay(g){
 bumpStat('plays');
 if(db)incDoc(db.collection('gamePlays').doc(g.engine),'plays',{title:(ENGINES.find(e=>e.id===g.engine)||{}).name||g.title});
}
function countVisit(){
 try{if(sessionStorage.getItem('stoper-visited'))return;sessionStorage.setItem('stoper-visited','1')}catch(e){}
 bumpStat('visits');
}
function applyAd(slot){
 const key=slot.dataset.ad;const code=settings['ad_'+key];
 if(code&&String(code).trim()){slot.innerHTML=code;slot.style.borderStyle='solid'}
}
function applySettings(){
 if(settings.siteName)$('siteName').textContent=settings.siteName;
 if(settings.logo&&$('logoMark'))$('logoMark').textContent=settings.logo;
 document.querySelectorAll('.ad-slot[data-ad]').forEach(applyAd);
}
function rebuildCatalog(){
 const map=new Map(BASE_CATALOG.map(g=>[g.id,Object.assign({},g)]));
 customGames.forEach(c=>{
  if(map.has(c.id)){Object.assign(map.get(c.id),c)}
  else if(c.title&&(c.engine||c.embed)){
   const eng=ENGINES.find(e=>e.id===c.engine);
   map.set(c.id,{id:c.id,engine:c.engine||'',embed:c.embed||'',icon:c.icon||(eng?eng.icon:''),
    cat:c.cat||(eng?eng.cat:'ألعاب'),title:c.title,theme:'مخصص',grad:c.grad||['#7C3AED','#C8FF00'],
    diff:c.diff||0,diffName:DIFFS[c.diff||0],level:c.level||1,seed:c.seed||999,sub:c.sub||'لعبة مضافة من الإدارة',
    how:c.how||'',search:(c.title+' '+(c.cat||'')+' '+(c.engine||'')).toLowerCase(),hidden:!!c.hidden});
  }
 });
 const hiddenIds=new Set(String(settings.hiddenIds||'').split(/[\s,]+/).filter(Boolean));
 catalog=[...map.values()].filter(g=>!g.hidden&&!hiddenIds.has(g.id));
 catalog.forEach(g=>{if(!g.search)g.search=(g.title+' '+g.cat+' '+g.engine).toLowerCase()});
 renderAll(false);
}
function activeAnnouncements(){
 const now=Date.now();
 return announcements.filter(a=>a.active!==false&&(!a.expiry||new Date(a.expiry).getTime()>now))
  .sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
}
function dismissAnn(id){dismissed.add(id);store.set('stoper-dismissed',[...dismissed]);renderAnnouncements()}
function renderAnnouncements(){
 const list=activeAnnouncements();
 const area=$('announceArea');area.innerHTML='';
 list.filter(a=>a.type==='banner'&&!dismissed.has(a.id)).slice(0,2).forEach(a=>{
  const d=document.createElement('div');d.className='announce';
  d.innerHTML='<span> <b>'+esc(a.title)+'</b> '+esc(a.text)+(a.link?' <a href="'+esc(a.link)+'" target="_blank" rel="noopener" style="text-decoration:underline">افتح الرابط</a>':'')+'</span>';
  const x=document.createElement('button');x.type='button';x.textContent='✖';x.setAttribute('aria-label','إغلاق الإعلان');
  x.onclick=()=>dismissAnn(a.id);d.append(x);area.append(d);
 });
 const unread=list.filter(a=>!readNotifs.has(a.id)&&!dismissed.has(a.id));
 const badge=$('bellBadge');badge.hidden=!unread.length;badge.textContent=unread.length;
 const nl=$('notifList');nl.innerHTML=list.length?'':'<p style="color:var(--muted)">لا توجد إشعارات حاليًا </p>';
 list.slice(0,20).forEach(a=>{
  const d=document.createElement('div');d.className='notif';
  d.innerHTML='<b>'+(readNotifs.has(a.id)?'':' ')+esc(a.title)+'</b><p>'+esc(a.text)+'</p>'+
   (a.link?'<p><a href="'+esc(a.link)+'" target="_blank" rel="noopener" style="font-weight:800">فتح الرابط </a></p>':'');
  nl.append(d);
 });
 const popup=list.find(a=>a.type==='popup'&&!dismissed.has(a.id));
 const pa=$('popupArea');pa.innerHTML='';
 if(popup){
  const m=document.createElement('div');m.className='modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
  m.innerHTML='<div class="box"><div style="font-size:52px"></div><h2>'+esc(popup.title)+'</h2><p>'+esc(popup.text)+'</p>'+
   (popup.link?'<p><a class="btn" style="display:inline-block" href="'+esc(popup.link)+'" target="_blank" rel="noopener">افتح الرابط</a></p>':'')+
   '<button type="button" class="btn ghost" id="popupClose">حسنًا، فهمت</button></div>';
  pa.append(m);
  m.querySelector('#popupClose').onclick=()=>dismissAnn(popup.id);
  m.addEventListener('click',e=>{if(e.target===m)dismissAnn(popup.id)});
 }
}
function initFirebase(){if(!window.firebase){const load=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.append(s)});load('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js').then(()=>load('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js')).then(()=>initFirebase()).catch(()=>{});return}if(!db){try{firebase.initializeApp(FIREBASE_CONFIG);db=firebase.firestore()}catch(e){return}}
 if(!db)return;
 db.collection('settings').doc('site').onSnapshot(doc=>{settings=doc.exists?doc.data():{};applySettings();rebuildCatalog()},()=>{});
 db.collection('customGames').onSnapshot(snap=>{customGames=snap.docs.map(d=>Object.assign({id:d.id},d.data()));rebuildCatalog()},()=>{});
 db.collection('announcements').onSnapshot(snap=>{announcements=snap.docs.map(d=>Object.assign({id:d.id},d.data()));renderAnnouncements()},()=>{});
 countVisit();
}

let roomUnsub=null,mySymbol=null,roomCode=null,localBoard=null,localTurn='X'; function tttWinner(b){const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];for(const l of L)if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[0]]===b[l[2]])return b[l[0]];return b.every(v=>v)?'draw':null} function showFriends(){  const old=document.getElementById('friendsModal');if(old)old.remove();  const ov=document.createElement('div');ov.id='friendsModal';ov.className='modal';  ov.innerHTML='<div class="box" style="max-width:480px;max-height:90vh;overflow:auto"><div style="font-size:44px"></div><h2>العب مع صديق</h2><p>أنشئ غرفة وشارك الكود مع صديقك بجانبك أو في أي مكان — يدخل الكود من موبايله وتلعبان معًا فورًا (إكس أو). لا حاجة للبلوتوث!</p><div style="display:flex;gap:9px;justify-content:center;flex-wrap:wrap"><button type="button" class="gbtn" id="createRoom">➕ إنشاء غرفة</button><button type="button" class="tool" id="local2p"> لاعبان على نفس الجهاز</button></div><div style="display:flex;gap:8px;margin-top:14px"><input id="joinCode" placeholder="كود الغرفة" style="flex:1;height:50px;border-radius:13px;border:2px solid var(--border);background:var(--bg);color:var(--text);text-align:center;font-size:18px;font-weight:900;text-transform:uppercase"><button type="button" class="gbtn" id="joinRoom">دخول</button></div><div id="roomArea" style="margin-top:16px"></div><p><button type="button" class="btn ghost" id="closeFriends">إغلاق</button></p></div>';  document.body.append(ov);  const area=ov.querySelector('#roomArea');  const renderBoard=(board,status,onCell)=>{area.innerHTML='<p style="font-weight:900;font-size:18px">'+status+'</p>';const grid=document.createElement('div');grid.className='cells';grid.style.gridTemplateColumns='repeat(3,72px)';board.forEach((v,i)=>{const c=document.createElement('button');c.type='button';c.className='cell';c.style.width=c.style.height='72px';c.style.fontSize='34px';c.textContent=v==='X'?'❌':v==='O'?'⭕':'';c.onclick=()=>onCell(i);grid.append(c)});area.append(grid)};  const ensureDb=()=>{if(db)return true;toast('⏳ جارٍ الاتصال… حاول بعد ثوانٍ');setTimeout(initFirebase,0);return false};  ov.querySelector('#createRoom').onclick=async()=>{if(!ensureDb())return;roomCode=Math.random().toString(36).slice(2,8).toUpperCase();mySymbol='X';   await db.collection('rooms').doc(roomCode).set({board:Array(9).fill(''),turn:'X',players:1,game:'ttt',createdAt:Date.now()});   toast(' تم إنشاء الغرفة: '+roomCode);listenRoom(renderBoard)};  ov.querySelector('#joinRoom').onclick=async()=>{if(!ensureDb())return;const code=ov.querySelector('#joinCode').value.trim().toUpperCase();if(!code)return toast('اكتب كود الغرفة');   const doc=await db.collection('rooms').doc(code).get();if(!doc.exists)return toast('❌ الغرفة غير موجودة');   roomCode=code;mySymbol='O';await db.collection('rooms').doc(code).update({players:2});toast('✅ دخلت الغرفة! أنت ⭕');listenRoom(renderBoard)};  ov.querySelector('#local2p').onclick=()=>{localBoard=Array(9).fill('');localTurn='X';   const draw=()=>{const w=tttWinner(localBoard);renderBoard(localBoard,w?(w==='draw'?' تعادل!':' فاز '+(w==='X'?'❌':'⭕')+'!'):'دور '+(localTurn==='X'?'❌':'⭕'),i=>{if(localBoard[i]||tttWinner(localBoard))return;localBoard[i]=localTurn;localTurn=localTurn==='X'?'O':'X';beep(600);draw()})};draw()};  ov.querySelector('#closeFriends').onclick=()=>{if(roomUnsub)roomUnsub();ov.remove()};  ov.addEventListener('click',e=>{if(e.target===ov){if(roomUnsub)roomUnsub();ov.remove()}}); } function listenRoom(renderBoard){  if(roomUnsub)roomUnsub();  roomUnsub=db.collection('rooms').doc(roomCode).onSnapshot(doc=>{if(!doc.exists)return;const d=doc.data();const w=tttWinner(d.board);   const status=' كود الغرفة: <b style="color:var(--accent);font-size:22px">'+roomCode+'</b><br>'+(w?(w==='draw'?' تعادل!':(w===mySymbol?' فزت!':' فاز صديقك')):(d.turn===mySymbol?' دورك '+(mySymbol==='X'?'❌':'⭕'):'⏳ دور صديقك…'))+(d.players<2?'<br>بانتظار صديقك يدخل الكود…':'');   renderBoard(d.board,status,async i=>{if(d.board[i]||d.turn!==mySymbol||tttWinner(d.board))return;const board=d.board.slice();board[i]=mySymbol;beep(700);await db.collection('rooms').doc(roomCode).update({board,turn:mySymbol==='X'?'O':'X'})});  }); } function initEvents(){
 const search=$('search'),suggest=$('suggest');
 search.addEventListener('input',()=>{
  query=search.value;shown=60;renderGrid();
  const q=query.trim().toLowerCase();
  if(!q){suggest.hidden=true;return}
  const hits=catalog.filter(g=>g.search.includes(q)).slice(0,8);
  suggest.innerHTML='';
  hits.forEach(g=>{const b=document.createElement('button');b.type='button';
   b.innerHTML='<span><b>'+esc(g.title)+'</b><br><small style="color:var(--muted)">'+esc(g.sub)+' • '+esc(g.cat)+'</small></span>';
   b.onclick=()=>{suggest.hidden=true;location.hash='#/game/'+g.id};suggest.append(b)});
  if(!hits.length)suggest.innerHTML='<button type="button"> لا نتائج — جرّب كلمة أخرى</button>';
  suggest.hidden=false;
 });
 search.addEventListener('keydown',e=>{if(e.key==='Enter'){$('gridSec').scrollIntoView({behavior:'smooth'});suggest.hidden=true}});
 document.addEventListener('click',e=>{if(!e.target.closest('.searchwrap'))suggest.hidden=true;
  if(!e.target.closest('header')){$('themePanel').hidden=true;$('bellPanel').hidden=true}});
 const csBtn=$('clearSearch');if(csBtn)csBtn.onclick=()=>{search.value='';query='';activeCat='الكل';renderAll()};
 $('loadMore').onclick=()=>{shown+=60;renderGrid()};
 $('heroPlay').onclick=()=>{const g=catalog.find(x=>x.id===settings.featuredId)||catalog[0];if(g)location.hash='#/game/'+g.id};
 const fvB=$('favBtn');if(fvB)fvB.onclick=()=>{activeCat='المفضلة';location.hash='#/';renderAll();$('gridSec').scrollIntoView({behavior:'smooth'});
  if(!favs.size)toast(' لا مفضلة بعد — اضغط القلب على أي لعبة')};
 const fb=$('friendsBtn');if(fb)fb.onclick=showFriends;const bnF=$('bnFriends');if(bnF)bnF.onclick=showFriends;const bnH=$('bnHome');if(bnH)bnH.onclick=()=>{location.hash='#/';window.scrollTo({top:0,behavior:'smooth'})};const bnS=$('bnSearch');if(bnS)bnS.onclick=()=>{location.hash='#/';setTimeout(()=>$('search').focus(),80)};const bnFav=$('bnFav');if(bnFav)bnFav.onclick=()=>$('favBtn').click();const bnT=$('bnTheme');if(bnT)bnT.onclick=()=>{renderThemes();togglePanel('themePanel')};$('themeBtn').onclick=()=>{renderThemes();togglePanel('themePanel')};
 $('bellBtn').onclick=()=>{togglePanel('bellPanel');
  if(!$('bellPanel').hidden){activeAnnouncements().forEach(a=>readNotifs.add(a.id));
   store.set('stoper-read',[...readNotifs]);setTimeout(renderAnnouncements,400)}};
 const updSound=()=>{$('soundBtn').style.opacity=soundOn?'1':'.45';$('soundBtn').setAttribute('aria-label',soundOn?'كتم الصوت':'تشغيل الصوت')};updSound();
 $('soundBtn').onclick=()=>{soundOn=!soundOn;store.set('stoper-sound',soundOn);updSound();toast(soundOn?' الصوت يعمل':' تم كتم الصوت');beep(700)};
 $('backBtn').onclick=()=>{location.hash='#/'};
 $('restartBtn').onclick=()=>{if(currentGame)openGame(currentGame);toast(' بدأت جولة جديدة')};
 $('pauseBtn').onclick=e=>{window.STOPER_PAUSED=!window.STOPER_PAUSED;
  e.currentTarget.textContent=window.STOPER_PAUSED?'استئناف':'إيقاف مؤقت';
  toast(window.STOPER_PAUSED?'توقفت اللعبة مؤقتًا':'استؤنفت اللعبة')};
 $('fullBtn').onclick=()=>{const w=document.querySelector('.stagewrap');
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  else if(w.requestFullscreen)w.requestFullscreen().catch(()=>toast('ملء الشاشة غير متاح هنا'))};
 $('gameFavBtn').onclick=()=>{if(currentGame)toggleFav(currentGame.id)};
 $('shareBtn').onclick=async()=>{const url=location.href,title=currentGame?currentGame.title+' على STOPER Games':'STOPER Games';
  try{if(navigator.share)await navigator.share({title,url});else{await navigator.clipboard.writeText(url);toast(' تم نسخ رابط اللعبة!')}}
  catch(e){}};
 window.addEventListener('hashchange',router);
}

(function boot(){
 const grid=$('grid');grid.innerHTML=Array.from({length:12},()=>'<div class="skel"></div>').join('');
 const safe=fn=>{try{fn()}catch(e){console.warn(e)}};safe(renderThemes);safe(initEvents);safe(()=>renderAll(true));safe(router);
 setTimeout(()=>{renderAll();router()},260);
 setTimeout(initFirebase,500);
 if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
  navigator.serviceWorker.register('sw.js').catch(()=>{});
 }
})();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          }

cardEl(catalog[0]);

;['bellBtn','bellBadge','favBtn'].forEach(function(id){document.querySelectorAll('#'+id).forEach(function(el,i){if(i>0)el.remove()})});

;setInterval(function(){['bellBtn','bellBadge','favBtn'].forEach(function(id){document.querySelectorAll('#'+id).forEach(function(el,i){if(i>0)el.remove()})})},800);
