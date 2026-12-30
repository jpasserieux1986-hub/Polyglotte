import React,{createContext,useContext,useEffect,useMemo,useRef,useState} from 'react';
import {CARD_KINDS,STUDY_CARDS_KEY,collectLessonCards,dueCards,normalizeCard,readCards,scheduleCard} from './study-cards.js';
const CardContext=createContext(null);
const date=ts=>new Date(ts).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
const getCards=()=>{try{return readCards(window.localStorage);}catch{return [];}};
const plural=(n,one,many)=>n+' '+(n===1?one:many);
const starStyle={color:'var(--pg-accent,#286e69)'};
function Star({filled=false}){return <span aria-hidden="true">{filled?'★':'☆'}</span>;}
export function StudyCardsProvider({language,lesson,children,sourceItem,baseLesson,basics,special,languages,openLesson}){
 const [cards,setCards]=useState(getCards),[open,setOpen]=useState(false),[storageError,setStorageError]=useState(false),[now,setNow]=useState(Date.now);
 const latest=useRef(cards);latest.current=cards;
 const ids=useMemo(()=>new Set(cards.map(c=>c.id)),[cards]);
 useEffect(()=>{
  const handle=e=>{if(e.key===STUDY_CARDS_KEY){const next=getCards();latest.current=next;setCards(next);}};
  window.addEventListener('storage',handle);
  const t=setInterval(()=>setNow(Date.now()),60000);
  return()=>{window.removeEventListener('storage',handle);clearInterval(t);};
 },[]);
 function mutate(fn){
  let base=latest.current;
  try{if(!storageError)base=getCards();}catch{}
  const next=fn(base);latest.current=next;setCards(next);setNow(Date.now());
  try{window.localStorage.setItem(STUDY_CARDS_KEY,JSON.stringify(next));setStorageError(false);}
  catch{setStorageError(true);}
 }
 function toggle(card){if(!card)return;mutate(prev=>prev.some(c=>c.id===card.id)?prev.filter(c=>c.id!==card.id):[...prev,{...card,createdAt:Date.now(),dueAt:Date.now(),interval:0,reviews:0}]);}
 const ctx={language:language.id,lesson,ids,toggle,due:dueCards(cards.filter(c=>c.language===language.id),now).length,open:()=>setOpen(true)};
 return <CardContext.Provider value={ctx}><style>{`
.pg-card-star{border:0!important;background:transparent!important;box-shadow:none!important;color:var(--pg-accent,#286e69)!important;font:inherit;font-size:17px!important;display:inline-flex!important;align-items:center;justify-content:center;min-height:22px;min-width:28px;padding:0 3px!important;line-height:1!important;cursor:pointer;vertical-align:middle;flex:0 0 auto}
.pg-card-star[aria-pressed=true]{color:#a76c09!important}.pg-card-star:focus-visible,.pg-card-panel button:focus-visible{outline:2px solid currentColor;outline-offset:1px}
.pg-card-launcher{position:relative;white-space:nowrap;gap:3px;font-size:15px!important}.pg-card-badge{font-size:10px;font-weight:700;line-height:1}
.pg-card-panel{width:min(580px,calc(100vw - 22px));max-height:calc(100dvh - 26px);box-sizing:border-box;padding:12px;border:1px solid #acb8bb;border-radius:10px;background:#fff;color:#253d50;overflow:auto;overscroll-behavior:contain}
.pg-card-panel::backdrop{background:#102332a0}.pg-card-head{display:flex;align-items:center;justify-content:space-between;gap:6px;position:sticky;top:-12px;background:#fff;padding:4px 0;z-index:2;border-bottom:1px solid #e1e6e5}
.pg-card-panel h3{margin:0;font:inherit;font-size:18px;font-weight:700}.pg-card-panel h4{margin:6px 0;font:inherit;font-weight:700;font-size:14px}
.pg-card-panel button:not(.pg-card-star){font:inherit;font-size:12px;padding:7px 9px;border:1px solid #bac8c9;border-radius:6px;background:#f7f9f8;color:#253d50;cursor:pointer;min-height:35px}
.pg-card-panel button[aria-pressed=true]{background:#e2eeeb;border-color:#286e69;font-weight:700}
.pg-card-panel select,.pg-card-panel input,.pg-card-panel textarea{font:inherit;font-size:13px;border:1px solid #bac8c9;border-radius:6px;box-sizing:border-box;padding:6px;max-width:100%;min-width:0;background:#fff;color:#253d50}
.pg-card-panel select,.pg-card-panel input{min-height:35px}.pg-card-tabs,.pg-card-controls{display:flex;gap:5px;flex-wrap:wrap;margin:8px 0;align-items:center}
.pg-card-panel label{font-size:12px}.pg-card-panel p{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45;margin:5px 0;font-size:13px}
.pg-card-list{list-style:none;padding:0;margin:6px 0}.pg-card-list li{border-top:1px solid #e1e6e5;padding:6px 0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:start}
.pg-card-list .pg-card-star{min-height:36px;min-width:36px}.pg-card-small{font-size:11px;color:#586b72;overflow-wrap:anywhere}
.pg-card-flash{padding:10px;border:1px solid #cfdddb;background:#f7faf9;border-radius:8px;margin:6px 0;min-height:88px}.pg-card-flash p{font-size:16px}
.pg-card-ratings{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0}.pg-card-ratings button{flex:1 1 43%;text-align:left}.pg-card-ratings small{display:block;color:#586b72;font-size:10px}
.pg-card-form{display:grid;gap:6px;margin-top:8px}.pg-card-form label{display:grid;gap:3px}
.pg-card-warning{background:#fff5da;padding:5px;border-radius:4px}
`}</style>{children}{open&&<StudyCardsPanel {...{cards,language,lesson,sourceItem,baseLesson,basics,special,languages,storageError,now}} onClose={()=>setOpen(false)} toggle={toggle} rate={(card,rating)=>mutate(prev=>prev.map(c=>c.id===card.id?scheduleCard(c,rating):c))}/>}</CardContext.Provider>;
}
export function StudyCardsLauncher(){
 const ctx=useContext(CardContext);if(!ctx)return null;
 return <button type="button" className="resource-icon-link pg-card-launcher" onClick={ctx.open} aria-label={'Mes favoris et révisions'+(ctx.due?', '+ctx.due+' à revoir':'')} title="Mes favoris et révisions"><Star filled/><span style={{fontSize:11}}>Cartes</span>{ctx.due>0&&<span className="pg-card-badge">{ctx.due>99?'99+':ctx.due}</span>}</button>;
}
export function FavoriteButton({kind='phrase',front,back,extra='',lesson}){
 const ctx=useContext(CardContext);if(!ctx)return null;
 const card=normalizeCard(ctx.language,kind,front,back,extra,lesson||ctx.lesson);
 if(!card)return null;
 const saved=ctx.ids.has(card.id),label=(saved?'Retirer des favoris : ':'Ajouter aux favoris : ')+CARD_KINDS[kind];
 return <button type="button" className="pg-card-star" style={starStyle} aria-pressed={saved} aria-label={label} title={saved?'Retirer des favoris':'Ajouter aux favoris'} onClick={e=>{e.preventDefault();e.stopPropagation();ctx.toggle(card);}}><Star filled={saved}/></button>;
}
function StudyCardsPanel({cards,language,lesson,sourceItem,baseLesson,basics,special,languages,onClose,toggle,rate,now,storageError}){
 const dialog=useRef(null);
 const [mode,setMode]=useState('favorites'),[filter,setFilter]=useState(language.id),[kind,setKind]=useState('all'),[query,setQuery]=useState(''),[limit,setLimit]=useState(40);
 const [revealedId,setRevealedId]=useState(null),[reverse,setReverse]=useState(false);
 const [front,setFront]=useState(''),[back,setBack]=useState(''),[customKind,setCustomKind]=useState('phrase');
 useEffect(()=>{const el=dialog.current;if(el&&!el.open)el.showModal();return()=>{if(el?.open)el.close();};},[]);
 const name=id=>languages.find(l=>l.id===id)?.name||id;
 const current=cards.filter(c=>filter==='all'||c.language===filter).filter(c=>kind==='all'||c.kind===kind);
 const due=dueCards(current,now),active=due[0],reveal=active&&revealedId===active.id;
 const selectedRows=useMemo(()=>mode==='source'?collectLessonCards(language.id,lesson,sourceItem,baseLesson,basics,special):[],[mode,language.id,lesson,sourceItem,baseLesson,basics,special]);
 const candidates=(mode==='source'?selectedRows:current).filter(c=>(kind==='all'||c.kind===kind)&&(!query||[c.front,c.back,c.extra,c.lesson].some(v=>String(v||'').toLocaleLowerCase().includes(query.toLocaleLowerCase()))));
 const savedIds=new Set(cards.map(c=>c.id));
 function switchMode(next){setMode(next);setKind('all');setQuery('');setLimit(40);setRevealedId(null);}
 function customAdd(e){e.preventDefault();const c=normalizeCard(language.id,customKind,front,back,'',lesson);if(c&&!savedIds.has(c.id))toggle(c);setFront('');setBack('');switchMode('favorites');setFilter(language.id);}
 return <dialog ref={dialog} onCancel={e=>{e.preventDefault();onClose();}} className="pg-card-panel" aria-label="Mes favoris et révisions" onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose();}}}>
 <div className="pg-card-head"><h3>Mes favoris et révisions</h3><button type="button" aria-label="Fermer les favoris" onClick={onClose}>×</button></div>
 <div className="pg-card-tabs">{[['favorites','Favoris ('+cards.filter(c=>c.language===language.id).length+')'],['review','Réviser'],['source','Cette leçon'],['custom','+ Carte']].map(([id,label])=><button type="button" key={id} aria-pressed={mode===id} onClick={()=>switchMode(id)}>{label}</button>)}</div>
 {storageError&&<p role="alert" className="pg-card-warning">Le stockage de ce navigateur est indisponible ou plein. Les changements de cette session risquent de ne pas être conservés.</p>}
 <p className="pg-card-small">Les cartes sont enregistrées sur cet appareil, utilisables hors connexion et non synchronisées. La suppression des données du site les efface.</p>
 {mode!=='source'&&mode!=='custom'&&<div className="pg-card-controls"><label>Langue <select aria-label="Langue des favoris" value={filter} onChange={e=>{setFilter(e.target.value);setRevealedId(null);setLimit(40);}}><option value="all">Toutes</option><option value={language.id}>{language.name}</option>{[...new Set(cards.map(c=>c.language))].filter(id=>id!==language.id).map(id=><option value={id} key={id}>{name(id)}</option>)}</select></label><label>Type <select aria-label="Type de carte" value={kind} onChange={e=>{setKind(e.target.value);setRevealedId(null);setLimit(40);}}><option value="all">Tout</option>{Object.entries(CARD_KINDS).map(([id,label])=><option value={id} key={id}>{label}</option>)}</select></label></div>}
 {mode==='review'?<>
 <p role="status">{plural(due.length,'carte à revoir','cartes à revoir')} · {plural(current.length,'favori','favoris')}</p>
 {active?<><label><input type="checkbox" checked={reverse} onChange={e=>{setReverse(e.target.checked);setRevealedId(null);}}/> Langue → français (phrases et vocabulaire)</label><div className="pg-card-flash"><small className="pg-card-small">{name(active.language)} · {CARD_KINDS[active.kind]}</small><p dir="auto">{active.kind==='grammar'||reverse?active.front:active.back}</p></div>
 {!reveal?<button type="button" onClick={()=>setRevealedId(active.id)}>Afficher la réponse</button>:<><div className="pg-card-flash"><small>Réponse</small><p dir="auto">{active.kind==='grammar'||reverse?active.back:active.front}</p>{active.extra&&<p dir="auto" style={{fontSize:12,fontStyle:'italic'}}>{active.extra}</p>}</div><div className="pg-card-ratings">{[['again','À revoir'],['hard','Difficile'],['good','Bien'],['easy','Facile']].map(([id,label])=>{const next=scheduleCard(active,id,now);return <button type="button" key={id} onClick={()=>{rate(active,id);setRevealedId(null);}}>{label}<small>{id==='again'?'Dans 10 min':next.interval===1?'Demain':'Dans '+next.interval+' jours'}</small></button>})}</div></>}
 </>:<p>{current.length?'Bravo ! Aucune carte à revoir maintenant. Prochaine échéance : '+date(Math.min(...current.map(c=>c.dueAt)))+'.':'Ajoute d’abord une phrase, un mot ou une règle de grammaire à tes favoris.'}</p>}
 </>:mode==='custom'?<form className="pg-card-form" onSubmit={customAdd}><p>Crée une carte à partir d’un passage de ton choix.</p><label>Type<select value={customKind} onChange={e=>setCustomKind(e.target.value)}>{Object.entries(CARD_KINDS).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label><label>{customKind==='grammar'?'Question ou thème':language.name}<textarea required rows={2} value={front} onChange={e=>setFront(e.target.value)} dir="auto"/></label><label>{customKind==='grammar'?'Explication':'Français'}<textarea required rows={3} value={back} onChange={e=>setBack(e.target.value)} dir="auto"/></label><button type="submit" disabled={!front.trim()||!back.trim()||front.trim()===back.trim()}>Enregistrer le favori</button></form>:<>
 {mode==='source'&&<><h4>{lesson||language.name}</h4><div className="pg-card-controls"><label>Type <select aria-label="Type de carte" value={kind} onChange={e=>{setKind(e.target.value);setLimit(40);}}><option value="all">Tout</option>{Object.entries(CARD_KINDS).map(([id,label])=><option value={id} key={id}>{label}</option>)}</select></label></div></>}
 <div className="pg-card-controls"><input aria-label="Rechercher une carte" placeholder="Rechercher…" type="search" dir="auto" value={query} onChange={e=>{setQuery(e.target.value);setLimit(40);}}/></div>
 <p role="status">{plural(candidates.length,'carte','cartes')}</p>
 {!candidates.length&&<p>{mode==='source'?'Aucune entrée textuelle exploitable ici. Tu peux créer une carte avec + Carte.':'Aucun favori correspondant. Appuie sur ☆ dans tes leçons ou dans le dictionnaire, ou ouvre Cette leçon.'}</p>}
 <ul className="pg-card-list">{candidates.slice(0,limit).map(c=><li key={c.id}><div><small className="pg-card-small">{name(c.language)} · {CARD_KINDS[c.kind]}{mode==='favorites'?' · '+(c.dueAt<=now?'À revoir':date(c.dueAt)):''}</small><p dir="auto"><strong>{c.front}</strong></p><p dir="auto">{c.back}</p>{c.extra&&<p dir="auto" style={{fontSize:12,fontStyle:'italic'}}>{c.extra}</p>}</div><button type="button" className="pg-card-star" aria-pressed={savedIds.has(c.id)} aria-label={(savedIds.has(c.id)?'Retirer des favoris : ':'Ajouter aux favoris : ')+c.front.slice(0,120)} title={savedIds.has(c.id)?'Retirer des favoris':'Ajouter aux favoris'} onClick={()=>toggle(c)}><Star filled={savedIds.has(c.id)}/></button></li>)}</ul>
 {candidates.length>limit&&<button type="button" onClick={()=>setLimit(n=>n+40)}>Afficher plus de cartes</button>}
 </>}
 </dialog>;
}
