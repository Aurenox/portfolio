
const root=document;const modal=root.querySelector('#projectModal');const details={
scoreup:['ScoreUp','AI-assisted exam preparation with Django and Google Gemini. Generates question types from uploaded study notes, supports written/drawing or handwritten-PDF answers, and returns estimated feedback. Repository: https://github.com/Aurenox/ScoreUp'],
roomverse:['ROOMVERSE AI','An AI detective game built around scene observation, visual memory and reasoning. Gemini generates stories and questions from case evidence; a local puzzle engine provides fallback rounds. Repository: https://github.com/Aurenox/ROOMVERSE-AI'],
l2gether:['L2gether','Your contribution was collaborative hackathon work. The project is a temporary collaborative coding studio with a shareable room, code editor, live preview, chat and whiteboard sharing. Repository: https://github.com/Aurenox/L2gether'],
wildora:['Wildora','Hackathon project: an AI-powered wildlife discovery experience. Users upload wildlife photos for species identification, learn about habitat and conservation, earn XP and badges, and explore a biodiversity atlas. Repository: https://github.com/Aurenox/wildora'],
hamster:['Hamster Therapy','A playful TinkerHub-style experimental project using webcam face detection and expression exercises to create a humorous Malayalam-themed gallery. Repository: https://github.com/Aurenox/hamster-therapy'],
careerai:['CareerAI','Django-based career guidance using a rule-based engine, Scikit-learn Random Forest recommendations, personalized career roadmaps and a Google Gemini AI career advisor. Repository: https://github.com/Aurenox/careerai'],
nlp:['Python NLP Chatbot','Readme summary: a beginner-friendly progression through text preprocessing (tokenization, lemmatization and stopword removal), basic rule-based replies, NLTK pattern matching and machine-learning intent classification. Technologies include Python, NLTK, Scikit-learn and NumPy. Repository: https://github.com/Aurenox/python-nlp-chatbot']
}
function closeModal(){modal.classList.remove('open');document.body.style.overflow=''}
root.querySelectorAll('[data-project]').forEach(btn=>btn.addEventListener('click',()=>{const d=details[btn.dataset.project];root.querySelector('#modalTitle').textContent=d[0];root.querySelector('#modalText').textContent=d[1];const repo=d[1].match(/Repository: (https:\/\/github\.com\/[^\s]+)/);const repoLink=root.querySelector('#repoLink');repoLink.href=repo?repo[1]:'#';repoLink.style.display=repo?'inline-flex':'none';modal.classList.add('open');document.body.style.overflow='hidden'}));
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});modal.querySelector('.close').addEventListener('click',closeModal);modal.querySelector('.close-secondary').addEventListener('click',closeModal);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeModal()});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible')}else{entry.target.classList.remove('visible')}}),{threshold:.14,rootMargin:'0px 0px -8% 0px'});root.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const card=root.querySelector('.portrait-wrap');card.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.querySelector('.portrait').style.transform=`translateY(-5px) rotateY(${x*7}deg) rotateX(${-y*5}deg)`});card.addEventListener('pointerleave',()=>card.querySelector('.portrait').style.transform='')}

const cvModal=document.querySelector('#cvModal');
function closeCV(){cvModal.classList.remove('open');document.body.style.overflow=''}
document.querySelectorAll('.cv-open').forEach(b=>b.addEventListener('click',()=>{cvModal.classList.add('open');document.body.style.overflow='hidden'}));
cvModal.addEventListener('click',e=>{if(e.target===cvModal)closeCV()});
cvModal.querySelector('.cv-close').addEventListener('click',closeCV);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cvModal.classList.contains('open'))closeCV()});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const hero=document.querySelector('.hero');let previousY=window.scrollY;let parallaxFrame=0;
 window.addEventListener('scroll',()=>{const currentY=window.scrollY;const movingDown=currentY>previousY;previousY=currentY;cancelAnimationFrame(parallaxFrame);
  if(movingDown){parallaxFrame=requestAnimationFrame(()=>{const y=Math.min(currentY,700);hero.style.setProperty('--hero-y',`${y*.12}px`);hero.style.setProperty('--hero-x',`${Math.sin(y*.002)*12}px`)})}
  else{hero.style.setProperty('--hero-y','0px');hero.style.setProperty('--hero-x','0px')}
 },{passive:true});
 document.querySelectorAll('.project,.glass').forEach((el,i)=>{el.style.setProperty('--depth',i%3+1)});
}



// Fine, slow-moving constellation network with gentle cursor repulsion.
(()=>{
 const canvas=document.getElementById('constellation-canvas');
 if(!canvas)return;
 const ctx=canvas.getContext('2d');
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let w=0,h=0,dpr=1,particles=[],raf=0,last=0;
 const pointer={x:-9999,y:-9999,active:false};
 const GOLD={r:221,g:170,b:36};
 const spacing=window.innerWidth<700?92:118;
 function resize(){
   dpr=Math.min(window.devicePixelRatio||1,1.7);
   w=window.innerWidth;h=window.innerHeight;
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
   canvas.style.width=w+'px';canvas.style.height=h+'px';
   ctx.setTransform(dpr,0,0,dpr,0,0);
   const count=Math.min(105,Math.max(30,Math.round(w*h/(spacing*spacing))));
   particles=Array.from({length:count},()=>({
     x:Math.random()*w,y:Math.random()*h,
     vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,
     r:Math.random()*1.25+.8,phase:Math.random()*Math.PI*2
   }));
 }
 function move(e){pointer.x=e.clientX;pointer.y=e.clientY;pointer.active=true}
 function leave(){pointer.active=false}
 window.addEventListener('resize',resize,{passive:true});
 window.addEventListener('pointermove',move,{passive:true});
 window.addEventListener('pointerleave',leave,{passive:true});
 function frame(t){
   raf=requestAnimationFrame(frame);
   if(reduce && t-last<1000/12)return;
   const dt=Math.min((t-last||16)/16,2);last=t;
   ctx.clearRect(0,0,w,h);
   const reach=window.innerWidth<700?105:138;
   for(let i=0;i<particles.length;i++){
     const p=particles[i];
     // Very slow, continuous ambient floating when the cursor is away.
     // A subtle wave keeps the constellation alive even after velocity settles.
     const floatSpeed = 0.00032;
     const ambientX = Math.sin(t*floatSpeed + p.phase) * 0.035;
     const ambientY = Math.cos(t*floatSpeed*0.83 + p.phase*1.37) * 0.032;
     p.x+=(p.vx + ambientX)*dt;
     p.y+=(p.vy + ambientY)*dt;
     // The cursor gently pushes points away; force fades with distance.
     if(pointer.active){
       const dx=p.x-pointer.x,dy=p.y-pointer.y,dist=Math.hypot(dx,dy)||1;
       const radius=155;
       if(dist<radius){
         // Smoothly push nearby nodes away from the cursor.
         const influence=1-dist/radius;
         const force=influence*.095*dt;
         p.vx+=(dx/dist)*force;p.vy+=(dy/dist)*force;
       }
     }
     // Damping keeps the response controlled and low-speed.
     p.vx*=.992;p.vy*=.992;
     const max=.42,mag=Math.hypot(p.vx,p.vy);
     if(mag>max){p.vx=p.vx/mag*max;p.vy=p.vy/mag*max}
     if(p.x<-8)p.x=w+8;if(p.x>w+8)p.x=-8;
     if(p.y<-8)p.y=h+8;if(p.y>h+8)p.y=-8;
   }
   // Connect each point to a few nearby nodes, not to every point.
   for(let i=0;i<particles.length;i++){
     const a=particles[i];let linked=0;
     for(let j=i+1;j<particles.length&&linked<3;j++){
       const b=particles[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
       if(d<reach){
         // Break the web around the cursor: nearby connections fade out,
         // while the displaced nodes reconnect to their nearest neighbours.
         const cursorRadius=132;
         const da=pointer.active?Math.hypot(a.x-pointer.x,a.y-pointer.y):Infinity;
         const db=pointer.active?Math.hypot(b.x-pointer.x,b.y-pointer.y):Infinity;
         const nearCursor=Math.min(da,db);
         if(nearCursor<cursorRadius) continue;
         const alpha=(1-d/reach)*.34;
         ctx.strokeStyle=`rgba(${GOLD.r},${GOLD.g},${GOLD.b},${alpha})`;
         ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();linked++;
       }
     }
   }
   for(const p of particles){
     const glow=pointer.active&&Math.hypot(p.x-pointer.x,p.y-pointer.y)<145;
     ctx.beginPath();ctx.arc(p.x,p.y,glow?p.r+0.5:p.r,0,Math.PI*2);
     ctx.fillStyle=glow?'rgba(255,205,72,.95)':'rgba(218,164,30,.82)';ctx.fill();
   }
 }
 resize();
 if(reduce){
   // A restrained static network for reduced-motion preferences.
   last=performance.now();frame(last);
 }else{
   raf=requestAnimationFrame(frame);
 }
 window.addEventListener('pagehide',()=>cancelAnimationFrame(raf),{once:true});
})();
