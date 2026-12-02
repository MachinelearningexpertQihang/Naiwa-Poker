/* ===================== 奶蛙牌 2.6 · 6 个新流派的伙伴 =====================
   对子 / 三张（补最薄的两个）、留牌、节奏、复制、进贡（掼蛋特色） */
try{const at=TAG_ORDER.indexOf("三张")+1;TAG_ORDER.splice(at,0,"留牌","节奏","复制","进贡")}catch(e){}
const pairsIn=cs=>{const m={};cs.forEach(c=>{if(c.s<4)m[c.r]=(m[c.r]||0)+1});return Object.values(m).filter(n=>n===2).length};
const COPYX=new Set(["pr_mirror","pr_reflect","pr_photo","pr_echo"]);
const pState=(st,id)=>{st.cp=st.cp||{};return st.cp[id]=st.cp[id]||{}};
// 用「借来的」状态调一个伙伴的效果（复制流用）
function pBorrow(id,hook,x,args,st){const P=PARTNERS[id];if(!P||!P[hook]||COPYX.has(id))return;const sv=x.self;x.self=st;let t;try{t=P[hook](x,...args)}catch(e){}x.self=sv;return t}
const pTxt=(n,t)=>t?`${n}：${t}`:undefined;
const bigCard=(cs,lv)=>cs.slice().sort((a,b)=>(b.r>=16?100+b.r:power(b.r,lv))-(a.r>=16?100+a.r:power(a.r,lv)))[0];

Object.assign(PARTNERS,{
 /* ---- 对子 ---- */
 pr_bros:{t:"对子",n:"奶狗兄弟",img:"dgt",r:"C",p:4,d:"打出的牌里每有 1 个对子（两对、三连对也算），倍率 +3",hand:x=>{const n=pairsIn(x.cards);if(n){x.mult+=3*n;return`+${3*n} 倍率`}}},
 pr_tubeck:{t:"对子",n:"连对奶鸡",img:"ckp",r:"R",p:6,d:"打出三连对时，筹码 ×2",hand:x=>{if(x.type==="tube"){x.chips*=2;return"×2 筹码"}}},
 pr_pairx:{t:"对子",n:"对对碰",img:"dgx",r:"R",p:6,d:"打出对子时，倍率 ×2",hand:x=>{if(x.type==="pair"){x.mult*=2;return"×2 倍率"}}},
 pr_twins:{t:"对子",n:"双胞胎奶猫",img:"ctp",r:"E",p:7,d:"打出两对时，每张牌计分时倍率 +4",card:x=>{if(x.type==="twopair"){x.mult+=4;return"+4 倍率"}}},
 pr_pairgold:{t:"对子",n:"成双成对",img:"ckq",r:"C",p:4,d:"过关时，手里每有 1 个对子，+1 金币",end:G=>pairsIn(G.hand||[])},
 /* ---- 三张 / 三带二 / 钢板（飞机） ---- */
 pr_fh:{t:"三张",n:"三带二大叔",img:"hp",r:"C",p:4,d:"打出三带二时，筹码 +80",hand:x=>{if(x.type==="fullhouse"){x.chips+=80;return"+80 筹码"}}},
 pr_plane:{t:"三张",n:"纸飞机奶蛙",img:"fjsk",r:"R",p:7,d:"打出钢板（飞机）时，倍率 ×2.5",hand:x=>{if(x.type==="plate"){x.mult*=2.5;return"×2.5 倍率"}}},
 pr_trip:{t:"三张",n:"三胞胎",img:"cks",r:"R",p:6,d:"三张、三带二、钢板里，凑成三张的牌计分时各 +15 筹码",card:(x,c)=>{if(["triple","fullhouse","plate"].includes(x.type)&&x.cards.filter(y=>y.r===c.r&&y.s<4).length>=3&&c.s<4){x.chips+=15;return"+15 筹码"}}},
 pr_stack:{t:"三张",n:"叠罗汉奶马",img:"hrs",r:"R",p:6,d:"每打出一次三张、三带二或钢板，永久倍率 +2（现在 +{v}）",hand:x=>{const s=x.self;s.v=s.v||0;if(["triple","fullhouse","plate"].includes(x.type))s.v+=2;if(s.v){x.mult+=s.v;return`+${s.v} 倍率`}}},
 pr_tripgold:{t:"三张",n:"三元奶鼠",img:"ms",r:"C",p:4,d:"打出三张或三带二时，+2 金币",hand:(x,G)=>{if(x.type==="triple"||x.type==="fullhouse"){G.gold+=2;try{renderSide2()}catch(e){}return"+2 金币"}}},
 /* ---- 留牌：不出的牌也有用 ---- */
 pr_lvhold:{t:"留牌",n:"守财奶蛙",img:"i4",r:"R",p:6,d:"手里每留着 1 张级牌，倍率 ×1.2",held:(x,c)=>{if(c.r===x.lv&&c.s<4){x.mult*=1.2;return"×1.2 倍率"}}},
 pr_box:{t:"留牌",n:"压箱底",img:"ctu",r:"E",p:7,d:"每打完一手，手里留着的每张牌让它 +1 筹码，永久累积（现在 +{v}）",hand:(x,G)=>{const s=x.self;s.v=s.v||0;const t=s.v?(x.chips+=s.v,`+${s.v} 筹码`):undefined;s.v+=(G.hand||[]).length;return t}},
 pr_throne:{t:"留牌",n:"王座奶猫",img:"ctw",r:"R",p:6,d:"手里每留着 1 张王，倍率 +10",held:(x,c)=>{if(c.s===4){x.mult+=10;return"+10 倍率"}}},
 pr_collect:{t:"留牌",n:"收藏家",img:"ega",r:"C",p:4,d:"手里每留着 1 张 A 或 K，筹码 +15",held:(x,c)=>{if((c.r===14||c.r===13)&&c.s<4){x.chips+=15;return"+15 筹码"}}},
 pr_patience:{t:"留牌",n:"耐心奶蛇",img:"snl",r:"C",p:5,d:"出牌后手里每剩 2 张牌，倍率 +1",hand:(x,G)=>{const n=Math.floor((G.hand||[]).length/2);if(n){x.mult+=n;return`+${n} 倍率`}}},
 /* ---- 节奏：第几手有讲究 ---- */
 pr_firsthr:{t:"节奏",n:"先手奶马",img:"hrt",r:"R",p:6,d:"每一关第一手，筹码 +100",hand:x=>{if(x.first){x.chips+=100;return"+100 筹码"}}},
 pr_lastfrog:{t:"节奏",n:"绝地奶蛙",img:"hn",r:"E",p:8,d:"每一关最后一手，倍率 ×3",hand:x=>{if(x.last){x.mult*=3;return"×3 倍率"}}},
 pr_bigplay:{t:"节奏",n:"一手清",img:"bnl",r:"C",p:5,d:"一手打出 8 张或更多，筹码 +80",hand:x=>{if(x.cards.length>=8){x.chips+=80;return"+80 筹码"}}},
 pr_streakck:{t:"节奏",n:"连胜奶鸡",img:"ckx",r:"R",p:6,d:"连续压住上家，每连 1 次倍率 +4",hand:x=>{if(x.streak>0){x.mult+=4*x.streak;return`+${4*x.streak} 倍率`}}},
 pr_mid:{t:"节奏",n:"半场奶鼠",img:"msa",r:"C",p:4,d:"每一关第 2、第 3 手，倍率 +8",start:(G,st)=>{st.n=0},hand:x=>{const s=x.self;s.n=(s.n||0)+1;if(s.n===2||s.n===3){x.mult+=8;return"+8 倍率"}}},
 /* ---- 复制：借别的伙伴的效果 ---- */
 pr_mirror:{t:"复制",n:"镜子奶蛙",img:"xsp",r:"E",p:8,d:"复制右边那个伙伴的效果",
  hand:(x,G)=>{const i=G.partners.indexOf("pr_mirror"),id=G.partners[i+1];return id?pTxt("镜子",pBorrow(id,"hand",x,[G],pState(x.self,id))):undefined},
  card:(x,c,G)=>{const i=G.partners.indexOf("pr_mirror"),id=G.partners[i+1];return id?pTxt("镜子",pBorrow(id,"card",x,[c,G],pState(x.self,id))):undefined},
  held:(x,c,G)=>{const i=G.partners.indexOf("pr_mirror"),id=G.partners[i+1];return id?pTxt("镜子",pBorrow(id,"held",x,[c,G],pState(x.self,id))):undefined}},
 pr_reflect:{t:"复制",n:"水中倒影",img:"c6",r:"R",p:6,d:"压住上家时，复制左边那个伙伴的效果",
  hand:(x,G)=>{if(!x.beat)return;const i=G.partners.indexOf("pr_reflect"),id=G.partners[i-1];return id?pTxt("倒影",pBorrow(id,"hand",x,[G],pState(x.self,id))):undefined},
  card:(x,c,G)=>{if(!x.beat)return;const i=G.partners.indexOf("pr_reflect"),id=G.partners[i-1];return id?pTxt("倒影",pBorrow(id,"card",x,[c,G],pState(x.self,id))):undefined}},
 pr_photo:{t:"复制",n:"照相奶蛙",img:"ml",r:"E",p:8,d:"每一关开始，随机复制一个你的伙伴，这一关一直有效",
  start:(G,st)=>{const ok=G.partners.filter(id=>!COPYX.has(id)&&(PARTNERS[id].hand||PARTNERS[id].card||PARTNERS[id].held));st.id=ok.length?pick(ok):null;if(st.id)toast(`照相奶蛙这一关复制了「${PARTNERS[st.id].n}」`)},
  hand:(x,G)=>{const id=x.self.id;return id?pTxt("照片",pBorrow(id,"hand",x,[G],pState(x.self,id))):undefined},
  card:(x,c,G)=>{const id=x.self.id;return id?pTxt("照片",pBorrow(id,"card",x,[c,G],pState(x.self,id))):undefined},
  held:(x,c,G)=>{const id=x.self.id;return id?pTxt("照片",pBorrow(id,"held",x,[c,G],pState(x.self,id))):undefined}},
 pr_echo:{t:"复制",n:"回声奶蛙",img:"hs",r:"L",p:10,d:"每一手，第一个生效的伙伴整手效果再来一次",
  hand:(x,G)=>{for(const id of G.partners){if(COPYX.has(id)||!PARTNERS[id].hand)continue;const tmp=JSON.parse(JSON.stringify(G.pst[id]||{}));const t=pBorrow(id,"hand",x,[G],tmp);if(t)return`回声：${PARTNERS[id].n} ${t}`}}},
 /* ---- 进贡（掼蛋特色） ---- */
 pr_tribute:{t:"进贡",n:"进贡奶鼠",img:"msl",r:"R",p:6,d:"每一关开始，把手里最大的一张牌进贡出去（这一关用不了），这一关倍率 +10。手里有两张大王时可以抗贡（要有抗贡奶蛙）",
  start:(G,st)=>{st.paid=0;G.tribId=null;const kings=(G.hand||[]).filter(c=>c.r===17).length;if(kings>=2&&G.partners.includes("pr_kang")){toast("两张大王在手：抗贡！");return}
   const c=bigCard(G.hand||[],typeof lvNow==="function"?lvNow():2);if(!c)return;G.hand=G.hand.filter(y=>y!==c);G.tribId=c.id;st.paid=1;try{drawTo()}catch(e){}toast(`进贡：把「${cardName?cardName(c):"最大的牌"}」交给了对手，这一关倍率 +10`)},
  hand:x=>{if(x.self.paid){x.mult+=10;return"进贡 +10 倍率"}}},
 pr_kang:{t:"进贡",n:"抗贡奶蛙",img:"i3",r:"E",p:8,d:"每一关开始，手里要是同时有两张大王，这一关不用进贡，并且筹码 ×2",
  start:(G,st)=>{st.on=(G.hand||[]).filter(c=>c.r===17).length>=2?1:0},hand:x=>{if(x.self.on){x.chips*=2;return"抗贡 ×2 筹码"}}},
 pr_return:{t:"进贡",n:"还贡奶鸡",img:"ckn",r:"R",p:6,d:"过关时，进贡出去的那张牌还给你，并且变成金卡",end:G=>{const c=G.tribId&&G.deck.find(y=>y.id===G.tribId);if(c&&!c.ed){c.ed="gold";toast("还贡：进贡的那张牌变成了金卡")}return 0}},
 pr_tax:{t:"进贡",n:"贡品商人",img:"egar",r:"C",p:4,d:"这一关进贡过的话，过关时 +5 金币",end:G=>G.tribId?5:0},
});
try{if(typeof cardName!=="function")window.cardName=c=>c.r===17?"大王":c.r===16?"小王":(["","","2","3","4","5","6","7","8","9","10","J","Q","K","A"][c.r]||c.r)}catch(e){}

/* 信箱：2.6 新流派 */
try{const L=LETTERS.find(l=>l.id==="v26");if(L)L.body.splice(L.body.length-1,0,
 "<b>6 个新流派，28 个新伙伴</b>：",
 "· <b>对子</b>：奶狗兄弟、连对奶鸡、对对碰、双胞胎奶猫、成双成对",
 "· <b>三张</b>：三带二大叔、纸飞机奶蛙（钢板 ×2.5）、三胞胎、叠罗汉奶马、三元奶鼠",
 "· <b>留牌</b>：不出的牌也有用——守财奶蛙、压箱底、王座奶猫、收藏家、耐心奶蛇",
 "· <b>节奏</b>：第几手有讲究——先手奶马、绝地奶蛙（最后一手 ×3）、一手清、连胜奶鸡、半场奶鼠",
 "· <b>复制</b>：镜子奶蛙（复制右边的伙伴）、水中倒影、照相奶蛙、回声奶蛙（传说）",
 "· <b>进贡</b>：掼蛋的进贡、抗贡搬进来了——进贡奶鼠、抗贡奶蛙、还贡奶鸡、贡品商人")}catch(e){}
