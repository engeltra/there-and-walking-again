(() => {
'use strict';
const $=id=>document.getElementById(id);
$('loadJourney').addEventListener('click',()=>$('importJourney').click());
let last=0;
window.addEventListener('pad-telemetry',e=>{const r=e.detail._raw;if(!r)return;last=Date.now();const speed=Number(r.current_speed)/1000*(r.speed_unit==='mph'?1:1/1.609344);$('walkSpeed').textContent=Number.isFinite(speed)?speed.toFixed(2):'—';});
window.addEventListener('pad-disconnected',()=>{last=0;$('walkSpeed').textContent='—';});
setInterval(()=>{if(last&&Date.now()-last>5000)$('walkSpeed').textContent='—';},1000);
// An empty SVG image fails silently; make map selection discoverable.
const probe=new Image();probe.onerror=()=>{$('mapEmpty').hidden=false;};probe.src='map.webp';
const observer=new MutationObserver(()=>{$('mapEmpty').hidden=true;});observer.observe($('mapImage'),{attributes:true,attributeFilter:['href']});
})();