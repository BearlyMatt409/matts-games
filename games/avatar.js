/* animal avatars: each person picks one (kept between games), computers get their own.
   Av.sync(el, players, turn, result)
     players: [{name, cpu}] in seat order
     turn: seat index whose turn it is (or -1)
     result: null while playing, or an array of winning seats (winners smile, everyone else is sad; [] = draw, nobody sad) */
window.Av=(()=>{
 const A=[['lion','Lion'],['bear','Bear'],['tiger','Tiger'],['panther','Panther'],['wolf','Wolf'],['redpanda','Red panda'],['fox','Fox'],['dog','Golden retriever'],['owl','Owl'],['eagle','Eagle'],['giraffe','Giraffe'],['panda','Panda']];
 const IDS=A.map(a=>a[0]),label=id=>(A.find(a=>a[0]===id)||[,''])[1];
 const src=(id,sad)=>`avatars/${id}${sad?'-sad':''}.webp`;
 const KEY='mg-avatars';
 let mine=['fox','bear','owl','panda'];
 try{const v=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(v))v.forEach((x,i)=>{if(i<4&&IDS.includes(x))mine[i]=x})}catch(e){}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(mine))}catch(e){}};
 let seed=0;for(const ch of location.pathname)seed=(seed*31+ch.charCodeAt(0))%997;
 const css=document.createElement('style');
 css.textContent=`
.avbar{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px;align-items:stretch}
.av{display:flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;border-radius:999px;background:#fff6e4;color:#4a3426;border:0;font:inherit;box-shadow:0 3px 0 #0002,0 6px 14px #0002;position:relative;transition:transform .25s,box-shadow .25s}
button.av{cursor:pointer}button.av:hover{transform:translateY(-2px)}
.av .face{width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#fffaf0,#f1dcb6);position:relative;flex:none;overflow:visible}
.av .face img{width:100%;height:100%;object-fit:contain;display:block;transition:transform .5s,filter .5s;transform-origin:50% 85%}
.av .nm{display:flex;flex-direction:column;line-height:1.15;text-align:left}
.av .nm b{font-weight:800;font-size:15px;color:#4a3426!important;opacity:1!important}.av .nm small{font-size:12px;opacity:.75}
.av.turn{box-shadow:0 0 0 3px #ffd88a,0 6px 16px #0003}
.av.win{background:#fff1c2;box-shadow:0 0 0 3px #f2b84b,0 0 22px #ffcf6e99}
.av.win .face img{animation:avhop .9s ease-in-out 3}
.av.win .face::before,.av.win .face::after{content:'✦';position:absolute;color:#f2a93b;font-size:16px;animation:avtw 1.2s ease-in-out 4 both;z-index:2}
.av.win .face::before{left:-6px;top:-4px}.av.win .face::after{right:-6px;top:6px;font-size:12px;animation-delay:.5s}
.av.lose{background:#e7e4ea}
.av.lose .face{background:radial-gradient(circle at 50% 40%,#eef1f6,#c9d0dc)}
.av.lose .face img{transform:translateY(3px) scale(.97)}
.av.lose .face::before{content:'';position:absolute;left:-2px;right:-2px;top:-24px;height:26px;z-index:2;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 46 20'%3E%3Cpath d='M10 16a7 7 0 0 1 1-14 9 9 0 0 1 17-1 7 7 0 0 1 9 6 5 5 0 0 1-1 9z' fill='%23a9b3c4'/%3E%3C/svg%3E") center/contain no-repeat}
.av.lose .face::after{content:'';position:absolute;left:10px;right:10px;top:0;height:26px;z-index:2;background:radial-gradient(circle,#6f9fe0 1.6px,transparent 2px) 0 0/9px 11px;animation:avrain .7s linear 8;opacity:.9;-webkit-mask:linear-gradient(#000 60%,transparent);mask:linear-gradient(#000 60%,transparent)}
.av .tear{display:none;position:absolute;width:7px;height:10px;left:30%;top:52%;background:#7fb2ee;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;z-index:3;animation:avtear 1.8s ease-in 2;box-shadow:inset -1px -1px 0 #4f86cc}
@keyframes avhop{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-8px) rotate(-6deg)}60%{transform:translateY(-3px) rotate(5deg)}}
@keyframes avtw{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1.15)}}
@keyframes avrain{from{background-position:0 0}to{background-position:4px 11px}}
@keyframes avtear{0%{transform:translateY(0);opacity:0}15%{opacity:1}80%{transform:translateY(16px);opacity:1}100%{transform:translateY(20px);opacity:0}}
.avpick{flex-basis:100%;background:#fff6e4;color:#4a3426;border-radius:18px;padding:12px 14px;box-shadow:0 6px 16px #0003}
.avpick h3{margin:0 0 8px;font-size:16px}
.avpick .avgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px}
.avpick .avgrid button{border:0;background:#f6e6c8;border-radius:14px;padding:6px 4px 4px;cursor:pointer;font:inherit;font-size:12px;color:#4a3426;display:flex;flex-direction:column;align-items:center;gap:2px}
.avpick .avgrid button img{width:56px;height:56px;object-fit:contain}
.avpick .avgrid button[aria-pressed=true]{background:#ffd88a;box-shadow:0 0 0 3px #eaa94a}
.avpick .avgrid button.taken{opacity:.45}
.avpick .avgrid button:hover{transform:translateY(-2px)}
.hostc{display:flex;align-items:flex-end;gap:6px;margin-left:auto}
.hostc img{height:130px;width:auto;filter:drop-shadow(0 6px 8px #0005);transform-origin:50% 100%;animation:hostin .6s cubic-bezier(.3,1.6,.5,1) both}
.hostc.yay img{animation:hostin .6s cubic-bezier(.3,1.6,.5,1) both,hostjump .8s .6s ease-in-out 3}
.hostc .hb{order:-1;background:#fff6e4;color:#4a3426;font-weight:700;font-size:14px;line-height:1.3;padding:8px 12px;border-radius:14px 14px 4px 14px;max-width:210px;box-shadow:0 4px 10px #0003;margin-bottom:70px}
@keyframes hostin{from{transform:translateY(30px) scale(.6);opacity:0}to{transform:none;opacity:1}}
@keyframes hostjump{0%,100%{transform:none}40%{transform:translateY(-12px) rotate(-3deg)}}
@media(prefers-reduced-motion:reduce){.hostc img{animation:none!important}.av *, .av *::before,.av *::after{animation:none!important}}
`;
 document.head.appendChild(css);
 let open=-1,cpus=[null,null,null];
 try{const v=JSON.parse(localStorage.getItem(KEY+'-cpu'));if(Array.isArray(v))v.forEach((x,i)=>{if(i<3&&IDS.includes(x))cpus[i]=x})}catch(e){}
 const saveC=()=>{try{localStorage.setItem(KEY+'-cpu',JSON.stringify(cpus))}catch(e){}};
 function faces(players){
  let h=0,c=0;const slots=players.map(p=>p.cpu?{cn:c++}:{hn:h++});
  const taken=slots.map(s=>s.hn!=null?mine[s.hn%4]:cpus[s.cn%3]).filter(Boolean);
  let k=0;
  return slots.map(s=>{
   if(s.hn!=null)return{...s,id:mine[s.hn%4]};
   if(cpus[s.cn%3])return{...s,id:cpus[s.cn%3]};
   const free=IDS.filter(x=>!taken.includes(x));const id=free[(seed+k*5)%free.length];k++;taken.push(id);return{...s,id}});
 }
 function sync(el,players,turn,result){
  if(!el)return;
  const key=JSON.stringify([players,result,mine,cpus,open]);
  if(el.__k===key){if(!Array.isArray(result))el.querySelectorAll('.av').forEach((b,i)=>b.classList.toggle('turn',i===turn));return}
  el.__k=key;
  if(open>=players.length)open=-1;
  const fs=faces(players),win=Array.isArray(result)?result:null;
  el.innerHTML=`<div class="avbar">${players.map((p,i)=>{
   const st=win?(win.length===0?'':win.includes(i)?'win':'lose'):(i===turn?'turn':'');
   const sub=win?(win.length===0?'Draw':win.includes(i)?(win.length>1?'Tied for the win!':'Winner!'):'Better luck next time'):p.cpu?'Computer: tap to pick its animal':'Tap to pick your animal';
   return `<button class="av ${st}" data-s="${i}" aria-label="${p.name}: ${label(fs[i].id)}. Tap to pick a different animal"><span class="face"><img src="${src(fs[i].id,st==='lose')}" alt="${label(fs[i].id)}"><i class="tear"></i></span><span class="nm"><b></b><small>${sub}</small></span></button>`}).join('')}${win?cheer(players,win):''}${open>=0?picker(fs,players):''}</div>`;
  el.querySelectorAll('.av .nm b').forEach((b,i)=>b.textContent=players[i].name);
  el.querySelectorAll('button.av').forEach(b=>b.onclick=()=>{const i=+b.dataset.s;open=open===i?-1:i;sync(el,players,turn,result)});
  el.querySelectorAll('.avpick [data-id]').forEach(b=>b.onclick=()=>{const f=fs[open];if(f.hn!=null){mine[f.hn%4]=b.dataset.id;save()}else{cpus[f.cn%3]=b.dataset.id;saveC()}open=-1;sync(el,players,turn,result)});
  const x=el.querySelector('.avpick .close');if(x)x.onclick=()=>{open=-1;sync(el,players,turn,result)};
 }
 const LN={"win": ["You did it! Dino's doing a happy dance. Roar-some!", "What a win! Dino's tail is wagging so hard the lamp's wobbling.", "Champion! I'm putting your name on the cabin wall.", "Brilliant playing! Dino wants your autograph.", "Roar! That was a cracking win. High five! Well, high paw.", "You're on fire! And not the fireplace kind."], "lose": ["So close! Have another go. Dino and I believe in you.", "Not this time, but you'll get it next round. Dino's sure of it.", "Chin up! Even lions lose sometimes. I lose to Dino at least once a week.", "That was a tough one. Want a rematch? Dino's already set it up.", "Unlucky! Shake it off and have another go."], "draw": ["A draw! Dino and I call that a great game.", "Nobody wins, nobody loses. Dino says that means everyone gets a biscuit.", "Neck and neck! That was a close one."], "other": ["Unlucky! Have another go. Dino and I are cheering for you.", "The computer got lucky that time. Dino reckons you'll get it next go.", "Good game! Dino's cooking up a comeback plan for you."]},pk=a=>a[Math.floor(Math.random()*a.length)];
 function cheer(players,win){const lost=win.length>0&&win.every(i=>!players[i]);
  win=win.filter(i=>players[i]);const hw=win.filter(i=>!players[i].cpu);let t;
  if(win.length===0&&lost)t=pk(LN.lose);
  else if(!win.length)t=pk(LN.draw);
  else if(hw.length){const n=hw.map(i=>players[i].name);t=n.length===1&&n[0]==='You'?pk(LN.win):`Roar-some! ${n.join(' and ')} ${n.length>1?'win':'wins'}!`}
  else t=pk(LN.other);
  return `<div class="hostc ${hw.length?'yay':''}"><img src="mascot.webp" alt="Matthew the lion and Dino"><span class="hb">${t}</span></div>`;
 }
 function picker(fs,players){
  const who=players[open],cur=fs[open].id,others=fs.filter((_,i)=>i!==open).map(f=>f.id);
  const nm=who.name==='You'?'you':who.name==='Computer'?'the computer':who.name;
  return `<div class="avpick"><h3>Pick an animal for ${nm}</h3><div class="avgrid">${A.map(([id,l])=>`<button data-id="${id}" aria-pressed="${cur===id}" class="${others.includes(id)?'taken':''}"><img src="${src(id)}" alt="">${l}</button>`).join('')}</div><button class="btn alt close" style="margin-top:10px">Close</button></div>`;
 }
 return{sync,list:A};
})();
