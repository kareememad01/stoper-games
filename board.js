'use strict';
/* STOPER Games board games: chess, dominoes, Basra cards. Original code. */
window.startBoardEngine=function(id,stage,params,api){
const diff=params.diff||0,level=params.level||1;
let seed=(params.seed||12345)>>>0;const R=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let timers=[];const later=(ms,fn)=>{const t=setTimeout(()=>{if(!window.STOPER_PAUSED)fn();else later(300,fn)},ms);timers.push(t);return t};
const cleanup=()=>{timers.forEach(clearTimeout);timers=[]};
const msg=el('div','gmsg','');const say=t=>{msg.textContent=t};
if(id==='chess'){
const GL={k:'\u265A',q:'\u265B',r:'\u265C',b:'\u265D',n:'\u265E',p:'\u265F'},VAL={p:100,n:320,b:330,r:500,q:900,k:20000};
let B=[],turn='w',sel=-1,legal=[],hist=[],over=false;
const capEl=el('div','gmsg','');const grid=el('div','cells');grid.style.cssText='grid-template-columns:repeat(8,1fr);width:min(94vw,480px);gap:0;border-radius:14px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.5)';
const undo=el('button','gbtn','تراجع عن حركتي');undo.type='button';
const init=()=>{B=Array(64).fill(null);const back=['r','n','b','q','k','b','n','r'];for(let i=0;i<8;i++){B[i]={t:back[i],c:'b'};B[8+i]={t:'p',c:'b'};B[48+i]={t:'p',c:'w'};B[56+i]={t:back[i],c:'w'}}turn='w';sel=-1;legal=[];hist=[];over=false};
const inside=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const pseudo=(bd,i)=>{const p=bd[i];if(!p)return[];const r=Math.floor(i/8),c=i%8,out=[];const add=(rr,cc)=>{if(!inside(rr,cc))return false;const q=bd[rr*8+cc];if(!q){out.push(rr*8+cc);return true}if(q.c!==p.c)out.push(rr*8+cc);return false};
if(p.t==='p'){const d=p.c==='w'?-1:1,st=p.c==='w'?6:1;if(inside(r+d,c)&&!bd[(r+d)*8+c]){out.push((r+d)*8+c);if(r===st&&!bd[(r+2*d)*8+c])out.push((r+2*d)*8+c)}[-1,1].forEach(dc=>{if(inside(r+d,c+dc)){const q=bd[(r+d)*8+c+dc];if(q&&q.c!==p.c)out.push((r+d)*8+c+dc)}})}
else if(p.t==='n'){[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(d=>add(r+d[0],c+d[1]))}
else if(p.t==='k'){for(let dr=-1;dr<2;dr++)for(let dc=-1;dc<2;dc++)if(dr||dc)add(r+dr,c+dc)}
else{const dirs=p.t==='b'?[[-1,-1],[-1,1],[1,-1],[1,1]]:p.t==='r'?[[-1,0],[1,0],[0,-1],[0,1]]:[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];dirs.forEach(d=>{let rr=r+d[0],cc=c+d[1];while(add(rr,cc)){rr+=d[0];cc+=d[1]}})}return out};
const attacked=(bd,i,by)=>bd.some((p,j)=>p&&p.c===by&&pseudo(bd,j).includes(i));
const apply=(bd,m)=>{const nb=bd.slice();nb[m.to]=nb[m.from];nb[m.from]=null;if(nb[m.to]&&nb[m.to].t==='p'&&(m.to<8||m.to>55))nb[m.to]={t:'q',c:nb[m.to].c};return nb};
const movesFor=(bd,color)=>{const ms=[];bd.forEach((p,i)=>{if(p&&p.c===color)pseudo(bd,i).forEach(to=>{const nb=apply(bd,{from:i,to});const k=nb.findIndex(q=>q&&q.t==='k'&&q.c===color);if(k>=0&&!attacked(nb,k,color==='w'?'b':'w'))ms.push({from:i,to})})});return ms};
const evaluate=bd=>bd.reduce((s,p,i)=>{if(!p)return s;const r=Math.floor(i/8),c=i%8,cent=(3.5-Math.abs(3.5-c))+(3.5-Math.abs(3.5-r));return s+(p.c==='b'?1:-1)*(VAL[p.t]+cent*4)},0);
const search=(bd,depth,alpha,beta,color)=>{const ms=movesFor(bd,color);if(!ms.length){const k=bd.findIndex(q=>q&&q.t==='k'&&q.c===color);return attacked(bd,k,color==='w'?'b':'w')?(color==='b'?-99999:99999):0}if(!depth)return evaluate(bd);ms.sort((a,b)=>(bd[b.to]?VAL[bd[b.to].t]:0)-(bd[a.to]?VAL[bd[a.to].t]:0));
if(color==='b'){let best=-1e9;for(const m of ms){best=Math.max(best,search(apply(bd,m),depth-1,alpha,beta,'w'));alpha=Math.max(alpha,best);if(beta<=alpha)break}return best}
let best=1e9;for(const m of ms){best=Math.min(best,search(apply(bd,m),depth-1,alpha,beta,'b'));beta=Math.min(beta,best);if(beta<=alpha)break}return best};
const render=()=>{grid.innerHTML='';const capsW=[],capsB=[],startCount={p:8,n:2,b:2,r:2,q:1};['q','r','b','n','p'].forEach(t=>{const wb=B.filter(p=>p&&p.c==='w'&&p.t===t).length,bb=B.filter(p=>p&&p.c==='b'&&p.t===t).length;for(let i=0;i<startCount[t]-bb;i++)capsW.push(GL[t]);for(let i=0;i<startCount[t]-wb;i++)capsB.push(GL[t])});
capEl.textContent='أسرت: '+(capsW.join(' ')||'لا شيء بعد')+'  |  أسر منك: '+(capsB.join(' ')||'لا شيء بعد');
for(let i=0;i<64;i++){const r=Math.floor(i/8),c=i%8,b=el('button','cell',B[i]?GL[B[i].t]:'');b.type='button';
b.style.cssText='aspect-ratio:1;width:100%;height:auto;min-height:0;font-size:clamp(24px,8vw,42px);line-height:1;border-radius:0;background:'+(((r+c)%2)?'#7C3AED':'#EDE9FE')+';color:'+(B[i]&&B[i].c==='w'?'#ffffff':'#111111')+';text-shadow:0 1px 3px rgba(0,0,0,.75),0 0 2px #000;box-shadow:'+(i===sel?'inset 0 0 0 4px #C8FF00':legal.includes(i)?'inset 0 0 0 4px rgba(200,255,0,.9),inset 0 0 22px rgba(200,255,0,.55)':'none');
b.setAttribute('aria-label','مربع '+(i+1)+(B[i]?' '+B[i].t:''));b.onclick=()=>clickSq(i);grid.append(b)}};
const finish=()=>{const ms=movesFor(B,turn);if(ms.length)return false;over=true;const k=B.findIndex(q=>q&&q.t==='k'&&q.c===turn),mate=attacked(B,k,turn==='w'?'b':'w');const sc=turn==='b'&&mate?220:mate?25:80;say(mate?(turn==='b'?'كش ملك! فزت في الشطرنج':'كش ملك! فاز الكمبيوتر'):'تعادل — لا حركات قانونية');api.done(sc);return true};
const doMove=m=>{hist.push({B:B.slice(),turn});const cap=B[m.to];B=apply(B,m);turn=turn==='w'?'b':'w';sel=-1;legal=[];api.beep(cap?880:560);api.score(Math.max(0,Math.round(evaluate(B)*-1/12)+40));render();if(finish())return;
if(turn==='b'){say('الكمبيوتر يفكر…');later(450,()=>{if(over)return;const ms=movesFor(B,'b');if(!ms.length){finish();return}let best=ms[0],bs=-1e18;const depth=diff===0?1:diff===1?2:3;ms.forEach(m=>{const v=search(apply(B,m),depth-1,-1e9,1e9,'w')+(diff===0?R()*160:0);if(v>bs){bs=v;best=m}});doMove(best);if(!over)say('دورك — اضغط قطعة بيضاء')})}};
const clickSq=i=>{if(over||turn!=='w')return;if(sel>=0&&legal.includes(i)){doMove({from:sel,to:i});return}if(B[i]&&B[i].c==='w'){sel=i;legal=movesFor(B,'w').filter(m=>m.from===i).map(m=>m.to);api.beep(500);render()}else{sel=-1;legal=[];render()}};
undo.onclick=()=>{if(hist.length<2||turn!=='w')return;hist.pop();const h=hist.pop();B=h.B;turn='w';over=false;sel=-1;legal=[];say('تم التراجع — دورك');render()};
init();say('دورك — اضغط قطعة بيضاء لترى حركاتها القانونية');api.score(0);render();stage.append(msg,capEl,grid,undo);return cleanup;
}
if(id==='domino'){
let tiles=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)tiles.push([a,b]);shuffle(tiles);
let hand=tiles.splice(0,7),ai=tiles.splice(0,7),yard=tiles,chain=[],sel=-1,over=false,passes=0;
const chainEl=el('div','');chainEl.style.cssText='display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:640px;padding:12px;border-radius:16px;background:linear-gradient(145deg,#14532d,#052e16);box-shadow:inset 0 0 40px rgba(0,0,0,.45)';
const handEl=el('div','');handEl.style.cssText='display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:640px';
const info=el('div','gmsg','');const row=el('div','');row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;justify-content:center';
const leftBtn=el('button','gbtn','العب في الطرف الأيسر'),rightBtn=el('button','gbtn','العب في الطرف الأيمن'),drawBtn=el('button','gbtn','اسحب من المخزون');
[leftBtn,rightBtn,drawBtn].forEach(b=>{b.type='button';row.append(b)});
const pips=t=>t[0]+t[1];const ends=()=>chain.length?[chain[0][0],chain[chain.length-1][1]]:null;
const canPlay=t=>{const e=ends();return !e||t.includes(e[0])||t.includes(e[1])};
const tileEl=(t,clickable,selected)=>{const b=el('button','',t[0]+' | '+t[1]);b.type='button';b.style.cssText='min-width:64px;min-height:48px;padding:8px 10px;border-radius:10px;border:2px solid '+(selected?'#C8FF00':'rgba(255,255,255,.35)')+';background:linear-gradient(160deg,#ffffff,#d6d3d1);color:#111;font-weight:900;font-size:18px;box-shadow:0 6px 16px rgba(0,0,0,.35)';if(clickable)b.onclick=()=>{sel=hand.indexOf(t);api.beep(520);render()};return b};
const render=()=>{chainEl.innerHTML='';if(!chain.length)chainEl.append(el('span','','ابدأ بأي قطعة'));chain.forEach(t=>chainEl.append(tileEl(t,false,false)));
handEl.innerHTML='';hand.forEach((t,i)=>handEl.append(tileEl(t,true,i===sel)));
const e=ends();info.textContent='قطعك: '+hand.length+' | قطع الكمبيوتر: '+ai.length+' | المخزون: '+yard.length+(e?' | الطرفان: '+e[0]+' و '+e[1]:'');
const t=sel>=0?hand[sel]:null;leftBtn.disabled=!(t&&(!e||t.includes(e[0])));rightBtn.disabled=!(t&&(!e||t.includes(e[1])));drawBtn.disabled=over||hand.some(canPlay)||!yard.length};
const endGame=()=>{over=true;const mine=hand.reduce((s,t)=>s+pips(t),0),theirs=ai.reduce((s,t)=>s+pips(t),0);let sc=40,txt='انتهت اللعبة. نقاط قطعك '+mine+' والكمبيوتر '+theirs+'.';
if(!hand.length||mine<theirs){sc=120+Math.max(0,theirs-mine)*4;txt='فزت في الدومينو! '+txt}else if(!ai.length||theirs<mine){sc=30;txt='فاز الكمبيوتر. '+txt}else{sc=80;txt='تعادل! '+txt}say(txt);api.done(sc);render()};
const place=(who,t,side)=>{const e=ends();let tile=t.slice();if(e){const need=side==='left'?e[0]:e[1];if(side==='left'){if(tile[1]!==need)tile=[tile[1],tile[0]];chain.unshift(tile)}else{if(tile[0]!==need)tile=[tile[1],tile[0]];chain.push(tile)}}else chain.push(tile);
const arr=who==='me'?hand:ai;arr.splice(arr.indexOf(t),1);passes=0;api.beep(640)};
const aiTurn=()=>{if(over)return;later(650,()=>{let options=ai.filter(canPlay);while(!options.length&&yard.length){ai.push(yard.pop());options=ai.filter(canPlay)}
if(!options.length){passes++;say('الكمبيوتر لا يستطيع اللعب — دورك');if(passes>=2||!hand.some(canPlay)&&!yard.length){endGame();return}render();return}
options.sort((a,b)=>pips(b)-pips(a));const t=diff===0?options[Math.floor(R()*options.length)]:options[0];const e=ends();const side=!e?'right':t.includes(e[1])?'right':'left';place('ai',t,side);
if(!ai.length){endGame();return}say(hand.some(canPlay)?'دورك — اختر قطعة مطابقة لأحد الطرفين':'لا قطعة مطابقة — اسحب من المخزون');render()})};
const playSide=side=>{if(over||sel<0)return;const t=hand[sel];if(!canPlay(t))return;place('me',t,side);sel=-1;api.score(Math.max(0,140-hand.length*14));if(!hand.length){endGame();return}say('الكمبيوتر يلعب…');render();aiTurn()};
leftBtn.onclick=()=>playSide('left');rightBtn.onclick=()=>playSide('right');
drawBtn.onclick=()=>{if(over||hand.some(canPlay))return;if(yard.length){hand.push(yard.pop());api.beep(440);say(hand.some(canPlay)?'سحبت قطعة — العب الآن':'ما زلت لا تستطيع اللعب — اسحب مرة أخرى');render()}else{passes++;if(passes>=2){endGame();return}say('لا مخزون — مر الدور للكمبيوتر');render();aiTurn()}};
say('اختر قطعة من يدك ثم الطرف الذي تلعب فيه');api.score(0);render();stage.append(msg,info,chainEl,handEl,row);return cleanup;
}
if(id==='basra'){
const SUITS=['\u2660','\u2665','\u2666','\u2663'],RANKS=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
let deck=[];SUITS.forEach(s=>RANKS.forEach((r,i)=>deck.push({r,v:i+1,s,red:s==='\u2665'||s==='\u2666'})));shuffle(deck);
let hand=deck.splice(0,4),ai=deck.splice(0,4),table=deck.splice(0,4),myCap=[],aiCap=[],myBasra=0,aiBasra=0,over=false,lastCap='me';
const tableEl=el('div',''),handEl=el('div',''),info=el('div','gmsg','');
[tableEl,handEl].forEach(e=>e.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:640px;padding:10px');
tableEl.style.cssText+=';border-radius:16px;background:linear-gradient(145deg,#14532d,#052e16);box-shadow:inset 0 0 40px rgba(0,0,0,.45);min-height:104px';
const cardEl=(c,clickable)=>{const b=el('button','',c.r+' '+c.s);b.type='button';b.style.cssText='width:58px;height:82px;border-radius:10px;border:1px solid #d6d3d1;background:linear-gradient(160deg,#ffffff,#e7e5e4);color:'+(c.red?'#dc2626':'#111')+';font-weight:900;font-size:20px;box-shadow:0 8px 18px rgba(0,0,0,.35)';if(clickable)b.onclick=()=>play(c);return b};
const capturesFor=c=>{if(c.r==='J')return table.slice();const same=table.filter(t=>t.r===c.r);if(same.length)return same;if(c.v>10)return[];
const nums=table.filter(t=>t.v<=10);let best=[];const n=nums.length;for(let mask=1;mask<(1<<n);mask++){let sum=0;const sub=[];for(let i=0;i<n;i++)if(mask>>i&1){sum+=nums[i].v;sub.push(nums[i])}if(sum===c.v&&sub.length>best.length)best=sub}return best};
const render=()=>{tableEl.innerHTML='';if(!table.length)tableEl.append(el('span','','الطاولة فارغة'));table.forEach(c=>tableEl.append(cardEl(c,false)));
handEl.innerHTML='';hand.forEach(c=>handEl.append(cardEl(c,true)));
info.textContent='أوراقك المأسورة: '+myCap.length+' (بصرة '+myBasra+') | الكمبيوتر: '+aiCap.length+' (بصرة '+aiBasra+') | باقي الورق: '+deck.length};
const scoreNow=()=>myCap.length+myBasra*10;
const endGame=()=>{over=true;if(table.length){(lastCap==='me'?myCap:aiCap).push(...table);table=[]}const mine=scoreNow(),theirs=aiCap.length+aiBasra*10;
const txt=mine>theirs?'فزت في الكوتشينة بصرة! نتيجتك '+mine+' مقابل '+theirs:mine<theirs?'فاز الكمبيوتر '+theirs+' مقابل '+mine:'تعادل '+mine+' مقابل '+theirs;
say(txt);api.done(mine>theirs?140+mine:mine===theirs?85:35);render()};
const redeal=()=>{if(hand.length||ai.length)return false;if(!deck.length){endGame();return true}hand=deck.splice(0,4);ai=deck.splice(0,4);return false};
const applyPlay=(who,c)=>{const arr=who==='me'?hand:ai;arr.splice(arr.indexOf(c),1);const caps=capturesFor(c);
if(caps.length){table=table.filter(t=>!caps.includes(t));const pile=who==='me'?myCap:aiCap;pile.push(c,...caps);lastCap=who;
if(!table.length&&c.r!=='J'){if(who==='me')myBasra++;else aiBasra++;api.beep(990);return 'بصرة! أخذت كل الطاولة'}api.beep(760);return 'أخذت '+caps.length+' ورقة'}
table.push(c);api.beep(480);return 'وضعت الورقة على الطاولة'};
const aiTurn=()=>{if(over)return;later(700,()=>{if(!ai.length){if(redeal())return;render();return}
let best=ai[0],bestVal=-1;ai.forEach(c=>{const v=capturesFor(c).length+(capturesFor(c).length&&capturesFor(c).length===table.length&&c.r!=='J'?10:0)+(diff===0?R()*2:0);if(v>bestVal){bestVal=v;best=c}});
const res=applyPlay('ai',best);if(redeal())return;say('الكمبيوتر لعب '+best.r+' '+best.s+' — '+res+'. دورك');api.score(scoreNow()*3);render()})};
const play=c=>{if(over)return;const res=applyPlay('me',c);api.score(scoreNow()*3);if(redeal())return;say(res+' — الكمبيوتر يلعب…');render();aiTurn()};
say('العب ورقة: تأخذ نفس الرقم أو أوراقًا مجموعها يساوي ورقتك. الولد يأخذ كل الطاولة');api.score(0);render();stage.append(msg,info,el('div','gmsg','الطاولة'),tableEl,el('div','gmsg','يدك — اضغط ورقة للعبها'),handEl);return cleanup;
}
stage.append(msg);say('هذه اللعبة غير متاحة حاليًا');return cleanup;
};
;(function(){var prev=window.startBoardEngine;window.startBoardEngine=function(id,stage,p,api){if(id!=='bubble')return prev(id,stage,p,api);var cols=8,rows=12,R=22,W=cols*2*R,H=rows*2*R+70,seed=(p.seed||7)>>>0;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}var COLORS=['#FF4D8D','#22D3EE','#C8FF00','#FFC400','#A78BFA'],nc=Math.min(5,3+(p.diff||0)),grid=[],score=0,shots=0,over=false;for(var r=0;r<rows;r++){grid.push([]);for(var c=0;c<cols;c++)grid[r].push(r<5+Math.floor((p.level||1)/25)?Math.floor(rnd()*nc):-1)}var cur=Math.floor(rnd()*nc),next=Math.floor(rnd()*nc),proj=null,timer=null;stage.innerHTML='';var cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.style.cssText='width:min(94vw,'+W+'px);height:auto;border-radius:18px;background:linear-gradient(180deg,#14142b,#0b0b10);touch-action:none;cursor:pointer';stage.appendChild(cv);var x=cv.getContext('2d');function cx(c){return R+c*2*R}function cy(r){return R+r*2*R}function bubble(px,py,col,rad){var g=x.createRadialGradient(px-rad/3,py-rad/3,2,px,py,rad);g.addColorStop(0,'#ffffff');g.addColorStop(.35,COLORS[col]);g.addColorStop(1,COLORS[col]);x.fillStyle=g;x.beginPath();x.arc(px,py,rad-2,0,7);x.fill()}function draw(){x.clearRect(0,0,W,H);for(var r=0;r<rows;r++)for(var c=0;c<cols;c++)if(grid[r][c]>=0)bubble(cx(c),cy(r),grid[r][c],R);x.strokeStyle='rgba(200,255,0,.7)';x.lineWidth=3;x.beginPath();x.moveTo(W/2,H-34);x.lineTo(W/2,H-92);x.stroke();bubble(W/2,H-34,cur,R);bubble(W/2+58,H-34,next,R*.72);x.fillStyle='#fff';x.font='bold 15px Cairo,sans-serif';x.textAlign='center';x.fillText('التالي',W/2+58,H-4);if(proj)bubble(proj.x,proj.y,proj.col,R)}function neighbors(r,c){return[[r-1,c],[r+1,c],[r,c-1],[r,c+1],[r-1,c+(r%2?1:-1)],[r+1,c+(r%2?1:-1)]].filter(function(q){return q[0]>=0&&q[0]<rows&&q[1]>=0&&q[1]<cols})}function resolve(r,c){var col=grid[r][c],seen={},stack=[[r,c]],group=[];while(stack.length){var q=stack.pop(),k=q[0]+','+q[1];if(seen[k])continue;seen[k]=1;if(grid[q[0]][q[1]]!==col)continue;group.push(q);neighbors(q[0],q[1]).forEach(function(n){stack.push(n)})}if(group.length>=3){group.forEach(function(q){grid[q[0]][q[1]]=-1});score+=group.length*10;api.score(score);if(api.beep)api.beep(760)}var left=0;grid.forEach(function(row){row.forEach(function(v){if(v>=0)left++})});if(!left&&!over){over=true;score+=100;api.score(score);api.done(score)}else if(grid[rows-1].some(function(v){return v>=0})&&!over){over=true;api.done(score)}}function snap(px,py){var best=null,bd=1e9;for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){if(grid[r][c]>=0)continue;var dx=cx(c)-px,dy=cy(r)-py,d=dx*dx+dy*dy;if(d<bd){bd=d;best=[r,c]}}if(best){grid[best[0]][best[1]]=proj.col;resolve(best[0],best[1])}}function step(){if(!proj)return;proj.x+=proj.vx;proj.y+=proj.vy;if(proj.x<R||proj.x>W-R)proj.vx*=-1;var hit=proj.y<=R;if(!hit)for(var r=0;r<rows&&!hit;r++)for(var c=0;c<cols;c++){if(grid[r][c]<0)continue;var dx=cx(c)-proj.x,dy=cy(r)-proj.y;if(dx*dx+dy*dy<(2*R-4)*(2*R-4)){hit=true;break}}if(hit){snap(proj.x,proj.y);proj=null;cur=next;next=Math.floor(rnd()*nc);shots++;if(shots%6===0){grid.pop();var row=[];for(var c2=0;c2<cols;c2++)row.push(Math.floor(rnd()*nc));grid.unshift(row);if(grid[rows-1].some(function(v){return v>=0})&&!over){over=true;api.done(score)}}clearInterval(timer);timer=null}draw()}function fire(px,py){if(proj||over||window.STOPER_PAUSED)return;var dx=px-W/2,dy=py-(H-34);if(dy>-30)dy=-30;var len=Math.hypot(dx,dy)||1;proj={x:W/2,y:H-34,vx:dx/len*11,vy:dy/len*11,col:cur};timer=setInterval(step,16)}cv.addEventListener('pointerdown',function(e){var b=cv.getBoundingClientRect();fire((e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height)});draw();api.score(0);return function(){if(timer)clearInterval(timer);cv.remove()}}})();
