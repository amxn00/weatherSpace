const canvas=document.querySelector("#sky-canvas");
const ctx=canvas?.getContext("2d",{alpha:true});
if(canvas&&ctx){
 let width=0,height=0,dpr=1,raf=0,clock=0;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const rand=(min,max)=>Math.random()*(max-min)+min;
 let stars=[],clouds=[],rain=[],snow=[];
 const resize=()=>{
  dpr=Math.min(devicePixelRatio||1,1.5);width=innerWidth;height=innerHeight;
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  canvas.style.width=width+"px";canvas.style.height=height+"px";ctx.setTransform(dpr,0,0,dpr,0,0);
  stars=Array.from({length:Math.min(110,Math.floor(width/11))},()=>({x:rand(0,width),y:rand(0,height),r:rand(.35,1.4),a:rand(.12,.55),phase:rand(0,7)}));
  clouds=Array.from({length:8},(_,i)=>({x:width*(i/7)-100,y:height*rand(.08,.65),scale:rand(.65,1.45),speed:rand(.035,.12),alpha:rand(.035,.105)}));
  rain=Array.from({length:Math.min(170,Math.floor(width/5))},()=>({x:rand(0,width),y:rand(0,height),len:rand(8,24),speed:rand(5,12),alpha:rand(.12,.36)}));
  snow=Array.from({length:Math.min(85,Math.floor(width/12))},()=>({x:rand(0,width),y:rand(0,height),r:rand(1,3),speed:rand(.35,1.25),drift:rand(-.5,.5),phase:rand(0,7)}));
 };
 const cloud=(x,y,s,a)=>{
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const g=ctx.createRadialGradient(0,-8,3,0,0,145);g.addColorStop(0,"rgba(179,215,231,"+a+")");g.addColorStop(1,"rgba(95,143,169,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,145,42,0,0,Math.PI*2);ctx.ellipse(-54,-14,55,40,0,0,Math.PI*2);ctx.ellipse(7,-30,72,55,0,0,Math.PI*2);ctx.ellipse(68,-8,56,36,0,0,Math.PI*2);ctx.fill();ctx.restore();
 };
 const draw=()=>{
  clock+=.008;ctx.clearRect(0,0,width,height);
  const type=document.body.dataset.weather||"clear";
  const palette=type==="storm"?["rgba(113,104,159,.23)","rgba(40,51,86,.1)"]:type==="rain"?["rgba(87,155,188,.22)","rgba(35,85,121,.08)"]:type==="snow"?["rgba(175,215,240,.24)","rgba(91,142,176,.08)"]:type==="cloud"?["rgba(128,176,196,.18)","rgba(59,115,145,.06)"]:["rgba(107,191,179,.19)","rgba(66,124,171,.06)"];
  const glow=ctx.createRadialGradient(width*.76,height*.18,0,width*.76,height*.18,Math.max(width,height)*.78);
  glow.addColorStop(0,palette[0]);glow.addColorStop(.48,palette[1]);glow.addColorStop(1,"rgba(4,10,20,0)");
  ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
  if(type==="clear"){
   const x=width*.82,y=height*.17,r=Math.min(width,height)*.12;
   const sun=ctx.createRadialGradient(x,y,2,x,y,r*2.2);sun.addColorStop(0,"rgba(255,218,158,.2)");sun.addColorStop(.32,"rgba(255,194,128,.08)");sun.addColorStop(1,"rgba(255,194,128,0)");
   ctx.fillStyle=sun;ctx.fillRect(x-r*2.2,y-r*2.2,r*4.4,r*4.4);
   ctx.strokeStyle="rgba(255,218,171,.08)";ctx.lineWidth=1;
   for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x,y,r*(1+i*.42)+Math.sin(clock*1.5+i)*3,0,Math.PI*2);ctx.stroke();}
  }
  clouds.forEach(c=>{if(!reduced){c.x+=c.speed;if(c.x>width+190)c.x=-190;}cloud(c.x,c.y,c.scale,c.alpha*(type==="clear"?.58:1));});
  stars.forEach(p=>{const pulse=reduced?1:.7+.3*Math.sin(clock*2+p.phase);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(197,226,235,"+(p.a*pulse)+")";ctx.fill();});
  if(type==="rain"||type==="storm"){
   ctx.lineWidth=1;rain.forEach(p=>{if(!reduced){p.y+=p.speed;p.x-=p.speed*.16;if(p.y>height){p.y=-p.len;p.x=rand(0,width);}}ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-3,p.y+p.len);ctx.strokeStyle="rgba(151,205,231,"+p.alpha+")";ctx.stroke();});
   if(type==="storm"&&Math.sin(clock*1.7)> .997){ctx.fillStyle="rgba(196,204,255,.055)";ctx.fillRect(0,0,width,height);}
  }
  if(type==="snow")snow.forEach(p=>{if(!reduced){p.y+=p.speed;p.x+=Math.sin(clock+p.phase)*.35+p.drift;if(p.y>height+5){p.y=-5;p.x=rand(0,width);}}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(222,241,255,.72)";ctx.fill();});
  if(!reduced)raf=requestAnimationFrame(draw);
 };
 resize();draw();
 addEventListener("resize",()=>{cancelAnimationFrame(raf);resize();draw();},{passive:true});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else if(!reduced)draw();});
}
