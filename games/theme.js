{
/* confetti when a game reports a win */
const burst=()=>{if(document.documentElement.dataset.motion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const box=document.createElement('div');box.className='confetti';const cols=['#f7c948','#ff6b5b','#3ddc97','#5ec8ff','#ff8fd0','#fff6e3'];
 let h='';for(let i=0;i<90;i++)h+=`<i style="left:${Math.random()*100}%;background:${cols[i%cols.length]};animation-duration:${1.8+Math.random()*1.8}s;animation-delay:${Math.random()*.6}s;transform:rotate(${Math.random()*360}deg)"></i>`;
 box.innerHTML=h;document.body.appendChild(box);setTimeout(()=>box.remove(),4500)};
window.Celebrate=burst;
const WIN=/(you win|you won|wins!|wins the game|win with|you sank the whole)/i,LOSE=/(computer wins|computer sank|better luck)/i;
let last='';
const check=()=>{const t=['#status','#say','#over','#wt'].map(s=>{const e=document.querySelector(s);return e&&e.offsetParent!==null?e.textContent:''}).join(' ');
 if(t!==last){if(WIN.test(t)&&!LOSE.test(t)&&!WIN.test(last))burst();last=t}};
const mo=new MutationObserver(check);
addEventListener('load',()=>{mo.observe(document.body,{subtree:true,childList:true,characterData:true});check()});
}
