const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// letreiro de tecnologias
const techs=['Python','SQL','PySpark','C/C++','JavaScript','Power BI','Looker Studio','Verilog','FPGA','Git'];
const set=techs.map(t=>`<span>${t}</span><i>●</i>`).join('');
document.getElementById('trk').innerHTML=set+set;
// texto digitado
const roles=['Ciência de Dados','sistemas embarcados','educação digital','dashboards e modelos preditivos'];
const ty=document.getElementById('ty');
if(reduce){ty.textContent=roles[0]}else{
  let r=0,c=0,del=false;
  (function tick(){
    const w=roles[r];ty.textContent=w.slice(0,c);
    if(!del&&c===w.length){del=true;return setTimeout(tick,1600)}
    if(del&&c===0){del=false;r=(r+1)%roles.length}
    c+=del?-1:1;setTimeout(tick,del?35:70);
  })();
}
// sinal animado: onda que vira pontos de dados e reage ao mouse
const cv=document.getElementById('sig'),ctx=cv.getContext('2d');
let W,H,mx=-1,amp=1,t=0,draw0=0;
function size(){const d=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
size();addEventListener('resize',size);
cv.parentElement.addEventListener('mousemove',e=>{mx=e.clientX-cv.getBoundingClientRect().left});
cv.parentElement.addEventListener('mouseleave',()=>mx=-1);
function f(x){
  const k=mx<0?0:Math.exp(-((x-mx)**2)/(2*110*110));
  const a=H*.2*(1+k*1.6);
  return H/2+Math.sin(x*.018+t)*a+Math.sin(x*.047-t*1.7)*a*.35+Math.sin(x*.005+t*.4)*a*.5;
}
function frame(){
  ctx.clearRect(0,0,W,H);
  const col=getComputedStyle(document.documentElement).getPropertyValue('--trace');
  const ink=getComputedStyle(document.documentElement).getPropertyValue('--soft');
  const lim=Math.min(W,draw0);
  ctx.beginPath();for(let x=0;x<=lim;x+=3){x?ctx.lineTo(x,f(x)):ctx.moveTo(x,f(x))}
  ctx.strokeStyle=col;ctx.lineWidth=2.5;ctx.stroke();
  ctx.fillStyle=ink;
  for(let x=0;x<=lim;x+=36){ctx.beginPath();ctx.arc(x,f(x),3,0,7);ctx.fill()}
  t+=.018;draw0+=14;
  if(!reduce)requestAnimationFrame(frame);
}
if(reduce){draw0=1e5}
frame();
// linha do tempo que se preenche ao rolar
const tl=document.getElementById('tl'),fill=document.getElementById('fill'),its=[...tl.querySelectorAll('.it')];
function sc(){
  const r=tl.getBoundingClientRect(),vh=innerHeight*.6;
  const h=Math.max(0,Math.min(r.height,vh-r.top));fill.style.height=h+'px';
  its.forEach(i=>i.classList.toggle('on',i.getBoundingClientRect().top<vh));
}
addEventListener('scroll',sc,{passive:true});sc();
