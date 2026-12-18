window.Level=(key,el,onchange)=>{
 let v='easy';try{v=localStorage.getItem('mg-lvl-'+key)||'easy'}catch(e){}
 const L=[['easy','Easy'],['medium','Medium'],['hard','Hard']];
 const draw=()=>{el.innerHTML=L.map(([k,n])=>`<button aria-pressed="${k===v}" data-k="${k}">${n}</button>`).join('');
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{v=b.dataset.k;try{localStorage.setItem('mg-lvl-'+key,v)}catch(e){}draw();onchange&&onchange(v)})};
 draw();return{get:()=>v};
};
