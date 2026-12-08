(() => {
'use strict';
function checkBrowser() {
 const notice=document.getElementById('browserNotice');
 const connect=document.getElementById('connectBtn');
 const secure=window.isSecureContext;
 const supported=!!(navigator.bluetooth && typeof navigator.bluetooth.requestDevice==='function');
 if(!secure){notice.textContent='Bluetooth unavailable: open this site over HTTPS, or use localhost for local testing.';}
 else if(!supported){notice.textContent='This browser cannot connect to your walking pad. Open this page in desktop Chrome or Edge. Safari, Firefox, and Chrome/Edge on iPhone or iPad may not provide Web Bluetooth. Your saved map progress is still viewable.';}
 else {notice.textContent='Web Bluetooth available. Allow Bluetooth access when prompted. If connection fails, check browser and system permissions.';}
 if(connect && (!secure || !supported)){
 connect.disabled=true;
 connect.title='Web Bluetooth requires a supported browser and a secure connection.';
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',checkBrowser,{once:true});else checkBrowser();
})();
