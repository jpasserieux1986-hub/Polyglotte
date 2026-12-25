import { japaneseSupplementaryLessons, armenianSupplementaryLessons, dutchSupplementaryLessons, bulgarianSupplementaryLessons, swahiliSupplementaryLessons, wolofSupplementaryLessons, supplementaryLessons, xhosaSupplementaryLessons, shonaSupplementaryLessons, zuluSupplementaryLessons, hausaCourse, farsiCourse, romanianSupplementaryLessons, turkishSupplementaryAdditions, russianSupplementaryAdditions, germanSupplementaryLessons, greekSupplementaryLessons, portugueseSupplementaryLessons } from './private-methods.js';
import Georgian from './Georgian.jsx'
import Amharic from './Amharic.jsx'
import Albanian from './Albanian.jsx'
import {albanianLessons as albanianMethodLessons} from './albanian-content.js'
import EgyptianGrammar from './EgyptianGrammar.jsx'
import {amharicLessons} from './amharic-content.js'
import {Reference,LessonNote} from './Reference.jsx'
import React, { useEffect, useMemo, useState } from 'react';
import { languages as baseLanguages, resources, lessonContent } from './data';
import { darijaVerbs } from './darija-verbs';
import { supplementaryExercises, supplementaryQuestionAnswers, familyVocabulary, marketVocabulary, travelVocabulary, hotelVocabulary, housingVocabulary, postVocabulary, restaurantVocabulary, jobsVocabulary, emergencyVocabulary, dayVocabulary, katiVocabulary, taxiStandVocabulary, taxiStandExpressions, groceryVocabulary, shoppingExpressions } from './supplementary-darija';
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


import { turkishSupplementaryLessons as trBase } from './turkish-supplementary';
import { russianSupplementaryLessons } from './russian-supplementary';
const turkishSupplementaryLessons=[...trBase,...turkishSupplementaryAdditions,...([...trBase,...turkishSupplementaryAdditions].some(x=>x.id==='tr-les-7')?[]:[{id:'tr-les-7',level:'A0',sourceLessonNumber:7,sourceTitle:'Gözden geçirme',title:'Révisions 1',dialogue:[],exercises:[],grammar:[],reviewPages:true}])];
function TurkishReview(){
 const [pages,setPages]=useState(null);
 const [zoom,setZoom]=useState(false);
 useEffect(()=>{import('./tr-revision-1.json').then(m=>setPages(m.default)).catch(()=>setPages([]))},[]);
 return <section className="lesson-card"><h3>Gözden geçirme</h3><p className="title-translation">Révisions 1 · Pages 31 à 40</p>
 {!pages?<p>Chargement du cours…</p>:!pages.length?<button onClick={()=>location.reload()}>Recharger le cours</button>:<>
 <button aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?'Ajuster à la largeur':'Agrandir le texte'}</button>
 <div style={{overflowX:'auto',maxWidth:'100%'}}>{pages.map((src,i)=><img key={i} src={src} style={{display:'block',width:zoom?'1120px':'100%',maxWidth:'none',margin:'12px auto'}} alt={'Révisions 1 · '+['Ordre des mots, article, genre et nombre','Pluriel et cas','Pronoms personnels et verbe','Interrogation et harmonie vocalique','Démonstratifs et nombres'][i]}/>)}</div></>}</section>
}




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

lessonContent.hausa={...(lessonContent.hausa||{}),...hausaCourse};
lessonContent.farsi={...(lessonContent.farsi||{}),...farsiCourse};
const newLanguages=[
 {id:'xhosa',name:'Xhosa',levels:['A0','A1'],native:'isiXhosa',enabled:xhosaSupplementaryLessons.length>0},
 {id:'shona',name:'Shona',levels:['A0','A1'],native:'ChiShona',enabled:shonaSupplementaryLessons.length>0},
 {id:'zulu',name:'Zoulou (Zulu)',levels:['A0','A1'],native:'isiZulu',enabled:zuluSupplementaryLessons.length>0},
 {id:'hausa',name:'Haoussa (Hausa)',levels:['A0','A1'],native:'Hausa',enabled:Object.keys(hausaCourse).length>0},
 {id:'farsi',name:'Persan (farsi)',levels:['A0','A1'],native:'فارسی',enabled:Object.keys(farsiCourse).length>0}
].filter(l=>l.enabled);
const languages = [...baseLanguages, {id:'bulgarian',name:'Bulgare',levels:['A0'],native:'Български'}, {id:'turkish',name:'Turc',levels:['A0'],native:'Türkçe'}, {id:'amharic',name:'Amharique',levels:['A0'],native:'አማርኛ'}, ...newLanguages].sort((a,b)=>a.name.localeCompare(b.name,'fr'));
const allSupplementaryLessons = [...supplementaryLessons, ...dutchSupplementaryLessons, ...germanSupplementaryLessons, ...greekSupplementaryLessons, ...portugueseSupplementaryLessons, ...armenianSupplementaryLessons, ...turkishSupplementaryLessons,...russianSupplementaryLessons];
import {prepareReview} from './reviews.js';
import {PortugueseBook,BookReader,includeBooks} from './BookReader.jsx';
const getRawSupplementaryLessons = (languageId) => languageId === 'xhosa' ? xhosaSupplementaryLessons : languageId === 'shona' ? shonaSupplementaryLessons : languageId === 'zulu' ? zuluSupplementaryLessons : languageId === 'romanian' ? romanianSupplementaryLessons : languageId === 'albanian' ? albanianMethodLessons : languageId === 'amharic' ? amharicLessons : languageId === 'darija' ? supplementaryLessons : languageId === 'dutch' ? dutchSupplementaryLessons : languageId === 'japanese' ? japaneseSupplementaryLessons : languageId === 'bulgarian' ? bulgarianSupplementaryLessons : languageId === 'swahili' ? swahiliSupplementaryLessons : languageId === 'wolof' ? wolofSupplementaryLessons : languageId === 'german' ? germanSupplementaryLessons : languageId === 'greek' ? greekSupplementaryLessons : languageId === 'portuguese' ? portugueseSupplementaryLessons : languageId === 'armenian' ? armenianSupplementaryLessons : languageId === 'turkish' ? turkishSupplementaryLessons : languageId === 'russian' ? [...russianSupplementaryLessons,...russianSupplementaryAdditions] : [];
const getSupplementaryLessons = (languageId) => {
 const result=[];
 for(const item of includeBooks(languageId,getRawSupplementaryLessons(languageId))){
  const revision=/r[ée]visions?/i.test(item.title);
  const index=revision&&item.sourceLessonNumber!=null?result.findIndex(x=>x.sourceLessonNumber===item.sourceLessonNumber&&/r[ée]visions?/i.test(x.title)):-1;
  if(index<0){result.push(item);continue;}
  const previous=result[index];
  const base=/^r[ée]visions?$/i.test(item.title)?item:previous;
  // A freshly verified revision may already contain the complete dialogue;
  // do not concatenate an older duplicate dialogue-only record.
  const complete=previous.dialogueTitle&&previous.dialogue?.length?previous:item.dialogueTitle&&item.dialogue?.length?item:null;
  const speaker=complete||(item.dialogue?.length?item:previous);
  result[index]={...base,dialogueTitle:speaker.dialogueTitle||speaker.sourceTitle,dialogueTitleFrench:speaker.dialogueTitleFrench,sourceRefs:speaker.sourceRefs,sourceInlineRefs:speaker.sourceInlineRefs,rowNumbers:speaker.rowNumbers,dialogue:complete?complete.dialogue:[...(previous.dialogue||[]),...(item.dialogue||[])],sourceNotes:[...(previous.sourceNotes||[]),...(item.sourceNotes||[])],exercises:[...(previous.exercises||[]),...(item.exercises||[])]};
 }
 return result.map(item=>item.id==='pt-les-1'?{...item,partial:true,partialNotes:[item.partialNotes,'Le PDF fourni commence aux pages imprimées 3–4, à la fin de la leçon 1. Les pages 1–2 (dialogue et premières notes) ne figurent pas dans le document.'].filter(Boolean).join(' · '),missingSourcePages:[1,2]}:item).map(prepareReview);
};

const normalize = (value) => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u064B-\u065F\u0670]/g, '').replace(/[؟?.,،؛!]/g, '').replace(/\s+/g, ' ').trim();
const renderFrenchItalics = (value) => String(value ?? '').split(/(\*[^*]+\*)/g).map((part,index) => part.startsWith('*') && part.endsWith('*') ? <em key={index}>{part.slice(1,-1)}</em> : part);
const renderSourceRefs = (value, anchors) => {
 const phrase=String(value??'');let cursor=0;const segments=[];
 for(const [anchor,refs] of anchors){const at=phrase.indexOf(anchor,cursor);if(at<0)continue;const end=at+anchor.length;segments.push(<React.Fragment key={end}>{renderFrenchItalics(phrase.slice(cursor,end))}<sup className="source-reference">{refs.join(',')}</sup></React.Fragment>);cursor=end}
 segments.push(<React.Fragment key="rest">{renderFrenchItalics(phrase.slice(cursor))}</React.Fragment>);return segments;
};
const sourceRowNumber = (item,i) => {const n=Array.isArray(item.rowNumbers)&&i<item.rowNumbers.length?item.rowNumbers[i]:i+1;return n===null||n===''?'':String(n).padStart(2,'0');};
const renderPrintedSourceMarkers = (value,notes) => {
 const known=new Set((notes||[]).map(n=>Number(n.number)));
 return String(value??'').split(/(\(\d+\))/g).map((part,i)=>{
  const m=part.match(/^\((\d+)\)$/);
  return m&&known.has(Number(m[1]))?<sup key={i} className="source-reference">{m[1]}</sup>:<React.Fragment key={i}>{renderFrenchItalics(part)}</React.Fragment>;
 });
};
const renderFrenchWithGloss = (translation, gloss) => <>{renderFrenchItalics(translation)}{(Array.isArray(gloss) ? gloss : gloss ? [gloss] : []).map((item,index) => <> <em key={index}>({item})</em></>)}</>;

const languagePhrasebookResources = {
 hausa:{label:'UCLA · Sassaukar Hausa (écoute)',url:'https://aflang.humanities.ucla.edu/language-materials/afro-asiatic-languages/chadic-languages/hausa/hausar-baka-online/sassaukar-hausa-cd1/'},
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
const googleLanguageCodes = {bulgarian:'bg',
 albanian:'sq', amharic:'am', german:'de', masri:'ar', sudanese:'ar', armenian:'hy',
 chinese:'zh-CN', darija:'ar', georgian:'ka', greek:'el', hebrew:'he',
 italian:'it', japanese:'ja', dutch:'nl', pashto:'ps', portuguese:'pt-PT',
 romanian:'ro', russian:'ru', swahili:'sw', tigrinya:'ti', turkish:'tr', wolof:'wo', xhosa:'xh', shona:'sn', zulu:'zu', hausa:'ha', farsi:'fa'
};
const isArabicScript = (id) => ['darija','masri','sudanese','hebrew','farsi'].includes(id);
const googleTranslateUrl = (languageId, phrase) =>
 'https://translate.google.com/?sl='+(googleLanguageCodes[languageId] || 'auto')+'&tl=fr&text='+encodeURIComponent(String(phrase ?? '').replace(/\*([^*]+)\*/g, '$1'))+'&op=translate';


export default function App(){
 const [languageId,setLanguageId]=useState('darija');
 const [translateText,setTranslateText]=useState('');
 const [translationOptionsOpen,setTranslationOptionsOpen]=useState(false);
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
 const [tool,setTool]=useState("course")
 const content=lessonContent[languageId]?.[level]?.[lesson];
 const visibleSupplementaryLessons=[...getSupplementaryLessons(languageId)].sort((a,b)=>(a.sourceLessonNumber??Number.MAX_SAFE_INTEGER)-(b.sourceLessonNumber??Number.MAX_SAFE_INTEGER));
 const levelGroups=[['A0'],['A1','A2'],['B1','B2'],['C1','C2']];
 const cefrOrder=['A0','A1','A2','B1','B2','C1','C2'];
 const availableLevels=[...new Set([...language.levels,...visibleSupplementaryLessons.map(item=>item.level)])].sort((a,b)=>cefrOrder.indexOf(a)-cefrOrder.indexOf(b));
 const lessonOptionGroups=levelGroups.map(group=>({label:group.join(' – '),levels:group.filter(l=>availableLevels.includes(l)).map(l=>{
  const existing=Object.keys(lessonContent[languageId]?.[l]||{}).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);
  return {level:l,options:existing.map(n=>({key:'lesson:'+l+':'+n,level:l,lesson:n,supplementary:false,label:l+' – Leçon '+n}))};
 }).filter(l=>l.options.length)})).filter(group=>group.levels.length);
 let methodNumber=0, reviewNumber=0;
 const methodOptions=visibleSupplementaryLessons.map((item,index)=>{
  const review=item.isReview||/r[ée]visions?/i.test(item.title);
  return {key:'supp:'+item.id,level:(item.level || language.levels[0] || 'A0').split(/[-–]/)[0],lesson:item.sourceLessonNumber||index+1,supplementary:true,id:item.id,label:review?'Révision '+(++reviewNumber):'Méthode '+(++methodNumber)};
 });
 if(methodOptions.length)lessonOptionGroups.push({label:'Méthodes',levels:[{level:'method',options:methodOptions}]});
 const lessonOptions=lessonOptionGroups.flatMap(group=>group.levels.flatMap(level=>level.options));
 const selectedLessonKey=showSupplementary?'supp:'+supplementaryId:'lesson:'+level+':'+lesson;
 const selectedLessonIndex=Math.max(0,lessonOptions.findIndex(item=>item.key===selectedLessonKey));
 function selectLessonOption(option){
  if(!option)return;setTool("course");
  setLevel(option.level);
  if(option.supplementary){setLesson(option.lesson);setSupplementaryId(option.id);const selected=getSupplementaryLessons(languageId).find(x=>x.id===option.id);setSupplementaryTab(selected?.dialogue?.length?'dialogue':selected?.id==='pt-les-1'?'exercise':'grammar');setShowSupplementary(true)}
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
   const conjugationMatches=matches.filter(item=>/^Présent\s*:/im.test(item.answer) && (
     normalize(item.answer).includes(query) ||
     compact(item.answer).includes(queryCompact) ||
     flexible(item.answer).includes(queryFlexible)
   ));
   return conjugationMatches.length?conjugationMatches:matches;
 },[verbSearch]);
 const totalLevels=languages.reduce((n,l)=>n+l.levels.length,0);
 const resetExercises=()=>{setAnswers(['','','','']);setSubmitted(false)};
 function changeLanguage(id){const next=languages.find(x=>x.id===id);setLanguageId(id);setLevel(next.levels[0]);setLesson(1);setTool('course');const methods=getSupplementaryLessons(id);const hasCourse=Object.keys(lessonContent[id]?.[next.levels[0]]||{}).length>0;const startOnMethod=methods.length>0&&(['turkish','amharic','albanian'].includes(id)||!hasCourse);setShowSupplementary(startOnMethod);if(startOnMethod)setSupplementaryId(methods[0].id);setSupplementaryTab('dialogue');setMobileOpen(false);setTab('dialogue');resetExercises()}
 function changeLevel(nextLevel){setLevel(nextLevel);setLesson(1);setShowSupplementary(false);setTab('dialogue');setSupplementaryTab('dialogue');resetExercises()}
 function updateAnswer(index,value){setAnswers(prev=>prev.map((answer,i)=>i===index?value:answer))}
 const score=content?content.exercises.reduce((total,exercise,index)=>total+(exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?1:0),0):0;
 return <div className="app-shell">
  <header className="topbar">
   <a className="brand" href="#" onClick={e=>e.preventDefault()}><span className="brand-mark">✦</span><span>POLYGLOTTE<small>LES LANGUES EN VOYAGE</small></span></a>
   
  </header>
  <section className="translation-bar" aria-label="Barre de traduction"><form className="translation-form" onSubmit={openTranslation}><input className="translation-input" aria-label="Texte à traduire" value={translateText} onChange={e=>setTranslateText(e.target.value)} placeholder="Traduire un mot ou une phrase…"/><button className="translation-submit" type="submit" disabled={!translateText.trim()||!isOnline}>Traduire ↗</button><button className="translation-options-toggle" type="button" onClick={()=>setTranslationOptionsOpen(v=>!v)} aria-expanded={translationOptionsOpen}>Options⌄</button><span className={'connection-status compact-status '+(isOnline?'online':'offline')} title={isOnline?'En ligne':'Hors connexion'}><i/></span></form>{translationOptionsOpen&&<div className="translation-options"><label>De <select aria-label="Langue source" value={translateSource} onChange={e=>setTranslateSource(e.target.value)}><option value="auto">Détection automatique</option><option value="fr">Français</option>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label><span>→</span><label>Vers <select aria-label="Langue cible" value={translateTarget} onChange={e=>setTranslateTarget(e.target.value)}><option value="fr">Français</option>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label></div>}{!isOnline&&<p className="translation-offline-note">La traduction en ligne sera disponible dès le retour du réseau. Vos leçons restent accessibles.</p>}</section>
  
  <div className="course-navigation"><label>Langues<select aria-label="Langues" value={languageId} onChange={e=>changeLanguage(e.target.value)}>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label><label className="lesson-picker">Leçons<select aria-label="Leçons" value={selectedLessonKey} onChange={e=>selectLessonOption(lessonOptions.find(option=>option.key===e.target.value))}>{lessonOptionGroups.map(group=><optgroup key={group.label} label={group.label}>{group.levels.map(lvl=>lvl.options.map(option=><option key={option.key} value={option.key}>{option.label}</option>))}</optgroup>)}</select></label><span className="native-name">{language.native}</span></div>
  <div className="workspace">
   <aside className={'sidebar '+(mobileOpen?'open':'')}>
    <div className="side-heading"><span>VOTRE PARCOURS</span><span className="tiny-compass">✥</span></div>
    <label htmlFor="language">Langues</label>
    <select id="language" value={languageId} onChange={e=>changeLanguage(e.target.value)}>{languages.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select>
    <div className="native-name">{language.native}</div>
    <label htmlFor="lesson">Leçons</label>
    <select id="lesson" value={selectedLessonKey} onChange={e=>selectLessonOption(lessonOptions.find(option=>option.key===e.target.value))}>
     {lessonOptionGroups.map(group=><optgroup key={group.label} label={group.label}>{group.levels.map(level=>level.options.map(option=><option key={option.key} value={option.key}>{option.label}</option>))}</optgroup>)}
    </select>
    
    <div className="progress-card"><div className="progress-top"><span>VOTRE CARNET</span><b>{content?'Leçon disponible':'0 / 5'}</b></div><div className="progress-track"><i style={{width:content?'20%':'0%'}}/></div><small>{content?'Première étape de votre parcours.':'Votre progression apparaîtra ici.'}</small></div>
    <div className="sidebar-note">✧ &nbsp; Apprendre au fil des rencontres.</div>
   </aside>
   <nav className="pg-tools" aria-label="Outils de la langue">{[['course','Leçon'],['words','Dictionnaire'],...(languageId==='masri'?[['egyptian-grammar','Grammaire']]:[]),['notes','Pour aller plus loin']].map(([id,label])=><button type="button" key={id} aria-pressed={tool===id} onClick={()=>setTool(id)}>{label}</button>)}</nav>
   {tool==='egyptian-grammar'&&languageId==='masri'&&<EgyptianGrammar url={googleTranslateUrl}/>}
   {tool!=='course'&&tool!=='egyptian-grammar'&&<Reference key={languageId} tool={tool} language={language} options={lessonOptions} base={lessonContent[languageId]} books={visibleSupplementaryLessons} audio={googleTranslateUrl} go={o=>{selectLessonOption(o);document.querySelector('.pg-tools')?.scrollIntoView({block:'start'})}} special={languageId==='darija'?{'famille':familyVocabulary,'marche-fruits-legumes':marketVocabulary,'voyage-marrakech':travelVocabulary,'hotel-jack-amanda':hotelVocabulary,'maison-a-louer':housingVocabulary,'a-la-poste':postVocabulary,'restaurant-karla-jason':restaurantVocabulary,metiers:jobsVocabulary,urgences:emergencyVocabulary,'journee-suzanne':dayVocabulary,'kati-harcelement':katiVocabulary,'taxi-stand':[...taxiStandVocabulary,...taxiStandExpressions],'epicerie-marchandage':[...groceryVocabulary,...shoppingExpressions]}:null}/>}
   <div hidden={tool!=='course'}>
    <div className="language-resource-inline">{[languageVideoResources[languageId],languagePhrasebookResources[languageId]].filter(Boolean).map(resource=><a key={resource.url} className="darija-translator-trigger" href={resource.url} target="_blank" rel="noreferrer">{resource.label} ↗</a>)}</div>
   {showSupplementary ? <main className="content supplementary-content">
    <div className="breadcrumb">ACCUEIL <span>/</span> {language.name.toUpperCase()} <span>/</span> *</div>
    <div className="lesson-heading"><div><p className="eyebrow">MÉTHODES DE LANGUES</p><h2>{language.name} <span>{level}</span></h2></div></div>

    {visibleSupplementaryLessons.length===0 ? <section className="paper"><h3>Collection en préparation</h3><p className="muted">Les dialogues complémentaires de cette langue ne sont pas encore disponibles. Aucun dialogue d’une autre langue ne sera affiché ici.</p></section> : (()=>{const item=visibleSupplementaryLessons.find(x=>x.id===supplementaryId)||visibleSupplementaryLessons[0];const practice=supplementaryExercises[item.id]||[];const questionAnswers=supplementaryQuestionAnswers[item.id]||[];const compactMethod=['german','armenian','greek','dutch','portuguese','romanian','swahili','turkish','russian','bulgarian','japanese','xhosa','shona','zulu'].includes(languageId)&&!item.isReview&&!item.reviewPages&&!/révision|revision/i.test(item.title||'');const isBookMethod=compactMethod||/^(nl-les-|de-les-|el-les-|pt-les-|hy-les-|tr-les-|ru-les-)/.test(item.id);const hasTranslations=Array.isArray(item.exercises)&&item.exercises.some(ex=>ex.direction?.endsWith('-fr'));const hasCompletions=Array.isArray(item.exercises)&&item.exercises.some(ex=>ex.direction?.startsWith('fr-'));return item.id.startsWith('sq-les-') ? <Albanian key={item.id} item={item} url={googleTranslateUrl}/> : item.id.startsWith('am-les-') ? <Amharic key={item.id} item={item} url={googleTranslateUrl}/> : item.id.startsWith('ka-les-') ? <Georgian key={item.id} {...{item,language,Course}} url={googleTranslateUrl}/> : item.isReview ? <Review key={item.id} {...{item,language,languageId}}/> : item.scans && !item.dialogue?.length && !item.exercises?.length && !item.sourceNotes?.length ? <><BookReader key={item.id} item={item} language={language}/><LessonNote language={languageId} item={item}/></> : item.id.startsWith('wo-') ? <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du dialogue complémentaire wolof"><button className={supplementaryTab==='dialogue'?'active':''} onClick={()=>setSupplementaryTab('dialogue')}>Dialogue</button><button className={supplementaryTab==='grammar'?'active':''} onClick={()=>setSupplementaryTab('grammar')}>Grammaire</button><button className={supplementaryTab==='vocabulary'?'active':''} onClick={()=>setSupplementaryTab('vocabulary')}>Vocabulaire</button><button className={supplementaryTab==='exercise'?'active':''} onClick={()=>setSupplementaryTab('exercise')}>Exercices</button></nav><section className="paper"><div className="section-kicker">WOLOF · {methodOptions.find(option=>option.id===item.id)?.label || 'Méthode'}{item.sourceLessonNumber!=null&&' · Leçon '+item.sourceLessonNumber+' du manuel'}</div><h3>{item.sourceTitleInlineRefs?.length?renderSourceRefs(item.sourceTitle||item.title,item.sourceTitleInlineRefs):item.sourceTitle||item.title}{!item.sourceTitleInlineRefs?.length&&item.sourceTitleRefs?.length>0&&<sup className="source-reference">{item.sourceTitleRefs.join(',')}</sup>}</h3>{item.sourceTitleLatin&&!['german','portuguese','italian'].includes(languageId)&&<p className="transliteration">{renderFrenchItalics(item.sourceTitleLatin)}</p>}{item.sourceTitle&&<p className="title-translation">{renderFrenchWithGloss(item.title,item.titleGloss)}</p>}<p className="muted">{item.subtitle}</p>{item.scans&&languageId==='turkish'&&supplementaryTab==='dialogue'&&<small>Aide à la prononciation adaptée des indications du manuel.</small>}{supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><article className="dialogue-line dialogue-line-bilingual" key={i}><div className="line-meta"><span className="line-number">{String(i+1).padStart(2,'0')}</span>{line[0]&&<span className="speaker">{line[0]}</span>}</div><div className="language-column"><a className="original-line" href={googleTranslateUrl(languageId,line[1])} target="_blank" rel="noreferrer" lang="wo" dir="ltr" title="Ouvrir cette phrase dans Google Traduction" aria-label="Ouvrir la phrase originale dans Google Traduction">{renderFrenchItalics(line[1])}<span className="audio-link" aria-hidden="true">▶</span></a></div><p className="french-line">{renderFrenchWithGloss(line[2], line[3])}</p></article>)}</div>}{supplementaryTab==='dialogue'&&<LessonNote language={languageId} item={item}/>}{supplementaryTab==='grammar'&&<div className="grammar-list">{item.grammar.map((g,i)=><article className="grammar-point" key={i}><div className="grammar-index">{String(i+1).padStart(2,'0')}</div><div><h4>{g[0]}</h4><div className="grammar-example" lang="wo">{g[1]}</div><p>{g[2]}</p></div></article>)}</div>}{supplementaryTab==='vocabulary'&&<div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Wolof</th><th>Français</th><th>Catégorie</th></tr></thead><tbody>{item.vocabulary.map((w,i)=><tr key={i}><td lang="wo">{w[0]}</td><td>{w[1]}</td><td>{w[2]}</td></tr>)}</tbody></table></div>}{item.determinerTable&&<><h3>Tableau des déterminants par classes nominales</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Classe</th><th>Simple 1</th><th>Simple 2</th><th>Démonstratif 1</th><th>Démonstratif 2</th><th>Démonstratif 1 (éloigné)</th><th>Démonstratif 2 (éloigné)</th><th>Interrogatif</th></tr></thead><tbody>{item.determinerTable.map((w,i)=><tr key={i}>{w.map((cell,j)=><td key={j} lang="wo">{cell}</td>)}</tr>)}</tbody></table></div></>}{item.placeMannerTable&&<><h3>Substituts de lieu et de manière</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Type</th><th>Formes simples</th><th>Proche</th><th>Intermédiaire</th><th>Éloigné</th><th>Très éloigné</th><th>Interrogatif</th></tr></thead><tbody>{item.placeMannerTable.map((w,i)=><tr key={i}>{w.map((cell,j)=><td key={j} lang="wo">{cell}</td>)}</tr>)}</tbody></table></div></>}{supplementaryTab==='exercise'&&<div className="exercise-list">{item.exerciseGroups.map((group,gi)=><section className="paper" key={gi}><h4>{group.title}</h4><p className="muted exercise-intro">{group.instruction}</p>{group.items.map((ex,i)=>{const key=item.id+'-'+gi+'-'+i;return <article className="exercise-card" key={key}><h4>{ex[0]}</h4><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[key]:!prev[key]}))}>{supplementaryRevealed[key]?'Masquer le modèle':'Afficher le modèle'}</button></div>{supplementaryRevealed[key]&&<div className="answer-feedback correct"><p lang="wo"><b>{ex[1]}</b></p></div>}</article>})}</section>)}</div>}{item.notes?.length>0&&<div className="notes-list">{item.notes.map((note,i)=><p key={i} className="muted">{note}</p>)}</div>}</section></section> : (isBookMethod||hasTranslations||hasCompletions) ? <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du dialogue complémentaire">{(compactMethod||!isBookMethod||item.dialogue.length>0)&&<button className={supplementaryTab==='dialogue'?'active':''} onClick={()=>setSupplementaryTab('dialogue')}>Dialogue</button>}{!compactMethod&&(!isBookMethod||item.sourceNotes?.length>0||item.grammar?.length>0)&&<button className={supplementaryTab==='grammar'?'active':''} onClick={()=>setSupplementaryTab('grammar')}>Grammaire</button>}{isBookMethod?((compactMethod||item.exercises?.length>0)&&<button className={supplementaryTab==='exercise'?'active':''} onClick={()=>setSupplementaryTab('exercise')}>Exercices</button>):<>{<button className={supplementaryTab==='vocabulary'?'active':''} onClick={()=>setSupplementaryTab('vocabulary')}>Vocabulaire</button>}{hasTranslations&&<button className={supplementaryTab==='translation'?'active':''} onClick={()=>setSupplementaryTab('translation')}>Traduction</button>}{hasCompletions&&<button className={supplementaryTab==='completion'?'active':''} onClick={()=>setSupplementaryTab('completion')}>Phrases à compléter</button>}</>}</nav><section className="paper"><div className="section-kicker">{language.name.toUpperCase()} · {methodOptions.find(option=>option.id===item.id)?.label || 'Méthode'}{item.sourceLessonNumber!=null&&' · Leçon '+item.sourceLessonNumber+' du manuel'}</div><h3>{item.sourceTitleInlineRefs?.length?renderSourceRefs(item.sourceTitle||item.title,item.sourceTitleInlineRefs):item.sourceTitle||item.title}{!item.sourceTitleInlineRefs?.length&&item.sourceTitleRefs?.length>0&&<sup className="source-reference">{item.sourceTitleRefs.join(',')}</sup>}</h3>{item.sourceTitleLatin&&!['german','portuguese','italian'].includes(languageId)&&<p className="transliteration">{renderFrenchItalics(item.sourceTitleLatin)}</p>}{item.sourceTitle&&<p className="title-translation">{renderFrenchWithGloss(item.title,item.titleGloss)}</p>}<p className="muted">{item.subtitle}</p>{item.introduction&&<p className="muted">{item.introduction}</p>}{item.editorialNote&&<p className="muted" style={{fontSize:11}}>{item.editorialNote}</p>}{item.partialNotes&&<p className="muted" style={{fontSize:11}}>{item.partialNotes}</p>}{item.pronunciationStatus&&<p className="muted" style={{fontSize:11}}>{item.pronunciationStatus}</p>}{typeof item.sourcePronunciation==='string'&&item.sourcePronunciation&&<p className="muted" style={{fontSize:11}}>{item.sourcePronunciation}</p>}{item.partial&&!item.partialNotes&&<p className="muted" style={{fontSize:11}}>Transcription partielle : certaines rubriques restent à vérifier.{item.notesStatus&&' '+item.notesStatus}</p>}{item.sourceUnpairedFrench?.length>0&&<details className="muted"><summary>Traductions lisibles sans texte original (scan incomplet)</summary>{item.sourceUnpairedFrench.map((r,i)=><p key={i}>{r.line}. {renderFrenchItalics(r.text)}</p>)}</details>}{item.missingSourcePages?.length>0&&<p className="muted">Pages absentes du scan : {item.missingSourcePages.join(", ")}.</p>}{item.missingAnchorNumbers?.length>0&&<p className="muted">Renvois non confirmés : {item.missingAnchorNumbers.join(", ")}. Les notes sont conservées.</p>}{(supplementaryTab==='dialogue'||(compactMethod&&supplementaryTab==='grammar'))&&<div className="dialogue-list">{item.dialogue.map((line,i)=><article className="dialogue-line dialogue-line-bilingual" key={i}><div className="line-meta"><span className="line-number">{sourceRowNumber(item,i)}</span><span className="speaker">{line[0]}</span></div><div className="language-column"><a className="original-line" href={googleTranslateUrl(languageId,line[1])} target="_blank" rel="noreferrer" lang={googleLanguageCodes[languageId] || 'und'} dir={isArabicScript(languageId)?'rtl':'ltr'} title="Ouvrir cette phrase dans Google Traduction" aria-label="Ouvrir la phrase originale dans Google Traduction">{item.sourceInlineRefs?.[i]?.length?renderSourceRefs(line[1],item.sourceInlineRefs[i]):renderPrintedSourceMarkers(line[1],item.sourceNotes)}{!item.sourceInlineRefs?.[i]?.length&&(item.sourceRefs?.[i]?.length>0)&&<sup className="source-reference">{item.sourceRefs[i].join(',')}</sup>}<span className="audio-link" aria-hidden="true">▶</span></a>{languageId!=='portuguese'&&line[2]&&<p className="transliteration">{renderFrenchItalics(line[2])}</p>}</div><p className="french-line">{renderFrenchWithGloss(line[3], line[4])}</p></article>)}</div>}{supplementaryTab==='dialogue'&&<LessonNote language={languageId} item={item}/>}{(supplementaryTab==='grammar'||(compactMethod&&supplementaryTab==='dialogue'))&&<div className={compactMethod?'grammar-list compact-source-grammar':'grammar-list'}>{compactMethod&&<h4 className="compact-grammar-heading">Grammaire — Notes du dialogue</h4>}{(item.sourceNotes?.length?item.sourceNotes:(item.grammar||[]).map((g,i)=>({number:i+1,text:g[2],title:g[0],example:g[1]}))).map((g,i)=><article className="grammar-point" key={i}><div className="grammar-index">{String(g.number??i+1).padStart(2,'0')}</div><div>{g.title&&<h4>{g.title}</h4>}{g.example&&<div className="grammar-example" lang={googleLanguageCodes[languageId] || 'und'}>{g.example}</div>}<p>{g.text??g[2]}</p></div></article>)}{item.sourcePronunciationNotes?.length>0&&<section className="paper"><h4>Remarques de prononciation du manuel</h4>{item.sourcePronunciationNotes.map((n,i)=><p key={i}>{renderFrenchItalics(typeof n==='string'?n:n.text)}</p>)}</section>}</div>}{supplementaryTab==='vocabulary'&&!isBookMethod&&<div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Néerlandais</th><th>Aide à la prononciation</th><th>Français</th><th>Nature</th></tr></thead><tbody>{item.vocabulary.map((w,i)=><tr key={i}><td lang="nl">{w[0]}</td><td>{w[1]}</td><td>{w[2]}</td><td>{w[3]}</td></tr>)}</tbody></table></div>}{supplementaryTab==='exercise'&&isBookMethod&&<div className="exercise-list">{(item.exercises||[]).some(e=>!e.direction)&&<section><h4>Exercices du manuel</h4>{(item.exercises||[]).filter(e=>!e.direction).map((ex,i)=><article className="exercise-card" key={item.id+'-general-'+i}><div className="exercise-heading">EXERCICE {ex.number??i+1}</div><p style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(ex.prompt)}</p><textarea aria-label={'Ma réponse '+(i+1)} placeholder="Ma réponse" rows={3} style={{width:'100%',boxSizing:'border-box',fontSize:14}}/><details><summary>Afficher la correction</summary><p style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(ex.solution??ex.answer??'Correction non fournie dans le manuel.')}</p></details></article>)}</section>}{(!['xhosa','shona','zulu'].includes(languageId)||hasTranslations)&&<section><h4>Traduction</h4>{(item.exercises||[]).filter(ex=>ex.direction?.endsWith('-fr')).length===0&&<p className="muted">{item.partial||item.partialNotes?'Exercices de traduction du PDF à transcrire ou à vérifier.':'Aucun exercice de traduction n’est présent dans cette leçon du document source.'}</p>}{(item.exercises||[]).filter(ex=>ex.direction?.endsWith('-fr')).map((ex,i)=>{const key=item.id+'-book-tr-'+i;return <article className="exercise-card" key={key}><div className="exercise-heading"><span>EXERCICE {i+1}</span><span>{language.name.toUpperCase()} → FRANÇAIS</span></div><p lang={googleLanguageCodes[languageId] || 'und'}><a href={googleTranslateUrl(languageId,ex.prompt)} target="_blank" rel="noreferrer" aria-label="Ouvrir dans Google Traduction"><b>{ex.prompt}</b> ▶</a></p><input aria-label={"Ma réponse "+(i+1)} placeholder="Ma réponse" autoComplete="off" style={{width:"100%",boxSizing:"border-box",padding:10,fontSize:16}}/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[key]:!prev[key]}))}>{supplementaryRevealed[key]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[key]&&<div className="answer-feedback correct"><p>{renderFrenchItalics(ex.solution)}</p></div>}</article>})}</section>}{(!['xhosa','shona','zulu'].includes(languageId)||hasCompletions)&&<section><h4>{['xhosa','shona','zulu'].includes(languageId)?'Traduction vers la langue et phrases à compléter':'Phrases à compléter'}</h4>{(item.exercises||[]).filter(ex=>ex.direction?.startsWith('fr-')).length===0&&<p className="muted">Aucune phrase à compléter n’a encore été relevée pour cette leçon.</p>}{(item.exercises||[]).filter(ex=>ex.direction?.startsWith('fr-')).map((ex,i)=>{const key=item.id+'-book-comp-'+i;return <article className="exercise-card" key={key}><div className="exercise-heading"><span>EXERCICE {i+1}</span><span>{ex.prompt===ex.solution?'TRADUIRE EN':'COMPLÉTER EN'} {language.name.toUpperCase()}</span></div>{ex.prompt!==ex.solution&&<p><b>{ex.prompt}</b></p>}{ex.translation&&<p className="french-line">{renderFrenchItalics(ex.translation)}</p>}<input aria-label={"Ma réponse "+(i+1)} placeholder="Ma réponse" autoComplete="off" style={{width:"100%",boxSizing:"border-box",padding:10,fontSize:16}}/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[key]:!prev[key]}))}>{supplementaryRevealed[key]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[key]&&<div className="answer-feedback correct"><p lang={googleLanguageCodes[languageId] || 'und'}><a href={googleTranslateUrl(languageId,ex.solution)} target="_blank" rel="noreferrer" aria-label="Ouvrir dans Google Traduction"><b>{ex.solution}</b> ▶</a></p></div>}</article>})}</section>}</div>}{(supplementaryTab==='translation'||supplementaryTab==='completion')&&<><p className="muted exercise-intro">{supplementaryTab==='translation'?'Traduisez les phrases néerlandaises en français.':'Complétez les phrases en néerlandais à partir de la consigne française.'} Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.</p><div className="exercise-list">{item.exercises.filter(ex=>supplementaryTab==='translation'?ex.direction?.endsWith('-fr'):ex.direction?.startsWith('fr-')).map((ex,i)=><article className="exercise-card" key={i}><div className="exercise-heading"><span>EXERCICE {i+1}</span><span>{supplementaryTab==='translation'?language.name.toUpperCase()+' → FRANÇAIS':'FRANÇAIS → '+language.name.toUpperCase()}</span></div><h4>{ex.prompt}</h4><input className="answer-input" value={supplementaryAnswers[item.id+'-'+ex.direction+'-'+i]||''} onChange={e=>setSupplementaryAnswers(prev=>({...prev,[item.id+'-'+ex.direction+'-'+i]:e.target.value}))} placeholder={supplementaryTab==='translation'?'Votre traduction en français…':'Votre réponse dans la langue cible…'}/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[item.id+'-'+ex.direction+'-'+i]:!prev[item.id+'-'+ex.direction+'-'+i]}))}>{supplementaryRevealed[item.id+'-'+ex.direction+'-'+i]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[item.id+'-'+ex.direction+'-'+i]&&<div className="answer-feedback correct"><p lang={supplementaryTab==='translation'?'fr':(googleLanguageCodes[languageId]||'und')}><b>{ex.solution}</b></p></div>}</article>)}</div></>}</section></section> : <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du dialogue complémentaire">{(item.id==='conjugaison-passe'?[['exercise','Exercices']]:[['dialogue','Dialogue'],['vocabulary','Vocabulaire'],['exercise','Exercices']]).map(([id,label])=><button key={id} className={supplementaryTab===id?'active':''} onClick={()=>setSupplementaryTab(id)}>{label}</button>)}</nav><section className="paper"><div className="section-kicker">DARIJA MAROCAIN · {methodOptions.find(option=>option.id===item.id)?.label || 'Méthode'}{item.sourceLessonNumber!=null&&' · Leçon '+item.sourceLessonNumber+' du manuel'}</div><h3>{item.title}</h3>{supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><article className="dialogue-line dialogue-line-bilingual" key={i}><div className="line-meta"><span className="line-number">{sourceRowNumber(item,i)}</span><span className="speaker">{line[0]}</span></div><div className="language-column"><a className="original-line" href={googleTranslateUrl(languageId,line[1])} target="_blank" rel="noreferrer" lang="ar" dir="rtl" title="Ouvrir cette phrase dans Google Traduction" aria-label="Ouvrir la phrase originale dans Google Traduction">{renderFrenchItalics(line[1])}<span className="audio-link" aria-hidden="true">▶</span></a><p className="transliteration" dir="ltr">{renderFrenchItalics(line[2])}</p></div><p className="french-line">{renderFrenchWithGloss(line[3], line[4])}</p></article>)}</div>}{supplementaryTab==='vocabulary'&&<>{item.id==='famille'?<><h3>Vocabulaire complet — la famille</h3><p className="muted">Le tableau thématique complet du document est conservé et traduit en français.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{familyVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='marche-fruits-legumes'?<><h3>Vocabulaire complet — au marché</h3><p className="muted">Tous les aliments et les quantités présents dans le dialogue sont conservés.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{marketVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='metiers'?<><h3>Vocabulaire complet — les métiers</h3><p className="muted">Métiers, actions et lieux de travail extraits du dialogue.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{jobsVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='kati-harcelement'?<><h3>Vocabulaire complet — réagir face au harcèlement</h3><p className="muted">Toutes les expressions de la liste source sont conservées et traduites en français.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{katiVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='taxi-stand'?<><h3>Vocabulaire — à la station de taxis</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{taxiStandVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div><h3>Expressions utiles</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{taxiStandExpressions.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='journee-suzanne'?<><h3>Vocabulaire complet — la journée</h3><p className="muted">Vocabulaire du récit : routine quotidienne, activités et moments de la journée.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{dayVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='urgences'?<><h3>Vocabulaire complet — aux urgences</h3><p className="muted">Vocabulaire médical du dialogue : symptômes, examen, hospitalisation et traitement.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{emergencyVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='restaurant-karla-jason'?<><h3>Vocabulaire complet — au restaurant</h3><p className="muted">Vocabulaire de la réservation, des plats, des boissons et de l’addition.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{restaurantVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='a-la-poste'?<><h3>Vocabulaire complet — à la poste</h3><p className="muted">Le tableau source est conservé : matériel postal, types d’envoi, verbes et expressions pratiques.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{postVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='hotel-jack-amanda'?<><h3>Vocabulaire — à l’hôtel</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{hotelVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='maison-a-louer'?<><h3>Vocabulaire complet — logement et immobilier</h3><p className="muted">Le tableau thématique est conservé, y compris les expressions utiles.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{housingVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='voyage-marrakech'?<><h3>Vocabulaire complet — transports et déplacements</h3><p className="muted">Les 48 entrées du tableau de transports du document source sont conservées et traduites en français.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{travelVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='epicerie-marchandage'?<><h3>Vocabulaire complet — à l’épicerie</h3><p className="muted">La liste complète du document est conservée, sans sélection ni réduction.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{groceryVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div><h3>Expressions utiles</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{shoppingExpressions.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:<><p className="muted">Expressions et phrases utiles extraites du dialogue, avec leur translittération.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{item.dialogue.map((line,i)=><tr key={i}><td>{line[3]}</td><td>{line[2]}</td><td dir="rtl">{line[1]}</td></tr>)}</tbody></table></div></>}</>}{supplementaryTab==='exercise'&&<><p className="muted exercise-intro">{item.id==='conjugaison-passe'?'Conjuguez les verbes entre parenthèses au passé et traduisez les phrases en darija marocain. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':item.id==='journee-suzanne'?'Conjuguez les verbes entre parenthèses au présent habituel et traduisez les dix phrases en darija marocain. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':item.id==='conjugaison-recit'?'Conjuguez les verbes entre parenthèses au futur, comme demandé dans le document source. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':item.id==='prepositions-pronoms'?'Remplacez les groupes soulignés par les pronoms correspondants, en conservant les prépositions nécessaires. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':'Traduisez chaque phrase en darija marocain. Écrivez votre réponse en alphabet latin ; la correction en darija et sa translittération restent masquées jusqu’à ce que vous demandiez à les afficher.'}</p><div className="exercise-list">{practice.map((line,i)=><article className="exercise-card" key={i}><div className="exercise-heading"><span>{item.id==='prepositions-pronoms'?`REMPLACEMENT ${i+1}`:`TRADUCTION ${i+1}`}</span><span>{item.id==='prepositions-pronoms'?'NOMS → PRONOMS':'FRANÇAIS → DARIJA'}</span></div><h4>{line.fr}</h4>{line.note&&<p className="muted exercise-note">{line.note}</p>}<input className="answer-input" value={supplementaryAnswers[item.id+'-'+i]||''} onChange={e=>setSupplementaryAnswers(prev=>({...prev,[item.id+'-'+i]:e.target.value}))} placeholder="Votre réponse en translittération…"/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[item.id+'-'+i]:!prev[item.id+'-'+i]}))}>{supplementaryRevealed[item.id+'-'+i]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[item.id+'-'+i]&&<div className="answer-feedback correct"><p dir="rtl"><b>{line.darija}</b></p><p><b>Translittération :</b> {line.latin}</p></div>}</article>)}</div>{item.id!=='conjugaison-passe'&&<><h3>Questions de compréhension</h3><div className="comprehension-list">{questionAnswers.map((q,i)=><article className="exercise-card comprehension-card" key={i}><h4>{q.fr}</h4><p className="original-line" dir="rtl">{q.darija}</p><p className="transliteration">{q.latin}</p><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,['q-'+item.id+'-'+i]:!prev['q-'+item.id+'-'+i]}))}>{supplementaryRevealed['q-'+item.id+'-'+i]?'Masquer la réponse':'Afficher la réponse'}</button>{supplementaryRevealed['q-'+item.id+'-'+i]&&<div className="answer-feedback correct"><p dir="rtl"><b>{q.answerDarija}</b></p><p><b>Translittération :</b> {q.answerLatin}</p><p>{q.answerFr}</p></div>}</article>)}</div></>}</> }</section></section>})()}
     <div className="lesson-navigation"><button type="button" onClick={()=>moveLesson(-1)} disabled={selectedLessonIndex===0}>← Précédente</button><button type="button" onClick={()=>moveLesson(1)} disabled={selectedLessonIndex>=lessonOptions.length-1}>Suivante →</button></div>
    </main> : <main className="content">
    <div className="breadcrumb">ACCUEIL <span>/</span> {language.name.toUpperCase()} <span>/</span> {level} <span>/</span> LEÇON {lesson}</div>
    <div className="lesson-heading"><div><p className="eyebrow">{content?'IMMERSION · '+content.setting.toUpperCase():'VOTRE PROCHAINE ÉTAPE'}</p><h2>{content?content.title:language.name} <span>{level}</span></h2><p className="muted">Leçon {lesson} · Parcours {level}</p></div><div className="lesson-heading-actions">{languageId==='darija'&&<><a className="darija-translator-trigger" href="https://www.marocemoi.com/" target="_blank" rel="noreferrer">Maroc Émoi ↗</a><button className="darija-translator-trigger" onClick={()=>setDarijaTranslatorOpen(true)}>ترجمة · Traducteur Darija ↗</button></>}<div className="lesson-number">0{lesson}<small>/ 05</small></div></div></div>

    <nav className="tabs" aria-label="Rubriques de la leçon">{[['dialogue','Dialogue'],['grammar','Grammaire'],['vocabulary','Vocabulaire'],['exercise','Exercices'],...(languageId==='darija'?[['verb-dictionary','Dictionnaire de verbes']]:[])].map(([id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)} aria-current={tab===id?'page':undefined}>{label}</button>)}</nav>
    {tab==='verb-dictionary'&&languageId==='darija'&&<section className="paper verb-dictionary"><div className="section-kicker">DARija · OUTIL DE RÉFÉRENCE</div><h3>Dictionnaire des verbes</h3><p className="muted">Recherchez en français ou en darija (translittération ou alphabet arabe). Les formes du présent, du passé et du futur sont prises en compte.</p><label className="verb-search-label" htmlFor="verb-search">Rechercher en français ou en darija</label><input id="verb-search" className="verb-search-input" type="search" value={verbSearch} onChange={e=>setVerbSearch(e.target.value)} placeholder="Ex. : dormir, kayn3s, n3s…" autoComplete="off"/><div className="verb-search-meta">{verbSearch.trim()?`${matchingVerbs.length} résultat${matchingVerbs.length>1?'s':''} pour « ${verbSearch.trim()} »`:'Saisissez un mot pour afficher les résultats.'}</div>{verbSearch.trim()&&<div className="verb-results">{matchingVerbs.length?matchingVerbs.map((item,index)=><article className="verb-result" key={`${item.verb}-${index}`}><h4>{item.verb}</h4><div className="verb-result-columns"><div><span className="verb-column-label">Traduction / formes / phrase</span><p>{item.answer||'—'}</p></div>{item.extra&&<div><span className="verb-column-label">Complément</span><p>{item.extra}</p></div>}</div></article>):<p className="verb-no-results">Aucun verbe trouvé. Essayez une autre orthographe.</p>}</div>}</section>}
    {tab==='dialogue'&&<section className="paper"><div className="section-kicker">01 — IMMERSION</div><h3>{content?`Dialogue — Leçon ${lesson}`:'Le dialogue du jour'}</h3>{content?<div className="dialogue-list">{content.dialogue.map((line,index)=><article className="dialogue-line dialogue-line-bilingual" key={index}><div className="line-meta"><span className="line-number">{String(index+1).padStart(2,'0')}</span><span className="speaker">{line.speaker}</span></div><div className="language-column"><a className="original-line" href={googleTranslateUrl(languageId,line.original)} target="_blank" rel="noreferrer" lang={googleLanguageCodes[languageId] || 'und'} dir={isArabicScript(languageId)?'rtl':'ltr'} title="Écouter cette phrase sur Google Traduction" aria-label="Écouter la phrase originale sur Google Traduction">{renderFrenchItalics(line.original)}<span className="audio-link" aria-hidden="true">▶</span></a>{languageId!=='portuguese'&&line.latin&&<p className="transliteration" dir="ltr">{renderFrenchItalics(line.latin)}</p>}</div><p className="french-line">{renderFrenchWithGloss(line.fr, line.literalGloss || line.gloss)}</p></article>)}</div>:<div className="empty-state"><div className="empty-icon">✈</div><h4>Votre prochaine conversation commence ici.</h4><p>Le dialogue de cette leçon sera intégré après rédaction et vérification : exactement 10 répliques, une traduction naturelle et, lorsque nécessaire, une translittération.</p><span className="status-pill">CONTENU EN PRÉPARATION</span></div>}</section>}
    {tab==='grammar'&&<section className="paper"><div className="section-kicker">02 — LES CLÉS DE LA LANGUE</div><h3>Grammaire essentielle</h3>{content?<div className="grammar-list">{content.grammar.map((point,index)=><article className="grammar-point" key={index}><div className="grammar-index">{String(index+1).padStart(2,'0')}</div><div><h4>{point.title}</h4><div className="grammar-example" dir={isArabicScript(languageId)?'rtl':'ltr'}>{point.example}</div><p>{point.explanation}</p></div></article>)}</div>:<div className="empty-state compact"><div className="empty-icon">✎</div><h4>Cinq points de grammaire par leçon</h4><p>Les explications seront directement liées au dialogue et adaptées à la progression du niveau {level}.</p></div>}</section>}
    {tab==='vocabulary'&&<section className="paper"><div className="section-kicker">03 — LE MOT JUSTE</div><h3>Vocabulaire du voyage</h3>{content?<div className="vocabulary-list">{content.vocabulary.map((word,index)=><article className="vocabulary-item" key={index}><div className="vocab-main"><span className="vocab-index">{String(index+1).padStart(2,'0')}</span><span className="vocab-term" dir={isArabicScript(languageId)?'rtl':'ltr'}>{word.term}</span>{word.latin&&<span className="vocab-latin">{word.latin}</span>}</div><div className="vocab-meaning"><strong>{word.meaning}</strong><span>{word.kind}</span>{word.forms&&<small>{word.forms}</small>}</div></article>)}</div>:<div className="empty-state compact"><div className="empty-icon">◇</div><h4>10 mots et expressions à retenir</h4><p>Les noms préciseront leur genre ; les verbes présenteront leurs formes au présent, au passé et au futur à la troisième personne du singulier.</p></div>}</section>}
    {tab==='exercise'&&<section className="paper"><div className="section-kicker">04 — À VOUS DE JOUER</div><h3>À vous de pratiquer</h3>{content?<><p className="muted exercise-intro">Quatre exercices. Les corrections restent masquées jusqu’à votre validation.</p><div className="exercise-list">{content.exercises.map((exercise,index)=><article className="exercise-card" key={index}><div className="exercise-heading"><span>EXERCICE {index+1}</span><span>{exercise.type==='choice'?'CHOIX':'RÉPONSE LIBRE'}</span></div><h4>{exercise.question}</h4>{exercise.prompt&&<p className="exercise-prompt" dir="auto">{exercise.prompt}</p>}{exercise.type==='choice'?<div className="choice-list">{exercise.options.map(option=><label key={option} className="choice-option"><input type="radio" name={'exercise-'+index} value={option} checked={answers[index]===option} onChange={e=>{updateAnswer(index,e.target.value);setSubmitted(false)}}/><span>{option}</span></label>)}</div>:<input className="answer-input" value={answers[index]} onChange={e=>{updateAnswer(index,e.target.value);setSubmitted(false)}} placeholder="Votre réponse…" />}{submitted&&<div className={'answer-feedback '+(exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?'correct':'incorrect')}><strong>{exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?'Bonne réponse':'À revoir'}</strong><p>Réponse attendue : <b>{exercise.solution||exercise.accepted[0]}</b></p><p>{exercise.explanation}</p></div>}</article>)}</div><div className="exercise-submit"><button onClick={()=>setSubmitted(true)}>Vérifier mes réponses</button>{submitted&&<strong>Résultat : {score} / {content.exercises.length}</strong>}</div></>:<div className="empty-state compact"><div className="empty-icon">✧</div><h4>Pratique active</h4><p>Les exercices de cette leçon seront ajoutés avec le dialogue et les notions de grammaire correspondantes.</p></div>}</section>}
    <div className="lesson-navigation"><button type="button" onClick={()=>moveLesson(-1)} disabled={selectedLessonIndex===0}>← Précédente</button><button type="button" onClick={()=>moveLesson(1)} disabled={selectedLessonIndex>=lessonOptions.length-1}>Suivante →</button></div>
     <div className="bottom-note"><span>✦</span> Un petit pas chaque jour, un grand voyage au bout du chemin.</div>
   </main>}
   </div>
  </div>
  {darijaTranslatorOpen&&<div className="translator-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setDarijaTranslatorOpen(false)}}><section className="translator-modal" role="dialog" aria-modal="true" aria-labelledby="darija-translator-title"><div className="translator-modal-head"><div><p className="eyebrow">OUTIL COMPLÉMENTAIRE · DARIJA MAROCAIN</p><h3 id="darija-translator-title">Traducteur de darija</h3></div><button className="translator-modal-close" onClick={()=>setDarijaTranslatorOpen(false)} aria-label="Fermer">×</button></div><p className="translator-modal-note">Traduisez du français vers le darija marocain ou inversement, sans quitter votre leçon.</p><iframe className="darija-translator-frame" src="https://www.learnmoroccan.com/fr/translator" title="Traducteur Learn Moroccan" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="clipboard-read; clipboard-write"/><div className="translator-modal-footer"><span>Si le traducteur ne s’affiche pas dans cette fenêtre :</span><a href="https://www.learnmoroccan.com/fr/translator" target="_blank" rel="noreferrer">Ouvrir Learn Moroccan dans un nouvel onglet ↗</a></div></section></div>}

  <footer><span>POLYGLOTTE</span><span>{languages.length} langues · {totalLevels} niveaux · 5 leçons par niveau</span><span>FAIT POUR APPRENDRE EN VOYAGE</span></footer>
 </div>
}


function Course({text}){
 const blocks=[]
 for(const line of text.split('\n')){
  if(line.startsWith('|')){
   if(!Array.isArray(blocks.at(-1)))blocks.push([])
   blocks.at(-1).push(line.slice(1).split('|'))
  }else if(line)blocks.push(line)
 }
 return blocks.map((block,i)=>typeof block==='string'?
 (block.startsWith('#')?<h4 key={i}>{block.slice(1)}</h4>:<p key={i}>{renderFrenchItalics(block)}</p>):
 <div key={i} style={{overflowX:'auto',maxWidth:'100%',marginBlock:16}} tabIndex={0}>
 <table style={{borderCollapse:'collapse',width:'100%',textAlign:'left'}}><tbody>
 {block.map((row,r)=><tr key={r}>{row.map((cell,c)=>{
 const Cell=r?'td':'th'
 return <Cell key={c} style={{padding:8,verticalAlign:'top',border:'1px solid #bdc9cd',background:cell.startsWith('!')||!r?'#edf3f4':'white',color:'#203441',minWidth:90}}>
 {cell.replace(/^!/,'').split('~').map((part,k)=><div key={k} style={{fontStyle:k?'italic':'normal'}}>{renderFrenchItalics(part)}</div>)}</Cell>
 })}</tr>)}
 </tbody></table></div>)
}
function Review({item,language,languageId}){
 const [supplementaryTab,setTab]=useState('review')
 const [open,show]=useState(false)
 const hasBook=item.reviewPages||item.scans?.length||languageId==='portuguese'
 return <section className="supplementary-workspace" style={{minWidth:0}}>
 <nav className="tabs" aria-label="Chapitre de révision">
 <button className={supplementaryTab==='review'?'active':''} onClick={()=>setTab('review')}>Révision</button>
 {!!item.dialogue?.length&&<button className={supplementaryTab==='dialogue'?'active':''} onClick={()=>setTab('dialogue')}>Dialogue</button>}
 </nav>
 <section className="paper" style={{minWidth:0,maxWidth:'100%',boxSizing:'border-box'}}>
 <div className="section-kicker">{language.name} · {item.sourceLessonNumber}</div>
 {supplementaryTab==='review'?<>
 <h3>{item.sourceTitle&&!/dialogue/i.test(item.title)?item.sourceTitle:'Révision'}</h3>{item.sourceTitle&&!/dialogue/i.test(item.title)&&<p className="title-translation">{renderFrenchWithGloss(item.title,item.titleGloss)}</p>}{item.partialNotes&&<p className="muted">{item.partialNotes}</p>}
 {item.course?<Course text={item.course}/>:<>
 {item.sourceNotes?.map((n,i)=><p key={i} style={{whiteSpace:'pre-wrap'}}><strong>{n.number} </strong>{renderFrenchItalics(n.text)}</p>)}
 {item.grammar?.map(([title,example,body],i)=><div key={i}><h4>{title}</h4><em style={{whiteSpace:'pre-wrap'}}>{example}</em><p style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(body)}</p></div>)}
 
 {hasBook&&<><p>{item.sourceNotes?.length||item.grammar?.length?'Les pages originales restent consultables en complément.':'Transcription en cours. Le cours original reste disponible provisoirement.'}</p>
 <button aria-expanded={open} onClick={()=>show(!open)}>{open?'Masquer le cours original':'Ouvrir le cours original'}</button>
 {open&&(item.reviewPages?<TurkishReview/>:languageId==='portuguese'?<PortugueseBook item={item} language={language}/>:<BookReader item={item} language={language}/>)}</>}
 </>}
 {item.exercises?.length>0&&<section><h4>Exercices et corrigés</h4>{item.exercises.map((e,i)=><details key={i}><summary>{renderFrenchItalics(e.prompt)} {renderFrenchItalics(e.translation)}</summary><p>{renderFrenchItalics(e.solution??e.answer??'Correction non fournie dans le document.')}</p></details>)}</section>}
 </>:<>
 <h3>{item.dialogueTitle||(/dialogue/i.test(item.title)&&item.sourceTitle)||'Dialogue de révision'}</h3>{item.dialogueTitleFrench&&<p className="title-translation">{renderFrenchItalics(item.dialogueTitleFrench)}</p>}
 {item.id==='pt-les-7-revision'&&<p>Pour terminer cette leçon de révision, voici un petit dialogue reprenant le vocabulaire abordé au cours des six leçons que vous avez étudiées cette semaine. Nous vous en proposerons un à la fin de chaque leçon de révision. Lisez-le à voix haute et traduisez-le en français.</p>}
 {supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><article className="dialogue-line dialogue-line-bilingual" key={i}><div className="line-meta"><span className="line-number">{sourceRowNumber(item,i)}</span><span className="speaker">{line[0]}</span></div><div className="language-column"><a className="original-line" href={googleTranslateUrl(languageId,line[1])} target="_blank" rel="noreferrer" lang={googleLanguageCodes[languageId] || 'und'} dir={isArabicScript(languageId)?'rtl':'ltr'} title="Ouvrir cette phrase dans Google Traduction" aria-label="Ouvrir la phrase originale dans Google Traduction">{item.sourceInlineRefs?.[i]?.length?renderSourceRefs(line[1],item.sourceInlineRefs[i]):renderPrintedSourceMarkers(line[1],item.sourceNotes)}{!item.sourceInlineRefs?.[i]?.length&&(item.sourceRefs?.[i]?.length>0)&&<sup className="source-reference">{item.sourceRefs[i].join(',')}</sup>}<span className="audio-link" aria-hidden="true">▶</span></a>{languageId!=='portuguese'&&line[2]&&<p className="transliteration">{renderFrenchItalics(line[2])}</p>}</div><p className="french-line">{renderFrenchWithGloss(line[3], line[4])}</p></article>)}</div>}
 </>}
 </section></section>
}
