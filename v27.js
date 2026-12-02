/* ===================== 奶蛙牌 2.7 · 开局牌组 + 首领连战 ===================== */

/* ---------- 1. 开局牌组（像小丑牌的不同牌组）：用一副牌通关，解锁下一副 ---------- */
const DK_SN=["黑桃","红桃","梅花","方块"],DK_SC=["♠","♥","♣","♦"],DK_SF=["奶蛙","奶猫","奶鸡","奶马"];
const DECKS=[
 {k:"std",n:"标准牌组",c:"#c8281e",d:"两副牌 108 张，原汁原味的掼蛋",cost:""},
 {k:"single",n:"单副牌组",c:"#2f8cff",d:"只有一副牌 54 张：牌少，同花、同花顺好凑很多",cost:"最多只能凑四炸"},
 {k:"suit",n:"花色牌组",c:"#d84a8a",d:"开局选一种花色，这种花色的牌多一倍；和这个花色有关的伙伴在商店里更容易出现",cost:"另外三种花色变少",pick:"suit"},
 {k:"rb",n:"红黑牌组",c:"#5a3a8a",d:"开局选红色或黑色，牌组里只剩这个颜色的牌（大小王保留）",cost:"只剩两种花色",pick:"color"},
 {k:"pal",n:"伙伴牌组",c:"#2ea866",d:"开局送 2 个随机普通伙伴",cost:"每关出牌次数 −1"},
 {k:"rich",n:"富翁牌组",c:"#e8a417",d:"开局多 10 金币，利息上限 +5",cost:"商店所有东西贵 1 金币"},
 {k:"pool",n:"奶蛙池牌组",c:"#3fb8c8",d:"奶蛙池凑 2 只同家族就能消除（原来要 3 只）",cost:"伙伴位 −1"},
 {k:"king",n:"四王牌组",c:"#1d1a2e",d:"4 张大王、4 张小王，天王炸好凑",cost:"开局 0 金币"},
 {k:"lean",n:"精简牌组",c:"#8a8a8a",d:"去掉所有 3～6，牌更少、更大、更好凑",cost:"每关弃牌次数 −1"}];
M.deckWin=M.deckWin||{};
const deckOpen=i=>i===0||!!M.deckWin[DECKS[i-1].k];
let DK={i:Math.max(0,DECKS.findIndex(d=>d.k===(lsGet("lastDeck")||"std"))),suit:1,color:"red"};
if(!deckOpen(DK.i))DK.i=0;
function deckBack(D,big){return`<div class="dkBack ${big?"big":""}" style="--dc:${D.c}"><i></i><b>${D.n.replace("牌组","")}</b></div>`}
function deckPanel(){const D=DECKS[DK.i],ok=deckOpen(DK.i);
 return`<div class="dkPanel"><button class="btn dark sm" id="dkL" ${DK.i<=0?"disabled":""}>◀</button>${deckBack(D,1)}<div class="dkTxt"><small>牌组 ${DK.i+1} / ${DECKS.length}</small><b>${ok?D.n:"？？？"}</b>
  <p>${ok?D.d:`用「${DECKS[DK.i-1].n}」通关一次解锁`}</p>${ok&&D.cost?`<p class="dkCost">代价：${D.cost}</p>`:""}
  ${ok&&D.pick==="suit"?`<div class="dkPick">${DK_SC.map((c,i)=>`<button class="${DK.suit===i?"on":""} ${i===1||i===3?"red":""}" data-s="${i}">${c} ${DK_SN[i]}</button>`).join("")}</div>`:""}
  ${ok&&D.pick==="color"?`<div class="dkPick"><button class="red ${DK.color==="red"?"on":""}" data-c="red">♥♦ 红色</button><button class="${DK.color==="black"?"on":""}" data-c="black">♠♣ 黑色</button></div>`:""}
  ${M.deckWin[D.k]?`<em class="dkWon">用它通关过</em>`:""}</div><button class="btn dark sm" id="dkR" ${DK.i>=DECKS.length-1?"disabled":""}>▶</button></div>`}
function deckBind(){const re=()=>{const p=$(".dkPanel");if(p){p.outerHTML=deckPanel();deckBind()}};
 const l=$("#dkL"),r=$("#dkR");if(l)l.onclick=()=>{DK.i=Math.max(0,DK.i-1);SFX.click();re()};if(r)r.onclick=()=>{DK.i=Math.min(DECKS.length-1,DK.i+1);SFX.click();re()};
 $$(".dkPick [data-s]").forEach(b=>b.onclick=()=>{DK.suit=+b.dataset.s;SFX.click();re()});$$(".dkPick [data-c]").forEach(b=>b.onclick=()=>{DK.color=b.dataset.c;SFX.click();re()})}
// 选主角的界面每次重画都把牌组面板塞回去
(function(){const mo=new MutationObserver(()=>{const box=$(".hsBox");if(box&&!box.querySelector(".dkPanel")){const at=box.querySelector(".hsDiff");if(at){at.insertAdjacentHTML("beforebegin",deckPanel());deckBind();
  const h=box.querySelector("h2");if(h&&RUSH.on)h.innerHTML="首领连战 · 选主角和牌组";
  const bk=$("#hsBack");if(bk){const fb=bk.onclick;bk.onclick=()=>{RUSH.on=false;fb&&fb()}}
  const go=$("#hsGo");if(go){const f=go.onclick;go.onclick=()=>{if(!deckOpen(DK.i)){SFX.bad();toast("这副牌组还没解锁");return}lsSet("lastDeck",DECKS[DK.i].k);f&&f()}}}}});
 const st=()=>{const o=$("#ov");if(o)mo.observe(o,{childList:true,subtree:true});else setTimeout(st,300)};st()})();
function buildDeck(k,base){const d=base.slice();let id=Math.max(0,...d.map(c=>c.id))+1;const C=(r,s)=>({id:id++,s,r,ed:null,seal:null});
 if(k==="single"){const seen={};return d.filter(c=>{const key=c.s+"_"+c.r;if(seen[key])return false;seen[key]=1;return true})}
 if(k==="suit"){const S=DK.suit;const out=d.filter(c=>c.s===4);for(let r=2;r<=14;r++)for(let q=0;q<4;q++)out.push(C(r,S));
  const others=shuffleArr(d.filter(c=>c.s<4&&c.s!==S));return out.concat(others.slice(0,52))}
 if(k==="rb"){const keep=DK.color==="red"?[1,3]:[0,2];return d.filter(c=>c.s===4||keep.includes(c.s))}
 if(k==="king"){d.push(C(16,4),C(16,4),C(17,4),C(17,4));return d}
 if(k==="lean")return d.filter(c=>!(c.s<4&&c.r>=3&&c.r<=6));
 return d}
function applyDeck(){const D=DECKS[DK.i]||DECKS[0];G.deckK=D.k;G.deckSuit=D.k==="suit"?DK.suit:null;G.deckColor=D.k==="rb"?DK.color:null;
 G.deck=buildDeck(D.k,G.deck);
 if(D.k==="pal"){const pool=Object.keys(PARTNERS).filter(k=>PARTNERS[k].r==="C"&&isUnlocked(k)&&!G.partners.includes(k));for(let i=0;i<2&&pool.length;i++)G.partners.push(pool.splice(ri(pool.length),1)[0]);G.handsMax=Math.max(2,G.handsMax-1)}
 if(D.k==="rich")G.gold+=10;
 if(D.k==="pool")G.pmax=Math.max(1,(G.pmax||5)-1);
 if(D.k==="king")G.gold=0;
 if(D.k==="lean")G.discMax=Math.max(0,G.discMax-1)}
// 富翁：商店贵 1
{const _p=ptP;ptP=id=>_p(id)+(G&&G.deckK==="rich"?1:0);const _k=packP;packP=it=>_k(it)+(G&&G.deckK==="rich"?1:0)}
// 奶蛙池牌组：凑 2 只就消除
{const _pa=poolAdd;poolAdd=function(f){if(!G||G.deckK!=="pool")return _pa.apply(this,arguments);
 const P=G.pool;let at=P.length;for(let i=P.length-1;i>=0;i--)if(P[i]===f){at=i+1;break}P.splice(at,0,f);const out=[];
 for(let g=0;g<6;g++){let hit=-1,fam=-1;for(let i=0;i+2<=P.length;i++){const w=P.slice(i,i+2);const real=w.filter(v=>v!==4);if(!real.length||real.every(v=>v===real[0])){hit=i;fam=real.length?real[0]:4;break}}if(hit<0)break;P.splice(hit,2);out.push(fam)}
 while(P.length>7)P.shift();return out}}
// 花色牌组：商店里和这个花色有关的伙伴更容易出
{const _r=ptRoll;ptRoll=function(pool,b){if(G&&G.deckK==="suit"&&G.deckSuit!=null&&Math.random()<.45){const s=G.deckSuit;const fit=pool.filter(k=>{const d=PARTNERS[k].d;return d.includes(DK_SC[s])||d.includes(DK_SN[s])||d.includes(DK_SF[s])});if(fit.length)return _r.call(this,fit,b)}return _r.apply(this,arguments)}}
// 通关：记下这副牌组赢过 → 解锁下一副
{const _w=runWin;runWin=function(){try{if(G&&G.deckK&&!G.rush&&!M.deckWin[G.deckK]){M.deckWin[G.deckK]=1;saveMeta();const i=DECKS.findIndex(d=>d.k===G.deckK);if(DECKS[i+1])setTimeout(()=>toast(`解锁新牌组：<b>${DECKS[i+1].n}</b>`),1800)}}catch(e){}return _w.apply(this,arguments)}}

/* ---------- 2. 首领连战 ---------- */
const RUSH={on:false};
const rushOpen=()=>(M.best||0)>=5;
{const _n=newRun;newRun=function(h,d){const r=_n.apply(this,arguments);try{if(G&&h!==undefined){applyDeck();
  if(RUSH.on){RUSH.on=false;G.rush=1;G.rushN=0;G.rushBest0=M.best||0;G.rushDmg=0;G.gold=Math.max(G.gold,G.deckK==="king"?0:10)+(G.deckK==="rich"?10:0);
   const pool=Object.keys(PARTNERS).filter(k=>PARTNERS[k].r==="C"&&isUnlocked(k)&&!G.partners.includes(k));if(pool.length&&G.partners.length<(G.pmax||5))G.partners.push(pick(pool));
   G.rushSeq=STATION_BOSS.slice();G.blind=2;G.lvIdx=0;G.target=targetOf(0,2);G.boss=bossOf(0)}
  try{renderSide();renderPartners()}catch(e){}if(typeof blindSelect==="function"&&$("#blinds"))blindSelect()}}catch(e){console.warn(e)}return r}}
// 第 N 个首领：前 13 个按主线顺序；之后每轮随机顺序，血量每轮 +40%
{const _b=bossOf;bossOf=function(lvIdx){if(G&&G.rush)return G.rushSeq[G.rushN%G.rushSeq.length];return _b.apply(this,arguments)}}
{const _t=targetOf;targetOf=function(lvIdx,b){if(G&&G.rush){const n=G.rushN,lap=Math.floor(n/13);return Math.round(_t.call(this,Math.min(n,12),2)*Math.pow(1.4,lap))}return _t.apply(this,arguments)}}
{const _bw=blindWin;blindWin=function(){if(G&&G.rush)G.rushWon=1;return _bw.apply(this,arguments)}}
// 过关后：原本去商店（或者走完 13 站算通关）的地方，换成「下一个首领」
function rushNext(){G.rushWon=0;G.gold+=3;G.rushN++;if(G.rushN%13===0)G.rushSeq=shuffleArr(STATION_BOSS.slice());G.lvIdx=Math.min(G.rushN,12);G.blind=2;G.target=targetOf(G.lvIdx,2);G.boss=bossOf(G.lvIdx);G.reroll=5}
{const _so=shopOpen;shopOpen=function(){if(G&&G.rush&&G.rushWon)rushNext();return _so.apply(this,arguments)}}
{const _rw=runWin;runWin=function(){if(G&&G.rush){if(G.rushWon)rushNext();G.won=0;return shopOpen()}return _rw.apply(this,arguments)}}
// 首领连战不算进主线进度
{const _s=saveMeta;saveMeta=function(){if(G&&G.rush&&(M.best||0)>G.rushBest0)M.best=G.rushBest0;return _s.apply(this,arguments)}}
// 排行榜 3 号：首领连战打倒几个首领
try{LB.BOARDS[3]={n:"首领连战",d:"首领连战里一口气打倒了几个首领",u:"个首领"};
 const _e=LB.onRunEnd;LB.onRunEnd=function(){if(G&&G.rush){try{const n=G.rushN||0;if(this.submit(3,n))setTimeout(()=>{toast(`<b>新纪录！</b>首领连战 ${n} 个`);SFX.shine()},1200)}catch(e){}return}return _e.apply(this,arguments)}}catch(e){}
// 结算页：写清楚打倒了几个
{const _g=gameOver;gameOver=function(){const r=_g.apply(this,arguments);try{if(G&&G.rush){const h=$(".endBox h2");if(h)h.insertAdjacentHTML("afterend",`<p class="rushEnd">首领连战：打倒了 <b>${G.rushN}</b> 个首领${G.rushN>=13?`（第 ${Math.floor(G.rushN/13)+1} 轮）`:""}</p>`)}}catch(e){}return r}}
// 主页按钮
{const _t=titleScreen;titleScreen=function(){RUSH.on=false;_t();try{const b=document.createElement("button");const ok=rushOpen();b.className="btn tRush"+(ok?"":" lock");b.innerHTML=`首领连战<small>${ok?"只打首领":"主线到第 6 站解锁"}</small>`;
 b.onclick=()=>{au();if(!ok){SFX.bad();toast("主线打到第 6 站解锁首领连战");return}SFX.click();RUSH.on=true;heroSelect()};$("#title").appendChild(b)}catch(e){}}}
// 关卡选择页：首领连战显示第几个
{const _bs=blindSelect;blindSelect=function(){const r=_bs.apply(this,arguments);try{if(G&&G.rush){const h=$(".bsLoc");if(h)h.textContent=`首领连战 · 第 ${G.rushN+1} 个首领${G.rushN>=13?`（第 ${Math.floor(G.rushN/13)+1} 轮，血量 ×${Math.pow(1.4,Math.floor(G.rushN/13)).toFixed(2)}）`:""}`;$$(".bsCard").forEach((c,i)=>{if(i<2)c.style.display="none"})}}catch(e){}return r}}

/* ---------- 信 ---------- */
try{LETTERS.unshift({id:"v27",t:"2.7 更新：开局牌组 + 首领连战",from:"奶蛙工作室",body:[
 "<b>开局牌组</b>：选主角的时候多了一排牌组，一共 9 副。第一次只有标准牌组，用一副牌通关一次，就解锁下一副。",
 "单副牌组（牌少、同花好凑）、花色牌组（选一种花色多一倍）、红黑牌组（只剩一种颜色）、伙伴牌组、富翁牌组、奶蛙池牌组（凑 2 只就消除）、四王牌组、精简牌组。每副都有好处也有代价。",
 "<b>首领连战</b>：主线打到第 6 站解锁。只打首领，一个接一个，中间只有商店。13 个打完以后进入无尽，每一轮随机顺序、血量 +40%，看你能打倒几个。有单独的排行榜。"]})}catch(e){}

/* ===================== 2.7.1 · 信：第四部《数字门 · 奶蛙军团》已发布 ===================== */
try{LETTERS.unshift({id:"gates1202",t:"奶蛙工作室的第四部作品《数字门 · 奶蛙军团》已发布！",from:"奶蛙工作室 · 龙井茉莉 & 乔乔",body:[
 "牌桌上的各位，好久不见！奶蛙工作室的第四部作品<b>《数字门 · 奶蛙军团》</b>已经发布啦！",
 "你是不是也被那种「穿过数字门、队伍越滚越大」的广告骗过？点进去发现根本不是那么回事。这次我们自己把它做出来了——真的能玩的那种。",
 "选门、带着奶蛙军团一路壮大、撞飞小怪和首领，一千只奶蛙还会合体成一只超大的奶蛙。",
 "纯粹的 28 个关卡，每关的地形和天气都不一样；通过第二关后开放无尽模式，可以冲排行榜。",
 "在 B站 搜「数字门 奶蛙军团」就能玩到。"]})}catch(e){}
