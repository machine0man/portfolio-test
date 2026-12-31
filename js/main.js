// Autumn leaves + dandelion seeds — slow, curved, natural flight, 3D depth
let mouseX=0,mouseY=0;addEventListener('pointermove',e=>{mouseX=(e.clientX/innerWidth-.5);mouseY=(e.clientY/innerHeight-.5)});
function makeLayer(id,count,front){
 const c=document.getElementById(id),x=c.getContext('2d');let W,H,P=[];
 const colors=['#9a3412','#c2410c','#ea580c','#d97706','#b45309','#f59e0b','#a16207'];
 function resize(){W=c.width=innerWidth;H=c.height=innerHeight}
 addEventListener('resize',resize);resize();
 for(let i=0;i<count;i++){const dandelion=Math.random()<.3;const depth=front?.65+Math.random()*.35:.15+Math.random()*.5;
  P.push({x:Math.random()*W,y:Math.random()*H,depth,
  s:(dandelion?5+Math.random()*7:5+Math.random()*9)*(0.55+depth), // small leaves
  t:Math.random()*1000,phase:Math.random()*6.28,phase2:Math.random()*6.28,
  fall:.10+Math.random()*.22,drift:(Math.random()-.35)*.22,curve:.35+Math.random()*.75,curveSpeed:.0016+Math.random()*.0028,
  rot:Math.random()*6.28,vr:(Math.random()-.5)*.006,flip:Math.random()*6.28,flipSpeed:.008+Math.random()*.014,
  color:colors[i%colors.length],dandelion,alpha:(front?.5:.28)+depth*.45})}
 function leaf(p,px,py){const squash=Math.abs(Math.cos(p.flip))*.82+.18; // 3D flip
  x.save();x.translate(px,py);x.rotate(p.rot);x.scale(squash,1);x.globalAlpha=p.alpha;
  const g=x.createLinearGradient(0,-p.s,0,p.s);g.addColorStop(0,p.color);g.addColorStop(1,'#7c2d12');x.fillStyle=g;
  // maple-ish pointed leaf
  x.beginPath();const s=p.s;
  x.moveTo(0,-s);x.lineTo(s*.28,-s*.38);x.lineTo(s*.92,-s*.55);x.lineTo(s*.55,-s*.05);x.lineTo(s*.95,s*.28);x.lineTo(s*.38,s*.34);x.lineTo(s*.45,s*.9);x.lineTo(0,s*.55);x.lineTo(-s*.45,s*.9);x.lineTo(-s*.38,s*.34);x.lineTo(-s*.95,s*.28);x.lineTo(-s*.55,-s*.05);x.lineTo(-s*.92,-s*.55);x.lineTo(-s*.28,-s*.38);x.closePath();x.fill();
  x.strokeStyle='rgba(70,30,8,.6)';x.lineWidth=.8;x.beginPath();x.moveTo(0,-s*.8);x.lineTo(0,s*1.25);x.stroke();x.restore()}
 function seed(p,px,py){x.save();x.translate(px,py);x.rotate(Math.sin(p.flip)*.35);x.globalAlpha=p.alpha;
  x.strokeStyle='rgba(255,253,247,.95)';x.lineWidth=.8;
  for(let a=0;a<16;a++){const t=a/16*6.283;const len=p.s*(0.85+Math.sin(t*3+p.flip)*.12);
   x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(Math.cos(t)*len*.55,Math.sin(t)*len*.4-1.5,Math.cos(t)*len,Math.sin(t)*len*.68);x.stroke();
   x.beginPath();x.arc(Math.cos(t)*len,Math.sin(t)*len*.68,1,0,7);x.fillStyle='rgba(255,253,247,.9)';x.fill()}
  x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(1.5,p.s*.7,0,p.s*1.35);x.strokeStyle='rgba(120,90,60,.85)';x.stroke();
  x.fillStyle='#7a5a38';x.beginPath();x.ellipse(0,p.s*1.45,1.8,3.6,0,0,7);x.fill();x.restore()}
 (function tick(){x.clearRect(0,0,W,H);
  P.forEach(p=>{p.t+=1;
   // slow curved flight: layered sine curves + gentle wind gusts, not straight falling
   const gust=Math.sin(p.t*.0016+p.phase2)*.22;
   p.x+=p.drift+gust+Math.sin(p.t*p.curveSpeed*6.28+p.phase)*p.curve*.55;
   p.y+=p.fall+Math.cos(p.t*p.curveSpeed*4.4+p.phase2)*.16; // rises and dips slightly
   p.rot+=p.vr+Math.sin(p.t*.004+p.phase)*.0016;p.flip+=p.flipSpeed;
   if(p.y>H+40){p.y=-40;p.x=Math.random()*W} if(p.x<-50)p.x=W+40; if(p.x>W+50)p.x=-40;
   const px=p.x-mouseX*34*p.depth, py=p.y-mouseY*22*p.depth; // 3D parallax
   p.dandelion?seed(p,px,py):leaf(p,px,py)});
  requestAnimationFrame(tick)})();
}
makeLayer('leaves-back',70,false);
makeLayer('leaves-front',34,true);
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
