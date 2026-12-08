(() => {
'use strict';
const $=id=>document.getElementById(id), key='walking-journey-v1', scaleKey='walking-journey-scale-v1';
const points=[[82.0, 556.0], [108.0, 554.0], [144.0, 541.0], [184.0, 526.0], [229.0, 518.0], [272.0, 515.0], [304.0, 519.0], [330.0, 529.0], [337.0, 546.0], [346.0, 555.0], [374.0, 550.0], [397.0, 551.0], [407.0, 545.0], [440.0, 550.0], [477.0, 559.0], [513.0, 559.0], [548.0, 555.0], [586.0, 543.0], [624.0, 530.0], [662.0, 518.0], [700.0, 514.0], [735.0, 517.0], [769.0, 522.0], [783.0, 519.0], [800.0, 503.0], [819.0, 520.0], [851.0, 528.0], [888.0, 534.0], [924.0, 541.0], [950.0, 542.0], [964.0, 535.0], [972.0, 515.0], [987.0, 506.0], [1023.0, 501.0], [1054.0, 496.0], [1068.0, 481.0], [1081.0, 460.0], [1095.0, 448.0], [1118.0, 453.0], [1138.0, 405.0], [1173.0, 419.0], [1206.0, 431.0], [1246.0, 440.0], [1270.0, 435.0], [1294.0, 419.0], [1290.0, 403.0], [1280.0, 374.0], [1275.0, 348.0], [1275.0, 335.0], [1284.0, 328.0], [1305.0, 324.0], [1335.0, 325.0], [1372.0, 330.0], [1415.0, 339.0], [1458.0, 351.0], [1501.0, 356.0], [1542.0, 356.0], [1579.0, 364.0], [1598.0, 364.0], [1604.0, 355.0], [1607.0, 322.0], [1642.0, 322.0], [1682.0, 326.0], [1720.0, 329.0], [1747.0, 329.0], [1757.0, 315.0], [1766.0, 302.0], [1764.0, 294.0], [1741.0, 292.0], [1738.0, 281.0], [1743.0, 266.0]];
const path=$('trail');path.setAttribute('d',points.map((p,i)=>(i?'L':'M')+p.join(',')).join(' '));
const length=path.getTotalLength();path.style.strokeDasharray=length+' '+length;
// Milestones use the same pixel arc-length model as the walking marker.
const stops=[
 ['Bag End',0,'The adventure begins at the doorstep.'],
 ['Bree',12,'A passing waypoint on the eastward road; not a narrated stop in The Hobbit.'],
 ['The Trolls’ Clearing',23,'Three trolls, a dangerous supper, and a timely dawn.'],
 ['Rivendell',30,'Rest and counsel in the hidden valley.'],
 ['Goblin-town',36,'The mountain crossing takes a dark turn underground.'],
 ['The Carrock',39,'A rocky landmark after the escape from the mountains.'],
 ['Beorn’s House',44,'Shelter with the mysterious skin-changer.'],
 ['Mirkwood’s Entrance',49,'Leave the open country for the forest road.'],
 ['The Spiders',55,'Danger waits among the webs.'],
 ['The Elvenking’s Halls',60,'Captivity in the woodland realm.'],
 ['Lake-town',64,'A settlement on the water, beneath the shadow of the mountain.'],
 ['The Lonely Mountain',70,'The outward journey reaches its destination.']
];
const distances=[0];for(let i=1;i<points.length;i++)distances[i]=distances[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]);
const svgNS='http://www.w3.org/2000/svg',group=document.createElementNS(svgNS,'g');group.setAttribute('aria-label','Journey milestones');path.parentNode.insertBefore(group,$('walker'));
const panel=document.createElement('section');panel.id='milestonePanel';panel.style.cssText='margin:16px 0;padding:14px 16px;border:1px solid #a1844d;border-radius:4px;color:inherit';
const heading=document.createElement('p');heading.style.cssText='margin:18px 0 0;padding-top:16px;border-top:1px solid #76522e55;font:14px/1.6 Georgia,serif;grid-column:1 / -1';heading.id='nextMilestone';const journal=document.querySelector('.journal');(journal || panel).appendChild(heading);
const label=document.createElement('label');label.textContent='Explore stops ';label.htmlFor='milestoneSelect';panel.appendChild(label);
const select=document.createElement('select');select.id='milestoneSelect';select.style.maxWidth='100%';panel.appendChild(select);
const info=document.createElement('p');info.style.cssText='font:13px/1.6 system-ui;margin:10px 0 0';panel.appendChild(info);
const note=document.createElement('small');note.textContent='Milestone positions and distances are approximate, based on the illustrated route.';panel.appendChild(note);
$('scaleSummary').after(panel);
let currentStory=0,currentScale=25;
function describeStop(){const i=Number(select.value),s=stops[i],target=s.fraction*967,remaining=Math.max(0,(target-currentStory)/currentScale);info.textContent=s[0]+' — '+s[2]+' '+(currentStory+1e-8>=target?'Reached.':remaining.toFixed(2)+' real miles remaining.')+' Approx. story mile '+target.toFixed(0)+'.';}
select.addEventListener('change',describeStop);
for(let i=0;i<stops.length;i++){
 const s=stops[i];s.fraction=distances[s[1]]/distances[distances.length-1];
 const pt=path.getPointAtLength(length*s.fraction),pin=document.createElementNS(svgNS,'g');pin.setAttribute('role','button');pin.setAttribute('tabindex','0');pin.setAttribute('aria-label',s[0]);pin.style.cursor='pointer';
 const hit=document.createElementNS(svgNS,'circle');hit.setAttribute('cx',pt.x);hit.setAttribute('cy',pt.y);hit.setAttribute('r','24');hit.setAttribute('fill','transparent');pin.appendChild(hit);
 const dot=document.createElementNS(svgNS,'circle');dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y);dot.setAttribute('r','9');dot.setAttribute('stroke','#392818');dot.setAttribute('stroke-width','3');pin.appendChild(dot);s.dot=dot;
 const title=document.createElementNS(svgNS,'title');title.textContent=s[0];pin.appendChild(title);
 const choose=()=>{select.value=String(i);describeStop();};pin.addEventListener('click',choose);pin.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}});group.appendChild(pin);
 const option=document.createElement('option');option.value=String(i);option.textContent=s[0];select.appendChild(option);
}
function updateMilestones(story,scale){currentStory=story;currentScale=scale;for(const s of stops)s.dot.setAttribute('fill',story+1e-8>=s.fraction*967?'#edbd57':'#f4e6c7');const next=stops.find(s=>s.fraction*967>story+1e-8);heading.textContent=next?'Next stop: '+next[0]+' · '+((next.fraction*967-story)/scale).toFixed(2)+' real miles':'The Lonely Mountain reached!';describeStop();}

let scale=25;
try {const stored=localStorage.getItem(scaleKey),n=Number(stored);if(stored!==null&&Number.isFinite(n)&&n>=1&&n<=1000)scale=n;}catch{}
let meters=0,baseline=null,lastTime=0,unit=null,objectURL=null;
try {const n=Number(localStorage.getItem(key));if(Number.isFinite(n)&&n>=0)meters=n;}catch{}
function save(){try{localStorage.setItem(key,String(meters));localStorage.setItem(scaleKey,String(scale));}catch{$('journeyStatus').textContent='Browser storage unavailable. Export your save before closing.';}}
function render(){if(![50,25,10,1].includes(scale))scale=25;$('scaleInput').value=scale;$('scaleSummary').textContent=(967/scale).toFixed(2)+' real miles to the Lonely Mountain';const miles=meters/1609.344,story=Math.min(967,miles*scale),f=story/967,p=path.getPointAtLength(length*f);path.style.strokeDashoffset=length*(1-f);$('walker').setAttribute('cx',p.x);$('walker').setAttribute('cy',p.y);$('progress').value=story;updateMilestones(story,scale);$('realMiles').textContent=miles.toFixed(3);$('storyMiles').textContent=story.toFixed(1)+' / 967';$('completion').textContent=(f*100).toFixed(1)+'% complete';$('totals').textContent=miles.toFixed(3)+' real miles walked / '+(967/scale).toFixed(3)+'  |  '+story.toFixed(2)+' / 967 story miles  |  '+(f*100).toFixed(1)+'% complete';}
$('scaleInput').addEventListener('change',()=>{const n=Number($('scaleInput').value);if([50,25,10,1].includes(n)){scale=n;save();render();}});
window.addEventListener('pad-telemetry',e=>{const d=e.detail,r=d._raw,now=performance.now();if(!r||!Number.isFinite(r.distance)||r.distance<0){baseline=null;return;}const factor=r.speed_unit==='mph'?1.609344:1,reading=r.distance*factor;
if(baseline!==null&&unit===r.speed_unit&&now-lastTime<10000){const delta=reading-baseline,max=12/3.6*((now-lastTime)/1000)+3;if(delta>=0&&delta<=max){meters+=delta;save();}}
baseline=reading;unit=r.speed_unit;lastTime=now;render();$('journeyStatus').textContent=d.status+' · Progress saved automatically';});
window.addEventListener('pad-disconnected',()=>{baseline=null;$('journeyStatus').textContent='Disconnected. Progress saved; reconnect to continue.';});
$('resetJourney').onclick=()=>{if(confirm('Reset your accumulated walking distance? This does not stop the belt.')){meters=0;baseline=null;save();render();}};
$('exportJourney').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({version:2,realMeters:meters,scale},null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='walking-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('importJourney').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const d=JSON.parse(await f.text());if(![1,2].includes(d.version)||!Number.isFinite(d.realMeters)||d.realMeters<0||d.realMeters>1e9)throw Error('Invalid walking save');if(d.version===2&&(!Number.isFinite(d.scale)||d.scale<1||d.scale>1000))throw Error('Invalid scale in save');if(confirm('Replace current progress with this save?')){meters=d.realMeters;if(d.version===2)scale=d.scale;baseline=null;save();render();}}catch(err){alert(err.message);}e.target.value='';};
render();
})();
