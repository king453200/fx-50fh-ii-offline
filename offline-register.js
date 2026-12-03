(() => {
 const status = document.getElementById('offline-status');
 if (!('serviceWorker' in navigator)) { status.textContent = '離線功能需要 HTTPS 網站'; return; }
 const fail = () => {status.textContent = '離線設定未完成，請連線後重新開啟';};
 const check = () => {
   const worker = navigator.serviceWorker.controller;
   if (!worker) return;
   const channel = new MessageChannel();
   channel.port1.onmessage = e => {if(e.data === 'offline-ready') status.textContent = '✓ 離線就緒 · Offline ready'; else fail(); channel.port1.close();};
   worker.postMessage('check-offline', [channel.port2]);
 };
 navigator.serviceWorker.addEventListener('controllerchange', check);
 navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(check).catch(fail);
})();
