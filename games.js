'use strict';
window.ENGINES=[
{id:'snake',name:'الثعبان',icon:'',cat:'أكشن',how:'حرّك الثعبان بالأسهم أو أزرار اللمس أو السحب، وكُل الطعام لتكبر. لا تصطدم بالحائط أو بنفسك!'},
{id:'g2048',name:'2048',icon:'',cat:'ألغاز',how:'حرّك البلاطات بالأسهم أو الأزرار. البلاطات المتشابهة تندمج وتتضاعف. هل تصل إلى 2048؟'},
{id:'memory',name:'الذاكرة',icon:'',cat:'ذكاء',how:'اقلب بطاقتين في كل مرة وابحث عن الأزواج المتطابقة بأقل عدد من المحاولات.'},
{id:'ttt',name:'إكس أو',icon:'X',cat:'ذكاء',how:'العب ضد الذكاء الاصطناعي. اصنع صفًا من ثلاثة رموز X قبل خصمك!'},
{id:'reaction',name:'سرعة رد الفعل',icon:'',cat:'سرعة',how:'انتظر حتى يصبح اللون أخضر ثم اضغط بأسرع ما يمكن. 5 جولات لقياس متوسط سرعتك.'},
{id:'breakout',name:'كسر الطوب',icon:'',cat:'أكشن',how:'حرّك المضرب بالماوس أو اللمس أو الأسهم، واكسر كل الطوب بالكرة دون أن تسقط.'},
{id:'math',name:'تحدي الحساب',icon:'÷',cat:'رياضيات',how:'أجب عن 10 مسائل حسابية واختر الإجابة الصحيحة من الخيارات.'},
{id:'word',name:'لعبة الحروف',icon:'',cat:'كلمات',how:'أكمل الكلمة العربية باختيار الحرف الناقص الصحيح.'},
{id:'color',name:'مطابقة الألوان',icon:'',cat:'سرعة',how:'اختر لون الحبر الذي كُتبت به الكلمة، وليس معنى الكلمة! ركّز جيدًا.'},
{id:'sliding',name:'البازل المنزلق',icon:'',cat:'ألغاز',how:'اضغط على بلاطة بجانب الفراغ لتحريكها، ورتّب الأرقام بالترتيب الصحيح.'},
{id:'mines',name:'كاسحة الألغام',icon:'',cat:'ألغاز',how:'اكشف الخانات الآمنة. الرقم يدل على عدد الألغام المجاورة. استخدم وضع العلم لوضع  على الألغام.'},
{id:'whack',name:'اضرب الخلد',icon:'',cat:'سرعة',how:'اضرب الخلد  كلما ظهر من الحفرة قبل أن يختفي!'},
{id:'simon',name:'سايمون يقول',icon:'',cat:'ذكاء',how:'شاهد تسلسل الألوان والأصوات ثم كرّره بنفس الترتيب. كل مستوى يزداد طولًا.'},
{id:'typing',name:'سرعة الكتابة',icon:'',cat:'كلمات',how:'اكتب الكلمة الظاهرة واضغط مسافة أو Enter. كم كلمة تكتب في 30 ثانية؟'},
{id:'aim',name:'تدريب التصويب',icon:'',cat:'سرعة',how:'اضغط على الهدف كلما ظهر في مكان جديد. أصِب 20 هدفًا بأسرع وقت!'}, {id:'runner',name:'عدّاء النيون',icon:'',cat:'أكشن',how:'اسحب يمينًا ويسارًا لتغيير المسار، لأعلى للقفز، ولأسفل للانزلاق. اجمع العملات وتجنب الحواجز والقطارات!'}, {id:'racer',name:'سباق النيون',icon:'',cat:'سباق',how:'حرّك السيارة بالأسهم أو اللمس، تجاوز السيارات واجمع النجوم دون اصطدام!'}, {id:'platformer',name:'مغامرة المنصات',icon:'',cat:'مغامرة',how:'اقفز بين المنصات بالأسهم أو الأزرار، اجمع العملات واصل إلى العلم '}, {id:'fruit',name:'تقطيع الفاكهة',icon:'',cat:'أكشن',how:'اسحب أو اضغط على الفاكهة لتقطيعها، وتجنب القنابل !'}, {id:'bubble',name:'فقاعات ملونة',icon:'',cat:'ألغاز',how:'صوّب واضغط لإطلاق الفقاعة، واجمع 3 من نفس اللون لتفجيرها!'}, {id:'hill',name:'تسلق التلال',icon:'',cat:'سباق',how:'اضغط البنزين والفرامل لقيادة السيارة فوق التلال، اجمع العملات ولا تنقلب!'} 
,{id:'chess',name:'شطرنج',icon:'',cat:'ذكاء',how:'العب الشطرنج ضد الذكاء الاصطناعي. اضغط قطعة لترى حركاتها القانونية!'},{id:'domino',name:'دومينو',icon:'',cat:'ألعاب طاولة',how:'طابق أرقام الدومينو مع طرفي السلسلة ضد الكمبيوتر.'},{id:'basra',name:'كوتشينة بصرة',icon:'',cat:'كوتشينة',how:'العب ورقة لتأخذ أوراقًا بنفس الرقم أو مجموعها يساوي ورقتك.'}];function rng(seed){let a=seed>>>0||1;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function rng(seed){let a=seed>>>0||1;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function shuffle(arr,R){for(let i=arr.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
window.startEngine=function(id,stage,p,api){if(window.startBoardEngine&&(id==='chess'||id==='domino'||id==='basra'||id==='bubble'||id==='fruit'||id==='hill'))return window.startBoardEngine(id,stage,p,api);
 stage.innerHTML='';const R=rng(p.seed*7919+101),diff=p.diff;
 const timers=[];let keyFn=null;
 const every=(ms,fn)=>{const t=setInterval(()=>{if(!window.STOPER_PAUSED)fn()},ms);timers.push(t);return t};
 const later=(ms,fn)=>{const t=setTimeout(fn,ms);timers.push(t);return t};
 const onKey=fn=>{keyFn=e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&id!=='typing')return;fn(e)};document.addEventListener('keydown',keyFn)};
 const msg=el('div','gmsg','');const say=t=>msg.textContent=t;
 const dpad=fn=>{const d=el('div','dpad');[['',''],['▲','up'],['',''],['◀','left'],['▼','down'],['▶','right']].forEach(([t,v])=>{if(!v){d.append(el('span'));return}const b=el('button','',t);b.type='button';b.setAttribute('aria-label',v);b.onclick=()=>fn(v);d.append(b)});return d};
 const cleanup=()=>{timers.forEach(t=>{clearInterval(t);clearTimeout(t)});if(keyFn)document.removeEventListener('keydown',keyFn)};
 const dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
 const arrowDir=k=>({ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'})[k];

 if(id==='snake'){
  const cv=el('canvas');cv.width=cv.height=400;const ctx=cv.getContext('2d');
  let snake=[{x:10,y:10},{x:9,y:10},{x:8,y:10}],dir=[1,0],next=[1,0],food,score=0,alive=true;
  const obstacles=[];const obsCount=p.level<5?0:Math.min(16,Math.floor(p.level/4));while(obstacles.length<obsCount){const o={x:Math.floor(R()*20),y:Math.floor(R()*20)};if(Math.abs(o.x-10)+Math.abs(o.y-10)>4&&!obstacles.some(q=>q.x===o.x&&q.y===o.y))obstacles.push(o)}const place=()=>{do{food={x:Math.floor(R()*20),y:Math.floor(R()*20)}}while(snake.some(s=>s.x===food.x&&s.y===food.y)||obstacles.some(s=>s.x===food.x&&s.y===food.y))};place();
  const setDir=d=>{const v=dirs[d];if(v&&!(v[0]===-dir[0]&&v[1]===-dir[1]))next=v};
  const draw=()=>{const grd=ctx.createLinearGradient(0,0,400,400);grd.addColorStop(0,'#141428');grd.addColorStop(1,p.grad[0]);ctx.fillStyle=grd;ctx.fillRect(0,0,400,400);ctx.strokeStyle='rgba(255,255,255,.06)';ctx.lineWidth=1;for(let i=0;i<=20;i++){ctx.beginPath();ctx.moveTo(i*20,0);ctx.lineTo(i*20,400);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*20);ctx.lineTo(400,i*20);ctx.stroke()}ctx.shadowColor=p.grad[1];ctx.shadowBlur=14;ctx.font='17px serif';obstacles.forEach(o=>ctx.fillText('',o.x*20+1,o.y*20+16));ctx.fillText(p.food||'',food.x*20+1,food.y*20+16);snake.forEach((s,i)=>{ctx.fillStyle=i===0?p.grad[1]:p.grad[0];ctx.beginPath();ctx.roundRect(s.x*20+1,s.y*20+1,18,18,6);ctx.fill()})};
  const step=()=>{if(!alive)return;dir=next;const h={x:snake[0].x+dir[0],y:snake[0].y+dir[1]};
   if(h.x<0||h.y<0||h.x>19||h.y>19||snake.some(s=>s.x===h.x&&s.y===h.y)||obstacles.some(s=>s.x===h.x&&s.y===h.y)){alive=false;say(' انتهت اللعبة! نقاطك '+score+' — اضغط إعادة للعب مجددًا');api.done(score);api.beep(140);return}
   snake.unshift(h);
   if(h.x===food.x&&h.y===food.y){score+=10;api.score(score);api.beep(660);say(' لذيذ! النقاط '+score);place()}else snake.pop();
   draw()};
  draw();say(' كُل '+ (p.food||'') +' واكبر! استخدم الأسهم أو الأزرار');api.score(0);
  every(Math.max(70,175-diff*28-Math.min(p.level,25)),step);
  onKey(e=>{const d=arrowDir(e.key);if(d){e.preventDefault();setDir(d)}});
  let tx=0,ty=0;cv.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
  cv.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)+Math.abs(dy)<24)return;setDir(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))},{passive:true});
  stage.append(msg,cv,dpad(setDir));return cleanup;
 }

 if(id==='g2048'){
  let b=Array(16).fill(0),score=0,over=false;
  const grid=el('div','cells');grid.style.gridTemplateColumns='repeat(4,64px)';
  const colors={0:'#232c55',2:'#eee4da',4:'#ede0c8',8:'#f2b179',16:'#f59563',32:'#f67c5f',64:'#f65e3b',128:'#edcf72',256:'#edcc61',512:'#edc850',1024:'#edc53f',2048:'#edc22e'};
  const spawn=()=>{const e=b.map((v,i)=>v?null:i).filter(v=>v!==null);if(e.length)b[e[Math.floor(R()*e.length)]]=R()<0.9?2:4};
  const render=()=>{grid.innerHTML='';b.forEach(v=>{const c=el('div','cell',v||'');c.style.width=c.style.height='64px';c.style.background=colors[v]||'#3c3a32';c.style.color=v<=4?'#776e65':'#fff';c.style.fontSize=v>=1000?'21px':'27px';grid.append(c)})};
  const slide=row=>{let a=row.filter(v=>v);for(let i=0;i<a.length-1;i++)if(a[i]===a[i+1]){a[i]*=2;score+=a[i];a.splice(i+1,1)}while(a.length<4)a.push(0);return a};
  const move=d=>{if(over)return;const old=b.join(',');let nb=Array(16).fill(0);
   for(let i=0;i<4;i++){let line=[];for(let j=0;j<4;j++){const idx=d==='left'?i*4+j:d==='right'?i*4+(3-j):d==='up'?j*4+i:(3-j)*4+i;line.push(b[idx])}
    line=slide(line);for(let j=0;j<4;j++){const idx=d==='left'?i*4+j:d==='right'?i*4+(3-j):d==='up'?j*4+i:(3-j)*4+i;nb[idx]=line[j]}}
   if(nb.join(',')!==old){b=nb;spawn();api.score(score);api.beep(440);render();
    if(b.includes(2048))say(' وصلت إلى 2048! أكمل أو اضغط إعادة');
    const can=b.some(v=>!v)||b.some((v,i)=>((i%4<3&&b[i+1]===v)||(i<12&&b[i+4]===v)));
    if(!can){over=true;say(' لا حركات متاحة! نقاطك '+score);api.done(score)}}};
  spawn();spawn();render();say(' ادمج البلاطات المتشابهة!');api.score(0);
  onKey(e=>{const d=arrowDir(e.key);if(d){e.preventDefault();move(d)}});
  stage.append(msg,grid,dpad(move));return cleanup;
 }

 if(id==='memory'){
  const emojis=shuffle(['★','●','▲','■','◆','♥','♠','✿','☀','☾','✚','⬟','⬢','♣','♦','✦'],R);
  const pairs=6+diff*2;let deck=shuffle(emojis.slice(0,pairs).concat(emojis.slice(0,pairs)),R);
  let open=[],matched=0,moves=0,lock=true,streak=0,score=0;
  const grid=el('div','cells');grid.style.gridTemplateColumns='repeat(4,64px)';
  deck.forEach((em,i)=>{const c=el('button','cell','؟');c.type='button';c.style.width=c.style.height='64px';c.style.background='linear-gradient(135deg,'+p.grad[0]+','+p.grad[1]+')';c.setAttribute('aria-label','بطاقة '+(i+1));
   c.onclick=()=>{if(lock||c.dataset.done||open.includes(c))return;c.textContent=em;c.style.background='var(--card)';api.beep(520);open.push(c);
    if(open.length===2){moves++;const[a1,a2]=open;
     if(a1.textContent===a2.textContent){a1.dataset.done=a2.dataset.done=1;matched++;streak++;score+=20+Math.min(50,(streak-1)*15);open=[];api.score(score);say(streak>1?' كومبو ×'+streak+'! زوج صحيح '+matched+' من '+pairs:'زوج صحيح! '+matched+' من '+pairs);api.beep(880);
      if(matched===pairs){const sc=Math.max(20,pairs*20-(moves-pairs)*2);api.score(sc);say(' أحسنت! أكملت في '+moves+' محاولة');api.done(sc)}}
     else{lock=true;say('ليست متطابقة… تذكّر مكانهما');later(750,()=>{a1.textContent=a2.textContent='؟';a1.style.background=a2.style.background='linear-gradient(135deg,'+p.grad[0]+','+p.grad[1]+')';open=[];lock=false})}}};
   grid.append(c)});
  say(' احفظ أماكن البطاقات!');api.score(0);stage.append(msg,grid);const cards=[...grid.children];cards.forEach((c,i)=>{c.textContent=deck[i];c.style.background='var(--card)';c.style.transform='rotateY(360deg)'});later(1300,()=>{cards.forEach(c=>{if(!c.dataset.done){c.textContent='؟';c.style.background='linear-gradient(135deg,'+p.grad[0]+','+p.grad[1]+')';c.style.transform=''}});lock=false;say(' اعثر على '+pairs+' أزواج متطابقة — الكومبو يمنح نقاطًا إضافية!')});return cleanup;
 }

 if(id==='ttt'){
  let b=Array(9).fill(''),turn=true,done=false,wins=0;
  const grid=el('div','cells');grid.style.gridTemplateColumns='repeat(3,76px)';
  const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const winner=bd=>{for(const l of lines)if(bd[l[0]]&&bd[l[0]]===bd[l[1]]&&bd[l[0]]===bd[l[2]])return bd[l[0]];return bd.every(v=>v)?'draw':null};
  const cells=[];
  const render=()=>cells.forEach((c,i)=>{c.textContent=b[i];c.style.color=b[i]==='X'?'#C8FF00':'#c4b5fd';c.style.fontWeight='900'});
  const finish=w=>{done=true;if(w==='X'){wins+=100;say(' فزت! رائع')}else if(w==='O')say(' فاز الكمبيوتر! حاول مجددًا');else{wins+=30;say(' تعادل!')}api.score(wins);api.done(wins);again.hidden=false};
  const ai=()=>{const empty=b.map((v,i)=>v?null:i).filter(v=>v!==null);if(!empty.length)return;
   const smart=diff===0?0.35:diff===1?0.65:1;let pick=null;
   if(R()<smart){for(const sym of['O','X']){for(const i of empty){const t=b.slice();t[i]=sym;if(winner(t)===sym){pick=i;break}}if(pick!==null)break}
    if(pick===null&&!b[4])pick=4;}
   if(pick===null)pick=empty[Math.floor(R()*empty.length)];
   b[pick]='O';render();api.beep(330);const w=winner(b);if(w)finish(w);else{turn=true;say('دورك — X')}};
  for(let i=0;i<9;i++){const c=el('button','cell','');c.type='button';c.style.width=c.style.height='76px';c.style.fontSize='36px';c.setAttribute('aria-label','خانة '+(i+1));
   c.onclick=()=>{if(done||!turn||b[i])return;b[i]='X';turn=false;render();api.beep(600);const w=winner(b);if(w)finish(w);else{say(' الكمبيوتر يفكر…');later(420,ai)}};
   cells.push(c);grid.append(c)}
  const again=el('button','gbtn',' جولة أخرى');again.type='button';again.hidden=true;
  again.onclick=()=>{b=Array(9).fill('');done=false;turn=true;again.hidden=true;render();say('دورك اصنع صفًا من ثلاثة')};
  say('دورك اصنع صفًا من ثلاثة');api.score(0);stage.append(msg,grid,again);return cleanup;
 }

 if(id==='reaction'){
  const box=el('button','opt',' اضغط للبدء');box.type='button';box.style.cssText='width:min(520px,94%);height:300px;font-size:27px;background:linear-gradient(135deg,'+p.grad[0]+','+p.grad[1]+');color:#fff';
  let state='idle',t0=0,round=0,times=[];
  const arm=()=>{state='wait';box.textContent=' انتظر اللون الأخضر…';box.style.background='#c62828';
   later(900+R()*2600,()=>{if(state!=='wait')return;state='ready';t0=performance.now();box.textContent=' اضغط الآن!';box.style.background='#2e9e4f'})};
  box.onclick=()=>{if(state==='idle'||state==='done'){round=0;times=[];arm()}
   else if(state==='wait'){state='idle';box.textContent='ضغطت مبكرًا! اضغط للمحاولة مجددًا';box.style.background='#ef6c00';api.beep(160)}
   else if(state==='ready'){const ms=Math.round(performance.now()-t0);times.push(ms);round++;api.beep(880);
    if(round>=5){const avg=Math.round(times.reduce((a,b)=>a+b,0)/5);state='done';const sc=Math.max(0,1000-avg);api.score(sc);api.done(sc);
     box.textContent=' متوسطك '+avg+' مللي ثانية!\nاضغط للعب مجددًا';box.style.background='linear-gradient(135deg,'+p.grad[0]+','+p.grad[1]+')';say('أوقاتك: '+times.join('، ')+' مللي ثانية')}
    else{box.textContent=''+ms+' مللي ثانية! الجولة '+(round+1)+' من 5 — اضغط للمتابعة';state='between';api.score(Math.max(0,1000-ms))}}
   else if(state==='between')arm()};
  say('اختبر سرعة رد فعلك في 5 جولات');api.score(0);stage.append(msg,box);return cleanup;
 }

 if(id==='breakout'){
  const cv=el('canvas');cv.width=520;cv.height=380;const ctx=cv.getContext('2d');
  let px=210,ball={x:260,y:300,vx:3+diff,vy:-(3.4+diff*0.7)},lives=3,score=0,alive=true;
  const rows=4+diff,cols=8,bricks=[];
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const pattern=(p.level+r*3+c)%7;const on=p.level<4?true:pattern!==0;bricks.push({x:12+c*62,y:36+r*26,on:on,col:['#ff4d8d','#ffb703','#00d4ff','#7be382','#c77dff','#ff8c42'][(r+p.level)%6]})}
  const draw=()=>{ctx.fillStyle='#0d1430';ctx.fillRect(0,0,520,380);
   bricks.forEach(br=>{if(br.on){ctx.fillStyle=br.col;ctx.beginPath();ctx.roundRect(br.x,br.y,56,20,6);ctx.fill()}});
   ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(px,352,100,14,7);ctx.fill();
   ctx.beginPath();ctx.arc(ball.x,ball.y,9,0,7);ctx.fillStyle='#ffd166';ctx.fill()};
  const step=()=>{if(!alive)return;ball.x+=ball.vx;ball.y+=ball.vy;
   if(ball.x<10||ball.x>510)ball.vx*=-1;if(ball.y<10)ball.vy=Math.abs(ball.vy);
   if(ball.y>343&&ball.y<366&&ball.x>px&&ball.x<px+100&&ball.vy>0){ball.vy=-Math.abs(ball.vy);ball.vx=((ball.x-px)/100-0.5)*8;api.beep(500)}
   for(const br of bricks){if(br.on&&ball.x>br.x&&ball.x<br.x+56&&ball.y>br.y&&ball.y<br.y+20){br.on=false;ball.vy*=-1;score+=10;api.score(score);api.beep(740);break}}
   if(bricks.every(br=>!br.on)){alive=false;say(' كسرت كل الطوب! نقاطك '+score);api.done(score)}
   if(ball.y>392){lives--;if(lives<=0){alive=false;say(' انتهت اللعبة! نقاطك '+score);api.done(score)}
    else{ball={x:260,y:300,vx:3,vy:-3.6};say('تبقّى '+lives+' محاولات')}}
   draw()};
  const moveTo=x=>{const r=cv.getBoundingClientRect();px=Math.max(0,Math.min(420,(x-r.left)/r.width*520-50))};
  cv.addEventListener('mousemove',e=>moveTo(e.clientX));
  cv.addEventListener('touchmove',e=>{moveTo(e.touches[0].clientX);e.preventDefault()},{passive:false});
  onKey(e=>{if(e.key==='ArrowLeft'){px=Math.max(0,px-28);e.preventDefault()}if(e.key==='ArrowRight'){px=Math.min(420,px+28);e.preventDefault()}});
  const ctrl=el('div');ctrl.style.cssText='display:flex;gap:14px';
  [['◀',-34],['▶',34]].forEach(([t,v])=>{const b=el('button','opt',t);b.type='button';b.style.cssText='width:86px;height:56px;padding:0';b.onclick=()=>px=Math.max(0,Math.min(420,px+v));ctrl.append(b)});
  draw();say(' اكسر كل الطوب! حرّك المضرب بالماوس أو اللمس');api.score(0);every(16,step);
  stage.append(msg,cv,ctrl);return cleanup;
 }

 if(id==='math'){
  let q=0,score=0,streak=0;const qt=el('div','qtext'),opts=el('div','optgrid');
  const nextQ=()=>{if(q>=10){say(' انتهى التحدي! نقاطك '+score+' من 100');qt.textContent='';opts.innerHTML='';api.done(score);return}
   q++;const max=[10,25,60,120][diff];let a=2+Math.floor(R()*max),b=2+Math.floor(R()*max),op=['+','−','×'][Math.floor(R()*(diff===0?2:3))],ans;
   if(op==='+')ans=a+b;else if(op==='−'){if(b>a)[a,b]=[b,a];ans=a-b}else{a=2+Math.floor(R()*(5+diff*4));b=2+Math.floor(R()*9);ans=a*b}
   qt.textContent=a+' '+op+' '+b+' = ؟';
   const set=new Set([ans]);while(set.size<4)set.add(Math.max(0,ans+[1,-1,2,-2,10,-10,3][Math.floor(R()*7)]));
   opts.innerHTML='';shuffle([...set],R).forEach(v=>{const btn=el('button','opt',v);btn.type='button';
    btn.onclick=()=>{if(v===ans){streak++;score+=10;api.beep(880);say('صحيح! السؤال '+q+' من 10')}else{streak=0;api.beep(170);say('الإجابة الصحيحة '+ans)}
     api.score(score);later(650,nextQ)};opts.append(btn)});
   say('➗ السؤال '+q+' من 10')};
  api.score(0);nextQ();stage.append(msg,qt,opts);return cleanup;
 }

 if(id==='word'){
  const words=['مدرسة','كتاب','شجرة','قمر','بحر','نحلة','تفاح','سيارة','طائرة','حديقة','مكتبة','فراشة','برتقال','نجمة','جبل','نهر','قلم','باب','شمس','وردة','أسد','حصان','سمكة','عصفور'];
  const letters='ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
  let q=0,score=0;const qt=el('div','qtext'),opts=el('div','optgrid');
  const pool=shuffle(words.slice(),R);
  const nextQ=()=>{if(q>=10){say(' انتهت اللعبة! نقاطك '+score+' من 100');qt.textContent='';opts.innerHTML='';api.done(score);return}
   const w=pool[q%pool.length];q++;const idx=1+Math.floor(R()*(w.length-1));const missing=w[idx];
   qt.textContent=w.slice(0,idx)+' _ '+w.slice(idx+1);
   const set=new Set([missing]);while(set.size<4)set.add(letters[Math.floor(R()*letters.length)]);
   opts.innerHTML='';shuffle([...set],R).forEach(v=>{const btn=el('button','opt',v);btn.type='button';
    btn.onclick=()=>{if(v===missing){score+=10;api.beep(880);say('صحيح! الكلمة: '+w)}else{api.beep(170);say('الحرف الصحيح «'+missing+'» — الكلمة: '+w)}
     api.score(score);later(800,nextQ)};opts.append(btn)});
   say(' ما الحرف الناقص؟ السؤال '+q+' من 10')};
  api.score(0);nextQ();stage.append(msg,qt,opts);return cleanup;
 }

 if(id==='color'){
  const cols=[['أحمر','#e53935'],['أزرق','#1e88e5'],['أخضر','#43a047'],['أصفر','#f9a825'],['بنفسجي','#8e24aa'],['برتقالي','#fb8c00']];
  let q=0,score=0;const qt=el('div','qtext'),opts=el('div','optgrid');qt.style.fontSize='56px';
  const nextQ=()=>{if(q>=15){say(' انتهت اللعبة! نقاطك '+score+' من 150');qt.textContent='';opts.innerHTML='';api.done(score);return}
   q++;const word=cols[Math.floor(R()*cols.length)];let ink=cols[Math.floor(R()*cols.length)];
   if(diff>0&&ink===word)ink=cols[(cols.indexOf(word)+1)%cols.length];
   qt.textContent=word[0];qt.style.color=ink[1];
   opts.innerHTML='';shuffle(cols.slice(),R).slice(0,4).concat(cols.includes(ink)?[]:[]).forEach(()=>{});
   const choices=shuffle([...new Set([ink,...shuffle(cols.slice(),R).slice(0,3)])],R);
   while(choices.length<4){const c=cols[Math.floor(R()*cols.length)];if(!choices.includes(c))choices.push(c)}
   choices.forEach(c=>{const btn=el('button','opt',c[0]);btn.type='button';btn.style.borderColor=c[1];
    btn.onclick=()=>{if(c===ink){score+=10;api.beep(880);say('صحيح!')}else{api.beep(170);say('لون الحبر هو '+ink[0])}
     api.score(score);later(600,nextQ)};opts.append(btn)});
   say(' اختر لون الحبر لا معنى الكلمة! '+q+' من 15')};
  api.score(0);nextQ();stage.append(msg,qt,opts);return cleanup;
 }

 if(id==='sliding'){
  const n=diff>=2?4:3;let tiles=[...Array(n*n).keys()].map(i=>(i+1)%(n*n)),moves=0;
  for(let k=0;k<120+diff*60;k++){const z=tiles.indexOf(0),zx=z%n,zy=(z/n)|0;const nb=[];
   [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const x=zx+dx,y=zy+dy;if(x>=0&&y>=0&&x<n&&y<n)nb.push(y*n+x)});
   const s=nb[Math.floor(R()*nb.length)];[tiles[z],tiles[s]]=[tiles[s],tiles[z]]}
  const grid=el('div','cells');grid.style.gridTemplateColumns='repeat('+n+',66px)';
  const render=()=>{grid.innerHTML='';tiles.forEach((v,i)=>{const c=el('button','cell',v||'');c.type='button';c.style.width=c.style.height='66px';
   c.style.background=v?'linear-gradient(135deg,'+p.grad[0]+','+p.grad[1]+')':'transparent';c.style.color='#fff';c.style.borderColor=v?'transparent':'var(--border)';
   c.setAttribute('aria-label',v?'بلاطة '+v:'فراغ');
   c.onclick=()=>{const z=tiles.indexOf(0);if(Math.abs(i%n-z%n)+Math.abs(((i/n)|0)-((z/n)|0))!==1)return;
    [tiles[z],tiles[i]]=[tiles[i],tiles[z]];moves++;api.beep(540);render();
    const solved=tiles.every((t,j)=>t===(j+1)%(n*n));
    if(solved){const sc=Math.max(30,500-moves*3);api.score(sc);say(' رتّبت البازل في '+moves+' حركة!');api.done(sc)}
    else say(' الحركات: '+moves)};
   grid.append(c)})};
  render();say(' رتّب الأرقام من 1 إلى '+(n*n-1));api.score(0);stage.append(msg,grid);return cleanup;
 }

 if(id==='mines'){
  const n=8,mineCount=8+diff*3;let mines=null,revealed=new Set(),flags=new Set(),flagMode=false,dead=false;
  const grid=el('div','cells');const cs=Math.max(34,Math.min(46,Math.floor(((stage.clientWidth||400)-36)/8)));grid.style.gridTemplateColumns='repeat(8,'+cs+'px)';grid.style.gap='4px';
  const nbrs=i=>{const x=i%n,y=(i/n)|0,out=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<n&&b<n)out.push(b*n+a)}return out};
  const plant=safe=>{mines=new Set();while(mines.size<mineCount){const i=Math.floor(R()*64);if(i!==safe&&!nbrs(safe).includes(i))mines.add(i)}};
  const cells=[];
  const render=()=>cells.forEach((c,i)=>{if(dead&&mines&&mines.has(i)){c.textContent='';c.style.background='#c62828'}
   else if(flags.has(i)){c.textContent='';c.style.background='var(--card)'}
   else if(revealed.has(i)){const cnt=nbrs(i).filter(j=>mines.has(j)).length;c.textContent=cnt||'';c.style.background='var(--bg)';
    c.style.color=['','#42a5f5','#66bb6a','#ef5350','#ab47bc','#ffa726','#26c6da','#ec407a','#bdbdbd'][cnt]}
   else{c.textContent='';c.style.background='linear-gradient(135deg,'+p.grad[0]+','+p.grad[1]+')'}});
  const reveal=i=>{if(revealed.has(i)||flags.has(i))return;revealed.add(i);
   if(nbrs(i).filter(j=>mines.has(j)).length===0)nbrs(i).forEach(reveal)};
  for(let i=0;i<64;i++){const c=el('button','cell','');c.type='button';c.style.width=c.style.height=cs+'px';c.style.fontSize='17px';c.setAttribute('aria-label','خانة '+(i+1));
   c.onclick=()=>{if(dead)return;if(!mines)plant(i);
    if(flagMode){flags.has(i)?flags.delete(i):flags.add(i);render();say(' الأعلام: '+flags.size+' من '+mineCount);return}
    if(flags.has(i))return;
    if(mines.has(i)){dead=true;render();say(' انفجر لغم! كشفت '+revealed.size+' خانة آمنة');api.score(revealed.size*5);api.done(revealed.size*5);api.beep(120);return}
    reveal(i);api.beep(600);api.score(revealed.size*5);render();
    if(revealed.size>=64-mineCount){dead=true;const sc=revealed.size*5+100;api.score(sc);say(' كشفت كل الخانات الآمنة!');api.done(sc)}
    else say('آمن! كشفت '+revealed.size+' من '+(64-mineCount))};
   cells.push(c);grid.append(c)}
  const flagBtn=el('button','gbtn',' وضع العلم: إيقاف');flagBtn.type='button';
  flagBtn.onclick=()=>{flagMode=!flagMode;flagBtn.textContent=' وضع العلم: '+(flagMode?'تشغيل — اضغط على خانة لوضع علم':'إيقاف')};
  render();say(' يوجد '+mineCount+' لغمًا. أول ضغطة آمنة دائمًا!');api.score(0);
  stage.append(msg,grid,flagBtn);return cleanup;
 }

 if(id==='whack'){
  const grid=el('div','cells');grid.style.gridTemplateColumns='repeat(3,86px)';
  let score=0,shown=0,current=-1;const total=20;
  const holes=[];
  for(let i=0;i<9;i++){const c=el('button','cell','');c.type='button';c.style.width=c.style.height='86px';c.style.fontSize='42px';c.setAttribute('aria-label','حفرة '+(i+1));
   c.onclick=()=>{if(i===current){score+=10;api.score(score);api.beep(900);c.textContent='';current=-1;say(' أصبت! النقاط '+score)}else api.beep(200)};
   holes.push(c);grid.append(c)}
  const speed=Math.max(420,950-diff*160);
  const tick=()=>{holes.forEach(h=>h.textContent='');
   if(shown>=total){current=-1;say(' انتهت اللعبة! نقاطك '+score+' من '+(total*10));api.done(score);return}
   shown++;current=Math.floor(R()*9);holes[current].textContent='●';holes[current].style.color='#92400e';holes[current].style.fontSize='44px';
   say(' اضرب الخلد! ظهر '+shown+' من '+total)};
  say(' استعد… اضرب الخلد ');api.score(0);later(500,tick);every(speed,()=>{if(shown>0)tick()});
  stage.append(msg,grid);return cleanup;
 }

 if(id==='simon'){
  const pads=[['أخضر','#2e9e4f',392],['أحمر','#e53935',330],['أصفر','#f9a825',262],['أزرق','#1e88e5',440]];
  let seq=[],input=[],playing=false,level=0;
  const grid=el('div','cells');grid.style.gridTemplateColumns='repeat(2,120px)';const btns=[];
  const flash=i=>{btns[i].style.filter='brightness(1.9)';btns[i].style.transform='scale(1.06)';api.beep(pads[i][2]);
   later(340,()=>{btns[i].style.filter='';btns[i].style.transform=''})};
  const playSeq=()=>{playing=true;say(' شاهد التسلسل… المستوى '+level);seq.forEach((v,i)=>later(550*(i+1),()=>flash(v)));
   later(550*(seq.length+1),()=>{playing=false;input=[];say(' دورك! كرّر '+seq.length+' ألوان')})};
  const nextLevel=()=>{level++;seq.push(Math.floor(R()*4));api.score((level-1)*20);playSeq()};
  pads.forEach((pd,i)=>{const b=el('button','cell','');b.type='button';b.style.cssText='width:120px;height:120px;border-radius:26px;background:'+pd[1]+';border:0;transition:.15s';
   b.setAttribute('aria-label',pd[0]);
   b.onclick=()=>{if(playing||!seq.length)return;flash(i);
    if(i===seq[input.length]){input.push(i);
     if(input.length===seq.length){say('أحسنت! المستوى التالي…');later(800,nextLevel)}}
    else{const sc=(level-1)*20;api.score(sc);say('خطأ! وصلت للمستوى '+level+' — اضغط ابدأ للمحاولة مجددًا');api.done(sc);seq=[];level=0;startBtn.hidden=false}};
   btns.push(b);grid.append(b)});
  const startBtn=el('button','gbtn','▶ ابدأ سايمون');startBtn.type='button';
  startBtn.onclick=()=>{seq=[];level=0;startBtn.hidden=true;nextLevel()};
  say(' اضغط ابدأ وشاهد الألوان ثم كرّرها');api.score(0);stage.append(msg,grid,startBtn);return cleanup;
 }

 if(id==='typing'){
  const words=['لعبة','سرعة','بطل','نجاح','مدرسة','كتاب','شمس','قمر','بحر','جبل','وردة','نجمة','طائرة','سيارة','حديقة','فراشة','برتقال','تفاح','مكتبة','صديق','موسيقى','رياضة','ذكاء','تحدي','فوز','مرح','ضوء','حلم','أمل','قوة'];
  let current=words[Math.floor(R()*words.length)],correct=0,started=false,timeLeft=30,done=false;
  const qt=el('div','qtext',current);const input=el('input','typinginput');input.placeholder='اكتب الكلمة هنا…';input.setAttribute('aria-label','اكتب الكلمة');input.autocomplete='off';
  const timerEl=el('div','gmsg','30 ثانية — ابدأ الكتابة ليبدأ الوقت');
  const newWord=()=>{current=words[Math.floor(R()*words.length)];qt.textContent=current;input.value=''};
  input.addEventListener('input',()=>{if(done)return;
   if(!started&&input.value){started=true;
    every(1000,()=>{if(done)return;timeLeft--;timerEl.textContent='تبقّى '+timeLeft+' ثانية • كلمات صحيحة: '+correct;
     if(timeLeft<=0){done=true;input.disabled=true;const sc=correct*15;api.score(sc);say(' انتهى الوقت! كتبت '+correct+' كلمة صحيحة');api.done(sc)}})}
   if(input.value.trim()===current){correct++;api.score(correct*15);api.beep(820);say('صحيحة! '+correct);newWord()}});
  input.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();
   if(input.value.trim()===current&&!done){correct++;api.score(correct*15);api.beep(820);say('صحيحة! '+correct);newWord()}
   else if(input.value.trim()){say('حاول مجددًا: '+current);input.value=''}}});
  say('اكتب الكلمة الظاهرة بسرعة ودقة');api.score(0);stage.append(msg,qt,input,timerEl);
  later(300,()=>input.focus());return cleanup;
 }

 if(id==='aim'){
  const area=el('div');area.style.cssText='position:relative;width:min(560px,96%);height:360px;background:var(--bg);border:2px solid var(--border);border-radius:20px;overflow:hidden';
  const target=el('button','','◎');target.type='button';const size=Math.max(38,64-diff*8);
  target.style.cssText='position:absolute;width:'+size+'px;height:'+size+'px;font-size:'+(size-14)+'px;border:0;background:none;padding:0;line-height:1';
  target.setAttribute('aria-label','الهدف');
  let hits=0,t0=0;const total=20;
  const place=()=>{target.style.left=(R()*88)+'%';target.style.top=(R()*82)+'%'};
  target.onclick=()=>{if(!hits)t0=performance.now();hits++;api.beep(760);
   if(hits>=total){const secs=(performance.now()-t0)/1000;const sc=Math.max(20,Math.round(600-secs*18));api.score(sc);
    say(' أصبت '+total+' هدفًا في '+secs.toFixed(1)+' ثانية!');api.done(sc);target.hidden=true}
   else{api.score(hits*10);say(' إصابة '+hits+' من '+total);place()}};
  area.append(target);place();say(' اضغط على الهدف! الوقت يبدأ مع أول إصابة');api.score(0);
  stage.append(msg,area);return cleanup;
 }

 if(id==='runner'||id==='racer'){  const cv=el('canvas');cv.width=420;cv.height=520;cv.style.width='min(420px,94vw)';const ctx=cv.getContext('2d');  let lane=1,px=210,jump=0,vy=0,slide=0,dist=0,coins=0,score=0,alive=true,shield=false,items=[],spawnT=0,speed=5+diff*1.2+Math.min(4,p.level/20);  const target=700+p.level*25;  const ctrl=el('div');ctrl.style.cssText='display:flex;gap:9px;flex-wrap:wrap;justify-content:center';  const act=a=>{if(!alive)return;if(a==='left')lane=Math.max(0,lane-1);if(a==='right')lane=Math.min(2,lane+1);if(a==='up'&&jump===0){vy=13;api.beep(700)}if(a==='down')slide=22};  [['◀','left'],['▲ قفز','up'],['▼ انزلاق','down'],['▶','right']].forEach(([t,v])=>{const b=el('button','tool',t);b.type='button';b.onclick=()=>act(v);ctrl.append(b)});  onKey(e=>{const d=arrowDir(e.key);if(d){e.preventDefault();act(d)}});  let tx=0,ty=0;cv.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});  cv.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)+Math.abs(dy)<18){act('up');return}act(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))},{passive:true});  const spawn=()=>{const r=R();const type=r<0.42?'coin':r<0.62?'barrier':r<0.8?'over':r<0.93?'train':'star';items.push({lane:Math.floor(R()*3),z:1,type})};  const step=()=>{if(!alive)return;dist+=speed;speed+=0.004;px+=((90+lane*120)-px)*0.22;   if(vy||jump>0){jump+=vy;vy-=0.85;if(jump<=0){jump=0;vy=0}}if(slide>0)slide--;   spawnT-=speed;if(spawnT<=0){spawn();spawnT=90+R()*90}   items.forEach(it=>it.z-=speed/520);items=items.filter(it=>it.z>-0.08);   for(const it of items){if(it.z<0.1&&it.z>-0.02&&it.lane===lane&&!it.hit){it.hit=true;    if(it.type==='coin'){coins++;score+=25;api.beep(950)}    else if(it.type==='star'){shield=true;score+=50;say('⭐ درع حماية!');api.beep(1100)}    else{const safe=(it.type==='barrier'&&jump>34)||(it.type==='over'&&slide>0);     if(!safe){if(shield){shield=false;say(' الدرع أنقذك!')}else{alive=false;score+=Math.floor(dist/10);api.score(score);say(' اصطدمت! المسافة '+Math.floor(dist)+'م • العملات '+coins);api.done(score);api.beep(130)}}}}}   score=Math.max(score,coins*25+Math.floor(dist/10));api.score(score);   if(dist>=target&&alive){alive=false;score+=200;api.score(score);say(' أكملت المهمة! '+Math.floor(dist)+'م • عملات '+coins);api.done(score)}   const grd=ctx.createLinearGradient(0,0,0,520);grd.addColorStop(0,'#1b1040');grd.addColorStop(.55,p.grad[0]);grd.addColorStop(1,'#0B0B10');ctx.fillStyle=grd;ctx.fillRect(0,0,420,520);   ctx.font='30px serif';for(let i=0;i<8;i++){const y=((i*90+dist*1.4)%560)-30;ctx.fillText(i%2?'':'',8,y);ctx.fillText(i%2?'':'',378,y)}   ctx.fillStyle='#23232f';ctx.beginPath();ctx.moveTo(150,150);ctx.lineTo(270,150);ctx.lineTo(410,520);ctx.lineTo(10,520);ctx.closePath();ctx.fill();   ctx.strokeStyle='#C8FF00';ctx.lineWidth=3;[-1,0,1,2].forEach(i=>{ctx.beginPath();ctx.moveTo(210+(i-0.5)*42,150);ctx.lineTo(210+(i-0.5)*150,520);ctx.stroke()});   ctx.strokeStyle='rgba(255,255,255,.65)';ctx.setLineDash([16,22]);ctx.lineDashOffset=-dist*2;[-0.5,0.5].forEach(i=>{ctx.beginPath();ctx.moveTo(210+i*84,150);ctx.lineTo(210+i*300,520);ctx.stroke()});ctx.setLineDash([]);   items.slice().sort((a,b)=>b.z-a.z).forEach(it=>{const t=1-it.z;const x=210+(it.lane-1)*(42+t*108);const y=150+t*t*330;const s=16+t*58;ctx.font=s+'px serif';ctx.textAlign='center';ctx.shadowColor='#C8FF00';ctx.shadowBlur=it.type==='coin'?16:6;ctx.fillText(it.type==='coin'?'':it.type==='barrier'?'':it.type==='over'?'':it.type==='train'?'':'⭐',x,y);ctx.shadowBlur=0});   ctx.font=(slide>0?'52px':'68px')+' serif';ctx.textAlign='center';ctx.shadowColor='#C8FF00';ctx.shadowBlur=22;   ctx.fillText(id==='runner'?'':'',px,478-jump);ctx.shadowBlur=0;   ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(10,10,400,42);ctx.fillStyle='#fff';ctx.font='bold 19px Cairo,sans-serif';   ctx.fillText(' '+Math.floor(dist)+'/'+target+'م    '+coins+(shield?'   ':''),210,38);  };  say(id==='runner'?' اسحب للتنقل والقفز والانزلاق! الهدف '+target+'م':' تجاوز الحواجز واجمع العملات! الهدف '+target+'م');api.score(0);every(16,step);  stage.append(msg,cv,ctrl);return cleanup; }  if(id==='platformer'){  const cv=el('canvas');cv.width=520;cv.height=380;cv.style.width='min(520px,94vw)';const ctx=cv.getContext('2d');  const W=1800+p.level*30;let plats=[{x:0,y:330,w:260}],coins=[],spikes=[];let px=40,py=280,vx=0,vy=0,cam=0,score=0,lives=3,alive=true,onGround=false,keys={};  let x=260,y=300;while(x<W-220){const w=90+R()*110;y=Math.max(150,Math.min(330,y+(R()*130-65)));plats.push({x,y,w});   if(R()<0.75)coins.push({x:x+w/2,y:y-42,taken:false});if(R()<0.3+diff*0.08)spikes.push({x:x+18,y:y-18});x+=w+70+R()*70+diff*12}  plats.push({x:W-220,y:300,w:220});  const ctrl=el('div');ctrl.style.cssText='display:flex;gap:9px;justify-content:center';  const hold=(t,k)=>{const b=el('button','tool',t);b.type='button';b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false));ctrl.append(b)};  hold('◀','left');hold('▲ اقفز','up');hold('▶','right');  onKey(e=>{const d=arrowDir(e.key);if(d){e.preventDefault();keys[d]=true;setTimeout(()=>keys[d]=false,180)}});  const step=()=>{if(!alive)return;vx=(keys.right?4.4:0)-(keys.left?4.4:0);   if(keys.up&&onGround){vy=-12.5;onGround=false;api.beep(720)}   vy+=0.62;px+=vx;py+=vy;onGround=false;   for(const pl of plats){if(px+30>pl.x&&px<pl.x+pl.w&&py+42>=pl.y&&py+42<=pl.y+22&&vy>=0){py=pl.y-42;vy=0;onGround=true}}   coins.forEach(c=>{if(!c.taken&&Math.abs(c.x-(px+15))<34&&Math.abs(c.y-(py+20))<40){c.taken=true;score+=30;api.score(score);api.beep(980);say(' عملة! النقاط '+score)}});   if(spikes.some(s=>Math.abs(s.x-(px+15))<24&&Math.abs(s.y-(py+34))<26)||py>430){lives--;api.beep(150);    if(lives<=0){alive=false;say(' انتهت المحاولات! نقاطك '+score);api.done(score)}    else{say('تبقّى '+lives+' محاولات');px=Math.max(40,px-160);py=180;vy=0}}   cam=Math.max(0,Math.min(W-520,px-180));   if(px>W-150&&alive){alive=false;score+=200;api.score(score);say(' وصلت إلى العلم! نقاطك '+score);api.done(score)}   const grd=ctx.createLinearGradient(0,0,0,380);grd.addColorStop(0,'#24104d');grd.addColorStop(.6,p.grad[0]);grd.addColorStop(1,'#0B0B10');ctx.fillStyle=grd;ctx.fillRect(0,0,520,380);   ctx.font='34px serif';for(let i=0;i<7;i++)ctx.fillText(i%2?'⭐':'☁',((i*150-cam*0.3)%620+620)%620-50,44+(i%3)*36);   plats.forEach(pl=>{const sx=pl.x-cam;if(sx+pl.w<-20||sx>540)return;const g2=ctx.createLinearGradient(0,pl.y,0,pl.y+26);g2.addColorStop(0,'#C8FF00');g2.addColorStop(.25,'#3f6212');g2.addColorStop(1,'#1a2e05');ctx.fillStyle=g2;ctx.beginPath();ctx.roundRect(sx,pl.y,pl.w,26,9);ctx.fill()});   ctx.font='26px serif';coins.forEach(c=>{if(!c.taken)ctx.fillText('',c.x-cam-13,c.y+9)});   spikes.forEach(s=>ctx.fillText('',s.x-cam-13,s.y+16));   ctx.font='52px serif';ctx.fillText('',W-120-cam,292);   ctx.shadowColor='#C8FF00';ctx.shadowBlur=18;ctx.font='44px serif';ctx.fillText('',px-cam,py+42);ctx.shadowBlur=0;   ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(10,10,500,40);ctx.fillStyle='#fff';ctx.font='bold 18px Cairo,sans-serif';ctx.textAlign='center';   ctx.fillText(''+lives+'    '+coins.filter(c=>c.taken).length+'/'+coins.length+'    '+Math.min(100,Math.floor(px/W*100))+'%',260,37);  };  say(' اقفز بين المنصات واجمع العملات واصل إلى العلم!');api.score(0);every(16,step);  stage.append(msg,cv,ctrl);return cleanup; } if(id==='fruit'){  const cv=el('canvas');cv.width=480;cv.height=460;cv.style.width='min(480px,94vw)';cv.style.touchAction='none';const ctx=cv.getContext('2d');  let fruits=[],parts=[],score=0,lives=3,timeLeft=45,alive=true,spawnT=0,combo=0,lastSlice=0;  const kinds=['','','','','','','',''];  const spawn=()=>{const n=1+Math.floor(R()*(2+diff));for(let i=0;i<n;i++)fruits.push({x:50+R()*380,y:480,vx:R()*4-2,vy:-(11+R()*4+diff),r:30+R()*12,kind:R()<0.14?'':kinds[Math.floor(R()*kinds.length)],rot:R()*3})};  const sliceAt=(mx,my)=>{if(!alive)return;let hit=0;   fruits.forEach(f=>{if(!f.dead&&Math.hypot(f.x-mx,f.y-my)<f.r+16){f.dead=true;hit++;    for(let i=0;i<12;i++)parts.push({x:f.x,y:f.y,vx:R()*7-3.5,vy:R()*7-3.5,life:26,col:f.kind===''?'#ff5722':'#C8FF00'});    if(f.kind===''){lives--;combo=0;api.beep(110);say(' قنبلة! تبقّى '+lives+' قلوب');     if(lives<=0){alive=false;say(' انتهت اللعبة! نقاطك '+score);api.done(score)}}    else{const now=performance.now();combo=now-lastSlice<900?combo+1:1;lastSlice=now;score+=10+Math.min(40,(combo-1)*10);api.score(score);api.beep(760+combo*60);     say(combo>1?' كومبو ×'+combo+'! النقاط '+score:' أحسنت! النقاط '+score)}}});   if(hit)parts.push({x:mx,y:my,vx:0,vy:0,life:10,col:'#fff',slash:true})};  const pos=e=>{const r=cv.getBoundingClientRect();const t=e.touches?e.touches[0]:e;return[(t.clientX-r.left)/r.width*480,(t.clientY-r.top)/r.height*460]};  cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')sliceAt(...pos(e))});  cv.addEventListener('pointerdown',e=>sliceAt(...pos(e)));  let tick=0;  const step=()=>{if(!alive)return;tick++;if(tick%60===0){timeLeft--;if(timeLeft<=0){alive=false;say(' انتهى الوقت! نقاطك '+score);api.done(score);return}}   spawnT--;if(spawnT<=0){spawn();spawnT=Math.max(34,72-diff*9-p.level/3)}   fruits.forEach(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=0.32;f.rot+=0.04});   fruits=fruits.filter(f=>{if(f.y>520&&!f.dead&&f.kind!==''){lives--;combo=0;say(' فاتتك فاكهة! تبقّى '+lives+' قلوب');    if(lives<=0){alive=false;say(' انتهت اللعبة! نقاطك '+score);api.done(score)}return false}return !f.dead&&f.y<540});   parts.forEach(pt=>{pt.x+=pt.vx;pt.y+=pt.vy;pt.vy+=0.18;pt.life--});parts=parts.filter(pt=>pt.life>0);   const grd=ctx.createRadialGradient(240,180,40,240,230,420);grd.addColorStop(0,p.grad[0]);grd.addColorStop(1,'#0B0B10');ctx.fillStyle=grd;ctx.fillRect(0,0,480,460);   ctx.font='30px serif';for(let i=0;i<6;i++)ctx.fillText('✨',(i*97+tick)%520-20,50+(i%3)*120);   fruits.forEach(f=>{ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);ctx.font=(f.r*1.7)+'px serif';ctx.textAlign='center';ctx.shadowColor=f.kind===''?'#ff5722':'#C8FF00';ctx.shadowBlur=18;ctx.fillText(f.kind,0,f.r*0.6);ctx.restore()});   parts.forEach(pt=>{ctx.globalAlpha=Math.max(0,pt.life/26);ctx.fillStyle=pt.col;ctx.beginPath();ctx.arc(pt.x,pt.y,pt.slash?16:5,0,7);ctx.fill()});ctx.globalAlpha=1;   ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(10,10,460,42);ctx.fillStyle='#fff';ctx.font='bold 19px Cairo,sans-serif';ctx.textAlign='center';   ctx.fillText(''+timeLeft+'   '+lives+'    كومبو '+combo,240,38);  };  say(' اسحب بإصبعك أو الماوس لتقطيع الفاكهة وتجنب القنابل!');api.score(0);every(16,step);  stage.append(msg,cv);return cleanup; }  if(id==='bubble'||id==='fruit'||id==='hill'){  const cv=el('canvas');cv.width=440;cv.height=520;cv.style.width='min(440px,94vw)';const ctx=cv.getContext('2d');  const cols=['#ff4d8d','#00d4ff','#C8FF00','#ffb703','#c77dff'];const nCol=4+Math.min(2,diff);  const rad=22,colsN=9;let grid=[],score=0,shots=0,alive=true,angle=-Math.PI/2,shot=null,cur=Math.floor(R()*nCol),next=Math.floor(R()*nCol);  const rows0=5+diff;for(let r=0;r<rows0;r++){grid[r]=[];for(let c=0;c<colsN;c++)grid[r][c]=(r%2&&c===colsN-1)?-1:Math.floor(R()*nCol)}  const cellXY=(r,c)=>[rad+8+c*(rad*2-2)+(r%2?rad:0),rad+10+r*(rad*1.72)];  const neighbors=(r,c)=>{const d=r%2?[[0,-1],[0,1],[-1,0],[-1,1],[1,0],[1,1]]:[[0,-1],[0,1],[-1,-1],[-1,0],[1,-1],[1,0]];return d.map(([dr,dc])=>[r+dr,c+dc]).filter(([rr,cc])=>grid[rr]&&cc>=0&&cc<colsN&&grid[rr][cc]>=0)};  const resolve=(r,c)=>{const col=grid[r][c];const seen=new Set([r+','+c]);const q=[[r,c]];const group=[];   while(q.length){const[rr,cc]=q.pop();group.push([rr,cc]);neighbors(rr,cc).forEach(([nr,nc])=>{const k=nr+','+nc;if(!seen.has(k)&&grid[nr][nc]===col){seen.add(k);q.push([nr,nc])}})}   if(group.length>=3){group.forEach(([rr,cc])=>grid[rr][cc]=-1);score+=group.length*20;api.beep(920);say(' فجّرت '+group.length+' فقاعات! النقاط '+score)}   else say(' اجمع 3 من نفس اللون!');   api.score(score);   if(grid.every(row=>row.every(v=>v<0))){alive=false;score+=300;api.score(score);say(' نظّفت كل الفقاعات!');api.done(score)}   if(grid.length>11){alive=false;say(' وصلت الفقاعات للأسفل! نقاطك '+score);api.done(score)}};  const fire=()=>{if(!alive||shot)return;shot={x:220,y:478,vx:Math.cos(angle)*9,vy:Math.sin(angle)*9,col:cur};cur=next;next=Math.floor(R()*nCol);api.beep(620)};  const aim=e=>{const r=cv.getBoundingClientRect();const t=e.touches?e.touches[0]:e;const mx=(t.clientX-r.left)/r.width*440,my=(t.clientY-r.top)/r.height*520;angle=Math.atan2(my-478,mx-220);if(angle>-0.25)angle=-0.25;if(angle<-Math.PI+0.25)angle=-Math.PI+0.25};  cv.addEventListener('pointermove',aim);cv.addEventListener('pointerdown',e=>{aim(e);fire()});  onKey(e=>{if(e.key==='ArrowLeft')angle-=0.07;if(e.key==='ArrowRight')angle+=0.07;if(e.key===' '){e.preventDefault();fire()}});  const step=()=>{if(!alive)return;   if(shot){shot.x+=shot.vx;shot.y+=shot.vy;if(shot.x<rad||shot.x>440-rad)shot.vx*=-1;    let landed=shot.y<rad+12;    if(!landed)outer:for(let r=0;r<grid.length;r++)for(let c=0;c<colsN;c++){if(grid[r][c]>=0){const[x,y]=cellXY(r,c);if(Math.hypot(x-shot.x,y-shot.y)<rad*1.8){landed=true;break outer}}}    if(landed){let best=null,bd=1e9;for(let r=0;r<=grid.length;r++){if(!grid[r])grid[r]=Array(colsN).fill(-1);      for(let c=0;c<colsN;c++){if(grid[r][c]<0&&!(r%2&&c===colsN-1)){const[x,y]=cellXY(r,c);const d=Math.hypot(x-shot.x,y-shot.y);if(d<bd){bd=d;best=[r,c]}}}}     grid[best[0]][best[1]]=shot.col;const col=shot.col;shot=null;shots++;     if(shots%6===0){grid.unshift(Array(colsN).fill(-1).map((_,c)=>c===colsN-1?-1:Math.floor(R()*nCol)));say('▼ صف جديد نزل!')}     resolve(best[0],best[1])}}   const grd=ctx.createLinearGradient(0,0,0,520);grd.addColorStop(0,'#1b1040');grd.addColorStop(1,'#0B0B10');ctx.fillStyle=grd;ctx.fillRect(0,0,440,520);   const bubble=(x,y,col,r)=>{const g=ctx.createRadialGradient(x-r/3,y-r/3,2,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.35,cols[col]);g.addColorStop(1,cols[col]);ctx.fillStyle=g;ctx.shadowColor=cols[col];ctx.shadowBlur=12;ctx.beginPath();ctx.arc(x,y,r-1.5,0,7);ctx.fill();ctx.shadowBlur=0};   grid.forEach((row,r)=>row.forEach((v,c)=>{if(v>=0){const[x,y]=cellXY(r,c);bubble(x,y,v,rad)}}));   ctx.strokeStyle='rgba(200,255,0,.75)';ctx.setLineDash([7,9]);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(220,478);ctx.lineTo(220+Math.cos(angle)*150,478+Math.sin(angle)*150);ctx.stroke();ctx.setLineDash([]);   ctx.font='40px serif';ctx.textAlign='center';ctx.fillText('',220,492);   bubble(220,478,cur,rad);bubble(386,486,next,16);ctx.fillStyle='#fff';ctx.font='bold 14px Cairo,sans-serif';ctx.fillText('التالي',386,516);   if(shot)bubble(shot.x,shot.y,shot.col,rad);  };  say(' صوّب بالماوس أو اللمس واضغط للإطلاق!');api.score(0);every(16,step);  stage.append(msg,cv);return cleanup; } if(id==='hill'){  const cv=el('canvas');cv.width=520;cv.height=380;cv.style.width='min(520px,94vw)';const ctx=cv.getContext('2d');  let carX=60,speed=0,vy=0,carY=null,angle=0,fuel=100,coins=0,score=0,alive=true,keys={},air=false;  const target=900+p.level*40;const seedA=R()*10,seedB=R()*10;  const groundY=x=>270+Math.sin(x/210+seedA)*52+Math.sin(x/83+seedB)*24+Math.sin(x/31)*7;  let coinList=[];for(let x=320;x<target+700;x+=170+R()*160)coinList.push({x,taken:false,fuel:R()<0.22});  carY=groundY(carX);  const ctrl=el('div');ctrl.style.cssText='display:flex;gap:12px;justify-content:center';  const hold=(t,k)=>{const b=el('button','gbtn',t);b.type='button';b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false));ctrl.append(b)};  hold(' فرامل','brake');hold('⛽ بنزين','gas');  onKey(e=>{if(e.key==='ArrowRight')keys.gas=true;if(e.key==='ArrowLeft')keys.brake=true;setTimeout(()=>{keys.gas=keys.brake=false},220)});  const step=()=>{if(!alive)return;   if(keys.gas&&fuel>0){speed+=air?0.02:0.11;fuel-=0.045}   if(keys.brake)speed-=air?0.05:0.16;   speed*=air?0.999:0.992;speed=Math.max(-2,Math.min(9+diff,speed));   carX+=speed;const gy=groundY(carX);   if(air){vy+=0.5;carY+=vy;angle+=keys.gas?-0.012:keys.brake?0.016:0.002;    if(carY>=gy){carY=gy;air=false;     if(Math.abs(((angle+Math.PI)%(Math.PI*2))-Math.PI)>2.1){alive=false;say(' انقلبت السيارة! المسافة '+Math.floor(carX)+'م');api.done(score);return}     angle=Math.atan2(groundY(carX+24)-groundY(carX-24),48);vy=0}}   else{const slope=Math.atan2(groundY(carX+24)-groundY(carX-24),48);angle=slope;    if(gy>carY+16&&speed>3.4){air=true;vy=-2-speed*0.28}    carY=gy;speed-=Math.sin(slope)*0.09}   coinList.forEach(c=>{if(!c.taken&&Math.abs(c.x-carX)<42&&Math.abs(groundY(c.x)-44-carY)<64){c.taken=true;    if(c.fuel){fuel=Math.min(100,fuel+45);say('⛽ وقود إضافي!')}else{coins++;score+=30;api.score(score);say(' عملة! النقاط '+score)}api.beep(950)}});   score=Math.max(score,coins*30+Math.floor(carX/8));api.score(score);   if(carX>=target&&alive){alive=false;score+=250;api.score(score);say(' وصلت للهدف! '+Math.floor(carX)+'م • عملات '+coins);api.done(score);return}   if(fuel<=0&&Math.abs(speed)<0.25&&!air){alive=false;say('⛽ نفد الوقود! المسافة '+Math.floor(carX)+'م');api.done(score);return}   const cam=carX-150;const grd=ctx.createLinearGradient(0,0,0,380);grd.addColorStop(0,'#2a1152');grd.addColorStop(.55,p.grad[0]);grd.addColorStop(1,'#0B0B10');ctx.fillStyle=grd;ctx.fillRect(0,0,520,380);   ctx.font='42px serif';ctx.fillText('',452,58);ctx.font='28px serif';for(let i=0;i<6;i++)ctx.fillText('⭐',((i*130-cam*0.2)%600+600)%600-40,44+(i%3)*34);   ctx.beginPath();ctx.moveTo(0,380);for(let sx=0;sx<=520;sx+=8)ctx.lineTo(sx,groundY(cam+sx));ctx.lineTo(520,380);ctx.closePath();   const gg=ctx.createLinearGradient(0,190,0,380);gg.addColorStop(0,'#65a30d');gg.addColorStop(.18,'#365314');gg.addColorStop(1,'#111827');ctx.fillStyle=gg;ctx.fill();   ctx.strokeStyle='#C8FF00';ctx.lineWidth=4;ctx.beginPath();for(let sx=0;sx<=520;sx+=8){const y=groundY(cam+sx);sx===0?ctx.moveTo(sx,y):ctx.lineTo(sx,y)}ctx.stroke();   ctx.font='28px serif';coinList.forEach(c=>{if(!c.taken&&c.x>cam-40&&c.x<cam+560)ctx.fillText(c.fuel?'⛽':'',c.x-cam-14,groundY(c.x)-34)});   ctx.font='46px serif';ctx.fillText('',target-cam-20,groundY(target)-24);   ctx.save();ctx.translate(carX-cam,carY-16);ctx.rotate(angle);ctx.shadowColor='#C8FF00';ctx.shadowBlur=18;ctx.font='58px serif';ctx.textAlign='center';ctx.fillText('',0,18);ctx.restore();ctx.shadowBlur=0;   ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(10,10,500,44);ctx.fillStyle='#fff';ctx.font='bold 18px Cairo,sans-serif';ctx.textAlign='center';   ctx.fillText(' '+Math.max(0,Math.floor(carX))+'/'+target+'م    '+coins+'   ⛽ '+Math.max(0,Math.round(fuel))+'%',260,38);  };  say(' اضغط البنزين لتسلق التلال واجمع العملات والوقود!');api.score(0);every(16,step);  stage.append(msg,cv,ctrl);return cleanup; }  stage.append(el('div','gmsg','هذه اللعبة غير متاحة حاليًا'));return cleanup;
};
