
(()=>{
 const root=document.documentElement, layer=document.getElementById('loader');
 document.body.prepend(layer);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const home=()=>scrollY<12&&(!location.hash||location.hash==='#stage-top');
 let started=false, stopped=false;
 root.classList.add('intro-wait');
 function wave(line,spread){
   const text=line.textContent;
   line.textContent='';
   for(const [i,char] of Array.from(text).entries()){
     const span=document.createElement('span');
     span.className='ink';
     span.style.setProperty('--lag',Math.round(i*spread/(text.length-1))+'ms');
     span.textContent=char;
     line.append(span);
   }
 }
 const spread=350;
 layer.style.setProperty('--spread',spread+'ms');
 const lines=[layer.firstElementChild.textContent,'актуализируем информацию','вешаем звук'];
 const template=layer.firstElementChild;
 layer.replaceChildren(...lines.map((text,i)=>{
   const line=template.cloneNode(false);line.textContent=text;
   line.style.setProperty('--phase',(1960*i)+'ms');
   wave(line,spread);
   if(i)line.firstElementChild.addEventListener('animationstart',e=>{
     if(e.animationName==='roll-in')layer.setAttribute('aria-label',text)
   });
   return line
 }));
 document.addEventListener('DOMContentLoaded',()=>wave(document.querySelector('.hero-caption'),430),{once:true});
 function dismiss(){
   if(stopped)return;
   stopped=true;
   layer.classList.add('done');
   layer.setAttribute('aria-hidden','true');
   document.dispatchEvent(new Event('intro-end'));
 }
 function clear(){
   root.classList.remove('intro-reveal');
   removeEventListener('scroll',interrupt);
   dismiss();
 }
 function interrupt(){
   if(scrollY<=12)return;
   const first=Array.from(document.querySelectorAll('#title .glyph')).find(el=>el.getClientRects().length)?.getAnimations().find(a=>a.animationName==='roll-in');
   if(first)root.dataset.heroTime=String(Math.max(0,first.currentTime-first.effect.getTiming().delay));
   clear();
 }
 function enter(){
   if(started)return;
   started=true;
   root.classList.remove('intro-wait');
   if(reduced){dismiss();return}
   if(!home()){
     if(layer.classList.contains('done'))dismiss();
     else layer.animate([{opacity:1},{opacity:0}],{duration:570,easing:'ease-in-out',fill:'forwards'}).onfinish=dismiss;
     return
   }
   root.classList.add('intro-reveal');
   addEventListener('scroll',interrupt,{passive:true});
   if(layer.classList.contains('present'))layer.classList.add('leaving');
   else layer.hidden=true;
   // The final glyph and the last rise finish on the browser animation clock.
   // Hand off to the interactive scene when the entrance has settled.
   const lastGlyph=[...document.querySelectorAll('#title .glyph')].filter(el=>el.getClientRects().length).at(-1);
   lastGlyph?.addEventListener('animationend',e=>{if(e.animationName==='roll-in')clear()});
   // Fallback for interrupted CSS animations in a background tab.
   setTimeout(clear,3000);
 }
 // Keep both text motions on the same clock, including the 600ms hold.
 const firstLetter=layer.lastElementChild.firstElementChild;
 let sceneReady=false, holdDone=reduced;
 function revealWhenReady(){
   if(sceneReady && holdDone)enter();
 }
 document.addEventListener('first-frame',()=>{
   sceneReady=true;
   revealWhenReady();
 },{once:true});
 firstLetter.addEventListener('animationstart',e=>{
   if(e.animationName==='roll-out'){
     holdDone=true;
     revealWhenReady();
   }
 });
 document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(()=>{
   if(started)return;
   layer.classList.add('present');
   if(!firstLetter.getAnimations().some(a=>a.animationName==='roll-out')){
     holdDone=true;
     revealWhenReady();
   }
 }),{once:true});
 // Fallback if rendering fails or animations are interrupted.
 const skip=()=>{
   if(started)return;
   holdDone=true;layer.classList.add('done');enter()
 };
 for(const event of ['wheel','touchmove'])addEventListener(event,skip,{passive:true,once:true});
 addEventListener('pointerdown',skip,{once:true});
 addEventListener('keydown',e=>{if(['Escape','Enter',' '].includes(e.key))skip()});
 setTimeout(enter,9500);
 setTimeout(()=>{if(!stopped){root.classList.remove('intro-wait');clear()}},11000);
})();
