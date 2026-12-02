/* 奶蛙牌 · 233 内购：免费 1 局，第 2 局起要完整版（只拦开新局；选英雄界面、继续存档、打赢后的无尽不拦） */
{const _n=newRun;newRun=function(h,d){try{const picker=h===undefined&&(typeof tutSeen==="function"?tutSeen():lsGet("tutDone"));
 if(!picker&&window.IAP233){const a=arguments,t=this;if(!IAP233.pass(()=>_n.apply(t,a),()=>{try{closeOv()}catch(e){}try{titleScreen()}catch(e){}}))return}}catch(e){}return _n.apply(this,arguments)}}
