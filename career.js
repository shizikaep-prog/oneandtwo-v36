
(()=>{
 const root=document.querySelector('#career'), board=root.querySelector('.studio'), dock=board.querySelector('.dock');
 const link=dock.querySelector('a'), jobs=[...root.querySelectorAll('.job')], team=document.querySelector('#about');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
 const props=[...board.querySelectorAll('.prop')].map((el,i)=>({el,i,name:el.getAttribute('aria-label'),state:'home'}));
 const masks=team.querySelectorAll('.copy h2,.copy p');
 for(const line of masks){
   const wrap=document.createElement('span'), ink=document.createElement('span');
   wrap.className='team-mask'; ink.append(...line.childNodes);wrap.append(ink);line.append(wrap)
 }
 masks[1].style.setProperty('--lag37','96ms');
 const reveal=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting)e.target.closest('section').classList.add('entered');
 },{rootMargin:'0px 0px -10%'});
 const reset=new IntersectionObserver(entries=>{
   for(const e of entries)if(!e.isIntersecting)e.target.classList.remove('entered')
 });
 for(const section of [root,team]){
   section.classList.add('ready37');reset.observe(section);reveal.observe(section.querySelector('.lines,.copy'))
 }
 let peelFrames;
 let active=null, over=false, focused=false, mobileTimer, temporary=false;
 function open(){dock.classList.toggle('open',over||focused||temporary||!!active?.inside)}
 dock.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){over=true;open()}});
 dock.addEventListener('pointerleave',()=>{over=false;open()});
 link.onfocus=()=>{focused=link.matches(':focus-visible');open()};
 link.onblur=()=>{focused=false;open()};
 function showHint(){
   temporary=true;open();clearTimeout(mobileTimer);
   mobileTimer=setTimeout(()=>{temporary=false;open()},2100);
 }
 link.addEventListener('click',e=>{
   if((matchMedia('(hover:none),(pointer:coarse)').matches||e.pointerType==='touch')&&!temporary&&e.detail){
     e.preventDefault();showHint();clearTimeout(mobileTimer)
   }
 });
 document.addEventListener('pointerdown',e=>{
   if(temporary&&!dock.contains(e.target)){temporary=false;clearTimeout(mobileTimer);open()}
 },{passive:true});
 const loc=(x,y,r=0)=>'translate3d('+x+'px,'+y+'px,0) rotate('+r+'deg)';
 function position(p,x,y,r){
   p.el.style.transform=loc(x-p.el.offsetLeft,y-p.el.offsetTop,r)
 }
 function fall(p,grow=false){
   if(p.state==='stuck')return;
   const el=p.el,b=board.getBoundingClientRect(),r=el.getBoundingClientRect();
   const w=el.offsetWidth,h=el.offsetHeight;
   const x=r.left-b.left+(r.width-w)/2,y=r.top-b.top+(r.height-h)/2;
   const endX=clamp(x,0,b.width-w);
   let floor=b.height-h-Math.max(8,b.height*.033);
   // Only a hand-placed icon can land on another one.
   if(!grow)for(const q of props){
     if(q===p||q.state!=='loose'||q.anim?.playState==='running')continue;
     const qx=q.ratio*b.width;
     if(endX+w*.84>qx&&qx+q.el.offsetWidth*.84>endX&&q.bottom>y)
       floor=Math.min(floor,q.bottom-h*.94);
   }
   floor=Math.max(y,floor);p.bottom=floor;
   const angle=[-8,8,6,-6][p.i],drop=Math.max(0,floor-y);
   const t=clamp(800*Math.sqrt(drop/b.height),245,730);
   const hop=Math.min(drop*.095,35);
   const start=loc(x-el.offsetLeft,y-el.offsetTop,0);
   p.anim?.cancel();p.state='loose';p.ratio=endX/b.width;
   el.setAttribute('aria-label',p.name+' — положить в папку');
   position(p,endX,floor,angle);
   if(reduced.matches)return;
   const frame=(u,v,a,offset,easing)=>({transform:loc(u-el.offsetLeft,v-el.offsetTop,a),offset,easing});
   const delay=grow?290:0;
   const frames=[
     {transform:start+' scale(1.19)',offset:0,easing:'cubic-bezier(.36,.03,.69,.38)' },

     frame(endX,floor,angle*1.45,.60,'ease-out'),
     frame(endX,floor-hop,angle*.76,.77,'ease-in'),
     frame(endX,floor,angle*1.06,.9,'ease-out'),
     frame(endX,floor-hop*.12,angle,.95,'ease-in'),
     frame(endX,floor,angle,1,'linear')
   ];
   const duration=t*1.55+delay;
   if(grow){
     for(const k of frames)k.offset=(delay+k.offset*(duration-delay))/duration;
     frames.unshift({transform:start,offset:0,easing:'cubic-bezier(.2,.7,.25,1)'});
   }else frames[0].transform=start;
   p.anim=el.animate(frames,{duration});
 }
 function layout(){
   jobs.forEach(el=>el.style.setProperty('--offset',-el.querySelector('.prefix').getBoundingClientRect().width+'px'));
   for(const p of props)if(p.state==='loose'){
     p.anim?.cancel();const w=board.clientWidth,h=board.clientHeight;
     p.state='home';p.el.style.transform='';p.el.setAttribute('aria-label',p.name)
   }
 }
 new ResizeObserver(layout).observe(board);document.fonts.ready.then(layout);
 function release(i){
   const p=props[i];
   if(p.state==='home'&&!active)fall(p,true)
 }
 jobs.forEach((job,i)=>{
   job.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!e.buttons)release(i)});
   job.addEventListener('click',()=>release(i));
 });
 // A diagonal fold. Mirror the freed part of the silhouette across x+y=t.
 function peel(btn,remove,done){
   if(reduced.matches){done();return}
   const face=btn.querySelector('.face'), back=btn.querySelector('.back');
   if(!peelFrames){
   const front=[],rear=[];
   for(let j=0;j<=32;j++){
     const n=2*j/32,d=(n*100)+'%';
     const at=(x,y)=>(x*100)+'% '+(y*100)+'%';
     const a=clamp(n,0,1),b=clamp(n-1,0,1);
     front.push({clipPath:'polygon(0 0,'+at(a,0)+','+at(a,b)+','+at(b,a)+','+at(0,a)+')'});
     rear.push({clipPath:'polygon('+at(a,0)+',100% 0,100% 100%,0 100%,'+at(0,a)+','+at(b,a)+','+at(a,b)+')',
       opacity:Math.min(1,n*3,(2-n)*5),transform:'translate('+d+','+d+') matrix(0,-1,-1,0,0,0)'});
   }
     peelFrames=[front,rear]
   }
   const [front,rear]=peelFrames;
   const opts={duration:remove?565:575,direction:'normal',easing:remove?'cubic-bezier(.17,.48,.29,1)':'cubic-bezier(.36,.03,.19,1)',fill:'both'};
   const f=face.animate(remove?[...front].reverse():front,opts),r=back.animate(remove?[...rear].reverse():rear,opts);
   f.onfinish=()=>{if(f.playbackRate>0)done();f.cancel();r.cancel()};
   return ()=>{
     const reset=()=>{f.cancel();r.cancel();done()};
     if((f.currentTime||0)<35){reset();return}
     f.onfinish=reset;f.reverse();r.reverse()
   }
 }
 function attach(p,keyboard=false){
   if(p.state==='stuck')return;
   p.anim?.cancel();p.state='stuck';p.el.hidden=true;
   const btn=document.createElement('button'), face=document.createElement('span'),back=document.createElement('span');
   btn.type='button';btn.className='sticker'+(p.i===3?' worker':'');
   btn.setAttribute('aria-label','Отклеить — '+p.name);
   // Fixed order independent of the order in which the user adds stickers.
   const [x,y,a,size,layer]=[[14,26,-7,32,2],[43,31,12,46,1],[51,53,9,36,4],[12,53,-5,39,3]][p.i];
   btn.style.cssText='--sx:'+x+'%;--sy:'+y+'%;--turn:'+a+'deg;width:'+size+'%;z-index:'+layer;
   const image=p.el.firstElementChild.cloneNode();image.draggable=false;
   face.className='face';face.append(image);back.className='back';back.style.setProperty('--shape','url("'+image.src+'")');
   btn.append(face,back);dock.append(btn);showHint();
   if(keyboard)btn.focus({preventScroll:true});
   let busy=true;peel(btn,false,()=>busy=false);
   let press=null;
   btn.onpointerdown=e=>{
     if(busy||active||e.button!==0||!e.isPrimary||press)return;
     e.preventDefault();btn.setPointerCapture(e.pointerId);
     const d=press={id:e.pointerId,x:e.clientX,y:e.clientY};
     busy=true;
     d.undo=peel(btn,true,()=>{
         if(press!==d||active){busy=false;return}
         const el=p.el,b=board.getBoundingClientRect();
         el.hidden=false;el.classList.add('held');p.state='held';
         const x=d.x-b.left-el.offsetWidth/2,y=d.y-b.top-el.offsetHeight/2;
         position(p,x,y,0);
         active={p,id:d.id,x,y,x0:d.x,y0:d.y,old:'stuck',inside:false,moved:false};
         press=null;el.setPointerCapture(d.id);btn.remove();over=false;open();
         if(!reduced.matches)el.animate([{scale:.68},{scale:1}],{duration:170,easing:'ease-out'});
       });
   };
   btn.onpointermove=e=>{if(press?.id===e.pointerId){press.x=e.clientX;press.y=e.clientY}};
   btn.onpointercancel=btn.onpointerup=btn.onlostpointercapture=e=>{
     if(press?.id!==e.pointerId)return;
     const d=press;press=null;d.undo?.();
   };
   btn.onclick=e=>{
     if(e.detail||busy||press)return;
     busy=true;
     peel(btn,true,()=>{btn.remove();p.el.hidden=false;p.state='home';p.el.style.transform='';
       p.el.setAttribute('aria-label',p.name);p.el.focus({preventScroll:true})})
   }
 }
 for(const p of props){
   const el=p.el;
   el.addEventListener('pointerdown',e=>{
     if(active||e.button!==0||!e.isPrimary)return;
     const r=el.getBoundingClientRect(),b=board.getBoundingClientRect();
     const x=r.left-b.left+(r.width-el.offsetWidth)/2,y=r.top-b.top+(r.height-el.offsetHeight)/2;
     active={p,id:e.pointerId,x,y,x0:e.clientX,y0:e.clientY,old:p.state,inside:false,moved:false};
     p.anim?.cancel();el.setPointerCapture(e.pointerId);el.classList.add('held');position(p,x,y,0);
   });
   el.addEventListener('pointermove',e=>{
     const d=active;if(!d||p!==d.p||d.id!==e.pointerId)return;
     const dx=e.clientX-d.x0,dy=e.clientY-d.y0;
     if(!d.moved&&Math.hypot(dx,dy)<4)return;
     d.moved=true;
     const x=clamp(d.x+dx,0,board.clientWidth-el.offsetWidth),y=clamp(d.y+dy,0,board.clientHeight-el.offsetHeight);
     position(p,x,y,reduced.matches?0:clamp(dx*.04,-12,12));
     const f=dock.getBoundingClientRect();
     d.inside=e.clientX>f.left&&e.clientX<f.right&&e.clientY>f.top&&e.clientY<f.bottom;
     open()
   });
   function stop(e){
     const d=active;if(d?.p!==p||e.pointerId!==d.id)return;
     el.classList.remove('held');active=null;open();
     if(e.type==='pointerup'&&(d.inside||(!d.moved&&d.old==='loose')))attach(p);
     else {
       if(d.old==='stuck'&&!d.moved){
         const f=dock.getBoundingClientRect(),b=board.getBoundingClientRect();
         position(p,d.x,f.top-b.top-el.offsetHeight-12,0)
       }
       fall(p,d.old==='home'&&!d.moved)
     }
   }
   for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,stop);
   el.onclick=e=>{if(e.detail===0){if(p.state==='home')release(p.i);else attach(p,true)}};
 }
})();

