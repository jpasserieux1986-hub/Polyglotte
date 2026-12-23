import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const status=document.createElement('div');
    status.setAttribute('role','status');
    status.style.cssText='font:11px system-ui;color:#263f65;text-align:center;padding:4px;background:#e8edf5';
    document.body.appendChild(status);
    status.textContent='Préparation des leçons hors connexion…';
    async function check(){
      const worker=navigator.serviceWorker.controller;
      if(!worker)return;
      const channel=new MessageChannel();
      channel.port1.onmessage=({data})=>{status.textContent=data.ready?'✓ Leçons disponibles hors connexion · '+(data.bytes/1048576).toFixed(1)+' Mo':'Téléchargement hors connexion incomplet';};
      worker.postMessage('OFFLINE_STATUS',[channel.port2]);
    }
    navigator.serviceWorker.addEventListener('controllerchange',check);
    navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(async reg=>{await reg.update();await navigator.serviceWorker.ready;check();}).catch(()=>{status.textContent='Mode hors connexion indisponible : réessayez en ligne.';});
  });
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
