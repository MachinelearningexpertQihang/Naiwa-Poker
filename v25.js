/* ===================== 奶蛙牌 2.5：5 个新伙伴 =====================
   配合 2.4 的「牌型优先」压牌，和不再给出牌 / 弃牌的奶蛙池 */
const HIDX=t=>HAND_ORDER.indexOf(t);
// 拆台：找一手比现在的「下一手」低一档以上的牌
function demoteNext(){if(!G.nextUp)return false;const cur=HIDX(G.nextUp.j.type);for(let k=0;k<60;k++){const u=genUpper();if(u&&HIDX(u.j.type)<cur){G.nextUp=u;return true}}return false}
function poolAll4(){const P=G.pool||[];const have=new Set(P.filter(v=>v!==4));const wild=P.filter(v=>v===4).length;return 4-have.size<=wild}
Object.assign(PARTNERS,{
 p5_rank:{t:"压牌",n:"越级挑战者",img:"p5_rank",r:"R",p:6,d:"用比对手大两档以上的牌型压住（比如三张压单张），倍率 +8",
  hand:(x,G)=>{if(!x.beat||!G.upper||!G.upper.j)return;if(HIDX(x.type)-HIDX(G.upper.j.type)>=2){x.mult+=8;return"越级 +8 倍率"}}},
 p5_imp:{t:"压牌",n:"拆台专家",img:"p5_imp",r:"R",p:6,d:"压住对手时，对手下一手降一档（比如对子变单张）",
  hand:(x,G)=>{if(x.beat&&demoteNext())return"拆台！对手下一手降档"}},
 p5_cmd:{t:"奶蛙池",n:"奶蛙指挥家",img:"p5_cmd",r:"R",p:7,d:"奶蛙池里四个家族都在时，这一手倍率 ×1.5",
  hand:(x,G)=>{if(poolAll4()){x.mult*=1.5;return"四家齐 ×1.5"}}},
 p5_pool:{t:"奶蛙池",n:"清池工",img:"p5_pool",r:"C",p:4,d:"一手里消除 2 次以上，筹码 +80",
  hand:x=>{if(x.bursts>=2){x.chips+=80;return"+80 筹码"}}},
 p5_step:{t:"成长",n:"小步快跑",img:"p5_step",r:"C",p:5,d:"每关第一次压住对手，自己永久倍率 +1，最多 +20（现在 +{v}）",
  start:(G,st)=>{st.got=0},
  hand:(x,G)=>{const P=x.self;if(x.beat&&!P.got){P.got=1;P.v=Math.min(20,(P.v||0)+1)}if(P.v){x.mult+=P.v;return`+${P.v} 倍率`}}}});

/* ---------- 信箱：2.5 ---------- */
LETTERS.unshift({id:"v25",t:"2.5 更新：5 个新伙伴",from:"奶蛙工作室",body:[
 "2.4 改成了「牌型大的压牌型小的」，这次配着它来了 5 个新伙伴：",
 "<span class='lt2'>· <b>越级挑战者</b>：用比对手大两档以上的牌型压住（比如三张压单张），倍率 +8。</span>",
 "<span class='lt2'>· <b>拆台专家</b>：压住对手时，对手下一手降一档。</span>",
 "<span class='lt2'>· <b>奶蛙指挥家</b>：奶蛙池里四个家族都在时，这一手倍率 ×1.5。</span>",
 "<span class='lt2'>· <b>清池工</b>：一手里消除 2 次以上，筹码 +80。</span>",
 "<span class='lt2'>· <b>小步快跑</b>：每关第一次压住对手，自己永久倍率 +1，最多 +20。</span>",
 "觉得好玩就转发给朋友吧，谢谢你！"]});

/* ---------- 排行榜：大分按「万」记以后，把最好成绩重新交一次 ---------- */
try{if(typeof M!=="undefined"&&M&&!M.lbFix25){M.lbFix25=1;M.lbSync={};saveMeta()}}catch(e){}
