window.Cover=(()=>{
 let el=null;
 const make=()=>{if(el)return el;el=document.createElement('div');el.className='cover';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.innerHTML='<div class="cbox"><h2></h2><p></p><button class="btn"></button></div>';document.body.appendChild(el);return el};
 return{
  show(title,text,btn,cb){const e=make();e.querySelector('h2').textContent=title;e.querySelector('p').textContent=text||'';const b=e.querySelector('button');b.textContent=btn||"I'm ready";b.onclick=()=>{e.classList.remove('on');cb&&cb()};e.classList.add('on');try{e.querySelector('.cbox').scrollIntoView({block:'center'})}catch(x){}setTimeout(()=>b.focus(),50)},
  hide(){if(el)el.classList.remove('on')},
  on(){return!!(el&&el.classList.contains('on'))}
 };
})();
