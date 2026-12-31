document.querySelectorAll('.toggle').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.toggle').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
document.querySelectorAll('.skills').forEach(s=>s.style.display='none');document.getElementById(btn.dataset.target).style.display='grid'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const roles=['Data Analyst','Unity / XR Developer','SQL · Python · Power BI','Meta Quest VR Builder'];let ri=0,ci=0,del=false;const el=document.getElementById('role');
(function type(){let word=roles[ri];el.textContent=word.slice(0,ci);if(!del){ci++;if(ci>word.length){del=true;return setTimeout(type,1300)}}else{ci--;if(ci===0){del=false;ri=(ri+1)%roles.length}}setTimeout(type,del?38:72)})();

// falling marigold petals
for(let i=0;i<18;i++){const m=document.createElement('div');m.className='marigold';
m.style.left=Math.random()*100+'vw';m.style.animationDuration=(18+Math.random()*16)+'s';
m.style.animationDelay=(-Math.random()*14)+'s';const sz=9+Math.random()*14;m.style.width=sz+'px';m.style.height=sz+'px';
if(i%2)m.classList.add('leafy');document.body.appendChild(m)}
// header scroll animation
addEventListener('scroll',()=>{document.querySelector('header').classList.toggle('scrolled',scrollY>40)},{passive:true});
// banyan becomes clearer at Let's Connect
const contactEl=document.querySelector('.contact');
if(contactEl)new IntersectionObserver(es=>es.forEach(e=>document.body.classList.toggle('at-contact',e.isIntersecting)),{threshold:.35}).observe(contactEl);
// same clear-tree transition at beginning
const heroEl=document.querySelector('.hero');
if(heroEl)new IntersectionObserver(es=>es.forEach(e=>document.body.classList.toggle('at-hero',e.isIntersecting)),{threshold:.35}).observe(heroEl);
