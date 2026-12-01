/* ===================== 奶蛙牌 2.4 =====================
   前期稍微难一点、后期更难；彩卡 / 金卡更好认；背景别太黑；长按牌不再弹出图片 */

/* ---------- 血量：前期 +5%~12%，第 7 站起每关再 +15% ---------- */
const EARLY_UP=[1.12,1.12,1.08,1.05];
{const _tg=targetOf;targetOf=function(lv,b){let t=_tg(lv,b);const loop=G&&G.endless?(G.loop||1):1;
 if(loop<=1){if(lv<EARLY_UP.length)t=t*EARLY_UP[lv];else if(lv>=6)t=t*1.15}return Math.round(t/10)*10}}

/* ---------- 旧存档：深渊龙蛙已经滚太大的，压回上限 ---------- */
{const _l=loadRun;loadRun=function(){const r=_l.apply(this,arguments);try{if(G&&G.pst&&G.pst.v_bdragon2&&G.pst.v_bdragon2.v>2.5)G.pst.v_bdragon2.v=2.5}catch(e){}return r}}

/* ---------- 排行榜：之前超过 1677 万的「最痛一手」被平台拒收，补交一次 ---------- */
try{if(typeof M!=="undefined"&&M&&!M.lbFix24){M.lbFix24=1;M.lbSync={};if(M.lbBest)for(const k in M.lbBest)M.lbBest[k]=Math.min(LB.CAP,M.lbBest[k]);saveMeta()}}catch(e){}

/* ---------- 闪卡 / 金卡 / 彩卡：角上标一个字 ---------- */
{const _ch=cardHTML;cardHTML=function(c){const h=_ch.apply(this,arguments);try{if(c&&c.ed&&EDS[c.ed]&&!(c.hid&&arguments[1]&&arguments[1].inHand)){const t={foil:"闪",gold:"金",poly:"彩"}[c.ed];return h.replace('<i class="cFoil">',`<i class="edMk ${c.ed}">${t}</i><i class="cFoil">`)}}catch(e){}return h}}

/* ---------- 背景：太暗的场景提亮 ---------- */
{const _bi=bgImage;bgImage=function(k){try{const b=document.getElementById("bgimg");if(b)b.dataset.bg=k}catch(e){}return _bi.apply(this,arguments)}}

/* ---------- 长按牌：图片不接收长按（B站 App 会把长按图片当成看大图） ---------- */
document.addEventListener("contextmenu",e=>{if(e.target&&e.target.tagName==="IMG")e.preventDefault()},true);

/* ---------- 奶蛙池更醒目 ----------
   1) 池子里挨着的两只同家奶蛙一起发光（再来一只就消）
   2) 手牌里打出去就能凑成三消的牌，角上亮一个「消」
   3) 消除时：三只放大飞出 + 家族色冲击波 + 池子一抖 */
function poolWould(f){const P=(G.pool||[]).slice();let at=P.length;for(let i=P.length-1;i>=0;i--)if(P[i]===f){at=i+1;break}P.splice(at,0,f);
 for(let i=0;i+3<=P.length;i++){const w=P.slice(i,i+3);const real=w.filter(v=>v!==4);if(!real.length||real.every(v=>v===real[0]))return true}return false}
{const _rp=renderPool;renderPool=function(){const r=_rp.apply(this,arguments);try{const P=G.pool||[],el=$$("#pool .plSlots .tok");
 for(let i=0;i+1<P.length;i++){const a=P[i],b=P[i+1];if(a===b||a===4||b===4){el[i]&&el[i].classList.add("two");el[i+1]&&el[i+1].classList.add("two")}}
 markHand()}catch(e){}return r}}
function markHand(){try{if(!G||!G.hand)return;const memo={};$$("#hand .card[data-id]").forEach(e=>{const c=G.hand.find(x=>String(x.id)===e.dataset.id);e.querySelectorAll(".bstMk").forEach(m=>m.remove());if(!c||c.hid)return;
  const f=famOf(c);if(memo[f]===undefined)memo[f]=poolWould(f);if(memo[f]){const m=document.createElement("i");m.className="bstMk";m.style.setProperty("--fc",FAMS[f].c);m.textContent="消";(e.querySelector(".cWob")||e).appendChild(m)}})}catch(e){}}
{const _rh=renderHand;renderHand=function(){const r=_rh.apply(this,arguments);markHand();return r}}
function poolBoom(f,n){const pl=$("#pool");if(!pl)return;const F=FAMS[f]||FAMS[0];
 const d=document.createElement("div");d.className="plBoom";d.style.setProperty("--fc",F.c);
 d.innerHTML=`<i class="pbRing"></i><i class="pbRing r2"></i>${[0,1,2].map(i=>`<img src="${IMG(F.img)}" style="--j:${i-1}">`).join("")}<b>${n>1?`${n} 连消！`:"三消！"}</b>`;
 pl.appendChild(d);pl.classList.remove("plHit");void pl.offsetWidth;pl.classList.add("plHit");setTimeout(()=>d.remove(),900)}

/* ---------- 伙伴多于 6 个：叠起来排，不再盖住奶蛙池 ---------- */
{const _rpt=renderPartners;renderPartners=function(){const r=_rpt.apply(this,arguments);try{const box=$("#partners");if(!box)return r;const kids=[...box.children].filter(e=>e.classList.contains("pCard")||e.classList.contains("pSlot"));
 const n=kids.length,W=640,cw=100;let step=cw+12;if(n>1&&n*cw+(n-1)*12>W)step=(W-cw)/(n-1);
 kids.forEach((e,i)=>{e.style.marginLeft=i?`${step-cw-12}px`:"";e.style.zIndex=String(i+1)})}catch(e){}return r}}

/* ---------- 2.4 信箱：谢谢大家 + 这次更新了什么 ---------- */
LETTERS.unshift({id:"v24",t:"2.4 更新：谢谢你来玩",from:"奶蛙工作室",body:[
 "谢谢你一直在玩《奶蛙牌》！大家的每一条评论、每一个 bug 反馈我们都认真看了，这一版好多改动就是大家提出来的。",
 "如果你觉得好玩，<b>转发给一起打掼蛋的朋友</b>，就是对我们最大的支持。",
 "<b>这次更新了什么</b>",
 "<span class='lt2'>· <b>压牌改成牌型优先</b>：牌型大的直接压牌型小的，对子能压单张，三张能压对子；同牌型再比点数，炸弹照样压一切。</span>",
 "<span class='lt2'>· <b>奶蛙池</b>：消除不再给出牌和弃牌，奶猫消除改成筹码 +40，奶鸡消除改成倍率 +3。池里快凑齐的两只会发光，手牌里打出去就能三消的牌会亮「消」，消除时动静和声音都更大了。</span>",
 "<span class='lt2'>· <b>闪卡、金卡、彩卡</b>：牌上有字了，彩卡一圈彩虹边，金卡一圈金边。彩卡改成 ×1.2，卡包里也少出一点。</span>",
 "<span class='lt2'>· <b>伙伴最多带 8 个</b>（负色也算）。多了会叠着排，不会再挡住奶蛙池。</span>",
 "<span class='lt2'>· <b>太强的伙伴削了一点</b>：偷吃奶鸡、乌鸡、招财猫、盾斗士、深渊龙蛙、残破的初号机。负色也更难刷到了。</span>",
 "<span class='lt2'>· <b>难度</b>：前几站稍微难一点，第 7 站以后更难，对手出的牌也更凶。</span>",
 "<span class='lt2'>· <b>修了几个问题</b>：排行榜「最痛一手」只记早期成绩；迷雾森林背景太黑；长按扑克牌会弹出图片。</span>",
 "<span class='lt2'>· 在 B站 里玩，关注一下我们就能开局。</span>",
 "有什么想法继续告诉我们，下一版见！",
 "B站关注我们：<b>乔乔 奶蛙工作室</b>　<b>龙井茉莉 奶蛙工作室</b>"]});
