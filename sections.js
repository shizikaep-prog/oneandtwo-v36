
(()=>{
 const $=s=>document.querySelector(s);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const measure=()=>{
   for (const t of document.querySelectorAll('.email text')){
     const c=document.createElement('canvas').getContext('2d');
     const style=getComputedStyle(t);
     c.font=style.fontWeight+' '+style.fontSize+' Afacad';
     c.letterSpacing=style.letterSpacing;
     const m=c.measureText(t.textContent);
     t.setAttribute('y',0);
     t.ownerSVGElement.setAttribute('viewBox',[-m.actualBoundingBoxLeft,-m.actualBoundingBoxAscent,m.actualBoundingBoxLeft+m.actualBoundingBoxRight,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent].join(' '));
   }
 };
 document.fonts.ready.then(measure);
 const stage=$('#stage'),footer=$('#contact');
 const phone=matchMedia('(max-width:820px)'),mobileMenu=$('#mobile-menu'),menuToggle=$('#mobile-nav-toggle');
 function menuState(open){
   open=open&&phone.matches;
   stage.classList.toggle('mobile-menu-open',open);
   mobileMenu.hidden=!open;
   menuToggle.setAttribute('aria-expanded',String(open));
   menuToggle.setAttribute('aria-label',open?'Закрыть меню':'Меню');
 }
 menuToggle.addEventListener('click',()=>menuState(mobileMenu.hidden));
 mobileMenu.addEventListener('click',e=>{if(e.target.closest('a'))menuState(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobileMenu.hidden){menuState(false);menuToggle.focus()}});
 phone.addEventListener('change',()=>menuState(false));

 // The original roll rises automatically once the footer reaches the header.
 const bar=$('header'),pill=bar.querySelector('.cta');
 const reels=Array.from(bar.querySelectorAll('.reel-mask'));
 const bound=n=>Math.min(1,Math.max(0,n));
 reels.forEach(mask=>{
   const original=Array.from(mask.children);
   const light=document.createElement('span'),dark=document.createElement('span');
   light.className='reel-track light-face';dark.className='reel-track dark-face';
   dark.setAttribute('aria-hidden','true');
   // Reuse the SVG definition instead of duplicating its ID.
   for(let i=0;i<2;i++){
     const copy=(mask.closest('.brand')?original[1]:original[i]).cloneNode(true);
     copy.setAttribute('aria-hidden','true');dark.append(copy);
   }
   light.append(...original);mask.append(light,dark);
   if(mask.closest('nav')){
     for(const track of [light,dark]){
       const strip=document.createElement('span');
       strip.className='word-strip';
       strip.append(...Array.from(track.children));
       strip.append(strip.lastElementChild.cloneNode(true));
       track.append(strip);
     }
   }
 });
 let rows=[],buttonBox,H=0,phase=0,target=0,tick=0,stamp=0,initialized=false,top=Infinity;
 const enter=()=>H+14;
 const exit=()=>H+34;
 const limit=()=>H+108;
 const smooth=n=>n*n*(3-2*n);
 function layoutBar(){
   const rect=bar.getBoundingClientRect(); H=rect.height;
   function metrics(node){const box=node.getBoundingClientRect();return {top:box.top-rect.top,height:box.height}}
   rows=reels.map(metrics);buttonBox=metrics(pill);
 }
 function setVar(el,name,value){if(el.style.getPropertyValue(name)!==value)el.style.setProperty(name,value)}
 function paintBar(){
   // Keep the original edge, progress and artwork timing from v33.
   const reach=Math.ceil(Math.max(H,Math.min(top,limit())))+2;
   const cover=smooth(phase),edge=reach*(1-cover);
   setVar(bar,'--reach',reach+'px');
   setVar(bar,'--cover',String(cover));
   const visible=H>0?bound(edge/H):1;
   setVar(bar,'--shade-offset',(100*(visible-1))+'%');
   bar.classList.toggle('clear-shade',visible===0);
   // Extend the continuous green area behind the whole transparent header.
   const bridge=phase===0?0:edge<=H?Math.ceil(limit()+128):Math.max(0,top-edge)+2;
   setVar(footer,'--bridge',bridge+'px');
   stage.classList.toggle('contact-view',edge<H*.5);
   const slice=box=>100*bound((edge-box.top)/Math.max(1,box.height))+'%';
   setVar(pill,'--pill',slice(buttonBox));
   reels.forEach((mask,i)=>{
     const row=rows[i],bottom=row.top+row.height;
     // Both palettes are clipped at the same moving edge; the text/logo roll
     // remains a continuous upward movement and ends exactly at either face.
     setVar(mask,'--slice',slice(row));
     const margin=Math.max(0,Math.min(row.height*.8,row.top,H-bottom));
     const u=phase===0?0:phase===1?1:bound((bottom+margin-edge)/Math.max(1,row.height+2*margin));
     setVar(mask,'--lift',(-100*smooth(u))+'%');
   });
 }
 function moveBar(now){
   tick=0;
   const dt=Math.max(0,now-stamp);stamp=now;
   const step=dt/(target?700:540);
   phase=target?Math.min(1,phase+step):Math.max(0,phase-step);
   paintBar();
   if(phase!==target)tick=requestAnimationFrame(moveBar);
 }
 // The form and contacts travel as a single layer behind the section edge.
 // Interpolate discrete wheel steps across the closing section, keeping trackpad and touch input native.
 let wheelFrame=0,wheelGoal=0,wheelPrev=0,wheelLast=0;
 function stopGlide(){cancelAnimationFrame(wheelFrame);wheelFrame=0}
 function glide(now){
   if(Math.abs(scrollY-wheelLast)>2){stopGlide();return}
   const dt=Math.max(1,Math.min(50,now-wheelPrev));wheelPrev=now;
   const gap=wheelGoal-wheelLast;
   wheelLast=Math.abs(gap)<.7?wheelGoal:wheelLast+gap*(1-Math.exp(-dt/112));
   window.scrollTo({top:wheelLast,behavior:'instant'});
   wheelFrame=wheelLast===wheelGoal?0:requestAnimationFrame(glide)
 }
 addEventListener('wheel',e=>{
   if(e.defaultPrevented||!e.cancelable||motion.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.deltaX||!e.deltaY||document.querySelector('dialog[open]')||e.target.closest('textarea,input,select,video,#mobile-menu'))return;
   if(top>innerHeight*1.14||top<0||(!e.deltaMode&&Math.abs(e.deltaY)<48)){stopGlide();return}
   const delta=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1);
   const max=document.documentElement.scrollHeight-innerHeight;
   if(!wheelFrame||Math.sign(wheelGoal-scrollY)!==Math.sign(delta))wheelGoal=scrollY;
   wheelGoal=Math.max(0,Math.min(max,wheelGoal+delta));
   e.preventDefault();
   if(!wheelFrame){wheelLast=scrollY;wheelPrev=performance.now();wheelFrame=requestAnimationFrame(glide)}
 },{passive:false});
 for(const type of ['touchstart','pointerdown','keydown','resize'])addEventListener(type,stopGlide,{passive:true});
 function headerTone(force){
   top=footer.getBoundingClientRect().top;
   const hiddenPart=bound(top/Math.max(1,innerHeight));
   const shift=motion.matches?0:phone.matches?-26*smooth(hiddenPart):-30*hiddenPart;
   setVar(footer.firstElementChild,'--lift-footer',shift.toFixed(4)+'%');
   if(force!==true&&initialized&&phase===0&&top>limit()&&!tick&&!target&&!bar.classList.contains('clear-shade'))return;
   // Binary targets with hysteresis: stopping the wheel cannot freeze at a
   // fractional green header. Far from the seam no detached green slab remains.
   if(!initialized)target=+(top<=enter());
   else if(top<=enter())target=1;
   else if(top>=exit())target=0;
   if(!initialized||motion.matches||top>limit()){
     if(tick)cancelAnimationFrame(tick);
     tick=0;phase=target;paintBar();initialized=true;
     return;
   }
   // Recalculate the joining edge in the scroll event itself, rather than a
   // frame later. The animation clock advances separately, without scroll input.
   paintBar();
   if(!tick&&phase!==target){
     stamp=performance.now();tick=requestAnimationFrame(moveBar);
   }
 }
 function updateBar(){layoutBar();headerTone(true)}
 updateBar();
 addEventListener('scroll',headerTone,{passive:true});
 addEventListener('resize',updateBar,{passive:true});
 addEventListener('pageshow',updateBar);
 motion.addEventListener('change',updateBar);
 document.fonts.ready.then(updateBar);
 // Услуги. При раскрытии нижний край списка остаётся на месте.
 for(const opener of document.querySelectorAll('.legal-line button')){
   const dialog=document.getElementById(opener.getAttribute('aria-controls'));
   opener.onclick=()=>dialog.showModal();
   dialog.addEventListener('click',event=>{
     if(event.target!==dialog)return;
     const r=dialog.getBoundingClientRect();
     if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
   });
 }
 const grid=$('.service-grid');
 const sections=[...grid.querySelectorAll('.service')];
 let current=null;
 // Measure the actual Manrope wraps, including nonbreaking spaces. No fixed line breaks.
 const intros=sections.map(section=>section.querySelector('.service-intro'));
 const originals=intros.map(p=>p.textContent);
 const pictures=sections.map(section=>section.querySelector('.service-toggle img'));
 let lastGridWidth=0;
 function wrapIntros(){
   intros.forEach((p,i)=>{p.textContent=originals[i]});
   if(phone.matches){
     intros.forEach((p,i)=>{
       const span=document.createElement('span');span.className='service-line';span.textContent=originals[i];p.replaceChildren(span);
       sections[i].querySelectorAll('.service-line,.subservice').forEach((row,j)=>row.style.setProperty('--row-lag',j*46+'ms'));
     });
     return;
   }
   const lines=intros.map((p,i)=>{
     const text=originals[i],range=document.createRange(),starts=[0];
     let lastTop;
     for(const m of text.matchAll(/[^ ]+/g)){
       range.setStart(p.firstChild,m.index);range.setEnd(p.firstChild,m.index+1);
       const top=range.getBoundingClientRect().top;
       if(lastTop!==undefined && Math.abs(lastTop-top)>2)starts.push(m.index);
       lastTop=top;
     }
     return starts.map((a,j)=>text.slice(a,starts[j+1]));
   });
   intros.forEach((p,i)=>{
     p.replaceChildren(...lines[i].map(line=>{
       const span=document.createElement('span');
       span.className='service-line';span.textContent=line;
       return span;
     }));
     const rows=sections[i].querySelectorAll('.service-line,.subservice');
     rows.forEach((row,j)=>row.style.setProperty('--row-lag',Math.round(j*Math.min(46,345/(rows.length-1)))+'ms'));
   });
 }
 sections.forEach((section,i)=>{
   section.style.setProperty('--rise-lag',i*66+'ms');
   const strong=section.querySelector('strong'),ink=document.createElement('span');
   ink.textContent=strong.textContent;strong.replaceChildren(ink);
 });
 grid.classList.add('motion-ready');
 let frame=0,previousTick=0,actual=null,goal=0,dirty=true;
 function scheduleServices(){
   dirty=true;
   if(!frame)frame=requestAnimationFrame(drawServices);
 }
 function drawServices(now){
   frame=0;
   if(dirty){
     dirty=false;
     const r=grid.getBoundingClientRect(),h=innerHeight;
     const photoH=pictures[0].offsetHeight, y=r.bottom-photoH*.5;
     const clamp=x=>Math.min(1,Math.max(0,x));
     // Both edges of the viewport narrow the visible frame around its centre.
     const entering=clamp((h+photoH*.5-y)/Math.max(1,Math.min(h*.54,photoH+h*.06)));
     const leaving=clamp((y+photoH*.5)/Math.max(1,photoH+h*.18));
     goal=Math.min(entering,leaving);
     if(r.bottom<0 || r.top>h){
       grid.classList.remove('titles-in');
       if(current)revealSection(null);
       actual=0;
     }else if(r.top<=h*.75 && r.bottom>=h*.12){
       grid.classList.add('titles-in');
     }
   }
   if(motion.matches){
     pictures.forEach(pic=>{pic.style.removeProperty('scale');pic.style.removeProperty('clip-path')});
     actual=null;previousTick=0;return;
   }
   const dt=previousTick?Math.min(now-previousTick,50):16;
   if(actual===null)actual=goal;
   actual+=(goal-actual)*(1-Math.exp(-dt/134));
   if(Math.abs(actual-goal)<.001)actual=goal;
   const mix=actual*actual*(3-2*actual);
   const scale=(.70+.30*mix).toFixed(4);
   const crop='inset(0 '+(15*(1-mix)).toFixed(3)+'%)';
   for(const pic of pictures){
     pic.style.scale=scale;
     pic.style.clipPath=mix===1?'none':crop;
   }
   previousTick=now;
   if(actual!==goal)frame=requestAnimationFrame(drawServices);
   else previousTick=0;
 }
 const resizeServices=new ResizeObserver(([entry])=>{
   const w=entry.contentRect.width;
   if(lastGridWidth!==w){lastGridWidth=w;wrapIntros()}
   scheduleServices();
 });
 resizeServices.observe(grid);
 document.fonts.ready.then(()=>{wrapIntros();scheduleServices()});
 addEventListener('scroll',scheduleServices,{passive:true});
 addEventListener('resize',scheduleServices);
 addEventListener('pageshow',scheduleServices);
 motion.addEventListener('change',scheduleServices);
 scheduleServices();
 function revealSection(next){
   if(current===next)return;

   current=next;
   if(next)grid.dataset.open=next.querySelector('.service-list').id;
   else delete grid.dataset.open;
   for(const section of sections){
     const visible=section===next;
     section.classList.toggle('open',visible);
     section.querySelector('.service-toggle').setAttribute('aria-expanded',visible);
     section.querySelector('.service-list').inert=!visible;
   }
 }
 // Only follow a real mouse movement. Shifting columns must not trigger each other.
 grid.addEventListener('pointermove',e=>{
   if(phone.matches||e.pointerType!=='mouse'||e.buttons)return;
   const section=e.target.closest('.service');
   if(!section)return;
   if(current!==section){revealSection(section);return}

 });
 grid.addEventListener('pointerleave',e=>{
   if(!phone.matches&&e.pointerType==='mouse')revealSection(null);
 });
 grid.addEventListener('click',e=>{
   const section=e.target.closest('.service');
   if(!section)return;
   if(!e.target.closest('.service-toggle'))return;
   const hover=!phone.matches&&e.pointerType==='mouse'&&e.detail!==0;
   revealSection(!hover&&current===section?null:section);
 });
 grid.addEventListener('focusout',e=>{
   if(e.relatedTarget&&!grid.contains(e.relatedTarget))revealSection(null);
 });
 grid.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&current){
     current.querySelector('.service-toggle').focus({preventScroll:true});
     revealSection(null);
   }
 });
 document.addEventListener('pointerdown',e=>{
   if(current&&!grid.contains(e.target))revealSection(null);
 },{passive:true});

 // Backstage stills. Individual translation, scale and rotation let a drag interrupt any phase.
 const photos=["assets/90ddad8f851fbbc1.webp", "assets/1b5c21b6b356b2b9.webp", "assets/29f11c2e59142257.webp", "assets/6d9cc013ec42cb64.webp", "assets/8477ff844e6b12de.webp", "assets/ef9089b2e7cc091d.webp", "assets/6b2f563c44520293.webp", "assets/bcc0f7d479afe91c.webp", "assets/7f74241ba9db2516.webp", "assets/58d9a6699a56c1dd.webp", "assets/228da6e32c54c495.webp", "assets/9a2b390e5980548b.webp", "assets/94dd90ed1d74b461.webp", "assets/002365a23bb341d3.webp", "assets/8ff4bb333d36f433.webp", "assets/6fba3e9a9e178034.webp", "assets/109349aefbda8c9d.jpeg"],about=$('#about'),trail=$('.trail');
 const photoLoader=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return;
   photoLoader.disconnect();
   for(const src of photos){const pic=new Image();pic.decoding="async";pic.fetchPriority="low";pic.src=src}
 },{rootMargin:'700px 0px'});
 photoLoader.observe(about);
 let cursor=0,last,drag,auto=[],inside=false;
 const touch=matchMedia('(hover:none), (pointer:coarse)');
 const bounds=(n,a,b)=>Math.max(a,Math.min(n,b));
 const place=(el,x,y)=>{el.style.translate=x+'px '+y+'px'};
 const pos=el=>getComputedStyle(el).translate.split(' ').map(parseFloat);
 const tilt=()=>Math.random()*24-12;
 function drop(el,delay=0,base=trail.clientHeight){
   const [x,y]=pos(el),a=tilt(),r=Math.abs(a)*Math.PI/180,w=el.offsetWidth,h=el.offsetHeight;
   const floor=base-(h+h*Math.cos(r)+w*Math.sin(r))/2-1;
   const hop=bounds((floor-y)*.015,2,6);
   const attrs={delay,fill:'forwards'};
   const at=v=>x+'px '+v+'px';
   el.animate([{rotate:getComputedStyle(el).rotate},{rotate:a+'deg'}],{...attrs,duration:900,easing:'cubic-bezier(.22,.74,.34,1)'});
   el.animate([{translate:at(y),offset:0,easing:'cubic-bezier(.57,0,.87,.34)'},{translate:at(floor),offset:400/720,easing:'ease-out'},{translate:at(floor-hop),offset:560/720,easing:'ease-in'},{translate:at(floor)}],{...attrs,duration:720});
   el.animate([{opacity:1},{opacity:0}],{delay:delay+1920,duration:600,fill:'forwards'}).onfinish=()=>el.remove();
 }
 function spawn(x,y,base){
   if(motion.matches||drag)return;
   const el=new Image(),i=cursor++%photos.length;
   el.className='shot'+(i===1?' landscape':'');
   el.draggable=false;el.alt='';el.decoding='async';el.src=photos[i];
   trail.append(el);
   const w=el.offsetWidth,h=el.offsetHeight;
   place(el,bounds(x-w/2,4,trail.clientWidth-w-4),bounds(y-40,0,trail.clientHeight-h-12));
   el.style.rotate=tilt()*.3+'deg';
   el.animate([
     {scale:'.48',clipPath:'inset(0 15%)'},
     {scale:'1',clipPath:'inset(0 0%)'}
   ],{duration:790,easing:'cubic-bezier(.2,.62,.22,1)'});
   el.animate([{opacity:0},{opacity:1}],{duration:145,easing:'ease-out'});
   if(base)el.classList.add('intro-shot');
   drop(el,625,base);
   if(trail.childElementCount>(phone.matches?5:10))trail.firstElementChild.remove();
   el.onpointerdown=e=>{
     if(e.button||drag)return;
     e.stopPropagation();
     const [x,y]=pos(el),rot=getComputedStyle(el).rotate;
     el.getAnimations().forEach(a=>a.cancel());
     el.style.rotate=rot;place(el,x,y);
     drag={el,id:e.pointerId,x:e.clientX-x,y:e.clientY-y};
     el.setPointerCapture(e.pointerId);el.style.zIndex=1;
   };
   el.onpointermove=e=>{
     if(drag?.el===el&&drag.id===e.pointerId)place(el,bounds(e.clientX-drag.x,0,trail.clientWidth-w),bounds(e.clientY-drag.y,0,trail.clientHeight-h));
   };
   el.onlostpointercapture=()=>{
     if(drag?.el!==el)return;
     drag=last=null;el.style.zIndex=0;drop(el);
   };
 }
 function trace(e){
   if(drag||motion.matches)return;
   const box=about.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
   if(!last||Math.hypot(last.x-x,last.y-y)>90){
     spawn(x,y);last={x,y};
   }
 }
 about.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')trace(e)});
 about.addEventListener('pointerleave',()=>last=null);
 let tap=null;
 about.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&e.isPrimary){last=null;tap=e}});
 about.addEventListener('pointercancel',()=>{tap=null;last=null});
 about.addEventListener('pointerup',e=>{
   if(tap&&tap.pointerId===e.pointerId&&Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)<10)trace(e);
   tap=null;last=null
 });
 function intro(){
   auto.forEach(clearTimeout);auto=[];
   if(!inside||motion.matches||!touch.matches)return;
   const base=about.querySelector('.copy').offsetTop-18;
   if(base<175)return;
   [.24,.76,.49].forEach((x,i)=>auto.push(setTimeout(()=>spawn(x*trail.clientWidth,Math.max(108,base*.42),base),i*245)));
 }
 function motionMode(){
   drag=last=null;trail.replaceChildren();
   if(motion.matches) photos.forEach(src=>{let im=new Image();im.src=src;im.alt='';im.loading='lazy';trail.append(im)});
   intro();
 }
 motion.addEventListener('change',motionMode);
 motionMode();
 new IntersectionObserver(([entry])=>{
   const active=entry.intersectionRatio>=.38;
   if(active!==inside){inside=active;intro()}
 },{threshold:[0,.38]}).observe(about);
 const paths=[
  ['Обсудить проект','Какие услуги вас интересуют?',['Продакшн полного цикла','Препродакшн','Продакшн','Постпродакшн','Другое'],'Расскажите о вашем проекте','Задача, предполагаемые сроки и бюджет','Ссылка на бриф или референсы'],
  ['Присоединиться к команде','В каком направлении вы работаете?',['Режиссура','Операторская работа','Продюсирование','Монтаж','Цветокоррекция','Саунд-дизайн','Motion Design','Другое'],'Расскажите о себе и своём опыте','Специализация, опыт работы и интересующие проекты','Ссылка на резюме или портфолио'],
  ['Предложить сотрудничество','Какое сотрудничество вам интересно?',['Совместный проект','Партнёрство','Другое'],'Расскажите о вашем предложении','Опишите идею и формат сотрудничества','Ссылка на материалы']
 ];
 const form=$('#brief'),nameInput=$('#person'),reply=$('#reply'),consent=$('#consent'),details=$('#details'),url=$('#url'),heading=$('#question'),status=$('#status'),back=$('#back'),next=$('#brief-next');
 const drafts=paths.map(()=>({topic:'',text:'',url:''}));
 let page=1,branch=-1,busy=false;
 function options(parent,items,chosen,onPick){
   parent.replaceChildren();
   parent.classList.toggle('short',items.length<=3);
   items.forEach((value,i)=>{
     const btn=document.createElement('button');btn.type='button';btn.textContent=value;
     if(value==='Предложить сотрудничество')btn.classList.add('partnership-choice');
     btn.setAttribute('aria-pressed',chosen===value);
     btn.onclick=()=>onPick(i);
     parent.append(btn);
   });
 }
 function view(step,outcome=''){
   page=step;form.dataset.page=step;status.replaceChildren();
   const route=paths[branch],draft=drafts[branch];
   heading.textContent=['','Давайте посотрудничаем','Как будем сотрудничать?',route?.[1],route?.[3],'Как с вами связаться?',outcome][step];
   form.querySelectorAll('[data-step]').forEach(el=>{el.hidden=Number(el.dataset.step)!==step});
   if(step===2)options($('#purposes'),paths.map(r=>r[0]),route?.[0],i=>{branch=i;view(3)});
   if(step===3)options($('#directions'),route[2],draft.topic,i=>{draft.topic=route[2][i];view(4)});
   if(step===4){
     details.placeholder=route[4];url.placeholder=route[5]+' (необязательно)';
     [details,url].forEach(el=>el.setAttribute('aria-label',el.placeholder));
     details.value=draft.text;url.value=draft.url;
   }
   $('#counter').textContent=step<=5?step+'/5':'';
   back.hidden=step===1||step===6;next.hidden=step===2||step===3;
   next.textContent=step===6?'Заполнить снова':step===5?'Отправить':'Дальше';
   if(!motion.matches)form.querySelector('.fields').animate([{opacity:0,translate:'0 7px'},{opacity:1,translate:'0 0'}],{duration:285,easing:'ease-out'});
   heading.focus({preventScroll:true});
   const box=form.getBoundingClientRect();
   if(box.top<60||box.top>innerHeight*.45)footer.scrollIntoView({behavior:motion.matches?'instant':'smooth'});
 }
 function remember(){
   if(page===4)Object.assign(drafts[branch],{text:details.value,url:url.value});
 }
 back.onclick=()=>{if(!busy){remember();view(page-1)}};
 function invalid(field,message){status.textContent=message;field.focus();field.setAttribute('aria-invalid','true')}
 form.oninput=e=>{status.replaceChildren();e.target.removeAttribute('aria-invalid')};
 form.onsubmit=async e=>{
   e.preventDefault();
   if(busy)return;
   if(page===6){
     form.reset();branch=-1;drafts.forEach(d=>Object.assign(d,{topic:'',text:'',url:''}));
     form.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));view(1);return;
   }
   if(page===1){
     if(!nameInput.value.trim())return invalid(nameInput,'Введите ваше имя.');
     view(2);return;
   }
   if(page===4){
     if(!details.value.trim())return invalid(details,'Добавьте короткое описание.');
     let link=url.value.trim();
     if(link){
       if(!/^[a-z]+:/i.test(link))link='https://'+link;
       try{
         const u=new URL(link);
         if(!['http:','https:'].includes(u.protocol)||!u.hostname.includes('.')||u.username||u.password||link.length>500)throw Error();
         url.value=link;
       }catch{return invalid(url,'Проверьте ссылку или оставьте поле пустым.')}
     }
     remember();view(5);return;
   }
   if(page!==5)return;
   const contact=reply.value.trim();
   if(!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(contact)&&! /^(?:@|(?:https?:\/\/)?t\.me\/)[a-z][a-z0-9_]{3,31}\/?$/i.test(contact))return invalid(reply,'Укажите email, @username или ссылку t.me/username.');
   if(!consent.checked)return invalid(consent,'Подтвердите согласие на обработку данных.');
   const data={name:nameInput.value.trim(),purpose:paths[branch][0],...drafts[branch],contact,consent:true};
   if(location.protocol==='file:'){
     status.textContent='Для отправки заявки откройте сайт через сервер.';
     return;
   }
   busy=true;form.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=true);
   status.textContent='Отправляем…';
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);
   try{
     const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:controller.signal});
     if(!response.ok||(await response.json()).ok!==true)throw Error();
     view(6,'Спасибо за обращение!');
   }catch{
     status.textContent='Не удалось отправить заявку. Попробуйте ещё раз чуть позже.';
   }finally{
     clearTimeout(timer);busy=false;form.querySelectorAll('button,input,textarea').forEach(el=>el.disabled=false);
   }
 };
})();

