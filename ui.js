(() => {
'use strict';
const $=id=>document.getElementById(id);
$('loadJourney').addEventListener('click',()=>$('importJourney').click());
let last=0;
window.addEventListener('pad-telemetry',e=>{const r=e.detail._raw;if(!r)return;last=Date.now();const speed=Number(r.current_speed)/1000*(r.speed_unit==='mph'?1:1/1.609344);$('walkSpeed').textContent=Number.isFinite(speed)?speed.toFixed(2):'—';});
window.addEventListener('pad-disconnected',()=>{last=0;$('walkSpeed').textContent='—';});
setInterval(()=>{if(last&&Date.now()-last>5000)$('walkSpeed').textContent='—';},1000);
// Listen to the displayed image itself, not a competing probe request.
const map=$('mapImage'),empty=$('mapEmpty');
map.addEventListener('load',()=>{empty.hidden=true;});
map.addEventListener('error',()=>{empty.hidden=false;});
})();