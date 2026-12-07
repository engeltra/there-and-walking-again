(() => {
'use strict';
const $=id=>document.getElementById(id), key='walking-journey-v1', scaleKey='walking-journey-scale-v1';
const points=[[140,611],[143,629],[164,624],[180,614],[227,598],[280,584],[315,582],[345,586],[373,595],[383,605],[385,615],[397,625],[414,621],[445,618],[458,609],[489,614],[531,626],[578,629],[619,622],[656,612],[703,596],[741,587],[775,581],[805,582],[834,587],[851,587],[865,572],[879,562],[900,591],[952,599],[1005,607],[1047,607],[1059,597],[1066,583],[1090,576],[1121,571],[1151,558],[1166,540],[1180,517],[1196,505],[1215,508],[1232,453],[1251,468],[1283,483],[1320,490],[1367,488],[1385,477],[1399,464],[1390,439],[1382,410],[1377,380],[1378,369],[1388,363],[1414,359],[1452,363],[1492,373],[1535,383],[1585,393],[1641,398],[1695,403],[1722,400],[1727,391],[1729,347],[1729,359],[1778,365],[1826,367],[1863,366],[1873,361],[1880,339],[1880,330],[1858,323],[1855,310],[1859,289]];
const path=$('trail');path.setAttribute('d',points.map((p,i)=>(i?'L':'M')+p.join(',')).join(' '));
const length=path.getTotalLength();path.style.strokeDasharray=length+' '+length;
let scale=25;
try {const stored=localStorage.getItem(scaleKey),n=Number(stored);if(stored!==null&&Number.isFinite(n)&&n>=1&&n<=1000)scale=n;}catch{}
let meters=0,baseline=null,lastTime=0,unit=null,objectURL=null;
try {const n=Number(localStorage.getItem(key));if(Number.isFinite(n)&&n>=0)meters=n;}catch{}
function save(){try{localStorage.setItem(key,String(meters));localStorage.setItem(scaleKey,String(scale));}catch{$('journeyStatus').textContent='Browser storage unavailable. Export your save before closing.';}}
function render(){if(![50,25,10,1].includes(scale))scale=25;$('scaleInput').value=scale;$('scaleSummary').textContent=(967/scale).toFixed(2)+' real miles to the Lonely Mountain';const miles=meters/1609.344,story=Math.min(967,miles*scale),f=story/967,p=path.getPointAtLength(length*f);path.style.strokeDashoffset=length*(1-f);$('walker').setAttribute('cx',p.x);$('walker').setAttribute('cy',p.y);$('progress').value=story;$('realMiles').textContent=miles.toFixed(3);$('storyMiles').textContent=story.toFixed(1)+' / 967';$('completion').textContent=(f*100).toFixed(1)+'% complete';$('totals').textContent=miles.toFixed(3)+' real miles walked / '+(967/scale).toFixed(3)+'  |  '+story.toFixed(2)+' / 967 story miles  |  '+(f*100).toFixed(1)+'% complete';}
$('scaleInput').addEventListener('change',()=>{const n=Number($('scaleInput').value);if([50,25,10,1].includes(n)){scale=n;save();render();}});
window.addEventListener('pad-telemetry',e=>{const d=e.detail,r=d._raw,now=performance.now();if(!r||!Number.isFinite(r.distance)||r.distance<0){baseline=null;return;}const factor=r.speed_unit==='mph'?1.609344:1,reading=r.distance*factor;
if(baseline!==null&&unit===r.speed_unit&&now-lastTime<10000){const delta=reading-baseline,max=12/3.6*((now-lastTime)/1000)+3;if(delta>=0&&delta<=max){meters+=delta;save();}}
baseline=reading;unit=r.speed_unit;lastTime=now;render();$('journeyStatus').textContent=d.status+' · Progress saved automatically';});
window.addEventListener('pad-disconnected',()=>{baseline=null;$('journeyStatus').textContent='Disconnected. Progress saved; reconnect to continue.';});
$('resetJourney').onclick=()=>{if(confirm('Reset your accumulated walking distance? This does not stop the belt.')){meters=0;baseline=null;save();render();}};
$('exportJourney').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({version:2,realMeters:meters,scale},null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='walking-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('importJourney').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const d=JSON.parse(await f.text());if(![1,2].includes(d.version)||!Number.isFinite(d.realMeters)||d.realMeters<0||d.realMeters>1e9)throw Error('Invalid walking save');if(d.version===2&&(!Number.isFinite(d.scale)||d.scale<1||d.scale>1000))throw Error('Invalid scale in save');if(confirm('Replace current progress with this save?')){meters=d.realMeters;if(d.version===2)scale=d.scale;baseline=null;save();render();}}catch(err){alert(err.message);}e.target.value='';};
// IndexedDB retains a locally selected map without publishing its bytes.
function db(){return new Promise((resolve,reject)=>{const q=indexedDB.open('walking-map',1);q.onupgradeneeded=()=>q.result.createObjectStore('assets');q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);});}
async function showMap(blob){
 const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Could not read the map file.'));reader.readAsDataURL(blob);});
 await new Promise((resolve,reject)=>{const image=new Image();image.onload=resolve;image.onerror=()=>reject(Error('This file could not be decoded as an image. Try a PNG or JPEG export.'));image.src=data;});
 const image=$('mapImage');image.setAttribute('href',data);image.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',data);$('mapEmpty').hidden=true;
}
$('mapFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(!f.type.startsWith('image/')||f.size>20000000){alert('Choose an image under 20 MB.');return;}try{await showMap(f);}catch(err){alert(err.message);return;}try{const d=await db(),t=d.transaction('assets','readwrite');t.objectStore('assets').put(f,'map');t.oncomplete=()=>d.close();}catch{alert('Map loaded for this session only; browser storage unavailable.');}};
(async()=>{try{const d=await db(),t=d.transaction('assets'),q=t.objectStore('assets').get('map');q.onsuccess=()=>{if(q.result)showMap(q.result).catch(()=>{$('mapEmpty').hidden=false;$('mapEmpty').textContent='Please choose your map again in Settings.';});};t.oncomplete=()=>d.close();}catch{}})();
render();
})();