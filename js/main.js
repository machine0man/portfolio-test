// Autumn leaves + dandelion seeds, back and front layers
function makeLayer(id,count,front){
 const c=document.getElementById(id),x=c.getContext('2d');let W,H,P=[];
 const colors=['#c2410c','#ea580c','#d97706','#b45309','#9a3412','#f59e0b'];
 function resize(){W=c.width=innerWidth;H=c.height=innerHeight}
 addEventListener('resize',resize);resize();
 for(let i=0;i<count;i++){const dandelion=Math.random()<.32;
  P.push({x:Math.random()*W,y:Math.random()*H,s:front?14+Math.random()*30:7+Math.random()*16,
  vy:.35+Math.random()*.9,vx:-.6+Math.random()*1.1,rot:Math.random()*6.28,vr:(Math.random()-.5)*.03,
  sway:Math.random()*6.28,swaySpeed:.008+Math.random()*.02,color:colors[i%colors.length],dandelion,alpha:front?.55+Math.random()*.4:.35+Math.random()*.45})}
 function leaf(p){x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.globalAlpha=p.alpha;x.fillStyle=p.color;
  x.beginPath();x.moveTo(0,-p.s);x.bezierCurveTo(p.s*.85,-p.s*.35,p.s*.65,p.s*.75,0,p.s);x.bezierCurveTo(-p.s*.65,p.s*.75,-p.s*.85,-p.s*.35,0,-p.s);x.fill();
  x.strokeStyle='rgba(90,40,10,.55)';x.lineWidth=1.2;x.beginPath();x.moveTo(0,-p.s);x.lineTo(0,p.s*1.15);x.stroke();x.restore()}
 function seed(p){x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.globalAlpha=p.alpha;x.strokeStyle='rgba(255,252,245,.95)';x.lineWidth=1.1;
  for(let a=0;a<12;a++){const t=a/12*6.28;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(t)*p.s,Math.sin(t)*p.s*.72);x.stroke()}
  x.beginPath();x.moveTo(0,0);x.lineTo(0,p.s*1.25);x.stroke();x.fillStyle='#8a6a4a';x.beginPath();x.ellipse(0,p.s*1.35,2.2,4,0,0,7);x.fill();x.restore()}
 (function tick(){x.clearRect(0,0,W,H);P.forEach(p=>{p.sway+=p.swaySpeed;p.x+=p.vx+Math.sin(p.sway)*.8;p.y+=p.vy;p.rot+=p.vr;
  if(p.y>H+50){p.y=-50;p.x=Math.random()*W} if(p.x<-60)p.x=W+50; if(p.x>W+60)p.x=-50;
  p.dandelion?seed(p):leaf(p)});requestAnimationFrame(tick)})();
}
makeLayer('leaves-back',55,false);
makeLayer('leaves-front',26,true);
// skill toggles
document.querySelectorAll('.toggle').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.toggle').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
document.querySelectorAll('.skills').forEach(s=>s.style.display='none');document.getElementById(btn.dataset.target).style.display='grid'});
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// typing roles
const roles=['Data Analyst','Unity / XR Developer','SQL · Python · Power BI','Meta Quest VR Builder'];let ri=0,ci=0,del=false;const el=document.getElementById('role');
(function type(){let word=roles[ri];el.textContent=word.slice(0,ci);if(!del){ci++;if(ci>word.length){del=true;return setTimeout(type,1300)}}else{ci--;if(ci===0){del=false;ri=(ri+1)%roles.length}}setTimeout(type,del?38:72)})();
// Ambient autumn music (WebAudio, generated — no file needed) + mute button
let audioCtx=null,master=null,musicOn=false,musicTimer=null;
const notes=[261.63,293.66,329.63,392,440,523.25,587.33,659.25];let step=0;
function playNote(){if(!musicOn||!audioCtx)return;const t=audioCtx.currentTime;
 const seq=[0,2,4,7,4,2,1,2,0,4,5,4,2,1,0,-1];const idx=seq[step%seq.length];step++;
 if(idx>=0){const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=notes[idx];
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.14,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+2.4);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+2.5);
  const o2=audioCtx.createOscillator(),g2=audioCtx.createGain();o2.type='triangle';o2.frequency.value=notes[idx]/2;
  g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(.05,t+.1);g2.gain.exponentialRampToValueAtTime(.0001,t+3);
  o2.connect(g2);g2.connect(master);o2.start(t);o2.stop(t+3.1)}
 musicTimer=setTimeout(playNote,620)}
async function toggleMusic(force){
 const btn=document.getElementById('musicBtn');
 if(!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)();master=audioCtx.createGain();master.gain.value=.8;
  const delay=audioCtx.createDelay();delay.delayTime.value=.28;const fb=audioCtx.createGain();fb.gain.value=.25;
  master.connect(audioCtx.destination);master.connect(delay);delay.connect(fb);fb.connect(delay);delay.connect(audioCtx.destination)}
 if(musicOn&&force!==true){musicOn=false;clearTimeout(musicTimer);await audioCtx.suspend();btn.textContent='♪ Play music';return}
 await audioCtx.resume();musicOn=true;btn.textContent='♪ Mute music';playNote()}
document.getElementById('musicBtn').addEventListener('click',()=>toggleMusic());
// browsers block autoplay with sound: try, and start on first interaction if blocked
toggleMusic(true).catch(()=>{});
addEventListener('pointerdown',function once(){if(!musicOn)toggleMusic(true);removeEventListener('pointerdown',once)},{once:false});
