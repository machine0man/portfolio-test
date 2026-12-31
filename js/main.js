// Terminal branch: matrix-style data rain on #bg
const c=document.getElementById('bg');if(c){const x=c.getContext('2d');let W,H,cols,drops;
const chars='01SQLPYTHONUNITYXR<>/{}[]$#@';
function resize(){W=c.width=innerWidth;H=c.height=innerHeight;cols=Math.floor(W/22);drops=Array.from({length:cols},()=>Math.random()*-60)}
addEventListener('resize',resize);resize();
setInterval(()=>{x.fillStyle='rgba(7,10,15,.16)';x.fillRect(0,0,W,H);x.font='15px JetBrains Mono,monospace';
for(let i=0;i<cols;i++){const ch=chars[Math.floor(Math.random()*chars.length)];
x.fillStyle=Math.random()<.08?'#38e1ff':'rgba(61,255,143,.55)';x.fillText(ch,i*22,drops[i]*22);
if(drops[i]*22>H&&Math.random()>.976)drops[i]=0;drops[i]+=.55}},55)}
document.querySelectorAll('.toggle').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.toggle').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
document.querySelectorAll('.skills').forEach(s=>s.style.display='none');document.getElementById(btn.dataset.target).style.display='grid'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const roles=['Data Analyst','Unity / XR Developer','SQL · Python · Power BI','Meta Quest VR Builder'];let ri=0,ci=0,del=false;const el=document.getElementById('role');
(function type(){let word=roles[ri];el.textContent=word.slice(0,ci);if(!del){ci++;if(ci>word.length){del=true;return setTimeout(type,1300)}}else{ci--;if(ci===0){del=false;ri=(ri+1)%roles.length}}setTimeout(type,del?38:72)})();
