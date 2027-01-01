import React,{useEffect,useMemo,useRef,useState} from 'react';
import {buildLanguageIndex,findLanguages,continentFilters,searchNormalize} from './language-geography.js';
import {allLibraryChoices} from './study-library.js';
import {methodLogos} from './method-logos.js';
import './study-library.css';

function SearchIcon(){return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4 4" strokeLinecap="round"/></svg>;}
export function LibraryIcon(){return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="4" height="16" rx=".7"/><rect x="9" y="4" width="4" height="16" rx=".7"/><path d="m15 5 3.8-1 4.1 15-3.8 1z"/></svg>;}
function Chevron({open}){return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={open?'m6 15 6-6 6 6':'m6 9 6 6 6-6'}/></svg>;}
function DisplayFlag({flag,svg}){return svg?<img className="pg-regional-flag" alt="" src={'data:image/svg+xml,'+encodeURIComponent(svg)}/>:flag||'🌐';}
export function LanguageSearch({languages,flags,regionalFlags,selectedId,favorites,recent,onSelect,onToggleFavorite,onMethods,libraryOpen,progressButton}){
 const index=useMemo(()=>buildLanguageIndex(languages),[languages]);
 const [query,setQuery]=useState(''),[open,setOpen]=useState(false),[active,setActive]=useState(-1);
 const wrap=useRef(null),input=useRef(null),resultBox=useRef(null);
 const filtered=useMemo(()=>findLanguages(index,query),[index,query]);
 const byId=useMemo(()=>new Map(index.map(l=>[l.id,l])),[index]);
 const current=byId.get(selectedId);
 const selectedFavorite=favorites.includes(selectedId);
 const groups=useMemo(()=>{
  if(query.trim())return [{title:'Résultats',results:filtered}];
  const seen=new Set(), take=ids=>ids.flatMap(id=>{const language=byId.get(id);if(!language||seen.has(id))return [];seen.add(id);return [{language,matchedCountries:[]}];});
  const fav=take(favorites),last=take(recent);
  const rest=take(index.map(x=>x.id));
  return [...(fav.length?[{title:'Favoris',results:fav}]:[]),...(last.length?[{title:'Dernières langues étudiées',results:last}]:[]),{title:'Toutes les langues',results:rest}].filter(g=>g.results.length);
 },[query,filtered,favorites,recent,index,byId]);
 const flat=groups.flatMap(g=>g.results);
 const activeId=flat[active]?.language.id;
 function close(){setOpen(false);setQuery('');setActive(-1);}
 function select(id){close();input.current?.blur();onSelect(id);}
 useEffect(()=>{
  if(!open)return;
  const click=e=>{if(!wrap.current?.contains(e.target))close();};
  document.addEventListener('pointerdown',click);
  return ()=>document.removeEventListener('pointerdown',click);
 },[open]);
 useEffect(()=>{setActive(-1);},[query]);
 useEffect(()=>{if(active>=0)document.getElementById('pg-language-result-'+activeId)?.scrollIntoView({block:'nearest'});},[active,activeId]);
 function keyDown(e){
  if(e.key==='Escape'){e.preventDefault();close();input.current?.blur();return;}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();setOpen(true);setActive(i=>e.key==='ArrowDown'?Math.min(flat.length-1,i+1):Math.max(0,i===-1?flat.length-1:i-1));return;
  }
  if(e.key==='Enter'&&open&&flat.length){e.preventDefault();select(flat[Math.max(active,0)].language.id);}
 }
 return <div ref={wrap} className="pg-search-navigation" aria-label="Navigation Polyglotte">
  <button type="button" className="pg-nav-square pg-lang-star" aria-pressed={selectedFavorite} aria-label={(selectedFavorite?'Retirer ':'Ajouter ')+(current?.name||'la langue')+(selectedFavorite?' des favoris':' aux favoris')} title={selectedFavorite?'Retirer des favoris':'Ajouter aux favoris'} onClick={onToggleFavorite}>{selectedFavorite?'★':'☆'}</button>
  <div className="pg-search-field">
   <SearchIcon/>
   <input ref={input} type="search" role="combobox" aria-label="Rechercher une langue, un pays ou un continent" aria-expanded={open} aria-controls="pg-language-results" aria-autocomplete="list" aria-activedescendant={open&&activeId?'pg-language-result-'+activeId:undefined} value={query} placeholder="Langue, pays, continent…" autoComplete="off" autoCorrect="off" spellCheck={false} onFocus={()=>setOpen(true)} onClick={()=>setOpen(true)} onChange={e=>{setQuery(e.target.value);setOpen(true)}} onKeyDown={keyDown}/>
   {query&&<button type="button" className="pg-search-clear" aria-label="Effacer la recherche" onClick={()=>{setQuery('');input.current?.focus();}}>×</button>}
  </div>
  <button type="button" className="pg-nav-square pg-methods-button" title={'Méthodes · '+(current?.name||'')} aria-label={'Méthodes de '+(current?.name||'la langue')} aria-pressed={libraryOpen} onClick={()=>{close();onMethods()}}><LibraryIcon/><span aria-hidden="true"><DisplayFlag flag={flags[selectedId]} svg={regionalFlags?.[selectedId]}/></span></button>
  {progressButton}
  {open&&<div className="pg-language-panel">
   <div className="pg-continent-filters" aria-label="Continents">{continentFilters.map(name=><button type="button" key={name} aria-pressed={searchNormalize(query)===searchNormalize(name)} onClick={()=>{setQuery(name);setOpen(true);}}>{name}</button>)}</div>
   <div className="pg-search-caption"><span>{query.trim()?filtered.length+' langue'+(filtered.length!==1?'s':''):'Choisissez une langue'}</span><button type="button" onClick={close} aria-label="Fermer la recherche">Fermer ×</button></div>
   <div className="pg-language-results" ref={resultBox} id="pg-language-results" role="listbox" aria-label="Langues disponibles">
    {flat.length===0&&<p className="pg-no-language">Aucune langue trouvée. Essayez un autre nom ou un continent.</p>}
    {groups.map(g=><div key={g.title} role="group" aria-label={g.title}>
     <div className="pg-language-group">{g.title}</div>
     {g.results.map(({language,matchedCountries})=>{
      const places=(matchedCountries?.length?matchedCountries:language.countries).map(x=>x.name);
      const regionText=places.slice(0,3).join(' · ')+(places.length>3?'…':'');
      return <button id={'pg-language-result-'+language.id} type="button" role="option" aria-selected={language.id===activeId} key={language.id} className={'pg-language-result'+(language.id===selectedId?' current':'')+(language.id===activeId?' active':'')} onClick={()=>select(language.id)}>
       <span className="pg-lang-flag" aria-hidden="true"><DisplayFlag flag={flags[language.id]} svg={regionalFlags?.[language.id]}/></span>
       <span className="pg-lang-result-copy"><strong>{language.name}</strong>{regionText&&<small>{regionText}</small>}</span>
       {favorites.includes(language.id)&&<span className="pg-result-favorite" aria-label="Favori">★</span>}{language.id===selectedId&&<span className="pg-current-check" aria-label="Langue sélectionnée">✓</span>}
      </button>
     })}
    </div>)}
   </div>
  </div>}
 </div>;
}

function MethodMark({brand,id}){
 if(methodLogos[brand])return <span className={'pg-method-mark pg-method-mark-'+(brand==='Assimil'?'assimil':brand==='Teach Yourself'?'ty':'routledge')}><img alt="" src={methodLogos[brand]} loading="lazy" decoding="async"/></span>;
 return <span className="pg-method-mark pg-method-generic" aria-hidden="true">{id==='polyglotte'?'✦':<LibraryIcon/>}</span>;
}
function filterLesson(choice,q){
 if(!q)return true;
 const numeric=q.match(/^(?:(?:lecon|revision|rubrique)\s+)?(\d+)$/);
 if(numeric){const label=searchNormalize(choice.displayLabel);return (label.match(/\d+$/)?.[0]===numeric[1])&&(!q.includes(' ')||label.includes(q));}
 return q.split(' ').every(w=>(choice.searchText||searchNormalize(choice.displayLabel+' '+choice.displayTitle)).includes(w));
}
function choiceCount(collection){return collection.sections.reduce((n,s)=>n+s.choices.length,0);}
function LessonChoice({choice,onSelect,completed,remembered}){
 return <button type="button" className={'pg-library-lesson'+(remembered?' is-last':'')} data-lesson-key={choice.key} onClick={()=>onSelect(choice)}>
  <span className="pg-lesson-label">{choice.displayLabel}</span><span className="pg-lesson-name" dir="auto">{choice.displayTitle||''}</span>
  <span className="pg-lesson-status" aria-label={completed?'Terminée':remembered?'Dernière leçon':''}>{completed?'✓':remembered?'●':'›'}</span>
 </button>;
}
export function StudyLibrary({language,flag,regionalFlag,library,completed,rememberedKey,onSelect}){
 const [expanded,setExpanded]=useState(null),[filter,setFilter]=useState('');
 const options=useMemo(()=>allLibraryChoices(library),[library]);
 const remembered=options.find(x=>x.key===rememberedKey);
 const parent=remembered&&library.collections.find(g=>g.sections.some(s=>s.choices.some(c=>c.key===rememberedKey)));
 const totalCompleted=options.filter(x=>completed.has(x.key)).length;
 const q=searchNormalize(filter);
 function toggle(id){setExpanded(prev=>prev===id?null:id);setFilter('');}
 return <main className="pg-study-library" aria-label={'Bibliothèque de '+language.name}>
  <header className="pg-library-heading">
   <div className="pg-library-language"><span className="pg-library-flag" aria-hidden="true"><DisplayFlag flag={flag} svg={regionalFlag}/></span><div><h1>{language.name}</h1>{language.native&&<span dir="auto">{language.native}</span>}</div></div>
   <span className="pg-library-count">{options.length} leçons · {totalCompleted} terminées</span>
  </header>
  {remembered&&<button type="button" className="pg-library-resume" onClick={()=>onSelect(remembered)}>
   <span className="pg-resume-icon" aria-hidden="true">▶</span><span className="pg-resume-copy"><strong>Reprendre ma dernière leçon</strong><small>{parent?parent.title+' · ':''}{remembered.displayLabel}{remembered.displayTitle?' · '+remembered.displayTitle:''}</small></span><span aria-hidden="true">›</span>
  </button>}
  {library.intro.length>0&&<div className="pg-library-intro" aria-label="Introduction">{library.intro.map(c=><button type="button" key={c.key} data-lesson-key={c.key} onClick={()=>onSelect(c)}><span aria-hidden="true">{c.basics?'✦':'◉'}</span>{c.displayLabel}{completed.has(c.key)&&<b aria-label="Terminée">✓</b>}</button>)}</div>}
  {library.collections.length>0&&<><h2 className="pg-library-kicker">Méthodes et dialogues</h2><div className="pg-library-methods">{library.collections.map(g=>{
   const isOpen=expanded===g.id, count=choiceCount(g),done=g.sections.reduce((n,s)=>n+s.choices.filter(c=>completed.has(c.key)).length,0);
   const displayed=g.sections.map(s=>({...s,choices:s.choices.filter(c=>!q||!isOpen||filterLesson(c,q))})).filter(s=>s.choices.length);
   return <section className={'pg-method-card'+(isOpen?' open':'')} key={g.id}>
    <button className="pg-method-toggle" type="button" aria-expanded={isOpen} aria-controls={'pg-collection-'+g.id.replace(':','-')} onClick={()=>toggle(g.id)} data-collection-id={g.id}>
     <MethodMark brand={g.brand} id={g.id}/><span className="pg-method-title"><strong>{g.title}</strong>{g.subtitle&&<small title={g.subtitle}>{g.subtitle}</small>}</span><span className="pg-method-count">{count} <small>{done?done+' ✓':'leçons'}</small></span><Chevron open={isOpen}/>
    </button>
    {isOpen&&<div id={'pg-collection-'+g.id.replace(':','-')} className="pg-method-expanded">
     {count>20&&<div className="pg-method-filter"><SearchIcon/><input type="search" aria-label={'Filtrer les leçons de '+g.title} value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Rechercher un titre ou un numéro…"/></div>}
     {displayed.length?displayed.map((s,i)=><div className="pg-method-level" key={s.label||i}>{s.label&&<h3>{s.label}</h3>}{s.choices.map(c=><LessonChoice key={c.key} choice={c} completed={completed.has(c.key)} remembered={c.key===rememberedKey} onSelect={onSelect}/>)}</div>):<p className="pg-empty-method">Aucune leçon ne correspond.</p>}
    </div>}
   </section>
  })}</div></>}
 </main>;
}
