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
