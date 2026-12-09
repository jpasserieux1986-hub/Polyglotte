import React, { useMemo, useState } from 'react';
import { languages, resources, darijaResources } from './data';

export default function App(){
 const [languageId,setLanguageId]=useState('darija');
 const language=languages.find(x=>x.id===languageId) || languages[0];
 const [level,setLevel]=useState(language.levels[0]);
 const [lesson,setLesson]=useState(1);
 const [tab,setTab]=useState('dialogue');
 const [mobileOpen,setMobileOpen]=useState(false);
 const [answers,setAnswers]=useState(['','','','']);
 const [submitted,setSubmitted]=useState(false);
 const allResources=useMemo(()=>languageId==='darija'?[...resources,...darijaResources]:resources,[languageId]);
 function changeLanguage(id){const next=languages.find(x=>x.id===id);setLanguageId(id);setLevel(next.levels[0]);setLesson(1);setMobileOpen(false);setTab('dialogue');setAnswers(['','','','']);setSubmitted(false)}
 const totalLevels=languages.reduce((n,l)=>n+l.levels.length,0);
 return <div className="app-shell">
  <header className="topbar">
   <a className="brand" href="#" onClick={e=>e.preventDefault()}><span className="brand-mark">✦</span><span>POLYGLOTTE<small>LES LANGUES EN VOYAGE</small></span></a>
   <div className="top-actions">{allResources.map(r=><a key={r.label} href={r.url} target="_blank" rel="noreferrer">{r.label}<span>↗</span></a>)}</div>
   <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Ouvrir le menu">☰</button>
  </header>
  <div className="hero-strip"><div className="hero-inner"><div><p className="eyebrow">CARNET DE VOYAGE · CARNET DE LANGUES</p><h1>Le monde s’ouvre<br/><em>quand on parle.</em></h1><p className="hero-copy">Une langue, une rencontre, un nouveau voyage.</p></div><div className="travel-art" aria-hidden="true"><span className="sun">☼</span><span className="mountain m1"></span><span className="mountain m2"></span><span className="road">〰</span><span className="stamp">BON<br/>VOYAGE</span></div></div></div>
  <div className="workspace">
   <aside className={`sidebar ${mobileOpen?'open':''}`}>
    <div className="side-heading"><span>VOTRE PARCOURS</span><span className="tiny-compass">✥</span></div>
    <label htmlFor="language">Langue</label>
    <select id="language" value={languageId} onChange={e=>changeLanguage(e.target.value)}>{languages.map(l=><option key={l.id} value={l.id}>{l.flag} {l.name}</option>)}</select>
    <div className="native-name">{language.native}</div>
    <label htmlFor="level">Niveau</label>
    <select id="level" value={level} onChange={e=>{setLevel(e.target.value);setLesson(1);setSubmitted(false)}}>{language.levels.map(l=><option key={l}>{l}</option>)}</select>
    <label htmlFor="lesson">Leçon</label>
    <select id="lesson" value={lesson} onChange={e=>{setLesson(Number(e.target.value));setSubmitted(false)}}>{[1,2,3,4,5].map(n=><option value={n} key={n}>Leçon {n}</option>)}</select>
    <div className="progress-card"><div className="progress-top"><span>VOTRE CARNET</span><b>0 / 5</b></div><div className="progress-track"><i/></div><small>Votre progression apparaîtra ici.</small></div>
    <div className="sidebar-note">✧ &nbsp; Apprendre au fil des rencontres.</div>
   </aside>
   <main className="content">
    <div className="breadcrumb">ACCUEIL <span>/</span> {language.name.toUpperCase()} <span>/</span> {level} <span>/</span> LEÇON {lesson}</div>
    <div className="lesson-heading"><div><p className="eyebrow">VOTRE PROCHAINE ÉTAPE</p><h2>{language.name} <span>{level}</span></h2><p className="muted">Leçon {lesson} · Parcours {level}</p></div><div className="lesson-number">0{lesson}<small>/ 05</small></div></div>
    <nav className="tabs" aria-label="Rubriques de la leçon">{[['dialogue','Dialogue'],['grammar','Grammaire'],['vocabulary','Vocabulaire'],['exercise','Exercices']].map(([id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{label}</button>)}</nav>
    {tab==='dialogue'&&<section className="paper"><div className="section-kicker">01 — IMMERSION</div><h3>Le dialogue du jour</h3><div className="empty-state"><div className="empty-icon">✈</div><h4>Votre prochaine conversation commence ici.</h4><p>Le dialogue de cette leçon sera intégré après rédaction et vérification : exactement 10 répliques, une traduction naturelle et, lorsque nécessaire, une translittération.</p><span className="status-pill">CONTENU EN PRÉPARATION</span></div></section>}
    {tab==='grammar'&&<section className="paper"><div className="section-kicker">02 — LES CLÉS DE LA LANGUE</div><h3>Grammaire essentielle</h3><div className="empty-state compact"><div className="empty-icon">✎</div><h4>Cinq points de grammaire par leçon</h4><p>Les explications seront directement liées au dialogue et adaptées à la progression du niveau {level}.</p></div></section>}
    {tab==='vocabulary'&&<section className="paper"><div className="section-kicker">03 — LE MOT JUSTE</div><h3>Vocabulaire du voyage</h3><div className="empty-state compact"><div className="empty-icon">◇</div><h4>10 mots et expressions à retenir</h4><p>Les noms préciseront leur genre ; les verbes présenteront leurs formes au présent, au passé et au futur à la troisième personne du singulier.</p></div></section>}
    {tab==='exercise'&&<section className="paper"><div className="section-kicker">04 — À VOUS DE JOUER</div><h3>Exercices</h3><p className="muted">Quatre exercices seront proposés à chaque leçon. Les corrections ne seront révélées qu'après votre réponse.</p><div className="empty-state compact"><div className="empty-icon">✧</div><h4>Pratique active</h4><p>Les exercices de cette leçon seront ajoutés avec le dialogue et les notions de grammaire correspondantes.</p></div></section>}
    <div className="bottom-note"><span>✦</span> Un petit pas chaque jour, un grand voyage au bout du chemin.</div>
   </main>
  </div>
  <footer><span>POLYGLOTTE</span><span>{languages.length} langues · {totalLevels} niveaux · 5 leçons par niveau</span><span>FAIT POUR APPRENDRE EN VOYAGE</span></footer>
 </div>
}
