window.CARDS=(()=>{
 const SU=['s','h','d','c'],SYM={s:'♠︎',h:'♥︎',d:'♦︎',c:'♣︎'};
 const RK=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
 const red=s=>s==='h'||s==='d';
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const deck=()=>shuffle(SU.flatMap(s=>Array.from({length:13},(_,i)=>({s,r:i+1}))));
 const name=c=>({1:'Ace',11:'Jack',12:'Queen',13:'King'}[c.r]||c.r)+' of '+{s:'spades',h:'hearts',d:'diamonds',c:'clubs'}[c.s];
 const html=(c,o={})=>{
  const tag=o.btn?'button':'div',at=o.attrs||'';
  if(!c||o.back)return `<${tag} class="c back ${o.cls||''}" ${at} aria-label="Face-down card"></${tag}>`;
  const face=c.r>10||c.r===1;
  return `<${tag} class="c${red(c.s)?' red':''} ${o.cls||''}" ${at} aria-label="${name(c)}"><span class="tl">${RK[c.r]}<i>${SYM[c.s]}</i></span><span class="md${face?' f':''}">${face?RK[c.r]+SYM[c.s]:SYM[c.s]}</span></${tag}>`;
 };
 return {SU,SYM,RK,red,shuffle,deck,name,html};
})();
