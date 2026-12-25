const main=document.getElementById('works');
const pad=n=>String(n+1).padStart(2,'0');
const srcset=p=>p.replace('.webp','-800.webp')+' 800w, '+p+' 1200w';
main.innerHTML=window.WORKS.map((w,i)=>`
<section class="work" data-i="${i}">
  <div class="label"><span>■ ${w.year}</span><span class="ptitle">${w.title}</span><button class="more" data-i="${i}">More →</button></div>
  <div class="stage"><div class="tilt">${w.images.map((p,j)=>`<img class="slide${j===0?' on':''}" src="${p}" srcset="${srcset(p)}" sizes="88vw" alt="${w.title}" loading="lazy" decoding="async">`).join('')}</div></div>
  <div class="count">${w.images.map((_,j)=>`<button class="cnum${j===0?' on':''}">${pad(j)}</button>`).join(' / ')}</div>
</section>`).join('');
document.querySelectorAll('.work').forEach(w=>{
  const slides=w.querySelectorAll('.slide'),nums=w.querySelectorAll('.cnum');let cur=0;
  const show=n=>{cur=n;slides.forEach((s,i)=>s.classList.toggle('on',i===n));nums.forEach((s,i)=>s.classList.toggle('on',i===n))};
  nums.forEach((b,i)=>b.onclick=()=>show(i));
  setInterval(()=>{const r=w.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)show((cur+1)%slides.length)},4200);
});
const drawer=document.getElementById('drawer'),scrim=document.getElementById('scrim');
function closeD(){drawer.classList.remove('open');scrim.classList.remove('open')}
document.querySelectorAll('.more').forEach(b=>b.onclick=()=>{const d=window.WORKS[+b.dataset.i];
  document.getElementById('dtitle').textContent='■ '+d.title;
  document.getElementById('dimgs').innerHTML=d.images.map(p=>`<img src="${p}" loading="lazy" decoding="async" alt="${d.title}">`).join('');
  document.getElementById('ddetails').textContent=d.year+' · '+(d.title.split(',')[1]||'');
  document.getElementById('doverview').textContent=d.desc;
  drawer.classList.add('open');scrim.classList.add('open')});
document.getElementById('dclose').onclick=closeD;scrim.onclick=closeD;
addEventListener('keydown',e=>{if(e.key==='Escape')closeD()});
/* Cargo 式图片形变：静止时带轻微倾斜透视，滚动时随速度扭曲，
   图片经过屏幕中心时透视角度随位置变化，停下后平滑回正到基础倾斜 */
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tilts=[...document.querySelectorAll('.stage .tilt')];
let lastY=scrollY,vel=0;
(function loop(){
  const y=scrollY,v=y-lastY;lastY=y;
  vel+=(Math.max(-9,Math.min(9,v*.16))-vel)*.07;
  if(!reduced)tilts.forEach((t,i)=>{
    const r=t.getBoundingClientRect();
    if(r.bottom<-100||r.top>innerHeight+100)return;
    const prog=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/(innerHeight/2)));
    const dir=i%2?-1:1;
    const rx=(-prog*9)+vel*.55;
    const ry=dir*(2.2+prog*2.5);
    const rz=dir*1.1+vel*.45*dir;
    const sk=vel*.8;
    t.style.transform=`rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotate(${rz.toFixed(2)}deg) skewY(${sk.toFixed(2)}deg)`;
  });
  requestAnimationFrame(loop);
})();
const clock=document.getElementById('clock');
setInterval(()=>{clock.textContent=new Date().toLocaleTimeString('en-US')},1000);
