/* Swap in real media: paste hosted URLs here (hero video must be muted, MP4). Leave "" to keep the animated artwork. */
const MEDIA={heroVideo:"",images:{home:"images/service-home.jpg",office:"images/service-office.jpg",services:"images/service-specialist.jpg",equipment:"images/service-equipment.jpg"}};
if(MEDIA.heroVideo){const v=document.createElement('video');Object.assign(v,{src:MEDIA.heroVideo,autoplay:true,muted:true,loop:true,playsInline:true});document.querySelector('.hero').prepend(v)}
for(const k in MEDIA.images){if(MEDIA.images[k]){const m=document.querySelector('[data-img="'+k+'"]');m.style.backgroundImage='url("'+MEDIA.images[k]+'")';m.innerHTML=''}}


/* WhatsApp quote link */
const F=['n','p','s','m'].map(i=>document.getElementById(i)),A=document.getElementById('send');
function wa(){A.href='https://wa.me/971529687458?text='+encodeURIComponent('Hello Majed Jumaa Cleaning Services,\nName: '+F[0].value+'\nPhone: '+F[1].value+'\nService: '+F[2].value+'\n'+F[3].value)}
F.forEach(e=>e.addEventListener('input',wa));wa();

/* Hero background: rising bubbles and twinkling sparkles */
const cv=document.getElementById('fx'),c=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let P=[],lx=0,ly=0,W,H,D=Math.min(devicePixelRatio||1,2),B=[],S=[],t=0;
function init(){const r=cv.parentNode.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;c.setTransform(D,0,0,D,0,0);
B=Array.from({length:Math.round(W/26)},()=>({x:Math.random()*W,y:Math.random()*H,r:4+Math.random()*26,v:.25+Math.random()*.8,p:Math.random()*6.3,a:.12+Math.random()*.25}));
S=Array.from({length:28},(_,i)=>({x:Math.random()*W,y:Math.random()*H,s:3+Math.random()*8,p:Math.random()*6.3,g:i%4==0}))}
function star(s,a){c.save();c.translate(s.x,s.y);c.globalAlpha=a;c.fillStyle=s.g?'#c9a24d':'#e6c97c';c.beginPath();c.moveTo(0,-s.s);c.quadraticCurveTo(0,0,s.s,0);c.quadraticCurveTo(0,0,0,s.s);c.quadraticCurveTo(0,0,-s.s,0);c.quadraticCurveTo(0,0,0,-s.s);c.fill();c.restore()}
function draw(){t+=.016;c.clearRect(0,0,W,H);
for(const b of B){b.y-=b.v;b.x+=Math.sin(t+b.p)*.35;if(b.y<-40){b.y=H+40;b.x=Math.random()*W}
const g=c.createRadialGradient(b.x-b.r*.3,b.y-b.r*.3,b.r*.1,b.x,b.y,b.r);g.addColorStop(0,'rgba(236,205,125,'+b.a*1.3+')');g.addColorStop(1,'rgba(236,205,125,'+b.a*.32+')');
c.fillStyle=g;c.beginPath();c.arc(b.x,b.y,b.r,0,6.283);c.fill();c.strokeStyle='rgba(196,158,66,'+b.a+')';c.stroke()}
for(const s of S)star(s,.15+.85*Math.abs(Math.sin(t*1.6+s.p)));P=P.filter(p=>p.l>0);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.l-=.022;star({x:p.x,y:p.y,s:p.s,g:1},p.l)}
if(!RM)requestAnimationFrame(draw)}
init();draw();addEventListener('resize',()=>{init();if(RM)draw()});

/* Hero: sparkle trail and 3D tilt */
const hero=document.querySelector('.hero'),hp=document.querySelector('.hp'),ph=document.querySelector('.hp .ph'),bd=document.querySelector('.hp .bd'),sk=document.querySelector('.sky'),pg=document.getElementById('pg'),hd=document.querySelector('header'),mq=document.querySelector('.mq div');
hero.addEventListener('pointermove',e=>{if(RM)return;const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(Math.hypot(x-lx,y-ly)>24){lx=x;ly=y;for(let i=0;i<2;i++)P.push({x,y,vx:(Math.random()-.5)*1.4,vy:-Math.random(),l:1,s:3+Math.random()*5})}
if(hp&&innerWidth>900){const q=hp.getBoundingClientRect();hp.style.transform='perspective(900px) rotateY('+((e.clientX-q.left-q.width/2)/q.width*10)+'deg) rotateX('+(-(e.clientY-q.top-q.height/2)/q.height*8)+'deg)'}});
hero.addEventListener('pointerleave',()=>{if(hp)hp.style.transform=''});

/* Scroll: progress bar, header shadow, parallax, moving marquee */
let tk=0;function sc(){tk=0;const y=scrollY,vh=innerHeight;pg.style.transform='scaleX('+(y/((document.documentElement.scrollHeight-vh)||1))+')';hd.classList.toggle('s',y>20);
if(ph&&y<vh*1.3){ph.style.transform='translateY('+(y*.07)+'px)';bd.style.transform='translateY('+(-y*.1)+'px)';sk.style.transform='translateY('+(y*.12)+'px)'}
if(mq){const r=mq.parentNode.getBoundingClientRect();mq.style.transform='translateX('+((r.top-vh)*.45)+'px)'}}
if(!RM){addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(sc)},{passive:true});sc()}

/* Scroll reveals */
const tag=(s,c)=>document.querySelectorAll(s).forEach((e,i)=>{e.classList.add('rv');if(c)e.classList.add(c);e.style.setProperty('--d',(i%5)*.1+'s')});
tag('.head');tag('.row>div:not(.media)');tag('.row .media');tag('.tiles div','z');tag('.steps div');tag('.cols div');tag('details');tag('.gal img','z');tag('.card');tag('.info');
const rvs=[...document.querySelectorAll('.rv')];
function rev(){const vh=innerHeight;for(let i=rvs.length-1;i>=0;i--){const e=rvs[i],r=e.getBoundingClientRect();if(r.top<vh*.92&&r.bottom>-200){e.classList.add('in');rvs.splice(i,1);setTimeout(()=>e.style.setProperty('--d','0s'),1700)}}}
addEventListener('scroll',rev,{passive:true});addEventListener('resize',rev);addEventListener('load',rev);rev();

/* Ribbons, photo film and photo reel */
document.querySelectorAll('.rib>div>div').forEach(d=>d.innerHTML=d.innerHTML.repeat(6));
const G=[...document.querySelectorAll('.gal img')],I=MEDIA.images,SL=[[I.home,'Homes that feel brand new'],[I.office,'Offices that impress'],[I.services,'Carpets and textiles, refreshed'],[I.equipment,'Equipment for every floor'],[G[1].src,'Lobbies and shared spaces'],[G[3].src,'Careful hands, every time'],[G[2].src,'Fresh from the first room']];
const FS=document.getElementById('film-s'),FB=document.getElementById('fb'),FT=document.getElementById('ft'),FC=document.getElementById('fc'),CAP=FS.querySelector('.fcap');let cur=0;
SL.forEach((s,i)=>{const d=document.createElement('div');d.className='sl'+(i%2?' o2':'');d.style.backgroundImage='url("'+s[0]+'")';CAP.before(d);FB.insertAdjacentHTML('beforeend','<i><b></b></i>')});
const sls=FS.querySelectorAll('.sl'),bars=[...FB.children];
function go(n){cur=(n+SL.length)%SL.length;sls.forEach((s,i)=>s.classList.toggle('on',i==cur));bars.forEach((b,i)=>{b.className=i<cur?'d':i==cur?'on':''});FT.textContent=SL[cur][1];FC.textContent='0'+(cur+1)+' / 0'+SL.length;FT.classList.remove('cp');void FT.offsetWidth;FT.classList.add('cp')}
FB.addEventListener('animationend',()=>go(cur+1));bars.forEach((b,i)=>b.onclick=()=>go(i));
document.getElementById('fpb').onclick=e=>{FS.classList.toggle('pa');e.target.textContent=FS.classList.contains('pa')?'\u25b6':'\u275a\u275a'};go(0);
const RI=SL.map(s=>s[0]).concat(G.slice(4).map(g=>g.src));
document.getElementById('rl').innerHTML=RI.concat(RI).map(s=>'<i style="background-image:url('+s+')"></i>').join('');


/* Mobile menu and quote dock */
const mb=document.querySelector('.mb'),nv=document.querySelector('nav'),dk=document.querySelector('.dock');
nv.querySelectorAll('a').forEach((a,i)=>{a.style.setProperty('--i',i);a.addEventListener('click',()=>tm(false))});
function tm(o){nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.classList.toggle('nm',o)}
mb.addEventListener('click',()=>tm(!nv.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape')tm(false)});
addEventListener('resize',()=>{if(innerWidth>820)tm(false)});
new IntersectionObserver(e=>dk.classList.toggle('hide',e[0].isIntersecting),{threshold:.2}).observe(document.querySelector('.card'));
/* Reuse the header logo for the footer and contact logos */
const LG=document.querySelector('.logo img');document.querySelectorAll('img[data-lg]').forEach(i=>{i.src=LG.src});
