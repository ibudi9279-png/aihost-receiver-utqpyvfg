// ==UserScript==
// @name AIHOST receiver
// @match https://studio.youtube.com/video/r_llhSBV5Kw/livestreaming*
// @grant none
// ==/UserScript==
(function(){const b=document.createElement('button');b.textContent='AIHOST UNDUH';b.style.cssText='position:fixed;z-index:99999;top:10px;right:10px;font-size:20px;padding:12px';b.onclick=()=>{const vals=[...document.querySelectorAll('input,textarea')].map(e=>e.value).filter(v=>v&&v.length>=12&&!v.includes(' '));const k=vals.find(v=>/^[A-Za-z0-9_-]{4,}-[A-Za-z0-9_-]{4,}/.test(v))||vals[0];if(!k){b.textContent='TIDAK KETEMU';return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([k+'\nr_llhSBV5Kw\n'],{type:'text/plain'}));a.download='AIHOST-LIVE-UTQPYVFG.txt';a.click();b.textContent='TERUNDUH'};document.body.appendChild(b)})();
