import React, { useEffect, useMemo, useState } from 'react';
import { languages, resources, lessonContent } from './data';

const normalize = (value) => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u064B-\u065F\u0670]/g, '').replace(/[؟?.,،؛!]/g, '').replace(/\s+/g, ' ').trim();

const googleLanguageCodes = {
 albanian:'sq', german:'de', masri:'ar', sudanese:'ar', armenian:'hy',
 chinese:'zh-CN', darija:'ar', georgian:'ka', greek:'el', hebrew:'he',
 italian:'it', japanese:'ja', dutch:'nl', pashto:'ps', portuguese:'pt-PT',
 romanian:'ro', russian:'ru', swahili:'sw', tigrinya:'ti', wolof:'wo'
};
const isArabicScript = (id) => ['darija','masri','sudanese'].includes(id);
const googleTranslateUrl = (languageId, phrase) =>
 'https://translate.google.com/?sl='+(googleLanguageCodes[languageId] || 'auto')+'&tl=fr&text='+encodeURIComponent(phrase)+'&op=translate';


export default function App(){
 const [languageId,setLanguageId]=useState('darija');
 const [translateText,setTranslateText]=useState('');
 const [translateSource,setTranslateSource]=useState('auto');
 const [translateTarget,setTranslateTarget]=useState('fr');
 const [googleTranslatorOpen,setGoogleTranslatorOpen]=useState(false);
 const [isOnline,setIsOnline]=useState(typeof navigator==='undefined'?true:navigator.onLine);
 useEffect(()=>{const update=()=>setIsOnline(navigator.onLine);window.addEventListener('online',update);window.addEventListener('offline',update);return()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update)}},[]);
 const translateCodes={fr:'fr',...googleLanguageCodes};
 const [translationResult,setTranslationResult]=useState('');
 const [translationError,setTranslationError]=useState('');
 const [translationLoading,setTranslationLoading]=useState(false);
 const openTranslation=(event)=>{event.preventDefault();if(!translateText.trim())return;setTranslationResult('');setTranslationError('');setGoogleTranslatorOpen(true)};
 const translateInApp=async()=>{
  const text=translateText.trim();
  if(!text)return;
  if(translateSource==='auto'){setTranslationError('Choisissez explicitement la langue de départ : ce service ne détecte pas automatiquement la langue.');return;}
  if(new TextEncoder().encode(text).length>500){setTranslationError('Ce traducteur accepte au maximum 500 octets par demande. Raccourcissez votre texte.');return;}
  const targetCode=translateCodes[translateTarget]||translateTarget;
  const sourceCode=translateSource==='darija'?'ar':(translateSource==='pt-PT'?'pt':translateSource);
  setTranslationLoading(true);setTranslationError('');setTranslationResult('');
  try{
   const params=new URLSearchParams({q:text,langpair:sourceCode+'|'+targetCode,mt:'1'});
   const response=await fetch('https://api.mymemory.translated.net/get?'+params.toString(),{headers:{Accept:'application/json'}});
   if(!response.ok)throw new Error('Le service de traduction ne répond pas correctement ('+response.status+').');
   const data=await response.json();
   if(data.responseStatus!==200||!data.responseData?.translatedText)throw new Error(data.responseDetails||'Aucune traduction disponible pour cette combinaison de langues.');
   setTranslationResult(data.responseData.translatedText);
  }catch(error){setTranslationError(error.message||'La traduction a échoué. Réessayez dans quelques instants.');}
  finally{setTranslationLoading(false);}
 };
 const language=languages.find(x=>x.id===languageId) || languages[0];
 const [level,setLevel]=useState(language.levels[0]);
 const [lesson,setLesson]=useState(1);
 const [tab,setTab]=useState('dialogue');
 const [mobileOpen,setMobileOpen]=useState(false);
 const [darijaTranslatorOpen,setDarijaTranslatorOpen]=useState(false);
 const [answers,setAnswers]=useState(['','','','']);
 const [submitted,setSubmitted]=useState(false);
 const allResources=resources;
 const content=lessonContent[languageId]?.[level]?.[lesson];
 const totalLevels=languages.reduce((n,l)=>n+l.levels.length,0);
 const resetExercises=()=>{setAnswers(['','','','']);setSubmitted(false)};
 function changeLanguage(id){const next=languages.find(x=>x.id===id);setLanguageId(id);setLevel(next.levels[0]);setLesson(1);setMobileOpen(false);setTab('dialogue');resetExercises()}
 function updateAnswer(index,value){setAnswers(prev=>prev.map((answer,i)=>i===index?value:answer))}
 const score=content?content.exercises.reduce((total,exercise,index)=>total+(exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?1:0),0):0;
 return <div className="app-shell">
  <header className="topbar">
   <a className="brand" href="#" onClick={e=>e.preventDefault()}><span className="brand-mark">✦</span><span>POLYGLOTTE<small>LES LANGUES EN VOYAGE</small></span></a>
   <div className="top-actions">{allResources.map(r=><a key={r.label} href={r.url} target="_blank" rel="noreferrer">{r.label}<span>↗</span></a>)}</div>
   <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Ouvrir le menu" aria-expanded={mobileOpen}>☰</button>
  </header>
  <section className="translation-bar" aria-label="Barre de traduction"><div className="translation-bar-heading"><span>TRADUCTEUR</span><span className={'connection-status '+(isOnline?'online':'offline')}><i/> {isOnline?'EN LIGNE':'HORS CONNEXION'}</span></div><form className="translation-form" onSubmit={openTranslation}><input className="translation-input" aria-label="Texte à traduire" value={translateText} onChange={e=>setTranslateText(e.target.value)} placeholder="Écrivez un mot ou une phrase à traduire…"/><label className="translation-select-wrap"><span>DE</span><select aria-label="Langue source" value={translateSource} onChange={e=>setTranslateSource(e.target.value)}><option value="auto">Détection auto.</option><option value="fr">Français</option>{languages.map(l=><option key={l.id} value={l.id==='darija'?'darija':(googleLanguageCodes[l.id]||'auto')}>{l.name}</option>)}</select></label><span className="translation-arrow" aria-hidden="true">→</span><label className="translation-select-wrap"><span>VERS</span><select aria-label="Langue cible" value={translateTarget} onChange={e=>setTranslateTarget(e.target.value)}><option value="fr">Français</option>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label><button className="translation-submit" type="submit" disabled={!translateText.trim()||!isOnline}>Traduire ↗</button></form>{!isOnline&&<p className="translation-offline-note">La traduction en ligne sera disponible dès le retour du réseau. Vos leçons restent accessibles.</p>}</section>
  <div className="hero-strip"><div className="hero-inner"><div><p className="eyebrow">CARNET DE VOYAGE · CARNET DE LANGUES</p><h1>Le monde s’ouvre<br/><em>quand on parle.</em></h1><p className="hero-copy">Une langue, une rencontre, un nouveau voyage.</p></div><div className="travel-art" aria-hidden="true"><span className="sun">☼</span><span className="mountain m1"></span><span className="mountain m2"></span><span className="road">〰</span><span className="stamp">BON<br/>VOYAGE</span></div></div></div>
  <div className="workspace">
   <aside className={'sidebar '+(mobileOpen?'open':'')}>
    <div className="side-heading"><span>VOTRE PARCOURS</span><span className="tiny-compass">✥</span></div>
    <label htmlFor="language">Langue</label>
    <select id="language" value={languageId} onChange={e=>changeLanguage(e.target.value)}>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select>
    <div className="native-name">{language.native}</div>
    <label htmlFor="level">Niveau</label>
    <select id="level" value={level} onChange={e=>{setLevel(e.target.value);setLesson(1);resetExercises()}}>{language.levels.map(l=><option key={l}>{l}</option>)}</select>
    <label htmlFor="lesson">Leçon</label>
    <select id="lesson" value={lesson} onChange={e=>{setLesson(Number(e.target.value));resetExercises()}}>{[1,2,3,4,5].map(n=><option value={n} key={n}>Leçon {n}</option>)}</select>
    <div className="progress-card"><div className="progress-top"><span>VOTRE CARNET</span><b>{content?'Leçon disponible':'0 / 5'}</b></div><div className="progress-track"><i style={{width:content?'20%':'0%'}}/></div><small>{content?'Première étape de votre parcours.':'Votre progression apparaîtra ici.'}</small></div>
    <div className="sidebar-note">✧ &nbsp; Apprendre au fil des rencontres.</div>
   </aside>
   <main className="content">
    <div className="breadcrumb">ACCUEIL <span>/</span> {language.name.toUpperCase()} <span>/</span> {level} <span>/</span> LEÇON {lesson}</div>
    <div className="lesson-heading"><div><p className="eyebrow">{content?'IMMERSION · '+content.setting.toUpperCase():'VOTRE PROCHAINE ÉTAPE'}</p><h2>{content?content.title:language.name} <span>{level}</span></h2><p className="muted">Leçon {lesson} · Parcours {level}</p></div><div className="lesson-heading-actions">{languageId==='darija'&&<button className="darija-translator-trigger" onClick={()=>setDarijaTranslatorOpen(true)}>ترجمة · Traducteur Darija ↗</button>}<div className="lesson-number">0{lesson}<small>/ 05</small></div></div></div>
    <nav className="tabs" aria-label="Rubriques de la leçon">{[['dialogue','Dialogue'],['grammar','Grammaire'],['vocabulary','Vocabulaire'],['exercise','Exercices']].map(([id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)} aria-current={tab===id?'page':undefined}>{label}</button>)}</nav>
    {tab==='dialogue'&&<section className="paper"><div className="section-kicker">01 — IMMERSION</div><h3>{content?'Une rencontre à l’accueil':'Le dialogue du jour'}</h3>{content?<div className="dialogue-list">{content.dialogue.map((line,index)=><article className="dialogue-line" key={index}><div className="line-meta"><span className="line-number">{String(index+1).padStart(2,'0')}</span><span className="speaker">{line.speaker}</span></div><a className="original-line" href={googleTranslateUrl(languageId,line.original)} target="_blank" rel="noreferrer" lang={googleLanguageCodes[languageId] || 'und'} dir={isArabicScript(languageId)?'rtl':'ltr'} title="Écouter cette phrase sur Google Traduction" aria-label="Écouter la phrase originale sur Google Traduction">{line.original}<span className="audio-link" aria-hidden="true">▶</span></a><p className="transliteration" dir="ltr">{line.latin}</p><p className="french-line">{line.fr}</p></article>)}</div>:<div className="empty-state"><div className="empty-icon">✈</div><h4>Votre prochaine conversation commence ici.</h4><p>Le dialogue de cette leçon sera intégré après rédaction et vérification : exactement 10 répliques, une traduction naturelle et, lorsque nécessaire, une translittération.</p><span className="status-pill">CONTENU EN PRÉPARATION</span></div>}</section>}
    {tab==='grammar'&&<section className="paper"><div className="section-kicker">02 — LES CLÉS DE LA LANGUE</div><h3>Grammaire essentielle</h3>{content?<div className="grammar-list">{content.grammar.map((point,index)=><article className="grammar-point" key={index}><div className="grammar-index">{String(index+1).padStart(2,'0')}</div><div><h4>{point.title}</h4><div className="grammar-example" dir="rtl">{point.example}</div><p>{point.explanation}</p></div></article>)}</div>:<div className="empty-state compact"><div className="empty-icon">✎</div><h4>Cinq points de grammaire par leçon</h4><p>Les explications seront directement liées au dialogue et adaptées à la progression du niveau {level}.</p></div>}</section>}
    {tab==='vocabulary'&&<section className="paper"><div className="section-kicker">03 — LE MOT JUSTE</div><h3>Vocabulaire du voyage</h3>{content?<div className="vocabulary-list">{content.vocabulary.map((word,index)=><article className="vocabulary-item" key={index}><div className="vocab-main"><span className="vocab-index">{String(index+1).padStart(2,'0')}</span><span className="vocab-term" dir="rtl">{word.term}</span><span className="vocab-latin">{word.latin}</span></div><div className="vocab-meaning"><strong>{word.meaning}</strong><span>{word.kind}</span>{word.forms&&<small>{word.forms}</small>}</div></article>)}</div>:<div className="empty-state compact"><div className="empty-icon">◇</div><h4>10 mots et expressions à retenir</h4><p>Les noms préciseront leur genre ; les verbes présenteront leurs formes au présent, au passé et au futur à la troisième personne du singulier.</p></div>}</section>}
    {tab==='exercise'&&<section className="paper"><div className="section-kicker">04 — À VOUS DE JOUER</div><h3>À vous de pratiquer</h3>{content?<><p className="muted exercise-intro">Quatre exercices. Les corrections restent masquées jusqu’à votre validation.</p><div className="exercise-list">{content.exercises.map((exercise,index)=><article className="exercise-card" key={index}><div className="exercise-heading"><span>EXERCICE {index+1}</span><span>{exercise.type==='choice'?'CHOIX':'RÉPONSE LIBRE'}</span></div><h4>{exercise.question}</h4>{exercise.prompt&&<p className="exercise-prompt" dir="auto">{exercise.prompt}</p>}{exercise.type==='choice'?<div className="choice-list">{exercise.options.map(option=><label key={option} className="choice-option"><input type="radio" name={'exercise-'+index} value={option} checked={answers[index]===option} onChange={e=>{updateAnswer(index,e.target.value);setSubmitted(false)}}/><span>{option}</span></label>)}</div>:<input className="answer-input" value={answers[index]} onChange={e=>{updateAnswer(index,e.target.value);setSubmitted(false)}} placeholder="Votre réponse…" />}{submitted&&<div className={'answer-feedback '+(exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?'correct':'incorrect')}><strong>{exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?'Bonne réponse':'À revoir'}</strong><p>Réponse attendue : <b>{exercise.solution||exercise.accepted[0]}</b></p><p>{exercise.explanation}</p></div>}</article>)}</div><div className="exercise-submit"><button onClick={()=>setSubmitted(true)}>Vérifier mes réponses</button>{submitted&&<strong>Résultat : {score} / {content.exercises.length}</strong>}</div></>:<div className="empty-state compact"><div className="empty-icon">✧</div><h4>Pratique active</h4><p>Les exercices de cette leçon seront ajoutés avec le dialogue et les notions de grammaire correspondantes.</p></div>}</section>}
    <div className="bottom-note"><span>✦</span> Un petit pas chaque jour, un grand voyage au bout du chemin.</div>
   </main>
  </div>
  {googleTranslatorOpen&&<div className="translator-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setGoogleTranslatorOpen(false)}}><section className="translator-modal google-translator-modal" role="dialog" aria-modal="true" aria-labelledby="google-translator-title"><div className="translator-modal-head"><div><p className="eyebrow">TRADUCTION DIRECTEMENT DANS POLYGLOTTE</p><h3 id="google-translator-title">Traducteur intégré</h3></div><button className="translator-modal-close" onClick={()=>setGoogleTranslatorOpen(false)} aria-label="Fermer">×</button></div><p className="translator-modal-note">Saisissez votre texte : la traduction s'affichera ici, sans ouvrir un autre site.</p><div className="google-modal-content"><label className="google-modal-label">Texte à traduire<textarea value={translateText} onChange={e=>{setTranslateText(e.target.value);setTranslationResult('');setTranslationError('')}} placeholder="Écrivez un mot ou une phrase…"/></label><div className="google-modal-languages"><label className="google-modal-label">De<select value={translateSource} onChange={e=>{setTranslateSource(e.target.value);setTranslationResult('');setTranslationError('')}}><option value="auto">Choisir la langue…</option><option value="fr">Français</option>{languages.map(l=><option key={l.id} value={l.id==='darija'?'darija':(googleLanguageCodes[l.id]||'auto')}>{l.name}</option>)}</select></label><span>→</span><label className="google-modal-label">Vers<select value={translateTarget} onChange={e=>{setTranslateTarget(e.target.value);setTranslationResult('');setTranslationError('')}}><option value="fr">Français</option>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label></div>{(translateSource==='darija'||translateTarget==='darija')?<div className="darija-integrated-option"><p>Pour le darija marocain, utilisez notre traducteur spécialisé plutôt qu'une traduction en arabe standard.</p><button type="button" className="google-modal-launch" onClick={()=>setDarijaTranslatorOpen(true)}>Ouvrir le traducteur Darija ↗</button></div>:<button className="google-modal-launch" onClick={translateInApp} disabled={!translateText.trim()||!isOnline||translationLoading}>{translationLoading?'Traduction en cours…':'Traduire dans Polyglotte'}</button>}{translationError&&<p className="translation-error" role="alert">{translationError}</p>}{translationResult&&<div className="translation-result"><div className="translation-result-heading"><strong>TRADUCTION</strong><button type="button" onClick={()=>navigator.clipboard?.writeText(translationResult)}>Copier</button></div><p>{translationResult}</p></div>}<p className="google-modal-footnote">Service utilisé : MyMemory. La formule gratuite est limitée à 500 caractères environ par requête et à un quota quotidien. Les résultats peuvent varier selon les langues, notamment pour les dialectes.</p></div></section></div>}
  {darijaTranslatorOpen&&<div className="translator-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setDarijaTranslatorOpen(false)}}><section className="translator-modal" role="dialog" aria-modal="true" aria-labelledby="darija-translator-title"><div className="translator-modal-head"><div><p className="eyebrow">OUTIL COMPLÉMENTAIRE · DARIJA MAROCAIN</p><h3 id="darija-translator-title">Traducteur de darija</h3></div><button className="translator-modal-close" onClick={()=>setDarijaTranslatorOpen(false)} aria-label="Fermer">×</button></div><p className="translator-modal-note">Traduisez du français vers le darija marocain ou inversement, sans quitter votre leçon.</p><iframe className="darija-translator-frame" src="https://www.learnmoroccan.com/fr/translator" title="Traducteur Learn Moroccan" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="clipboard-read; clipboard-write"/><div className="translator-modal-footer"><span>Si le traducteur ne s’affiche pas dans cette fenêtre :</span><a href="https://www.learnmoroccan.com/fr/translator" target="_blank" rel="noreferrer">Ouvrir Learn Moroccan dans un nouvel onglet ↗</a></div></section></div>}
  <footer><span>POLYGLOTTE</span><span>{languages.length} langues · {totalLevels} niveaux · 5 leçons par niveau</span><span>FAIT POUR APPRENDRE EN VOYAGE</span></footer>
 </div>
}
