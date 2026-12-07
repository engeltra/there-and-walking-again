(() => {
'use strict';
const $=id=>document.getElementById(id), canvas=$('world'), ctx=canvas.getContext('2d');
let meters=0,speed=0,lastPacket=0,demo=false,paused=false,last=performance.now(),phase=0,frame;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let saveAt=0;
try { meters=Math.max(0,Math.min(500,Number(localStorage.getItem('stridequest-meters'))||0)); } catch {}
window.addEventListener('pad-telemetry',e=>{
 const d=e.detail;
 demo=false; $('demoQuest').textContent='Start demo (no Bluetooth commands)';
 const raw=d._raw;
 speed=raw && d.status==='Running' ? Math.max(0,Math.min(12,raw.current_speed/1000*(raw.speed_unit==='mph'?1.609344:1))) : 0;
 lastPacket=performance.now();
});
window.addEventListener('pad-disconnected',()=>{speed=0;lastPacket=0;});
$('demoQuest').addEventListener('click',()=>{demo=!demo; speed=0;lastPacket=0; $('demoQuest').textContent=demo?'Stop demo':'Start demo (no Bluetooth commands)';});
$('pauseQuest').addEventListener('click',()=>{paused=!paused;$('pauseQuest').textContent=paused?'Resume visuals':'Pause visuals';});
$('resetQuest').addEventListener('click',()=>{meters=0;try{localStorage.removeItem('stridequest-meters');}catch{}});
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h);}
function tree(x,y,scale){rect(x-4*scale,y,8*scale,40*scale,'#5b4939');ctx.fillStyle='#274e42';ctx.beginPath();ctx.moveTo(x,y-70*scale);ctx.lineTo(x-32*scale,y+12*scale);ctx.lineTo(x+32*scale,y+12*scale);ctx.fill();ctx.fillStyle='#3c6b50';ctx.beginPath();ctx.moveTo(x,y-60*scale);ctx.lineTo(x-22*scale,y);ctx.lineTo(x+20*scale,y);ctx.fill();}
function draw(moving){
 rect(0,0,800,300,'#aec9b9');rect(620,25,32,32,'#f5d79b');
 for(let i=0;i<12;i++){let x=((i*100-meters*0.7)%1200+1200)%1200-150;tree(x,170,0.8);}
 rect(0,215,800,85,'#355f41');rect(0,238,800,33,'#b29c73');rect(0,271,800,29,'#685e43');
 for(let i=0;i<10;i++){let x=((i*130-meters*3)%1300+1300)%1300-150;tree(x,190,1.1);rect(x+60,230,5,5,'#e5d29b');}
 const village=690-Math.max(0,meters-440)*7;
 if(meters>440){rect(village,176,65,62,'#b69b6d');ctx.fillStyle='#714f42';ctx.beginPath();ctx.moveTo(village-10,176);ctx.lineTo(village+32,140);ctx.lineTo(village+75,176);ctx.fill();rect(village+23,204,18,34,'#4b493b');rect(village+7,190,10,10,'#f5d79b');}
 const bob=moving&&!reduced?Math.sin(phase)*2:0, x=190,y=210+bob;
 rect(x-12,y-5,17,27,'#854b52');rect(x,y-17,13,13,'#e3bd8c');rect(x-3,y-23,18,7,'#46656b');rect(x-2,y-3,14,22,'#52777b');rect(x+10,y,6,14,'#e3bd8c');
 const stride=moving&&!reduced?Math.sin(phase)*5:0;
 rect(x-1+stride,y+19,6,10,'#303d3b');rect(x+7-stride,y+19,6,10,'#303d3b');
}
function tick(now){
 const dt=Math.min((now-last)/1000,0.15);last=now;
 const fresh=lastPacket>0&&now-lastPacket<4000;
 const v=demo?3:fresh?speed:0;
 const moving=!paused&&!document.hidden&&v>0&&meters<500;
 if(moving){meters=Math.min(500,meters+v/3.6*dt);phase+=dt*9;}
 draw(moving);
 $('questMeters').textContent=Math.floor(meters)+' / 500 meters';$('questProgress').value=meters;
 $('questSpeed').textContent=demo?' | DEMO':fresh?' | '+v.toFixed(1)+' km/h':'';
 $('questState').textContent=meters>=500?'Village reached! Your journey is complete. The belt is unchanged.':paused?'Visuals paused. Belt controls are unchanged.':demo?'Demo mode: simulated walking, no belt commands.':!fresh?'Waiting for fresh treadmill data.':v>0?'On the road to Lantern Village...':'Connected: waiting for the belt to move.';
 if(now-saveAt>3000){saveAt=now;try{localStorage.setItem('stridequest-meters',String(meters));}catch{}}
 frame=requestAnimationFrame(tick);
}
frame=requestAnimationFrame(tick);
window.addEventListener('pagehide',()=>cancelAnimationFrame(frame));
window.addEventListener('pageshow',e=>{if(e.persisted){last=performance.now();frame=requestAnimationFrame(tick);}});
})();
