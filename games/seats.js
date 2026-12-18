/* seat picker: 2-4 seats, each a person or a computer */
window.Seats=(key,el,onchange)=>{
 let s=['p','c'];try{const v=JSON.parse(localStorage.getItem('mg-seats-'+key));if(Array.isArray(v)&&v.length>=2&&v.length<=4&&v.every(x=>x==='p'||x==='c')&&v.includes('p'))s=v}catch(e){}
 const save=()=>{try{localStorage.setItem('mg-seats-'+key,JSON.stringify(s))}catch(e){}};
 const draw=()=>{
  el.innerHTML=`<div class="seats"><div class="seg" role="group" aria-label="Number of players">${[2,3,4].map(n=>`<button data-n="${n}" aria-pressed="${s.length===n}">${n} players</button>`).join('')}</div><div class="seatrow">${s.map((t,i)=>`<button class="seat ${t==='c'?'cpu':''}" data-i="${i}" aria-label="Seat ${i+1}: ${t==='c'?'computer':'person'}, tap to change"><b>Seat ${i+1}</b><span>${t==='c'?'Computer':'Person'}</span></button>`).join('')}</div></div>`;
  el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(n===s.length)return;s=s.slice(0,n);while(s.length<n)s.push('c');save();draw();onchange&&onchange()});
  el.querySelectorAll('.seat').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,t=s[i]==='p'?'c':'p';if(t==='c'&&s.filter(x=>x==='p').length===1){b.classList.add('nope');setTimeout(()=>b.classList.remove('nope'),400);return}s[i]=t;save();draw();onchange&&onchange()});
 };
 draw();
 return{get:()=>{const humans=s.filter(x=>x==='p').length;return s.map((t,i)=>({cpu:t==='c',name:t==='c'?(s.filter(x=>x==='c').length===1?'Computer':`Computer ${i+1}`):(humans===1?'You':`Player ${i+1}`)}))}};
};
