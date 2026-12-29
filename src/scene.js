const canvas=document.querySelector("#sky-canvas");
const ctx=canvas?.getContext("2d",{alpha:true});
if(canvas&&ctx){
 let width=0,height=0,dpr=1,particles=[],raf=0;
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const resize=()=>{dpr=Math.min(window.devicePixelRatio||1,1.6);width=innerWidth;height=innerHeight;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=width+"px";canvas.style.height=height+"px";ctx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:Math.min(90,Math.floor(width/14))},()=>({x:Math.random()*width,y:Math.random()*height,r:Math.random()*1.5+.25,a:Math.random()*.35+.08,s:Math.random()*.18+.035,p:Math.random()*Math.PI*2}));};
 const draw=()=>{ctx.clearRect(0,0,width,height);const glow=ctx.createRadialGradient(width*.73,height*.2,0,width*.73,height*.2,Math.max(width,height)*.72);glow.addColorStop(0,"rgba(79,151,169,.12)");glow.addColorStop(.48,"rgba(54,100,140,.045)");glow.addColorStop(1,"rgba(4,10,20,0)");ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);for(const p of particles){if(!reduced){p.y-=p.s;p.x+=Math.sin(p.p+=.003)*.12;if(p.y< -5){p.y=height+5;p.x=Math.random()*width;}}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(184,225,231,"+p.a+")";ctx.fill();}if(!reduced)raf=requestAnimationFrame(draw);};
 resize();draw();addEventListener("resize",()=>{cancelAnimationFrame(raf);resize();draw()},{passive:true});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else if(!reduced)draw();});
}
