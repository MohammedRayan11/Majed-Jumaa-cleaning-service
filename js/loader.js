(function(){var d=document,h=d.documentElement,l=d.getElementById('ld'),t=Date.now(),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,MIN=RM?500:2400,x=0;
function out(){if(x)return;x=1;l.classList.add('out');setTimeout(function(){h.classList.remove('ld')},350);setTimeout(function(){l.remove()},1300)}
function go(){setTimeout(out,Math.max(0,MIN-(Date.now()-t)))}
if(d.readyState==='complete')go();else addEventListener('load',go);l.addEventListener('click',out)}());
