// particle background
const c=document.getElementById('bg'),x=c.getContext('2d');let W,H,P=[];
function resize(){W=c.width=innerWidth;H=c.height=innerHeight;P=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*2+1}))}
addEventListener('resize',resize);resize();
(function tick(){x.clearRect(0,0,W,H);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle='rgba(46,204,113,.65)';x.fill()});
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<125){x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.strokeStyle=`rgba(56,189,248,${(1-d/125)*.28})`;x.stroke()}}
requestAnimationFrame(tick)})();
// skill toggles
document.querySelectorAll('.toggle').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.toggle').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
document.querySelectorAll('.skills').forEach(s=>s.style.display='none');document.getElementById(btn.dataset.target).style.display='grid'});
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// typing roles
const roles=['Data Analyst','Unity / XR Developer','SQL · Python · Power BI','Meta Quest VR Builder'];let ri=0,ci=0,del=false;const el=document.getElementById('role');
(function type(){let word=roles[ri];el.textContent=word.slice(0,ci);if(!del){ci++;if(ci>word.length){del=true;return setTimeout(type,1300)}}else{ci--;if(ci===0){del=false;ri=(ri+1)%roles.length}}setTimeout(type,del?38:72)})();
