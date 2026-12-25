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
    const pageVersion=document.querySelector('meta[name="polyglotte-release"]')?.content||'';
    let reg,updateAvailable=false;
    const renderStatus=(message,version=pageVersion)=>{
      status.replaceChildren(document.createTextNode(message+(version?' · Version '+version.slice(0,8):'')));
      if(updateAvailable){
        const reload=document.createElement('button');reload.type='button';reload.textContent='Actualiser la version';reload.style.cssText='margin-left:8px;color:#263f65;text-decoration:underline;border:0;background:transparent;font:inherit;cursor:pointer';reload.onclick=()=>location.assign('/actualiser.html');status.appendChild(reload);
      }
    };
    renderStatus('Préparation des leçons hors connexion…');
    function check(){
      const worker=navigator.serviceWorker.controller;
      if(!worker)return;
      const channel=new MessageChannel();
      channel.port1.onmessage=({data})=>{
        updateAvailable=Boolean(pageVersion&&data.version&&data.version!==pageVersion);
        renderStatus(updateAvailable?'Nouvelle version disponible':data.ready?'✓ Leçons disponibles hors connexion · '+(data.bytes/1048576).toFixed(1)+' Mo':data.downloading?'Mise à jour des leçons hors connexion…':'Téléchargement hors connexion incomplet',pageVersion||data.version);
      };
      worker.postMessage('OFFLINE_STATUS',[channel.port2]);
    }
    const refreshRegistration=()=>{if(reg&&navigator.onLine!==false)reg.update().catch(()=>{});check();};
    navigator.serviceWorker.addEventListener('controllerchange',check);
    window.addEventListener('online',refreshRegistration);
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshRegistration();});
    navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(async registration=>{reg=registration;refreshRegistration();await navigator.serviceWorker.ready;check();}).catch(()=>{renderStatus('Mode hors connexion indisponible : réessayez en ligne.');});
  });
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
