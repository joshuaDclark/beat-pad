// offline support, durable storage and file saving
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});
async function saveFile({filename,data}){const file=new File([data],filename,{type:filename.endsWith('.mp3')?'audio/mpeg':'application/json'});
 const link=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=filename;document.body.append(a);a.click();a.remove()};
 if(!(navigator.maxTouchPoints>1&&navigator.canShare?.({files:[file]})))return link();
 try{await navigator.share({files:[file]})}catch(e){if(e.name==='AbortError')throw {code:'declined'};
  // the tap is too old to open the share sheet, so ask for one more
  await new Promise((ok,no)=>{const b=document.createElement('button');b.textContent='Tap to save '+filename;b.style.cssText='position:fixed;left:10px;right:10px;bottom:80px;z-index:9;padding:16px;background:#ffe66b;color:#15121f';
   b.onclick=()=>{b.remove();navigator.share({files:[file]}).then(ok,()=>no({code:'declined'}))};document.body.append(b)})}}
