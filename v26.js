/* ===================== 奶蛙牌 2.6 · 伙伴图鉴（像小丑牌的收藏页） =====================
   - 一页 18 张，真正的伙伴卡样子；按稀有度、流派筛选；左右翻页
   - 没解锁的是卡背 + 解锁条件；解锁了但还没拿到过的是灰的
   - 点一张：和奶蛙之塔一样的放大展示（光芒、翻面、跟手/陀螺仪 3D 倾斜、左右切换） */
try{VER="2.6"}catch(e){}
M.gotP=M.gotP||[];
/* 记下拿到过的伙伴；第一次拿到某张 → 自动放大展示（和奶蛙之塔第一次拿到新牌一样）。
   老存档第一次进来：身上已有的伙伴悄悄记上，不弹 */
{const _rp=renderPartners;renderPartners=function(){const r=_rp.apply(this,arguments);try{const nw=[];(G.partners||[]).forEach(id=>{if(!M.gotP.includes(id)){M.gotP.push(id);nw.push(id)}});
  if(!M.gotPInit){M.gotPInit=1;saveMeta();return r}if(nw.length){saveMeta();nw.forEach((id,i)=>setTimeout(()=>partnerReveal([id],0,true),420+i*80))}}catch(e){}return r}}
/* 商店里没拿到过的伙伴：右上角 NEW */
{const _s=shopRender;shopRender=function(){const r=_s.apply(this,arguments);try{$$("#shop .shItem.pt[data-i]").forEach(el=>{const it=G.shop.items[+el.dataset.i];if(it&&!M.gotP.includes(it.id)&&!el.querySelector(".prNew"))el.insertAdjacentHTML("beforeend",`<i class="prNew">NEW</i>`)})}catch(e){}return r}}
const PR_ORD={C:0,R:1,E:2,L:3};
const prAll=()=>Object.keys(PARTNERS).sort((a,b)=>{const A=PARTNERS[a],B=PARTNERS[b];return PR_ORD[A.r]-PR_ORD[B.r]||TAG_ORDER.indexOf(A.t)-TAG_ORDER.indexOf(B.t)||A.p-B.p});
const prState=k=>!isUnlocked(k)?"lock":M.gotP.includes(k)?"got":"new";
let PRV={r:"all",t:"all",pg:0};
function codex(){SFX.click();const PER=18;
 const draw=()=>{const all=prAll();const list=all.filter(k=>(PRV.r==="all"||PARTNERS[k].r===PRV.r)&&(PRV.t==="all"||PARTNERS[k].t===PRV.t));const pages=Math.max(1,Math.ceil(list.length/PER));PRV.pg=Math.min(PRV.pg,pages-1);
  const got=all.filter(k=>M.gotP.includes(k)).length,unl=all.filter(isUnlocked).length;const tags=TAG_ORDER.filter(t=>all.some(k=>PARTNERS[k].t===t));
  const chip=(k,v,cur,a)=>`<button class="prChip ${cur===k?"on":""}" data-${a}="${k}">${v}</button>`;
  ov(`<div class="box cdx prBox"><h2>伙伴图鉴 <small>拿到过 ${got} · 解锁 ${unl} / ${all.length}</small></h2>
   <div class="prF">${chip("all","全部","all"===PRV.r?"all":"","r")}${["C","R","E","L"].map(r=>chip(r,RAR_N[r],PRV.r,"r")).join("")}<i></i><span class="prTags">${chip("all","全部流派",PRV.t,"t")}${tags.map(t=>chip(t,t,PRV.t,"t")).join("")}</span></div>
   <div class="prGrid">${list.slice(PRV.pg*PER,PRV.pg*PER+PER).map(k=>{const s=prState(k);return`<button class="prCell ${s}" data-k="${k}">${s==="lock"?`<div class="prBack"><b>？</b><small>${unlockText(k)}</small></div>`:partnerCard(k)}${s==="got"?`<i class="prTick">✓</i>`:""}</button>`}).join("")||`<p class="prNone">没有符合条件的伙伴</p>`}</div>
   <div class="prPg"><button class="btn sm dark" id="prL" ${PRV.pg<=0?"disabled":""}>‹</button><span>${PRV.pg+1} / ${pages}</span><button class="btn sm dark" id="prR" ${PRV.pg>=pages-1?"disabled":""}>›</button></div>
   <p class="prTip">灰色的是还没拿到过的，卡背是还没解锁的。点一张放大看</p><button class="btn" onclick="closeOv()">关上</button></div>`);
  try{$(".prBox").insertAdjacentHTML("afterbegin",cdxTop("p"));cdxBind()}catch(e){}
  $$(".prF [data-r]").forEach(b=>b.onclick=()=>{SFX.click();PRV.r=b.dataset.r;PRV.pg=0;draw()});$$(".prF [data-t]").forEach(b=>b.onclick=()=>{SFX.click();PRV.t=b.dataset.t;PRV.pg=0;draw()});
  $("#prL").onclick=()=>{if(PRV.pg>0){SFX.click();PRV.pg--;draw()}};$("#prR").onclick=()=>{if(PRV.pg<pages-1){SFX.click();PRV.pg++;draw()}};
  $$(".prCell").forEach(b=>{try{const pc=b.querySelector(".pc");if(pc&&typeof tiltOn==="function")tiltOn(pc)}catch(e){}b.onclick=()=>{partnerReveal(list,list.indexOf(b.dataset.k))}})};
 draw()}

/* ---------- 放大展示：照奶蛙之塔的 cardReveal ---------- */
function partnerReveal(list,idx,first){const old=$("#prv");if(old)old.remove();const k=list[idx];const P=PARTNERS[k];if(!P)return;try{SFX.click()}catch(e){}
 const s=prState(k),lk=s==="lock";const all=prAll();const no=all.indexOf(k)+1;const st=RAR_N[P.r];const stars={C:1,R:2,E:3,L:4}[P.r];
 const d=document.createElement("div");d.id="prv";d.className=(list.length<2?"one":"")+(first?" first":"");
 d.innerHTML=`<i class="rvRays"></i><i class="rvGlow" style="--fc:${RAR_C[P.r]}"></i><div class="rvSp">${Array.from({length:14},(_,i)=>`<i style="--x:${(i*37)%100}%;--y:${(i*53)%100}%;--d:${(i%5)*.4}s"></i>`).join("")}</div>
 <button class="prX" aria-label="关闭">×</button>${first?`<div class="prFirst">第一次拿到！<small>已收进伙伴图鉴</small></div>`:""}
 <div class="rvStage"><div class="rvCard"><div class="rvFlip"><div class="rvBack"><i></i><b>奶蛙牌</b></div><div class="rvFront"><div class="prBig ${lk?"lk":s}">${partnerCard(k)}</div></div></div></div>
 <div class="rvInfo"><div class="rvNo">No.${String(no).padStart(3,"0")}<small> / ${all.length}</small></div><h3>${lk?"？？？":P.n}</h3>
  <div class="rvStars">${"★".repeat(stars)}<span>${st}</span>${s==="got"&&!first?`<em>拿到过</em>`:first?`<em class="g">NEW</em>`:""}</div>
  <div class="rvTags"><span class="fc" style="--fc:${RAR_C[P.r]}">${P.t}流</span><span>${P.p} 金币</span></div>
  ${lk?`<p class="rvLock">还没解锁：${unlockText(k)}</p><div class="rvLv"><p>解锁以后才能看到它的效果</p></div>`:`${s==="new"?`<p class="rvLock">已经解锁，还没在商店里遇到过</p>`:""}<div class="rvLv"><p>${String(P.d).replace("{v}","0")}</p></div>`}
 </div></div>
 <button class="rvNav l" ${idx<=0?"disabled":""}>‹</button><button class="rvNav r" ${idx>=list.length-1?"disabled":""}>›</button>`;
 $("#stage").appendChild(d);
 const card=d.querySelector(".rvCard");{let tx=0,ty=0,cx=0,cy=0,act=0,idleT=0;const t0=performance.now(),cl=v=>Math.max(-1,Math.min(1,v));
  const aim=e=>{const r=d.querySelector(".rvStage .rvFlip").getBoundingClientRect();tx=cl((e.clientX-(r.left+r.width/2))/(r.width*.75));ty=cl((e.clientY-(r.top+r.height/2))/(r.height*.75));act=1;clearTimeout(idleT);idleT=setTimeout(()=>act=0,1600)};
  d.onpointermove=aim;d.onpointerdown=aim;
  const gy=e=>{if(!d.isConnected){removeEventListener("deviceorientation",gy);return}if(act===1||e.gamma==null)return;const land=innerWidth>innerHeight;const a=land?e.beta:e.gamma,b=land?-e.gamma:e.beta-45;if(Math.abs(a)+Math.abs(b)<2)return;tx=cl(a/28);ty=cl(b/28);act=2};addEventListener("deviceorientation",gy);
  const loop=t=>{if(!d.isConnected)return;if(!act){const q=(t-t0)/1000;tx=Math.sin(q*.9)*.42;ty=Math.cos(q*.65)*.28}cx+=(tx-cx)*.13;cy+=(ty-cy)*.13;const sty=card.style;sty.transform=`perspective(1100px) rotateY(${(cx*22).toFixed(2)}deg) rotateX(${(-cy*18).toFixed(2)}deg)`;
   const pc=card.querySelector(".pc");if(pc){pc.style.setProperty("--mx",(50+cx*50).toFixed(1)+"%");pc.style.setProperty("--my",(50+cy*50).toFixed(1)+"%");pc.style.setProperty("--hyp",Math.min(1,Math.hypot(cx,cy)).toFixed(3))}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
 d.onclick=e=>{const b=e.target.closest(".rvNav");if(b){if(b.disabled)return;partnerReveal(list,idx+(b.classList.contains("l")?-1:1));return}if(e.target===d||e.target.closest(".prX")){d.remove()}};
 setTimeout(()=>{d.classList.add("flipped");try{sx("gem",.5,1.2)}catch(e){}},380)}

/* ---------- 信 ---------- */
try{LETTERS.unshift({id:"v26",t:"2.6 更新：伙伴图鉴",from:"奶蛙工作室",body:[
 "伙伴图鉴重新做了：像小丑牌的收藏页一样，一页一页翻，每个伙伴都是真正的卡牌样子。",
 "可以按稀有度、流派筛选。卡背是还没解锁的，下面写着怎么解锁；灰色的是解锁了但还没拿到过的。",
 "点任何一张，都会放大展示：翻面、跟着手指（或者手机倾斜）晃动，左右箭头切换上一张下一张。",
 "从这个版本开始，拿到过的伙伴会被记下来，图鉴里会打勾。","<b>难度</b>：第 6 站开始，所有对手（包括首领和无尽模式）的血量 +10%。"]})}catch(e){}

/* ---------- 第 6 站起，所有怪（小怪、精英、首领，包括无尽）血量 +10% ---------- */
{const _t=targetOf;targetOf=function(lvIdx){const v=_t.apply(this,arguments);return lvIdx>=5?Math.round(v*1.1):v}}
