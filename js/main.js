/* Swap in real media: paste hosted URLs here (hero video must be muted, MP4). Leave "" to keep the animated artwork. */
const MEDIA={heroVideo:"",images:{home:"images/service-home.jpg",office:"images/service-office.jpg",services:"images/service-specialist.jpg",equipment:"images/service-equipment.jpg"}};
if(MEDIA.heroVideo){const v=document.createElement('video');Object.assign(v,{src:MEDIA.heroVideo,autoplay:true,muted:true,loop:true,playsInline:true});document.querySelector('.hero').prepend(v)}
for(const k in MEDIA.images){if(MEDIA.images[k]){const m=document.querySelector('[data-img="'+k+'"]');m.style.backgroundImage='url("'+MEDIA.images[k]+'")';m.innerHTML=''}}


/* WhatsApp quote link */
const F=['n','p','s','m'].map(i=>document.getElementById(i)),A=document.getElementById('send');
function wa(){A.href='https://wa.me/971529687458?text='+encodeURIComponent('Hello Majed Jumaa Cleaning Services,\nName: '+F[0].value+'\nPhone: '+F[1].value+'\nService: '+F[2].value+'\n'+F[3].value)}
F.forEach(e=>e.addEventListener('input',wa));wa();

/* Hero background: rising bubbles and twinkling sparkles (sprite bubbles, pauses when off-screen) */
const cv=document.getElementById('fx'),c=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let P=[],lx=0,ly=0,W,H,D=1,B=[],S=[],t=0,run=false,vis=true;
const SP=document.createElement('canvas');SP.width=SP.height=128;
(function(){const x=SP.getContext('2d'),r=60,g=x.createRadialGradient(64-r*.3,64-r*.3,r*.1,64,64,r);g.addColorStop(0,'rgba(236,205,125,.48)');g.addColorStop(1,'rgba(236,205,125,.12)');x.fillStyle=g;x.beginPath();x.arc(64,64,r,0,6.283);x.fill();x.strokeStyle='rgba(196,158,66,.37)';x.lineWidth=2;x.stroke()}());
function init(){const r=cv.parentNode.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,W<700?1:1.5);cv.width=W*D;cv.height=H*D;c.setTransform(D,0,0,D,0,0);
B=Array.from({length:W<700?10:Math.min(22,Math.round(W/60))},()=>({x:Math.random()*W,y:Math.random()*H,r:4+Math.random()*26,v:.25+Math.random()*.8,p:Math.random()*6.3,a:.12+Math.random()*.25}));
S=Array.from({length:W<700?14:28},(_,i)=>({x:Math.random()*W,y:Math.random()*H,s:3+Math.random()*8,p:Math.random()*6.3,g:i%4==0}))}
function star(s,a){c.save();c.translate(s.x,s.y);c.globalAlpha=a;c.fillStyle=s.g?'#c9a24d':'#e6c97c';c.beginPath();c.moveTo(0,-s.s);c.quadraticCurveTo(0,0,s.s,0);c.quadraticCurveTo(0,0,0,s.s);c.quadraticCurveTo(0,0,-s.s,0);c.quadraticCurveTo(0,0,0,-s.s);c.fill();c.restore()}
function draw(){run=false;if(!vis||document.hidden)return;t+=.016;c.clearRect(0,0,W,H);
for(const b of B){b.y-=b.v;b.x+=Math.sin(t+b.p)*.35;if(b.y<-40){b.y=H+40;b.x=Math.random()*W}
c.globalAlpha=Math.min(1,b.a/.37);c.drawImage(SP,b.x-b.r,b.y-b.r,b.r*2,b.r*2)}
c.globalAlpha=1;
for(const s of S)star(s,.15+.85*Math.abs(Math.sin(t*1.6+s.p)));P=P.filter(p=>p.l>0);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.l-=.022;star({x:p.x,y:p.y,s:p.s,g:1},p.l)}
if(!RM){run=true;requestAnimationFrame(draw)}}
function kick(){if(!run&&vis&&!document.hidden&&!RM){run=true;requestAnimationFrame(draw)}}
init();draw();
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()}).observe(cv.parentNode);
document.addEventListener('visibilitychange',kick);
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth===lw)return;lw=innerWidth;init();if(RM)draw()});

/* Hero: sparkle trail and 3D tilt */
const hero=document.querySelector('.hero'),hp=document.querySelector('.hp'),ph=document.querySelector('.hp .ph'),bd=document.querySelector('.hp .bd'),sk=document.querySelector('.sky'),pg=document.getElementById('pg'),hd=document.querySelector('header'),mq=document.querySelector('.mq div');
hero.addEventListener('pointermove',e=>{if(RM)return;const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(Math.hypot(x-lx,y-ly)>24){lx=x;ly=y;for(let i=0;i<2;i++)P.push({x,y,vx:(Math.random()-.5)*1.4,vy:-Math.random(),l:1,s:3+Math.random()*5})}
if(hp&&innerWidth>900){const q=hp.getBoundingClientRect();hp.style.transform='perspective(900px) rotateY('+((e.clientX-q.left-q.width/2)/q.width*10)+'deg) rotateX('+(-(e.clientY-q.top-q.height/2)/q.height*8)+'deg)'}});
hero.addEventListener('pointerleave',()=>{if(hp)hp.style.transform=''});

/* Scroll: progress bar, header shadow, parallax, marquee and reveals (one rAF per frame, reads before writes) */
const tag=(s,c)=>document.querySelectorAll(s).forEach((e,i)=>{e.classList.add('rv');if(c)e.classList.add(c);e.style.setProperty('--d',(i%5)*.1+'s')});
tag('.head');tag('.row>div:not(.media)');tag('.row .media');tag('.tiles div','z');tag('.steps div');tag('.cols div');tag('details');tag('.gal img','z');tag('.card');tag('.info');
const rvs=[...document.querySelectorAll('.rv')];
let tk=0;
function sc(){tk=0;const y=scrollY,vh=innerHeight,de=document.documentElement,sh=de.scrollHeight,mr=(!RM&&mq)?mq.parentNode.getBoundingClientRect():null,hit=[],keep=[];
for(const e of rvs){const r=e.getBoundingClientRect();(r.top<vh*.92&&r.bottom>-200?hit:keep).push(e)}
rvs.length=0;rvs.push(...keep);
for(const e of hit){e.classList.add('in');setTimeout(()=>e.style.setProperty('--d','0s'),1700)}
if(RM)return;
pg.style.transform='scaleX('+(y/((sh-vh)||1))+')';hd.classList.toggle('s',y>20);
if(ph&&y<vh*1.3){ph.style.transform='translateY('+(y*.07)+'px)';bd.style.transform='translateY('+(-y*.1)+'px)';sk.style.transform='translateY('+(y*.12)+'px)'}
if(mr)mq.style.transform='translateX('+((mr.top-vh)*.45)+'px)'}
const rq=()=>{if(!tk)tk=requestAnimationFrame(sc)};
addEventListener('scroll',rq,{passive:true});addEventListener('resize',rq);addEventListener('load',rq);sc();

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
