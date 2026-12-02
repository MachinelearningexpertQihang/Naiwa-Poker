/* ===================== 奶蛙牌 2.7.2 · 排行榜修复 =====================
   问题：每日挑战（1.1 起）和首领连战（2.7）都用了 3 号榜；每日挑战的分数「第几天 × 10 万」从 6 月中旬起
   超过 B站 单个分数上限 16,777,215，被截成 16,777,215，混进了首领连战榜，每日排行也读不出来。
   修复：首领连战 → 4 号榜；每日挑战 → 5 号榜（日期改成 150 天一轮，分数不会再溢出）；3 号榜不再使用。
   首领连战每打倒一个首领就立刻上榜，中途退出也有成绩。 */
try{VER="2.7.2"}catch(e){}
/* 旧纪录搬家：以前 3 号榜里只有首领连战用 submit 记过最好成绩 → 搬到 4 号，下次连上 B站 自动补传 */
try{M.lbBest=M.lbBest||{};M.lbPend=M.lbPend||{};M.lbSync=M.lbSync||{};
 if(!M.lb272){M.lb272=1;const old=M.lbBest[3]||0;if(old>(M.lbBest[4]||0))M.lbBest[4]=old;delete M.lbBest[3];delete M.lbPend[3];delete M.lbSync[3];if(M.lbBest[4])M.lbSync[4]=0;saveMeta()}}catch(e){}
try{delete LB.BOARDS[3];LB.BOARDS[4]={n:"首领连战",d:"首领连战里一口气打倒了几个首领",u:"个首领"}}catch(e){}
{const _sub=LB.submit;LB.submit=function(b,s){return _sub.call(this,b===3?4:b,s)}}       /* 首领连战 */
{const _send=LB.send;LB.send=function(b,s){return _send.call(this,b===3?5:b,s)}}       /* 每日挑战（dailyEnd 直接 send 3） */
{const _get=LB.get;LB.get=function(b,p){return _get.call(this,b===3?5:b,p)}}
/* 每日挑战：日期 150 天一轮，关数最多记 99，最大 14,999,999，不会溢出；读本周榜按「今天」筛 */
{const _dd=dailyDay;dailyDay=function(d){return ((_dd.call(this,d)%150)+150)%150}}
dailyScore=function(){const far=Math.min(99,LB.far()),best=Math.min(999,Math.floor(((G.stats&&G.stats.best)||0)/1000));return dailyDay()*100000+far*1000+best};
/* 首领连战：每打倒一个首领立刻上榜 */
{const _rn=rushNext;rushNext=function(){const r=_rn.apply(this,arguments);try{if(G&&G.rush&&G.rushN>0)LB.submit(4,G.rushN)}catch(e){}return r}}
try{LETTERS.unshift({id:"v272",t:"2.7.2：排行榜修好了",from:"奶蛙工作室",body:[
 "<b>首领连战榜</b>上出现了 16,777,215 个首领这种不可能的成绩——那其实是每日挑战的分数跑错了榜。对不起！",
 "首领连战换到了一张全新的排行榜，以前打出的最好成绩会自动搬过去。",
 "现在<b>每打倒一个首领，成绩就立刻上榜</b>，中途退出也不会丢。",
 "每日挑战的今日排行也修好了，又能看到大家今天走了多远。"]})}catch(e){}
