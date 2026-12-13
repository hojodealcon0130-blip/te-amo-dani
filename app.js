const $=id=>document.getElementById(id), fx=$('fx');
const COLORS=[['#f9c6d4','#f4a0b8'],['#fde3ea','#f6b6c8'],['#fff6ee','#f1c9d3'],['#f3d9c0','#e9b9a4'],['#f7a8bf','#e98aa6']];
function flowerSVG(){
  const [a,b]=COLORS[Math.floor(Math.random()*COLORS.length)], n=[5,6,8][Math.floor(Math.random()*3)];
  let p='';for(let i=0;i<n;i++)p+=`<ellipse cx="0" cy="-22" rx="${n===8?8:12}" ry="${n===8?22:20}" fill="${i%2?a:b}" transform="rotate(${i*360/n})"/>`;
  return `<svg viewBox="-50 -50 100 100">${p}<circle r="9" fill="#f7d98b"/><circle r="4" fill="#e9b45a"/></svg>`;
}
/* ---- datos ---- */
$('name').textContent=CONFIG.name;CONFIG.letter.forEach((t,i)=>{const p=document.createElement('p');p.textContent=t;if(i===CONFIG.letter.length-1)p.className='last';$('text').appendChild(p)});
document.querySelector('.photo img').src=CONFIG.photo;
document.querySelector('.photo img').alt=CONFIG.name;
/* ---- reproductor ---- */
const au=$('audio'),pl=$('player');let cur=0;
CONFIG.tracks.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t.title;b.onclick=()=>load(i,true);$('tabs').appendChild(b)});
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
function load(i,play){
  cur=(i+CONFIG.tracks.length)%CONFIG.tracks.length;const t=CONFIG.tracks[cur];
  au.src=t.src;$('coverImg').src=t.cover;$('title').textContent=t.title;$('artist').textContent=t.artist;
  [...$('tabs').children].forEach((b,k)=>b.classList.toggle('on',k===cur));
  $('seek').value=0;$('seek').style.setProperty('--v','0%');$('cur').textContent='0:00';
  if(play)au.play().catch(()=>{});
}
$('play').onclick=()=>au.paused?au.play():au.pause();
$('prev').onclick=()=>load(cur-1,true);$('next').onclick=()=>load(cur+1,true);
au.onplay=()=>{pl.classList.add('playing');$('play').textContent='❚❚'};
au.onpause=()=>{pl.classList.remove('playing');$('play').textContent='▶'};
au.onloadedmetadata=()=>$('dur').textContent=fmt(au.duration);
au.ontimeupdate=()=>{const v=au.duration?au.currentTime/au.duration*1000:0;
  $('seek').value=v;$('seek').style.setProperty('--v',v/10+'%');$('cur').textContent=fmt(au.currentTime)};
$('seek').oninput=e=>{if(au.duration)au.currentTime=e.target.value/1000*au.duration};
load(0,false);
/* ---- flores decorativas alrededor del sobre ---- */
(()=>{const spots=[[8,12,70],[82,8,60],[3,40,54],[90,38,66],[10,72,64],[80,76,72],[40,88,56],[55,5,48],[24,24,40],[70,24,44],[22,84,44],[66,90,48]];
  spots.forEach(([x,y,w],i)=>{const d=document.createElement('div');d.className='deco';
    d.style.cssText=`left:${x}%;top:${y}%;width:${w}px;height:${w}px;--dl:${i*.25}s`;d.innerHTML=flowerSVG();$('s1').appendChild(d)});})();
/* ---- abrir carta ---- */
let opened=false;
$('envelope').onclick=()=>{
  if(opened)return;opened=true;
  $('envelope').classList.add('open');$('hint').style.opacity=0;
  au.play().catch(()=>{});                       // canción de fondo
  setTimeout(()=>burst(55),900);setTimeout(()=>burst(45),1500);setTimeout(()=>burst(30),2100);
  document.querySelectorAll('.deco').forEach(d=>d.classList.add('bloom'));
  setTimeout(()=>{$('s1').classList.remove('active');$('s2').classList.add('active');ambient()},3300);
};
function burst(N=34){
  const r=$('envelope').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*.35,W=innerWidth,H=innerHeight;
  for(let i=0;i<N;i++){
    const d=document.createElement('div'),a=Math.random()*Math.PI*2,dist=(.25+Math.random()*.75)*Math.max(W,H)*.5;
    d.className='fl';d.style.cssText=`--x:${x}px;--y:${y}px;--w:${34+Math.random()*50}px;--dx:${Math.cos(a)*dist*.8}px;--dy:${Math.sin(a)*dist-H*.1}px;--r:${Math.random()*360}deg;--d:${Math.random()*.5}s`;
    d.innerHTML=flowerSVG();fx.appendChild(d);setTimeout(()=>d.remove(),3200);
  }
}
/* ---- ambiente (suave y ligero) ---- */
let amb=false;
function ambient(){
  if(amb)return;amb=true;
  setInterval(()=>{
    if(document.hidden||fx.children.length>8)return;
    const e=document.createElement('div');
    if(Math.random()<.6){e.className='heart';e.textContent='♥';e.style.cssText=`--x:${Math.random()*95}vw;--s:${12+Math.random()*14}px;--t:${7+Math.random()*4}s`;}
    else{e.className='drift';e.style.cssText=`--x:${Math.random()*92}vw;--w:${22+Math.random()*18}px;--t:${10+Math.random()*5}s`;e.innerHTML=flowerSVG();}
    fx.appendChild(e);setTimeout(()=>e.remove(),15000);
  },1500);
}

/* ================= INTERACCIÓN PANTALLA 2 ================= */
const s2=$('s2');
function sparks(x,y,n=7,big=false){
  for(let i=0;i<n;i++){
    const e=document.createElement('div'),ang=Math.random()*Math.PI*2,d=(big?70:40)+Math.random()*(big?150:70);
    e.className='spark';e.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(ang)*d}px;--dy:${Math.sin(ang)*d-40}px;--s:${big?16+Math.random()*16:12+Math.random()*10}px`;
    if(Math.random()<.45){e.innerHTML=flowerSVG();e.style.width=e.style.height='calc(var(--s)*1.6)';}else{e.textContent=Math.random()<.5?'♥':'♡';}
    fx.appendChild(e);setTimeout(()=>e.remove(),1400);
  }
}
/* toca en cualquier parte: salen flores y corazones */
s2.addEventListener('pointerdown',e=>{
  if(e.target.closest('button,input,.photo'))return;
  sparks(e.clientX,e.clientY,6);
});
/* toca la foto */
const ph=document.querySelector('.photo');
ph.addEventListener('pointerdown',e=>{
  ph.classList.remove('wobble');void ph.offsetWidth;ph.classList.add('wobble');
  sparks(e.clientX,e.clientY,16,true);
  const t=document.createElement('div');t.className='toast';t.textContent='Te amo, '+CONFIG.name+' ♡';
  document.body.appendChild(t);setTimeout(()=>t.remove(),2200);
});
/* mensajitos */
let mi=-1;
$('msgBtn').onclick=e=>{
  mi=(mi+1)%CONFIG.messages.length;const m=$('msg');
  m.classList.remove('show');void m.offsetWidth;m.textContent=CONFIG.messages[mi];m.classList.add('show');
  const r=e.currentTarget.getBoundingClientRect();sparks(r.left+r.width/2,r.top,8);
};
/* contador de corazones */
let hc=0;
$('heartBtn').onclick=e=>{
  $('count').textContent=++hc;
  const r=e.currentTarget.getBoundingClientRect();sparks(r.left+r.width/2,r.top+r.height/2,10,true);
  e.currentTarget.classList.remove('pop');void e.currentTarget.offsetWidth;e.currentTarget.classList.add('pop');
};
/* los párrafos aparecen al deslizar */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{root:s2,threshold:.2});
document.querySelectorAll('.body p').forEach(p=>{p.classList.add('rv');io.observe(p)});

/* los personajes también reaccionan al toque */
document.querySelectorAll('.side,.mas').forEach(im=>im.addEventListener('pointerdown',e=>{
  im.classList.remove('hop');void im.offsetWidth;im.classList.add('hop');
  sparks(e.clientX,e.clientY,10,true);
}));
