/* bigger-size setting: Normal / Large / Extra large, remembered between visits.
   Only the outermost of our pages zooms; game frames inside it are enlarged along with it. */
(()=>{
 const Z={normal:1,large:1.25,xl:1.5},KEY='mg-size';
 let inner=false;try{inner=parent!==window&&!!parent.MgSize}catch(e){}
 const get=()=>{try{const v=localStorage.getItem(KEY);return Z[v]?v:'normal'}catch(e){return'normal'}};
 const apply=v=>{document.documentElement.dataset.size=v;if(!inner)document.documentElement.style.zoom=Z[v]===1?'':String(Z[v])};
 const MK='mg-motion';
 const motion=()=>{try{const v=localStorage.getItem(MK);if(v==='on'||v==='off')return v}catch(e){}return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches?'off':'on'};
 const st=document.createElement('style');st.textContent='html[data-motion=off] *,html[data-motion=off] *::before,html[data-motion=off] *::after{animation:none!important;transition:none!important}html[data-motion=off] .confetti{display:none!important}';
 document.head.appendChild(st);
 const applyM=v=>{document.documentElement.dataset.motion=v};
 window.MgSize={get,levels:Z,set(v){if(!Z[v])return;try{localStorage.setItem(KEY,v)}catch(e){}apply(v)},motion,setMotion(v){try{localStorage.setItem(MK,v)}catch(e){}applyM(v)}};
 addEventListener('storage',e=>{if(e.key===KEY)apply(get());if(e.key===MK)applyM(motion())});
 apply(get());applyM(motion());
 /* on a game's own page: a way back to the home page */
 if(!inner&&/\/games\/[^/]+\.html/.test(location.pathname)){
  const st2=document.createElement('style');st2.textContent='.mg-home{display:flex;align-items:center;gap:10px;max-width:1180px;margin:0 auto;padding:14px 16px 0}.mg-home a{display:inline-flex;align-items:center;gap:8px;font:800 16px Nunito,sans-serif;color:#3a2516;text-decoration:none;background:linear-gradient(#ffd88a,#eaa94a);padding:9px 16px;border-radius:999px;box-shadow:0 3px 0 #9a6420}.mg-home a:hover{filter:brightness(1.05)}.mg-home a:focus-visible{outline:3px solid #fff1d2;outline-offset:2px}.mg-home img{height:44px;width:auto;margin-left:auto;filter:drop-shadow(0 3px 4px #0005)}';
  document.head.appendChild(st2);
  const put=()=>{const d=document.createElement('nav');d.className='mg-home';d.setAttribute('aria-label','Site');d.innerHTML='<a href="../index.html">&larr; All games</a>';document.body.prepend(d)};
  if(document.body)put();else addEventListener('DOMContentLoaded',put);
 }

})();
