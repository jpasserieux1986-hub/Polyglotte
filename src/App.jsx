import React, { useEffect, useMemo, useState } from 'react';
import { languages, resources, lessonContent } from './data';
import { darijaVerbs } from './darija-verbs';
import { supplementaryLessons, supplementaryExercises, supplementaryQuestionAnswers, familyVocabulary, marketVocabulary, travelVocabulary, hotelVocabulary, housingVocabulary, postVocabulary, restaurantVocabulary, jobsVocabulary, emergencyVocabulary, dayVocabulary, katiVocabulary, taxiStandVocabulary, taxiStandExpressions, groceryVocabulary, shoppingExpressions } from './supplementary-darija';
import { greekLessons } from './greek';
import { greekA1Lessons } from './greek-a1';
import { greekB1Lessons } from './greek-b1';
import { greekB2Lessons } from './greek-b2';
import { japaneseLessons } from './japanese';
import { japaneseA1Lessons } from './japanese-a1';
import { russianLessons } from './russian';
import { russianA1Lessons } from './russian-a1';
import { wolofLessons } from './wolof';
import { wolofA1Lessons } from './wolof-a1';
import { swahiliLessons } from './swahili';
import { swahiliA1Lessons } from './swahili-a1';
import { portugueseLessons } from './portuguese';
import { portugueseB1Lessons } from './portuguese-b1';
import { portugueseB2Lessons } from './portuguese-b2';
import { italianLessons } from './italian';
import { italianB1Lessons } from './italian-b1';
import { italianB2Lessons } from './italian-b2';
import { italianC1Lessons } from './italian-c1';
import { romanianLessons } from './romanian';
import { romanianA2Lessons } from './romanian-a2';
import { albanianLessons } from './albanian';
import { albanianA1Lessons } from './albanian-a1';
import { armenianLessons } from './armenian';
import { armenianA1Lessons } from './armenian-a1';
import { georgianLessons } from './georgian';
import { georgianA1Lessons } from './georgian-a1';
import { pashtoLessons } from './pashto';
import { pashtoA1Lessons } from './pashto-a1';
import { tigrinyaLessons } from './tigrinya';
import { tigrinyaA1Lessons } from './tigrinya-a1';
import { chineseLessons } from './chinese';
import { chineseA1Lessons } from './chinese-a1';
import { dutchLessons } from './dutch';
import { dutchA2Lessons } from './dutch-a2';
import { dutchB1Lessons } from './dutch-b1';
import { dutchB2Lessons } from './dutch-b2';
import { dutchSupplementaryLessons } from './dutch-supplementary';
import { wolofSupplementaryLessons } from './wolof-supplementary';
import { hebrewA1Lessons } from './hebrew-a1';
import { hebrewA2Lessons } from './hebrew-a2';
import { hebrewB1Lessons } from './hebrew-b1';
import { hebrewB2Lessons } from './hebrew-b2';
import { sudaneseA1Lessons } from './sudanese-a1';

lessonContent.greek = { ...(lessonContent.greek || {}), ...greekA1Lessons, ...greekLessons, ...greekB1Lessons, ...greekB2Lessons };
lessonContent.japanese = { ...(lessonContent.japanese || {}), ...japaneseLessons, ...japaneseA1Lessons };
lessonContent.russian = { ...(lessonContent.russian || {}), ...russianLessons, ...russianA1Lessons };
lessonContent.wolof = { ...(lessonContent.wolof || {}), ...wolofLessons, ...wolofA1Lessons };
lessonContent.swahili = { ...(lessonContent.swahili || {}), ...swahiliLessons, ...swahiliA1Lessons };
lessonContent.portuguese = { ...(lessonContent.portuguese || {}), ...portugueseLessons, ...portugueseB1Lessons, ...portugueseB2Lessons };
lessonContent.italian = { ...(lessonContent.italian || {}), ...italianLessons, ...italianB1Lessons, ...italianB2Lessons, ...italianC1Lessons };
lessonContent.romanian = { ...(lessonContent.romanian || {}), ...romanianLessons, ...romanianA2Lessons };
lessonContent.albanian = { ...(lessonContent.albanian || {}), ...albanianLessons, ...albanianA1Lessons };
lessonContent.armenian = { ...(lessonContent.armenian || {}), ...armenianLessons, ...armenianA1Lessons };
lessonContent.georgian = { ...(lessonContent.georgian || {}), ...georgianLessons, ...georgianA1Lessons };
lessonContent.pashto = { ...(lessonContent.pashto || {}), ...pashtoLessons, ...pashtoA1Lessons };
lessonContent.tigrinya = { ...(lessonContent.tigrinya || {}), ...tigrinyaLessons, ...tigrinyaA1Lessons };
lessonContent.chinese = { ...(lessonContent.chinese || {}), ...chineseLessons, ...chineseA1Lessons };
lessonContent.dutch = { ...(lessonContent.dutch || {}), ...dutchLessons, ...dutchA2Lessons, ...dutchB1Lessons, ...dutchB2Lessons };
lessonContent.hebrew = { ...(lessonContent.hebrew || {}), ...hebrewA1Lessons, ...hebrewA2Lessons, ...hebrewB1Lessons, ...hebrewB2Lessons };
lessonContent.sudanese = { ...(lessonContent.sudanese || {}), ...sudaneseA1Lessons };

const allSupplementaryLessons = [...supplementaryLessons, ...dutchSupplementaryLessons];
const getSupplementaryLessons = (languageId) => languageId === 'darija' ? supplementaryLessons : languageId === 'dutch' ? dutchSupplementaryLessons : languageId === 'wolof' ? wolofSupplementaryLessons : [];

const normalize = (value) => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u064B-\u065F\u0670]/g, '').replace(/[؟?.,،؛!]/g, '').replace(/\s+/g, ' ').trim();

const languagePhrasebookResources = {
 tigrinya:{label:'50languages · Phrasebook Tigrigna',url:'https://50languages.com/fr/learn/phrasebook/ti'},
 armenian:{label:'50languages · Phrasebook arménien',url:'https://50languages.com/fr/learn/phrasebook/hy'}
};
const languageVideoResources = {
 german:{label:'Easy German · YouTube',url:'https://www.youtube.com/@EasyGerman'},
 masri:{label:'Easy Arabic Videos · YouTube',url:'https://www.youtube.com/@EasyArabicVideos'},
 portuguese:{label:'Portuguese with Leo · YouTube',url:'https://www.youtube.com/@PortugueseWithLeo'},
 greek:{label:'Easy Greek · YouTube',url:'https://www.youtube.com/@EasyGreekVideos'},
 dutch:{label:'Russell de Haan · YouTube',url:'https://www.youtube.com/@RusselldeHaan'},
 georgian:{label:'Apprendre le géorgien · YouTube',url:'https://www.youtube.com/@ApprendreLeGeorgien'},
 albanian:{label:'Vidéo pour apprendre l’albanais · YouTube',url:'https://www.youtube.com/watch?v=W7wRWgzBu-A'},
 sudanese:{label:'Learn Sudanese Arabic with Daff · YouTube',url:'https://www.youtube.com/@LearnSudaneseArabicwithDaff'},
 japanese:{label:'Cours de japonais · YouTube',url:'https://www.youtube.com/watch?v=o22o2URXJAM&t=2957s'},
 chinese:{label:'Cours de chinois · YouTube',url:'https://www.youtube.com/watch?v=bsxrsBs1Y3U'},
 armenian:{label:'Rafael Yan · YouTube',url:'https://www.youtube.com/@RafaelYanYoutube/videos'},
 hebrew:{label:'Hébreu avec Dan · YouTube',url:'https://www.youtube.com/@HebreuavecDan/featured'},
 italian:{label:'Easy Italian · YouTube',url:'https://www.youtube.com/@EasyItalian'},
 pashto:{label:'Apprendre le pachto · YouTube',url:'https://www.youtube.com/@Apprendrelefran%C3%A7aisavecKhan'}
};
const googleLanguageCodes = {
 albanian:'sq', german:'de', masri:'ar', sudanese:'ar', armenian:'hy',
 chinese:'zh-CN', darija:'ar', georgian:'ka', greek:'el', hebrew:'he',
 italian:'it', japanese:'ja', dutch:'nl', pashto:'ps', portuguese:'pt-PT',
 romanian:'ro', russian:'ru', swahili:'sw', tigrinya:'ti', wolof:'wo'
};
const isArabicScript = (id) => ['darija','masri','sudanese','hebrew'].includes(id);
const googleTranslateUrl = (languageId, phrase) =>
 'https://translate.google.com/?sl='+(googleLanguageCodes[languageId] || 'auto')+'&tl=fr&text='+encodeURIComponent(phrase)+'&op=translate';


export default function App(){
 const [languageId,setLanguageId]=useState('darija');
 const [translateText,setTranslateText]=useState('');
 const [translateSource,setTranslateSource]=useState('auto');
 const [translateTarget,setTranslateTarget]=useState('fr');
 const [isOnline,setIsOnline]=useState(typeof navigator==='undefined'?true:navigator.onLine);
 useEffect(()=>{const update=()=>setIsOnline(navigator.onLine);window.addEventListener('online',update);window.addEventListener('offline',update);return()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update)}},[]);
 const openTranslation=(event)=>{
  event.preventDefault();
  const text=translateText.trim();
  if(!text)return;
  const sourceCode=translateSource==='auto'?'auto':(translateSource==='fr'?'fr':(googleLanguageCodes[translateSource]||'auto'));
  const targetCode=translateTarget==='fr'?'fr':(googleLanguageCodes[translateTarget]||translateTarget);
  const url='https://translate.google.com/?sl='+sourceCode+'&tl='+targetCode+'&text='+encodeURIComponent(text)+'&op=translate';
  window.open(url,'_blank','noopener,noreferrer');
 };
 const language=languages.find(x=>x.id===languageId) || languages[0];
 const [level,setLevel]=useState(language.levels[0]);
 const [lesson,setLesson]=useState(1);
 const [tab,setTab]=useState('dialogue');
 const [verbSearch,setVerbSearch]=useState('');
 const [mobileOpen,setMobileOpen]=useState(false);
 const [showSupplementary,setShowSupplementary]=useState(false);
 const [supplementaryId,setSupplementaryId]=useState('faire-connaissance-1');
 const [supplementaryTab,setSupplementaryTab]=useState('dialogue');
 const [supplementaryAnswers,setSupplementaryAnswers]=useState({});
 const [supplementaryRevealed,setSupplementaryRevealed]=useState({});
 const [darijaTranslatorOpen,setDarijaTranslatorOpen]=useState(false);
 const [answers,setAnswers]=useState(['','','','']);
 const [submitted,setSubmitted]=useState(false);
 const content=lessonContent[languageId]?.[level]?.[lesson];
 const visibleSupplementaryLessons=getSupplementaryLessons(languageId);
 const levelGroups=[['A0'],['A1','A2'],['B1','B2'],['C1','C2']];
 const cefrOrder=['A0','A1','A2','B1','B2','C1','C2'];
 const availableLevels=[...new Set([...language.levels,...visibleSupplementaryLessons.map(item=>item.level)])].sort((a,b)=>cefrOrder.indexOf(a)-cefrOrder.indexOf(b));
 const lessonOptionGroups=levelGroups.map(group=>({label:group.join(' – '),levels:group.filter(l=>availableLevels.includes(l)).map(l=>{
  const existing=Object.keys(lessonContent[languageId]?.[l]||{}).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);
  const standardLessons=(existing.length?existing:[1,2,3,4,5]).map(n=>({key:'lesson:'+l+':'+n,level:l,lesson:n,supplementary:false,label:l+' – Leçon '+n}));
  const bonuses=visibleSupplementaryLessons.filter(item=>item.level===l).map((item,index)=>({key:'supp:'+item.id,level:l,lesson:standardLessons.length+index+1,supplementary:true,id:item.id,label:l+' – Leçon '+(standardLessons.length+index+1)+' *'}));
  return {level:l,options:[...standardLessons,...bonuses]};
 })})).filter(group=>group.levels.length);
 const lessonOptions=lessonOptionGroups.flatMap(group=>group.levels.flatMap(level=>level.options));
 const selectedLessonKey=showSupplementary?'supp:'+supplementaryId:'lesson:'+level+':'+lesson;
 const selectedLessonIndex=Math.max(0,lessonOptions.findIndex(item=>item.key===selectedLessonKey));
 function selectLessonOption(option){
  if(!option)return;
  setLevel(option.level);
  if(option.supplementary){setLesson(option.lesson);setSupplementaryId(option.id);setSupplementaryTab('dialogue');setShowSupplementary(true)}
  else{setLesson(option.lesson);setShowSupplementary(false);setTab('dialogue');resetExercises()}
  setMobileOpen(false);
 }
 function moveLesson(direction){selectLessonOption(lessonOptions[selectedLessonIndex+direction])}

 const matchingVerbs=useMemo(()=>{
   const query=normalize(verbSearch);
   if(!query)return [];
   const compact=value=>normalize(value).replace(/[\s\-_'’.,;:!?()[\]{}]/g,'');
   const flexible=value=>compact(value).replace(/e/g,'');
   const queryCompact=compact(query);
   const queryFlexible=flexible(query);
   const matches=darijaVerbs.filter(item=>{
     const darijaText=normalize([item.answer,item.extra].filter(Boolean).join(' '));
     const darijaTokens=darijaText.split(/[\s/;,()]+/).map(compact).filter(Boolean);
     return normalize(item.verb).includes(query) ||
       darijaText.includes(query) ||
       (queryCompact.length>=2 && darijaTokens.includes(queryCompact)) ||
       (queryFlexible.length>=2 && darijaTokens.some(token=>flexible(token)===queryFlexible));
   });
   const exactFrench=matches.filter(item=>normalize(item.verb)===query);
   if(exactFrench.length)return exactFrench;
   const conjugationMatches=matches.filter(item=>/^Présent\\s*:/im.test(item.answer) && (
     normalize(item.answer).includes(query) ||
     compact(item.answer).includes(queryCompact) ||
     flexible(item.answer).includes(queryFlexible)
   ));
   return conjugationMatches.length?conjugationMatches:matches;
 },[verbSearch]);
 const totalLevels=languages.reduce((n,l)=>n+l.levels.length,0);
 const resetExercises=()=>{setAnswers(['','','','']);setSubmitted(false)};
 function changeLanguage(id){const next=languages.find(x=>x.id===id);setLanguageId(id);setLevel(next.levels[0]);setLesson(1);setShowSupplementary(false);setSupplementaryTab('dialogue');setMobileOpen(false);setTab('dialogue');resetExercises()}
 function updateAnswer(index,value){setAnswers(prev=>prev.map((answer,i)=>i===index?value:answer))}
 const score=content?content.exercises.reduce((total,exercise,index)=>total+(exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?1:0),0):0;
 return <div className="app-shell">
  <header className="topbar">
   <a className="brand" href="#" onClick={e=>e.preventDefault()}><span className="brand-mark">✦</span><span>POLYGLOTTE<small>LES LANGUES EN VOYAGE</small></span></a>
   <div className="top-actions">{resources.map(r=><a key={r.label} href={r.url} target="_blank" rel="noreferrer">{r.label}<span>↗</span></a>)}</div>
   <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Ouvrir le menu" aria-expanded={mobileOpen}>☰</button>
  </header>
  <section className="translation-bar" aria-label="Barre de traduction"><div className="translation-bar-heading"><span>TRADUCTEUR</span><span className={'connection-status '+(isOnline?'online':'offline')}><i/> {isOnline?'EN LIGNE':'HORS CONNEXION'}</span></div><form className="translation-form" onSubmit={openTranslation}><input className="translation-input" aria-label="Texte à traduire" value={translateText} onChange={e=>setTranslateText(e.target.value)} placeholder="Écrivez un mot ou une phrase à traduire…"/><label className="translation-select-wrap"><span>DE</span><select aria-label="Langue source" value={translateSource} onChange={e=>setTranslateSource(e.target.value)}><option value="auto">Détection auto.</option><option value="fr">Français</option>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label><span className="translation-arrow" aria-hidden="true">→</span><label className="translation-select-wrap"><span>VERS</span><select aria-label="Langue cible" value={translateTarget} onChange={e=>setTranslateTarget(e.target.value)}><option value="fr">Français</option>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label><button className="translation-submit" type="submit" disabled={!translateText.trim()||!isOnline}>Google Traduction ↗</button></form>{!isOnline&&<p className="translation-offline-note">La traduction en ligne sera disponible dès le retour du réseau. Vos leçons restent accessibles.</p>}</section>
  <div className="hero-strip"><div className="hero-inner"><div><p className="eyebrow">CARNET DE VOYAGE · CARNET DE LANGUES</p><h1>Le monde s’ouvre<br/><em>quand on parle.</em></h1><p className="hero-copy">Une langue, une rencontre, un nouveau voyage.</p></div><div className="travel-art" aria-hidden="true"><span className="sun">☼</span><span className="mountain m1"></span><span className="mountain m2"></span><span className="road">〰</span><span className="stamp">BON<br/>VOYAGE</span></div></div></div>
  <div className="workspace">
   <aside className={'sidebar '+(mobileOpen?'open':'')}>
    <div className="side-heading"><span>VOTRE PARCOURS</span><span className="tiny-compass">✥</span></div>
    <label htmlFor="language">Langue</label>
    <select id="language" value={languageId} onChange={e=>changeLanguage(e.target.value)}>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select>
    <div className="native-name">{language.native}</div>
    <label htmlFor="lesson">Leçon</label>
    <select id="lesson" value={selectedLessonKey} onChange={e=>selectLessonOption(lessonOptions.find(option=>option.key===e.target.value))}>
     {lessonOptionGroups.map(group=><optgroup key={group.label} label={group.label}>{group.levels.map(level=>level.options.map(option=><option key={option.key} value={option.key}>{option.label}</option>))}</optgroup>)}
    </select>
    {visibleSupplementaryLessons.length>0&&<small className="sidebar-note">* Dialogue complémentaire issu d’un livre intégré</small>}
    <div className="progress-card"><div className="progress-top"><span>VOTRE CARNET</span><b>{content?'Leçon disponible':'0 / 5'}</b></div><div className="progress-track"><i style={{width:content?'20%':'0%'}}/></div><small>{content?'Première étape de votre parcours.':'Votre progression apparaîtra ici.'}</small></div>
    <div className="sidebar-note">✧ &nbsp; Apprendre au fil des rencontres.</div>
   </aside>
   {showSupplementary ? <main className="content supplementary-content">
    <div className="breadcrumb">ACCUEIL <span>/</span> {languageId==='dutch'?'NÉERLANDAIS':languageId==='darija'?'DARIJA MAROCAIN':languageId==='wolof'?'WOLOF':'AUTRE LANGUE'} <span>/</span> BONUS</div>
    <div className="lesson-heading"><div><p className="eyebrow">DIALOGUES COMPLÉMENTAIRES INTÉGRÉS</p><h2>Dialogue complémentaire <span>{languageId==='dutch'?'A1':languageId==='darija'?'A1–B1':languageId==='wolof'?'A0':'À VENIR'}</span></h2><p className="muted">Dialogues, questions et ressources lexicales issus des livres intégrés.</p></div></div>

    {visibleSupplementaryLessons.length===0 ? <section className="paper"><h3>Collection en préparation</h3><p className="muted">Les bonus de cette langue ne sont pas encore disponibles. Aucun dialogue d’une autre langue ne sera affiché ici.</p></section> : (()=>{const item=visibleSupplementaryLessons.find(x=>x.id===supplementaryId)||visibleSupplementaryLessons[0];const practice=supplementaryExercises[item.id]||[];const questionAnswers=supplementaryQuestionAnswers[item.id]||[];return item.id.startsWith('wo-') ? <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du bonus wolof"><button className={supplementaryTab==='dialogue'?'active':''} onClick={()=>setSupplementaryTab('dialogue')}>Dialogue</button><button className={supplementaryTab==='grammar'?'active':''} onClick={()=>setSupplementaryTab('grammar')}>Grammaire</button><button className={supplementaryTab==='vocabulary'?'active':''} onClick={()=>setSupplementaryTab('vocabulary')}>Vocabulaire</button><button className={supplementaryTab==='exercise'?'active':''} onClick={()=>setSupplementaryTab('exercise')}>Exercices</button></nav><section className="paper"><div className="section-kicker">WOLOF · {item.level} · *</div><h3>{item.title}</h3><p className="muted">{item.subtitle}</p>{supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><article className="dialogue-line" key={i}><div className="line-meta"><span className="line-number">{String(i+1).padStart(2,'0')}</span><span className="speaker">{line[0]}</span></div><p className="original-line" lang="wo">{line[1]}</p><p className="french-line">{line[2]}</p></article>)}</div>}{supplementaryTab==='grammar'&&<div className="grammar-list">{item.grammar.map((g,i)=><article className="grammar-point" key={i}><div className="grammar-index">{String(i+1).padStart(2,'0')}</div><div><h4>{g[0]}</h4><div className="grammar-example" lang="wo">{g[1]}</div><p>{g[2]}</p></div></article>)}</div>}{supplementaryTab==='vocabulary'&&<div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Wolof</th><th>Français</th><th>Catégorie</th></tr></thead><tbody>{item.vocabulary.map((w,i)=><tr key={i}><td lang="wo">{w[0]}</td><td>{w[1]}</td><td>{w[2]}</td></tr>)}</tbody></table></div>}{item.determinerTable&&<><h3>Tableau des déterminants par classes nominales</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Classe</th><th>Simple 1</th><th>Simple 2</th><th>Démonstratif 1</th><th>Démonstratif 2</th><th>Démonstratif 1 (éloigné)</th><th>Démonstratif 2 (éloigné)</th><th>Interrogatif</th></tr></thead><tbody>{item.determinerTable.map((w,i)=><tr key={i}>{w.map((cell,j)=><td key={j} lang="wo">{cell}</td>)}</tr>)}</tbody></table></div></>}{item.placeMannerTable&&<><h3>Substituts de lieu et de manière</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Type</th><th>Formes simples</th><th>Proche</th><th>Intermédiaire</th><th>Éloigné</th><th>Très éloigné</th><th>Interrogatif</th></tr></thead><tbody>{item.placeMannerTable.map((w,i)=><tr key={i}>{w.map((cell,j)=><td key={j} lang="wo">{cell}</td>)}</tr>)}</tbody></table></div></>}{supplementaryTab==='exercise'&&<div className="exercise-list">{item.exerciseGroups.map((group,gi)=><section className="paper" key={gi}><h4>{group.title}</h4><p className="muted exercise-intro">{group.instruction}</p>{group.items.map((ex,i)=>{const key=item.id+'-'+gi+'-'+i;return <article className="exercise-card" key={key}><h4>{ex[0]}</h4><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[key]:!prev[key]}))}>{supplementaryRevealed[key]?'Masquer le modèle':'Afficher le modèle'}</button></div>{supplementaryRevealed[key]&&<div className="answer-feedback correct"><p lang="wo"><b>{ex[1]}</b></p></div>}</article>})}</section>)}</div>}{item.notes?.length>0&&<div className="notes-list">{item.notes.map((note,i)=><p key={i} className="muted">{note}</p>)}</div>}</section></section> : item.id.startsWith('nl-') ? <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du bonus"><button className={supplementaryTab==='dialogue'?'active':''} onClick={()=>setSupplementaryTab('dialogue')}>Dialogue</button><button className={supplementaryTab==='grammar'?'active':''} onClick={()=>setSupplementaryTab('grammar')}>Grammaire</button><button className={supplementaryTab==='vocabulary'?'active':''} onClick={()=>setSupplementaryTab('vocabulary')}>Vocabulaire</button><button className={supplementaryTab==='exercise'?'active':''} onClick={()=>setSupplementaryTab('exercise')}>Exercices</button></nav><section className="paper"><div className="section-kicker">NÉERLANDAIS · {item.level} · BONUS {visibleSupplementaryLessons.findIndex(x=>x.id===item.id)+1}</div><h3>{item.title}</h3><p className="muted">{item.subtitle}</p>{supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><article className="dialogue-line" key={i}><div className="line-meta"><span className="line-number">{String(i+1).padStart(2,'0')}</span><span className="speaker">{line[0]}</span></div><p className="original-line" lang="nl">{line[1]}</p>{line[2]&&<p className="transliteration">Prononciation : {line[2]}</p>}<p className="french-line">{line[3]}</p></article>)}</div>}{supplementaryTab==='grammar'&&<div className="grammar-list">{item.grammar.map((g,i)=><article className="grammar-point" key={i}><div className="grammar-index">{String(i+1).padStart(2,'0')}</div><div><h4>{g[0]}</h4><div className="grammar-example" lang="nl">{g[1]}</div><p>{g[2]}</p></div></article>)}</div>}{supplementaryTab==='vocabulary'&&<div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Néerlandais</th><th>Aide à la prononciation</th><th>Français</th><th>Nature</th></tr></thead><tbody>{item.vocabulary.map((w,i)=><tr key={i}><td lang="nl">{w[0]}</td><td>{w[1]}</td><td>{w[2]}</td><td>{w[3]}</td></tr>)}</tbody></table></div>}{supplementaryTab==='exercise'&&<><p className="muted exercise-intro">Suivez le sens indiqué par chaque exercice. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.</p><div className="exercise-list">{item.exercises.map((ex,i)=><article className="exercise-card" key={i}><div className="exercise-heading"><span>EXERCICE {i+1}</span><span>{ex.direction==='nl-fr'?'NÉERLANDAIS → FRANÇAIS':'FRANÇAIS → NÉERLANDAIS'}</span></div><h4>{ex.prompt}</h4><input className="answer-input" value={supplementaryAnswers[item.id+'-'+i]||''} onChange={e=>setSupplementaryAnswers(prev=>({...prev,[item.id+'-'+i]:e.target.value}))} placeholder={ex.direction==='nl-fr'?'Votre traduction en français…':'Votre réponse en néerlandais…'}/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[item.id+'-'+i]:!prev[item.id+'-'+i]}))}>{supplementaryRevealed[item.id+'-'+i]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[item.id+'-'+i]&&<div className="answer-feedback correct"><p lang="nl"><b>{ex.solution}</b></p></div>}</article>)}</div></>}</section></section> : <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du bonus">{(item.id==='conjugaison-passe'?[['exercise','Exercices']]:[['dialogue','Dialogue'],['vocabulary','Vocabulaire'],['exercise','Exercices']]).map(([id,label])=><button key={id} className={supplementaryTab===id?'active':''} onClick={()=>setSupplementaryTab(id)}>{label}</button>)}</nav><section className="paper"><div className="section-kicker">DARIJA MAROCAIN · {item.level} · BONUS {visibleSupplementaryLessons.findIndex(x=>x.id===item.id)+1}</div><h3>{item.title}</h3>{supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><article className="dialogue-line" key={i}><div className="line-meta"><span className="line-number">{String(i+1).padStart(2,'0')}</span><span className="speaker">{line[0]}</span></div><p className="original-line" dir="rtl">{line[1]}</p><p className="transliteration" dir="ltr">{line[2]}</p><p className="french-line">{line[3]}</p></article>)}</div>}{supplementaryTab==='vocabulary'&&<>{item.id==='famille'?<><h3>Vocabulaire complet — la famille</h3><p className="muted">Le tableau thématique complet du document est conservé et traduit en français.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{familyVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='marche-fruits-legumes'?<><h3>Vocabulaire complet — au marché</h3><p className="muted">Tous les aliments et les quantités présents dans le dialogue sont conservés.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{marketVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='metiers'?<><h3>Vocabulaire complet — les métiers</h3><p className="muted">Métiers, actions et lieux de travail extraits du dialogue.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{jobsVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='kati-harcelement'?<><h3>Vocabulaire complet — réagir face au harcèlement</h3><p className="muted">Toutes les expressions de la liste source sont conservées et traduites en français.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{katiVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='taxi-stand'?<><h3>Vocabulaire — à la station de taxis</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{taxiStandVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div><h3>Expressions utiles</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{taxiStandExpressions.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='journee-suzanne'?<><h3>Vocabulaire complet — la journée</h3><p className="muted">Vocabulaire du récit : routine quotidienne, activités et moments de la journée.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{dayVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='urgences'?<><h3>Vocabulaire complet — aux urgences</h3><p className="muted">Vocabulaire médical du dialogue : symptômes, examen, hospitalisation et traitement.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{emergencyVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='restaurant-karla-jason'?<><h3>Vocabulaire complet — au restaurant</h3><p className="muted">Vocabulaire de la réservation, des plats, des boissons et de l’addition.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{restaurantVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='a-la-poste'?<><h3>Vocabulaire complet — à la poste</h3><p className="muted">Le tableau source est conservé : matériel postal, types d’envoi, verbes et expressions pratiques.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{postVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='hotel-jack-amanda'?<><h3>Vocabulaire — à l’hôtel</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{hotelVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='maison-a-louer'?<><h3>Vocabulaire complet — logement et immobilier</h3><p className="muted">Le tableau thématique est conservé, y compris les expressions utiles.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{housingVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='voyage-marrakech'?<><h3>Vocabulaire complet — transports et déplacements</h3><p className="muted">Les 48 entrées du tableau de transports du document source sont conservées et traduites en français.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{travelVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='epicerie-marchandage'?<><h3>Vocabulaire complet — à l’épicerie</h3><p className="muted">La liste complète du document est conservée, sans sélection ni réduction.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{groceryVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div><h3>Expressions utiles</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{shoppingExpressions.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:<><p className="muted">Expressions et phrases utiles extraites du dialogue, avec leur translittération.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{item.dialogue.map((line,i)=><tr key={i}><td>{line[3]}</td><td>{line[2]}</td><td dir="rtl">{line[1]}</td></tr>)}</tbody></table></div></>}</>}{supplementaryTab==='exercise'&&<><p className="muted exercise-intro">{item.id==='conjugaison-passe'?'Conjuguez les verbes entre parenthèses au passé et traduisez les phrases en darija marocain. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':item.id==='journee-suzanne'?'Conjuguez les verbes entre parenthèses au présent habituel et traduisez les dix phrases en darija marocain. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':item.id==='conjugaison-recit'?'Conjuguez les verbes entre parenthèses au futur, comme demandé dans le document source. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':item.id==='prepositions-pronoms'?'Remplacez les groupes soulignés par les pronoms correspondants, en conservant les prépositions nécessaires. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':'Traduisez chaque phrase en darija marocain. Écrivez votre réponse en alphabet latin ; la correction en darija et sa translittération restent masquées jusqu’à ce que vous demandiez à les afficher.'}</p><div className="exercise-list">{practice.map((line,i)=><article className="exercise-card" key={i}><div className="exercise-heading"><span>{item.id==='prepositions-pronoms'?`REMPLACEMENT ${i+1}`:`TRADUCTION ${i+1}`}</span><span>{item.id==='prepositions-pronoms'?'NOMS → PRONOMS':'FRANÇAIS → DARIJA'}</span></div><h4>{line.fr}</h4>{line.note&&<p className="muted exercise-note">{line.note}</p>}<input className="answer-input" value={supplementaryAnswers[item.id+'-'+i]||''} onChange={e=>setSupplementaryAnswers(prev=>({...prev,[item.id+'-'+i]:e.target.value}))} placeholder="Votre réponse en translittération…"/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[item.id+'-'+i]:!prev[item.id+'-'+i]}))}>{supplementaryRevealed[item.id+'-'+i]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[item.id+'-'+i]&&<div className="answer-feedback correct"><p dir="rtl"><b>{line.darija}</b></p><p><b>Translittération :</b> {line.latin}</p></div>}</article>)}</div>{item.id!=='conjugaison-passe'&&<><h3>Questions de compréhension</h3><div className="comprehension-list">{questionAnswers.map((q,i)=><article className="exercise-card comprehension-card" key={i}><h4>{q.fr}</h4><p className="original-line" dir="rtl">{q.darija}</p><p className="transliteration">{q.latin}</p><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,['q-'+item.id+'-'+i]:!prev['q-'+item.id+'-'+i]}))}>{supplementaryRevealed['q-'+item.id+'-'+i]?'Masquer la réponse':'Afficher la réponse'}</button>{supplementaryRevealed['q-'+item.id+'-'+i]&&<div className="answer-feedback correct"><p dir="rtl"><b>{q.answerDarija}</b></p><p><b>Translittération :</b> {q.answerLatin}</p><p>{q.answerFr}</p></div>}</article>)}</div></>}</> }</section></section>})()}
     <div className="lesson-navigation"><button type="button" onClick={()=>moveLesson(-1)} disabled={selectedLessonIndex===0}>← Précédente</button><button type="button" onClick={()=>moveLesson(1)} disabled={selectedLessonIndex>=lessonOptions.length-1}>Suivante →</button></div>
    </main> : <main className="content">
    <div className="breadcrumb">ACCUEIL <span>/</span> {language.name.toUpperCase()} <span>/</span> {level} <span>/</span> LEÇON {lesson}</div>
    <div className="lesson-heading"><div><p className="eyebrow">{content?'IMMERSION · '+content.setting.toUpperCase():'VOTRE PROCHAINE ÉTAPE'}</p><h2>{content?content.title:language.name} <span>{level}</span></h2><p className="muted">Leçon {lesson} · Parcours {level}</p></div><div className="lesson-heading-actions">{languageId==='darija'&&<><a className="darija-translator-trigger" href="https://www.marocemoi.com/" target="_blank" rel="noreferrer">Maroc Émoi ↗</a><button className="darija-translator-trigger" onClick={()=>setDarijaTranslatorOpen(true)}>ترجمة · Traducteur Darija ↗</button></>}<div className="lesson-number">0{lesson}<small>/ 05</small></div></div></div>
    {languageVideoResources[languageId]&&<div className="language-video-resource"><span>POUR ALLER PLUS LOIN</span><a href={languageVideoResources[languageId].url} target="_blank" rel="noreferrer">{languageVideoResources[languageId].label} <b>↗</b></a></div>}{languagePhrasebookResources[languageId]&&<div className="language-video-resource language-phrasebook-resource"><span>PHRASES UTILES</span><a href={languagePhrasebookResources[languageId].url} target="_blank" rel="noreferrer">{languagePhrasebookResources[languageId].label} <b>↗</b></a></div>}
    <nav className="tabs" aria-label="Rubriques de la leçon">{[['dialogue','Dialogue'],['grammar','Grammaire'],['vocabulary','Vocabulaire'],['exercise','Exercices'],...(languageId==='darija'?[['verb-dictionary','Dictionnaire de verbes']]:[])].map(([id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)} aria-current={tab===id?'page':undefined}>{label}</button>)}</nav>
    {tab==='verb-dictionary'&&languageId==='darija'&&<section className="paper verb-dictionary"><div className="section-kicker">DARija · OUTIL DE RÉFÉRENCE</div><h3>Dictionnaire des verbes</h3><p className="muted">Recherchez en français ou en darija (translittération ou alphabet arabe). Les formes du présent, du passé et du futur sont prises en compte.</p><label className="verb-search-label" htmlFor="verb-search">Rechercher en français ou en darija</label><input id="verb-search" className="verb-search-input" type="search" value={verbSearch} onChange={e=>setVerbSearch(e.target.value)} placeholder="Ex. : dormir, kayn3s, n3s…" autoComplete="off"/><div className="verb-search-meta">{verbSearch.trim()?`${matchingVerbs.length} résultat${matchingVerbs.length>1?'s':''} pour « ${verbSearch.trim()} »`:'Saisissez un mot pour afficher les résultats.'}</div>{verbSearch.trim()&&<div className="verb-results">{matchingVerbs.length?matchingVerbs.map((item,index)=><article className="verb-result" key={`${item.verb}-${index}`}><h4>{item.verb}</h4><div className="verb-result-columns"><div><span className="verb-column-label">Traduction / formes / phrase</span><p>{item.answer||'—'}</p></div>{item.extra&&<div><span className="verb-column-label">Complément</span><p>{item.extra}</p></div>}</div></article>):<p className="verb-no-results">Aucun verbe trouvé. Essayez une autre orthographe.</p>}</div>}</section>}
    {tab==='dialogue'&&<section className="paper"><div className="section-kicker">01 — IMMERSION</div><h3>{content?'Une rencontre à l’accueil':'Le dialogue du jour'}</h3>{content?<div className="dialogue-list">{content.dialogue.map((line,index)=><article className="dialogue-line" key={index}><div className="line-meta"><span className="line-number">{String(index+1).padStart(2,'0')}</span><span className="speaker">{line.speaker}</span></div><a className="original-line" href={googleTranslateUrl(languageId,line.original)} target="_blank" rel="noreferrer" lang={googleLanguageCodes[languageId] || 'und'} dir={isArabicScript(languageId)?'rtl':'ltr'} title="Écouter cette phrase sur Google Traduction" aria-label="Écouter la phrase originale sur Google Traduction">{line.original}<span className="audio-link" aria-hidden="true">▶</span></a>{line.latin&&<p className="transliteration" dir="ltr">{line.latin}</p>}<p className="french-line">{line.fr}</p></article>)}</div>:<div className="empty-state"><div className="empty-icon">✈</div><h4>Votre prochaine conversation commence ici.</h4><p>Le dialogue de cette leçon sera intégré après rédaction et vérification : exactement 10 répliques, une traduction naturelle et, lorsque nécessaire, une translittération.</p><span className="status-pill">CONTENU EN PRÉPARATION</span></div>}</section>}
    {tab==='grammar'&&<section className="paper"><div className="section-kicker">02 — LES CLÉS DE LA LANGUE</div><h3>Grammaire essentielle</h3>{content?<div className="grammar-list">{content.grammar.map((point,index)=><article className="grammar-point" key={index}><div className="grammar-index">{String(index+1).padStart(2,'0')}</div><div><h4>{point.title}</h4><div className="grammar-example" dir={isArabicScript(languageId)?'rtl':'ltr'}>{point.example}</div><p>{point.explanation}</p></div></article>)}</div>:<div className="empty-state compact"><div className="empty-icon">✎</div><h4>Cinq points de grammaire par leçon</h4><p>Les explications seront directement liées au dialogue et adaptées à la progression du niveau {level}.</p></div>}</section>}
    {tab==='vocabulary'&&<section className="paper"><div className="section-kicker">03 — LE MOT JUSTE</div><h3>Vocabulaire du voyage</h3>{content?<div className="vocabulary-list">{content.vocabulary.map((word,index)=><article className="vocabulary-item" key={index}><div className="vocab-main"><span className="vocab-index">{String(index+1).padStart(2,'0')}</span><span className="vocab-term" dir={isArabicScript(languageId)?'rtl':'ltr'}>{word.term}</span>{word.latin&&<span className="vocab-latin">{word.latin}</span>}</div><div className="vocab-meaning"><strong>{word.meaning}</strong><span>{word.kind}</span>{word.forms&&<small>{word.forms}</small>}</div></article>)}</div>:<div className="empty-state compact"><div className="empty-icon">◇</div><h4>10 mots et expressions à retenir</h4><p>Les noms préciseront leur genre ; les verbes présenteront leurs formes au présent, au passé et au futur à la troisième personne du singulier.</p></div>}</section>}
    {tab==='exercise'&&<section className="paper"><div className="section-kicker">04 — À VOUS DE JOUER</div><h3>À vous de pratiquer</h3>{content?<><p className="muted exercise-intro">Quatre exercices. Les corrections restent masquées jusqu’à votre validation.</p><div className="exercise-list">{content.exercises.map((exercise,index)=><article className="exercise-card" key={index}><div className="exercise-heading"><span>EXERCICE {index+1}</span><span>{exercise.type==='choice'?'CHOIX':'RÉPONSE LIBRE'}</span></div><h4>{exercise.question}</h4>{exercise.prompt&&<p className="exercise-prompt" dir="auto">{exercise.prompt}</p>}{exercise.type==='choice'?<div className="choice-list">{exercise.options.map(option=><label key={option} className="choice-option"><input type="radio" name={'exercise-'+index} value={option} checked={answers[index]===option} onChange={e=>{updateAnswer(index,e.target.value);setSubmitted(false)}}/><span>{option}</span></label>)}</div>:<input className="answer-input" value={answers[index]} onChange={e=>{updateAnswer(index,e.target.value);setSubmitted(false)}} placeholder="Votre réponse…" />}{submitted&&<div className={'answer-feedback '+(exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?'correct':'incorrect')}><strong>{exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?'Bonne réponse':'À revoir'}</strong><p>Réponse attendue : <b>{exercise.solution||exercise.accepted[0]}</b></p><p>{exercise.explanation}</p></div>}</article>)}</div><div className="exercise-submit"><button onClick={()=>setSubmitted(true)}>Vérifier mes réponses</button>{submitted&&<strong>Résultat : {score} / {content.exercises.length}</strong>}</div></>:<div className="empty-state compact"><div className="empty-icon">✧</div><h4>Pratique active</h4><p>Les exercices de cette leçon seront ajoutés avec le dialogue et les notions de grammaire correspondantes.</p></div>}</section>}
    <div className="lesson-navigation"><button type="button" onClick={()=>moveLesson(-1)} disabled={selectedLessonIndex===0}>← Précédente</button><button type="button" onClick={()=>moveLesson(1)} disabled={selectedLessonIndex>=lessonOptions.length-1}>Suivante →</button></div>
     <div className="bottom-note"><span>✦</span> Un petit pas chaque jour, un grand voyage au bout du chemin.</div>
   </main>}
  </div>
  {darijaTranslatorOpen&&<div className="translator-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setDarijaTranslatorOpen(false)}}><section className="translator-modal" role="dialog" aria-modal="true" aria-labelledby="darija-translator-title"><div className="translator-modal-head"><div><p className="eyebrow">OUTIL COMPLÉMENTAIRE · DARIJA MAROCAIN</p><h3 id="darija-translator-title">Traducteur de darija</h3></div><button className="translator-modal-close" onClick={()=>setDarijaTranslatorOpen(false)} aria-label="Fermer">×</button></div><p className="translator-modal-note">Traduisez du français vers le darija marocain ou inversement, sans quitter votre leçon.</p><iframe className="darija-translator-frame" src="https://www.learnmoroccan.com/fr/translator" title="Traducteur Learn Moroccan" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="clipboard-read; clipboard-write"/><div className="translator-modal-footer"><span>Si le traducteur ne s’affiche pas dans cette fenêtre :</span><a href="https://www.learnmoroccan.com/fr/translator" target="_blank" rel="noreferrer">Ouvrir Learn Moroccan dans un nouvel onglet ↗</a></div></section></div>}

  <footer><span>POLYGLOTTE</span><span>{languages.length} langues · {totalLevels} niveaux · 5 leçons par niveau</span><span>FAIT POUR APPRENDRE EN VOYAGE</span></footer>
 </div>
}
