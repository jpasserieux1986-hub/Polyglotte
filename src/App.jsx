import { frenchLabel } from './french-labels.js';
import Basics from './Basics.jsx';
import {WorkbookQuiz,WorkbookVerbs,WorkbookDarijaGrammar} from './WorkbookTools.jsx';
import GreekVerbs from './GreekVerbs.jsx';
import { basicsData, workbookData, greekVerbTable, newSourceMethods, japaneseSupplementaryLessons, armenianSupplementaryLessons, dutchSupplementaryLessons, bulgarianSupplementaryLessons, swahiliSupplementaryLessons, wolofSupplementaryLessons, supplementaryLessons, xhosaSupplementaryLessons, shonaSupplementaryLessons, zuluSupplementaryLessons, hausaCourse, farsiCourse, romanianSupplementaryLessons, turkishSupplementaryAdditions, russianSupplementaryAdditions, russianSupplementaryBase, darijaSourceMeta, originalCourseAdditions, originalCourseMetadata, albanianMethodAdditions, albanianReadingAdditions, germanSupplementaryLessons, greekSupplementaryLessons, portugueseSupplementaryLessons } from './private-methods.js';
import Georgian from './Georgian.jsx'
import Amharic from './Amharic.jsx'
import Albanian from './Albanian.jsx'
import Colloquial from './Colloquial.jsx'
import {albanianLessons as albanianMethodBase} from './albanian-content.js'
const albanianMethodLessons=[...albanianMethodBase,...albanianMethodAdditions.filter(x=>!albanianMethodBase.some(y=>y.id===x.id)),...albanianReadingAdditions];
import EgyptianGrammar from './EgyptianGrammar.jsx'
import {amharicLessons} from './amharic-content.js'
import {Reference,CulturePanel} from './Reference.jsx'
import React, { useEffect, useMemo, useRef, useState } from 'react';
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
const russianSupplementaryLessons=russianSupplementaryBase;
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
// The original course additions are kept separate from source-method lessons.
for(const [id,levels] of Object.entries(originalCourseAdditions||{})){
 const lang=lessonContent[id]??={};for(const [level,lessons] of Object.entries(levels))if(!Object.hasOwn(lang,level))lang[level]=lessons;
}
for(const [id,levels] of Object.entries(originalCourseMetadata.titles||{}))for(const [level,lessons] of Object.entries(levels))for(const [n,fields] of Object.entries(lessons)){const item=lessonContent[id]?.[level]?.[n];if(item)Object.assign(item,fields);}
for(const edit of originalCourseMetadata.corrections||[]){const row=lessonContent[edit.language]?.[edit.level]?.[edit.lesson]?.dialogue?.[edit.row-1];if(row?.original===(edit.expectedOriginal??edit.before))Object.assign(row,edit.fields??{original:edit.after});}
const withOriginalLevels=l=>({...l,levels:[...new Set([...l.levels,...Object.keys(originalCourseAdditions[l.id]||{})])].sort((a,b)=>['A0','A1','A2','B1','B2','C1','C2'].indexOf(a)-['A0','A1','A2','B1','B2','C1','C2'].indexOf(b))});
const newLanguages=[
 ...[{id:'english',name:'Anglais',native:'English'},{id:'spanish',name:'Espagnol',native:'Español'},{id:'basque',name:'Basque',native:'Euskara'},{id:'danish',name:'Danois',native:'Dansk'},{id:'vietnamese',name:'Vietnamien',native:'Tiếng Việt'},{id:'czech',name:'Tchèque',native:'Čeština'},{id:'norwegian',name:'Norvégien',native:'Norsk'},{id:'korean',name:'Coréen',native:'한국어'},{id:'indonesian',name:'Indonésien',native:'Bahasa Indonesia'},{id:'thai',name:'Thaï',native:'ภาษาไทย'},{id:'khmer',name:'Khmer',native:'ភាសាខ្មែរ'},{id:'catalan',name:'Catalan',native:'Català'},{id:'croatian',name:'Croate',native:'Hrvatski'},{id:'irish',name:'Irlandais (gaélique)',native:'Gaeilge'},{id:'breton',name:'Breton',native:'Brezhoneg'},{id:'finnish',name:'Finnois',native:'Suomi'},{id:'pular',name:'Pular',native:'Pular'},{id:'uzbek',name:'Ouzbek',native:'Oʻzbekcha'},{id:'lithuanian',name:'Lituanien',native:'Lietuvių'},{id:'estonian',name:'Estonien',native:'Eesti'},{id:'latvian',name:'Letton',native:'Latviešu'},{id:'fon',name:'Fon',native:'Fɔ̀ngbè'},{id:'lingala',name:'Lingala',native:'Lingála'},{id:'kyrgyz',name:'Kirghiz',native:'Кыргызча'},{id:'kurmanji',name:'Kurde (kurmandji)',native:'Kurmancî'},{id:'chechen',name:'Tchétchène',native:'Нохчийн мотт'},{id:'quechua',name:'Quechua sureño',native:'Runasimi'},{id:'portuguese_br',name:'Portugais brésilien',native:'Português do Brasil'},{id:'malagasy',name:'Malgache',native:'Malagasy'},{id:'swedish',name:'Suédois',native:'Svenska'},{id:'polish',name:'Polonais',native:'Polski'},{id:'latin',name:'Latin',native:'Latina'},{id:'kabyle',name:'Kabyle',native:'Taqbaylit'},{id:'greek_ancient',name:'Grec ancien',native:'Ἑλληνική'},{id:'arabic',name:'Arabe standard',native:'العَرَبِيَّة'},{id:'occitan',name:'Occitan',native:'Occitan'},{id:'hungarian',name:'Hongrois',native:'Magyar'},{id:'tamil',name:'Tamoul',native:'தமிழ்'},{id:'ukrainian',name:'Ukrainien',native:'Українська'},{id:'scottish_gaelic',name:'Gaélique écossais',native:'Gàidhlig'},{id:'slovenian',name:'Slovène',native:'Slovenščina'},{id:'slovak',name:'Slovaque',native:'Slovenčina'},{id:'serbian',name:'Serbe',native:'Српски'},{id:'mongolian',name:'Mongol',native:'Монгол'},{id:'gujarati',name:'Gujarati',native:'ગુજરાતી'},{id:'icelandic',name:'Islandais',native:'Íslenska'},{id:'bambara',name:'Bambara',native:'Bamanankan'},{id:'bosnian',name:'Bosniaque',native:'Bosanski'},{id:'macedonian',name:'Macédonien',native:'Македонски'},{id:'belarusian',name:'Biélorusse',native:'Беларуская'},{id:'azeri',name:'Azéri',native:'Azərbaycanca'},{id:'maltese',name:'Maltais',native:'Malti'},{id:'nepali',name:'Népalais',native:'नेपाली'},{id:'burmese',name:'Birman',native:'မြန်မာစာ'}].map(l=>({...l,levels:[...new Set(['A0',...(newSourceMethods[l.id]||[]).filter(x=>x.generatedCourse).map(x=>x.level)])],enabled:!!newSourceMethods[l.id]?.length||!!basicsData[l.id]})),
 {id:'xhosa',name:'Xhosa',levels:['A0','A1'],native:'isiXhosa',enabled:xhosaSupplementaryLessons.length>0},
 {id:'shona',name:'Shona',levels:['A0','A1'],native:'ChiShona',enabled:shonaSupplementaryLessons.length>0},
 {id:'zulu',name:'Zoulou (Zulu)',levels:['A0','A1'],native:'isiZulu',enabled:zuluSupplementaryLessons.length>0},
 {id:'hausa',name:'Haoussa (Hausa)',levels:['A0','A1'],native:'Hausa',enabled:Object.keys(hausaCourse).length>0},
 {id:'farsi',name:'Persan (farsi)',levels:['A0','A1'],native:'فارسی',enabled:Object.keys(farsiCourse).length>0}
].filter(l=>l.enabled);
// Regional flags are rendered locally, since Unicode has no Basque or Breton flag emoji.
const languageFlags = {"nepali":"🇳🇵","burmese":"🇲🇲","icelandic":"🇮🇸","bambara":"🇲🇱","bosnian":"🇧🇦","macedonian":"🇲🇰","belarusian":"🇧🇾","azeri":"🇦🇿","maltese":"🇲🇹","egyptian_ancient":"🇪🇬","tamil":"🇮🇳","ukrainian":"🇺🇦","scottish_gaelic":"🏴󠁧󠁢󠁳󠁣󠁴󠁿","slovenian":"🇸🇮","slovak":"🇸🇰","serbian":"🇷🇸","mongolian":"🇲🇳","gujarati":"🇮🇳","hungarian":"🇭🇺","kabyle":"🇩🇿","greek_ancient":"🏛️","arabic":"🇸🇦","swedish":"🇸🇪","polish":"🇵🇱","latin":"🏛️","malagasy":"🇲🇬","lingala":"🇨🇩","kyrgyz":"🇰🇬","quechua":"🇵🇪","portuguese_br":"🇧🇷","lithuanian":"🇱🇹","estonian":"🇪🇪","latvian":"🇱🇻","fon":"🇧🇯","thai":"🇹🇭","khmer":"🇰🇭","catalan":"🇪🇸","croatian":"🇭🇷","irish":"🇮🇪","finnish":"🇫🇮","pular":"🇬🇳","uzbek":"🇺🇿","albanian":"🇦🇱","german":"🇩🇪","amharic":"🇪🇹","english":"🇬🇧","masri":"🇪🇬","sudanese":"🇸🇩","armenian":"🇦🇲","bulgarian":"🇧🇬","chinese":"🇨🇳","danish":"🇩🇰","darija":"🇲🇦","spanish":"🇪🇸","georgian":"🇬🇪","greek":"🇬🇷","hausa":"🇳🇬","hebrew":"🇮🇱","italian":"🇮🇹","japanese":"🇯🇵","dutch":"🇳🇱","norwegian":"🇳🇴","korean":"🇰🇷","indonesian":"🇮🇩","pashto":"🇦🇫","farsi":"🇮🇷","portuguese":"🇵🇹","romanian":"🇷🇴","russian":"🇷🇺","shona":"🇿🇼","swahili":"🇹🇿","czech":"🇨🇿","tigrinya":"🇪🇷","turkish":"🇹🇷","vietnamese":"🇻🇳","wolof":"🇸🇳","xhosa":"🇿🇦","zulu":"🇿🇦"};
const languages = [...baseLanguages, {id:'bulgarian',name:'Bulgare',levels:['A0'],native:'Български'}, {id:'turkish',name:'Turc',levels:['A0'],native:'Türkçe'}, {id:'amharic',name:'Amharique',levels:['A0'],native:'አማርኛ'}, ...newLanguages, {id:'egyptian_ancient',name:'Égyptien ancien (hiéroglyphes)',levels:['A0'],native:'𓂋𓏤𓈖𓆎𓅓𓏏𓊖'}].map(withOriginalLevels).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
const allSupplementaryLessons = [...supplementaryLessons, ...dutchSupplementaryLessons, ...germanSupplementaryLessons, ...greekSupplementaryLessons, ...portugueseSupplementaryLessons, ...armenianSupplementaryLessons, ...turkishSupplementaryLessons,...russianSupplementaryLessons];
import {prepareReview} from './reviews.js';
import {PortugueseBook,BookReader,includeBooks} from './BookReader.jsx';
const getRawSupplementaryLessons = (languageId) => languageId === 'xhosa' ? xhosaSupplementaryLessons : languageId === 'shona' ? shonaSupplementaryLessons : languageId === 'zulu' ? zuluSupplementaryLessons : languageId === 'romanian' ? romanianSupplementaryLessons : languageId === 'albanian' ? albanianMethodLessons : languageId === 'amharic' ? amharicLessons : languageId === 'darija' ? supplementaryLessons : languageId === 'dutch' ? dutchSupplementaryLessons : languageId === 'japanese' ? japaneseSupplementaryLessons : languageId === 'bulgarian' ? bulgarianSupplementaryLessons : languageId === 'swahili' ? swahiliSupplementaryLessons : languageId === 'wolof' ? wolofSupplementaryLessons : languageId === 'german' ? germanSupplementaryLessons : languageId === 'greek' ? greekSupplementaryLessons : languageId === 'portuguese' ? portugueseSupplementaryLessons : languageId === 'armenian' ? armenianSupplementaryLessons : languageId === 'turkish' ? turkishSupplementaryLessons : languageId === 'russian' ? [...russianSupplementaryLessons,...russianSupplementaryAdditions] : [];
// The historical encrypted source layers remain unchanged. Expose the historical
// and modern Egyptian curricula independently without changing source IDs.
const sourceMethodsForLanguage = id => id==='egyptian_ancient'
 ? [...(newSourceMethods.masri||[]).filter(x=>x.hieroglyphic),...(newSourceMethods.egyptian_ancient||[])]
 : id==='masri'
 ? (newSourceMethods.masri||[]).filter(x=>!x.hieroglyphic).map(x=>x.methodNumber===2?{...x,methodNumber:1}:x)
 : id==='serbian' ? (newSourceMethods.serbian||[]).map(x=>x.sourceSharedGuide?{...x,sourceGuidePages:(newSourceMethods.croatian||[]).find(y=>y.id===x.sourceSharedGuide)?.sourceGuidePages||[]}:x) : (newSourceMethods[id]||[]);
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
 const withMethod=result.map(item=>['german','dutch','greek'].includes(languageId)?{...item,methodNumber:1}:item);
 return [...withMethod,...sourceMethodsForLanguage(languageId)].map(item=>item.id==='pt-les-1'?{...item,partial:true,partialNotes:[item.partialNotes,'Le PDF fourni commence aux pages imprimées 3–4, à la fin de la leçon 1. Les pages 1–2 (dialogue et premières notes) ne figurent pas dans le document.'].filter(Boolean).join(' · '),missingSourcePages:[1,2]}:item).map(item=>item.id==='zh-assimil-les-46'?{...item,isReview:false}:prepareReview(item));
};

const normalize = (value) => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u064B-\u065F\u0670]/g, '').replace(/[؟?.,،؛!]/g, '').replace(/\s+/g, ' ').trim();
const renderFrenchItalics = (value) => String(value ?? '').split(/(\*[^*]+\*)/g).map((part,index) => part.startsWith('*') && part.endsWith('*') ? <em key={index}>{part.slice(1,-1)}</em> : part);
const sourceGrammarRows=item=>item?.sourceNotes?.length?item.sourceNotes:(item?.grammar||[]).map((g,i)=>Array.isArray(g)?{number:i+1,text:g[2],title:g[0],example:g[1]}:{...g,number:g.number??i+1,text:g.text??g.explanation});
// A printed combined note, such as (4)(5), has two references but one authentic entry.
const sourceNoteNumbers=value=>{const s=String(value??'').trim();return /^\d+(?:\s*[,;&]\s*\d+)+$/.test(s)?s.split(/\s*[,;&]\s*/):s?[s]:[];};
const sourceNoteRow=(item,number)=>sourceGrammarRows(item).find(g=>String(g.number)===String(number))||sourceGrammarRows(item).find(g=>sourceNoteNumbers(g.number).includes(String(number)));
const sourceNoteId=(item,number)=>'source-note-'+item.id+'-'+encodeURIComponent(String(sourceNoteRow(item,number)?.number??number));
const hasSourceNote=(item,number)=>Boolean(sourceNoteRow(item,number));
function jumpToSourceNote(item,number,show){
 if(!hasSourceNote(item,number))return;
 show?.();
 const attempt=(count=0)=>{
  const el=document.getElementById(sourceNoteId(item,number));
  if(!el||!el.getClientRects().length){if(count<15)requestAnimationFrame(()=>attempt(count+1));return;}
  document.querySelectorAll('.source-note-highlight').forEach(n=>n.classList.remove('source-note-highlight'));
  el.classList.add('source-note-highlight');el.focus({preventScroll:true});
  el.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 };
 requestAnimationFrame(()=>requestAnimationFrame(()=>attempt()));
}
function SourceRefNumbers({item,refs,onJump}){
 return <sup className="source-reference">{(refs||[]).map((n,i)=><React.Fragment key={i}>{i>0&&','}{hasSourceNote(item,n)?<button type="button" className="source-note-link" aria-label={'Voir la note grammaticale '+n} title={'Voir la note '+n} aria-controls={sourceNoteId(item,n)} onClick={e=>{e.preventDefault();e.stopPropagation();(onJump||((number)=>jumpToSourceNote(item,number)))(n)}}>{n}</button>:<span title={'Note '+n+' non disponible'}>{n}</span>}</React.Fragment>)}</sup>
}
const renderOriginalSourceText=(value,item)=>item?.newSourceMethod?String(value??''):renderFrenchItalics(value);
const renderSourceRefs = (value, anchors,item,onJump) => {
 const phrase=String(value??'');let cursor=0;const segments=[];
 for(const [anchor,refs] of anchors){const at=phrase.indexOf(anchor,cursor);if(at<0)continue;const end=at+anchor.length;segments.push(<React.Fragment key={end}>{renderOriginalSourceText(phrase.slice(cursor,end),item)}<SourceRefNumbers item={item} refs={refs} onJump={onJump}/></React.Fragment>);cursor=end}
 segments.push(<React.Fragment key="rest">{renderOriginalSourceText(phrase.slice(cursor),item)}</React.Fragment>);return segments;
};
function sourceMethodLink(languageId,item,lesson,section,label,key){
 const sourceMethods=sourceMethodsForLanguage(languageId);
 const target=sourceMethods.find(x=>x.methodNumber===item.methodNumber&&x.sourceLessonNumber===Number(lesson))||(languageId==='hebrew'?sourceMethods.find(x=>x.sourceLessonNumber===Number(lesson)):undefined);
 const hasTarget=target&&(!section||hasSourceNote(target,section));
 return hasTarget?<button key={key} type="button" className="source-note-link method-cross-reference" title={section?'Voir la note '+section+' de la révision '+lesson:'Ouvrir la leçon '+lesson} onClick={e=>{e.preventDefault();e.stopPropagation();window.dispatchEvent(new CustomEvent('polyglotte:source-lesson',{detail:{id:target.id,section}}));}}>{label}</button>:<span key={key} title={section?'Note de la révision '+lesson:'Leçon '+lesson}>{label}</span>;
}
function NewSourceRowHeading({item,index}){
 if(!item.newSourceMethod)return null;
 const n=item.rowNumbers?.[index]??index+1;
 const breaks=(Array.isArray(item.sourceSceneBreaks)?item.sourceSceneBreaks:[]).filter(r=>r.beforeRow===n);
 const sections=(Array.isArray(item.sourceSections)?item.sourceSections:[]).filter(r=>(r.startRow??r.beforeRow)===n);
 return <>{[...breaks.map(r=>[r.text,r.translation,r.sourceRefs]),...sections.map(r=>[r.title,r.titleFr??r.titleFrench,r.sourceRefs])].map(([title,fr,refs],i)=><div key={i} style={{padding:'4px 6px',fontSize:12,background:'#edf1f0'}}><b>{title}</b>{refs?.length>0&&<SourceRefNumbers item={item} refs={refs}/>} {fr&&<> · {fr}</>}</div>)}</>;
}
function HebrewSourceExercises({item,languageId}){
 const spokenTarget=item.colloquialLayout===true&&!item.textOnly;
 const blocks=item.sourceExerciseBlocks||[];
 const groups=new Map();
 for(const ex of item.exercises||[]){const name=ex.group||ex.instruction||(ex.direction?.endsWith('-fr')?'Traduction':ex.direction?.startsWith('fr-')?'Phrases à compléter':'Exercices du manuel');if(!groups.has(name))groups.set(name,[]);groups.get(name).push(ex)}
 return <div className="exercise-list">{item.sourceExerciseCrops?.length>0&&<SourceExerciseCrops item={item}/>} {item.exerciseNote&&<p className="muted">{item.exerciseNote}</p>}{item.sourceExerciseInstructions&&<p className="muted">{typeof item.sourceExerciseInstructions==='string'?item.sourceExerciseInstructions:Object.values(item.sourceExerciseInstructions).join(' · ')}</p>}{blocks.map((block,i)=><section key={'block'+i} className="paper"><h4>{frenchLabel(block.title||'Choix du manuel')}</h4>{[block.leftChoices,block.rightChoices].filter(v=>Array.isArray(v)&&v.length).map((choices,j)=><ul key={j} dir="rtl" lang="he">{choices.map((v,k)=><li key={k}>{v}</li>)}</ul>)}</section>)}{[...groups].map(([name,examples],i)=><section key={i}><h4>{frenchLabel(name)}</h4>{examples.map((ex,j)=><article className="exercise-card" key={j}><div className="exercise-heading">EXERCICE {ex.number??j+1}</div><p dir="auto" style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(ex.prompt)}{spokenTarget&&ex.direction&&ex.direction!=='fr-fr'&&!ex.direction.startsWith('fr-')&&!ex.textOnly&&<> <a href={googleTranslateUrl(languageId,ex.prompt)} target="_blank" rel="noreferrer" aria-label="Ouvrir dans Google Traduction">▶</a></>}</p>{ex.translation&&ex.translation!==ex.prompt&&<p className="french-line">{renderFrenchItalics(ex.translation)}</p>}{Array.isArray(ex.options)&&ex.options.length>0&&<div aria-label="Choix du manuel" dir="auto" className="muted">{ex.options.map((v,k)=><span key={k}>{k>0?' · ':''}{typeof v==='string'?v:JSON.stringify(v)}</span>)}</div>}<textarea aria-label={'Ma réponse '+(j+1)} placeholder="Ma réponse" rows={2} style={{width:'100%',boxSizing:'border-box',fontSize:14}}/><details><summary>Afficher la correction</summary><p dir="auto" style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(ex.solution??ex.answer??'Correction non fournie dans le manuel.')}{spokenTarget&&ex.direction&&!ex.direction.endsWith('-fr')&&!ex.textOnly&&(ex.solution??ex.answer)&&<> <a href={googleTranslateUrl(languageId,ex.solution??ex.answer)} target="_blank" rel="noreferrer" aria-label="Ouvrir dans Google Traduction">▶</a></>}</p>{(ex.solutionLatin||ex.answerLatin||ex.sourcePronunciation||ex.pronunciation)&&<p className="transliteration" dir="ltr">{renderFrenchItalics(ex.solutionLatin||ex.answerLatin||ex.sourcePronunciation||ex.pronunciation)}</p>}{(ex.solutionFrench||ex.answerFrench)&&<p className="french-line">{renderFrenchItalics(ex.solutionFrench||ex.answerFrench)}</p>}{ex.sourceSolutionKind&&<p className="muted">{ex.sourceSolutionKind}</p>}{ex.sourceAuditNotes&&<p className="muted">{Array.isArray(ex.sourceAuditNotes)?ex.sourceAuditNotes.join(' · '):ex.sourceAuditNotes}</p>}</details></article>)}</section>)}{!groups.size&&<p className="muted">Aucun exercice distinct dans cette leçon du manuel.</p>}</div>
}
function SourceSecondWave({item,languageId}){
 if(!item.newSourceMethod||!Number.isInteger(item.sourceSecondWaveLesson))return null;
 const n=item.sourceSecondWaveLesson;
 return <p className="muted second-wave" style={{margin:'1px 0 4px',fontSize:11}}>Deuxième vague (phase active) : {sourceMethodLink(languageId,item,n,null,'reprendre la leçon '+n,'active-'+n)}</p>;
}
function SourceMatchingChoices({item,languageId}){
 const matching=item.sourceExerciseMatching;
 if(!matching||!Array.isArray(matching.options)||!matching.options.length)return null;
 const labels='αβγδεζηθικλμνξοπρστυφχψω';
 return <section className="source-matching-choices" aria-label="Choix imprimés du manuel"><h4>{matching.title||'Choix du manuel'}</h4><div className="grammar-list">{matching.options.map((choice,i)=><p key={i} style={{margin:'2px 0',whiteSpace:'pre-line'}} lang={googleLanguageCodes[languageId]}><b>{labels[i]||i+1}.</b> {renderFrenchItalics(choice)}</p>)}</div></section>;
}
function NewSourceVerbTable({item,languageId}){
 const rows=item.sourceVerbTable;
 if(!item.newSourceMethod||!Array.isArray(rows)||!rows.length)return null;
 const fields=[['present','Présent'],['imperfect','Imparfait'],['aorist','Aoriste'],['future','Futur'],['futureContinuous','Futur continu'],['futureMomentary','Futur momentané'],['subjunctive','Subjonctif'],['french','Français']].filter(([key])=>rows.some(r=>Object.hasOwn(r,key)));
 return <section className="source-verb-table" aria-label="Verbes de la leçon"><h4>Verbes de la leçon</h4><div className="supplementary-table-wrap" style={{overflowX:'auto'}}><table className="supplementary-table"><thead><tr>{fields.map(([key,label])=><th key={key} scope="col">{label}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{fields.map(([key])=><td key={key} lang={key==='french'?'fr':googleLanguageCodes[languageId]} style={{whiteSpace:'pre-line',fontSize:key==='french'?12:13}}>{renderFrenchItalics(r[key])}</td>)}</tr>)}</tbody></table></div></section>;
}
function NewSourceExtras({item,languageId}){
 if(!item.newSourceMethod)return null;
 const fragments=item.sourcePronunciationFragments;
 const pairs=fragments?Object.entries(fragments).filter(([,v])=>typeof v==='string'&&v.trim()).map(([k,v])=>[Array.isArray(fragments)?Number(k)+1:k,v]):[];
 return <><NewSourceVerbTable item={item} languageId={languageId}/>{pairs.length>0&&<details className="lesson-source-details"><summary>Prononciation figurée des mots du manuel</summary>{pairs.map(([n,v])=><p key={n}><b>{n}.</b> {v}</p>)}</details>}{item.sourceStructures?.length>0&&<div className="grammar-list"><h4>Structures du manuel</h4>{item.sourceStructures.map((table,i)=><div key={i} className="supplementary-table-wrap" style={{overflowX:'auto'}}><table className="supplementary-table"><tbody>{Array.from({length:Math.max(...table.map(col=>col.length))},(_,j)=><tr key={j}>{table.map((col,k)=><td key={k} lang={googleLanguageCodes[languageId]}>{col[j]||''}</td>)}</tr>)}</tbody></table></div>)}</div>}{Array.isArray(item.sourceReadings)&&item.sourceReadings.length>0&&<section className="method-study-section"><h4>Lectures complémentaires du manuel</h4>{item.sourceReadings.map((reading,i)=><details className="lesson-source-details" key={i}><summary>{reading.title||'Lecture complémentaire'}</summary><div style={{display:'grid',gridTemplateColumns:'minmax(0,1fr) minmax(0,1fr)',gap:8}}><div><p lang={googleLanguageCodes[languageId]} dir="auto" style={{fontSize:13,whiteSpace:'pre-wrap',overflowWrap:'anywhere',color:'#253d50'}}>{reading.original??reading.text}</p>{reading.transliteration&&<p className="transliteration" style={{whiteSpace:'pre-wrap',fontSize:12}}>{renderFrenchItalics(reading.transliteration)}</p>}</div><p className="french-line" style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(reading.french??reading.translation)}</p></div>{reading.pages&&<small>Source : pp. {reading.pages}</small>}</details>)}</section>}{item.sourceFootnotes?.length>0&&<section className="paper"><h4>Autres remarques</h4>{item.sourceFootnotes.map((n,i)=><p key={i}><b>{n.anchor}</b> {n.text}</p>)}</section>}</>;
}
function NewSourceExtraDialogue({item,languageId}){
 if(!item.newSourceMethod||!item.sourceExtraDialogue?.length)return null;
 const bare={...item,sourceRefs:[],sourceInlineRefs:[],sourceReviewRefs:[],sourceLessonRefs:[]};
 return <section className="extra-source-dialogue"><h4>{item.sourceExtraDialogueTitle||'Dialogue complémentaire du manuel'}</h4>{item.sourceExtraDialoguePronunciationSource&&<small>{item.sourceExtraDialoguePronunciationSource}</small>}<div className="dialogue-list">{item.sourceExtraDialogue.map((row,i)=><article className="dialogue-line dialogue-line-bilingual" key={i}><div className="line-meta"><span className="line-number">{String(i+1).padStart(2,'0')}</span></div><div className="language-column"><SourcePhrase item={bare} row={['',...row]} index={i} languageId={languageId}/>{row[1]&&<p className="transliteration">{renderFrenchItalics(row[1])}</p>}</div><p className="french-line">{renderFrenchItalics(row[2])}</p></article>)}</div></section>;
}
const sourceRowNumber = (item,i) => {const n=Array.isArray(item.rowNumbers)&&i<item.rowNumbers.length?item.rowNumbers[i]:i+1;return n===null||n===''?'':String(n).padStart(2,'0');};
const renderPrintedSourceMarkers = (value,item,onJump) => {
 const known=new Set((item?.sourceNotes||[]).flatMap(n=>sourceNoteNumbers(n.number)));
 return String(value??'').split(/(\(\d+\))/g).map((part,i)=>{
  const m=part.match(/^\((\d+)\)$/);
  return m&&known.has(m[1])?<SourceRefNumbers key={i} item={item} refs={[m[1]]} onJump={onJump}/>:<React.Fragment key={i}>{renderOriginalSourceText(part,item)}</React.Fragment>;
 });
};
function sourceImageUrl(crop){
 if(!crop)return null;
 if(/^\/private-source-images\/[a-f0-9]{64}\.(?:png|webp|jpg)$/.test(crop.url||''))return crop.url;
 return ['image/png','image/webp','image/jpeg'].includes(crop.mimeType)&&/^[A-Za-z0-9+/=]+$/.test(crop.data||'')?'data:'+crop.mimeType+';base64,'+crop.data:null;
}
function AncientCrop({crop}){
 const src=sourceImageUrl(crop);if(!src)return null;
 return <figure className="source-note-crop" style={{margin:'5px 0'}}><img loading="lazy" decoding="async" src={src} alt={crop.alt||'Signes du manuel'} style={{maxWidth:'100%',height:'auto',display:'block'}}/><figcaption className="muted" style={{fontSize:11}}>{crop.alt}{crop.printedPage?' · p. '+crop.printedPage:''}</figcaption></figure>;
}
function SourceNoteCrops({item,number}){
 return <>{(item.sourceNoteCrops||[]).filter(c=>String(c.noteNumber)===String(number)).map((c,i)=><AncientCrop key={i} crop={c}/>)}</>;
}
function SourceAncientVocabulary({item}){
 if(!item.hieroglyphic)return null;
 const rows=item.sourceVocabulary||[];
 return rows.length>0?<section style={{marginTop:8}}><h4>Vocabulaire du manuel</h4><table className="supplementary-table" style={{width:'100%',tableLayout:'fixed'}}><thead><tr><th>Translittération</th><th>Français</th></tr></thead><tbody>{rows.map((r,i)=><tr key={i}><td lang="egy" style={{overflowWrap:'anywhere'}}>{r.transliteration}</td><td>{r.meaning}</td></tr>)}</tbody></table></section>:null;
}
function SourceVocabularySections({item,languageId}){
 const sections=item.vocabularySections||[];
 if(!sections.length)return null;
 return <section className="source-vocabulary-sections">{sections.map((s,i)=><section key={i} style={{margin:"6px 0"}}><h4>{frenchLabel(s.title)||'Vocabulaire du manuel'}</h4>{s.text&&<p style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(s.text)}</p>}{s.rows?.length>0&&<div className="supplementary-table-wrap" style={{overflowX:"auto"}}><table className="supplementary-table" style={{width:"100%",tableLayout:"fixed"}}><tbody>{s.rows.map((r,j)=><tr key={j}>{Array.isArray(r)&&r.length===3?<><td><span className="original-line" dir="auto" lang={googleLanguageCodes[languageId]||"und"}>{renderFrenchItalics(r[0])}</span>{r[1]&&<p className="transliteration" dir="ltr" style={{margin:"1px 0"}}>{renderFrenchItalics(r[1])}</p>}</td><td className="french-line" style={{fontSize:12}}>{renderFrenchItalics(r[2])}</td></>:Array.isArray(r)?r.map((v,k)=><td key={k} style={{fontSize:12,whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{renderFrenchItalics(v)}</td>):<td>{String(r)}</td>}</tr>)}</tbody></table></div>}</section>)}</section>;
}
function SourceGrammar({item,languageId,compact=true,onlyNotes=false}){
 const rows=onlyNotes?(item.sourceNotes||[]):sourceGrammarRows(item);
 const pronunciationNotes=Array.isArray(item.sourcePronunciationNotes)?item.sourcePronunciationNotes:item.sourcePronunciationNotes?[item.sourcePronunciationNotes]:[];
 if(!rows.length&&!pronunciationNotes.length)return <><SourceAncientVocabulary item={item}/>{!item.sourceVocabularyTab&&<SourceVocabularySections item={item} languageId={languageId}/>}</>;
 return <div className={'grammar-list '+(compact?'compact-source-grammar':'')} aria-label="Notes grammaticales du dialogue">{compact&&<div className="source-grammar-heading"><h4>Grammaire — Notes du dialogue</h4><button type="button" onClick={()=>document.querySelector('.supplementary-workspace .dialogue-list')?.scrollIntoView({block:'start',behavior:'smooth'})}>↑ Dialogue</button></div>}{rows.map((g,i)=><article className="grammar-point" id={sourceNoteId(item,g.number??(item.newSourceMethod?'unnumbered-'+(i+1):i+1))} tabIndex={-1} key={i}><div className="grammar-index">{item.newSourceMethod&&g.number==null?'':String(g.number??i+1).padStart(2,'0')}</div><div>{g.title&&<h4>{frenchLabel(g.title)}</h4>}{g.example&&<div className="grammar-example" lang={googleLanguageCodes[languageId]||'und'}>{g.example}</div>}<p style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(g.text??g[2])}</p><SourceNoteCrops item={item} number={g.number??i+1}/></div></article>)}{item.sourceNoteCrops?.some(c=>String(c.noteNumber)==="0")&&!rows.some(g=>String(g.number)==="0")&&<section><h4>Document complémentaire du manuel</h4><SourceNoteCrops item={item} number={0}/></section>}<SourceAncientVocabulary item={item}/>{!item.sourceVocabularyTab&&<SourceVocabularySections item={item} languageId={languageId}/>}{pronunciationNotes.length>0&&<section className="paper"><h4>Remarques de prononciation du manuel</h4>{pronunciationNotes.map((n,i)=><p key={i}>{renderFrenchItalics(typeof n==='string'?n:n.text)}</p>)}</section>}</div>
}
function SourceExerciseCrops({item}){
 const crops=(item.sourceExerciseCrops||[]).filter(c=>sourceImageUrl(c));
 return crops.length?<section className="source-exercise-crops"><h4>Signes et modèles du manuel</h4>{crops.map((c,i)=><figure key={i} style={{margin:'6px 0'}}><img loading="lazy" decoding="async" src={sourceImageUrl(c)} alt={c.alt||'Modèle hiéroglyphique du manuel'} style={{maxWidth:'100%',height:'auto',display:'block'}}/><figcaption className="muted" style={{fontSize:11}}>{c.alt}{c.printedPage||c.page?' · p. '+(c.printedPage||c.page):''}</figcaption></figure>)}</section>:null;
}
function SourcePhrase({item,row,index,languageId,onJump}){
 const phrase=row[1],url=googleTranslateUrl(languageId,cleanAudioText(phrase,item)),jump=onJump||((number)=>jumpToSourceNote(item,number));
 if(item.hieroglyphic){
 const crop=item.sourceGlyphCrops?.find(c=>c.row===index);
 const sourceImage=sourceImageUrl(crop);
 return <span className="original-line source-original" lang="egy" dir="ltr" style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{sourceImage?<img loading="lazy" decoding="async" src={sourceImage} alt={crop.alt||('Hiéroglyphes du manuel, ligne '+(index+1))} style={{display:'block',maxWidth:'100%',height:'auto',margin:'2px 0',objectFit:'contain'}}/>:phrase}{item.sourceRefs?.[index]?.length>0&&<SourceRefNumbers item={item} refs={item.sourceRefs[index]} onJump={jump}/>}</span>;
 }
 if(item.textOnly||item.sourceTextOnlyRows?.includes(index))return <span className="original-line source-original" lang={googleLanguageCodes[languageId]||'und'} dir={isArabicScript(languageId)?'rtl':'ltr'}>{item.sourceInlineRefs?.[index]?.length?renderSourceRefs(phrase,item.sourceInlineRefs[index],item,jump):renderPrintedSourceMarkers(phrase,item,jump)}{!item.sourceInlineRefs?.[index]?.length&&item.sourceRefs?.[index]?.length>0&&<SourceRefNumbers item={item} refs={item.sourceRefs[index]} onJump={jump}/>}</span>;
 return <span className="original-line source-original" style={item.newSourceMethod&&String(phrase).includes("\n")?{whiteSpace:"pre-line"}:undefined} lang={googleLanguageCodes[languageId]||'und'} dir={isArabicScript(languageId)?'rtl':'ltr'} onClick={e=>{if(!e.target.closest('button,a')){copyGoogleAudioText(url);window.open(url,'_blank','noopener,noreferrer')}}}>{item.sourceInlineRefs?.[index]?.length?renderSourceRefs(phrase,item.sourceInlineRefs[index],item,jump):renderPrintedSourceMarkers(phrase,item,jump)}{!item.sourceInlineRefs?.[index]?.length&&item.sourceRefs?.[index]?.length>0&&<SourceRefNumbers item={item} refs={item.sourceRefs[index]} onJump={jump}/>}{item.newSourceMethod&&item.sourceReviewRefs?.filter(r=>r.row===(item.rowNumbers?.[index]??index+1)).map((r,i)=><sup key={'r'+i} className="source-reference">{sourceMethodLink(languageId,item,r.reviewLesson??r.revision,r.number??r.section,'N '+(r.number??r.section),'r'+i)}</sup>)}{item.newSourceMethod&&item.sourceLessonRefs?.[index]?.length>0&&<sup className="source-reference">{item.sourceLessonRefs[index].map((n,i)=>sourceMethodLink(languageId,item,n,null,'L'+n,'l'+i))}</sup>}<a className="audio-link" href={url} target="_blank" rel="noreferrer" aria-label="Écouter cette phrase sur Google Traduction" title="Écouter cette phrase sur Google Traduction">▶</a></span>
}
const renderFrenchWithGloss = (translation, gloss) => <>{renderFrenchItalics(translation)}{(Array.isArray(gloss) ? gloss : gloss ? [gloss] : []).map((item,index) => <> <em key={index}>({item})</em></>)}</>;

const languagePhrasebookResources = {
 kurmanji:{label:'Grammaire de référence',url:'https://kurdishacademy.org/?page_id=623'},
 chechen:{label:'Grammaire (UC Berkeley)',url:'https://linguistics.berkeley.edu/~chechen/chgrammar.html'},
 hausa:{label:'UCLA · Sassaukar Hausa (écoute)',url:'https://aflang.humanities.ucla.edu/language-materials/afro-asiatic-languages/chadic-languages/hausa/hausar-baka-online/sassaukar-hausa-cd1/'},
 tigrinya:{label:'50languages · Tigrigna',url:'https://50languages.com/fr/learn/phrasebook/ti'},
 armenian:{label:'50languages · Arménien',url:'https://50languages.com/fr/learn/phrasebook/hy'}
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
// Use inline vector flags rather than misleading national emoji.
const regionalFlags = {
 kurmanji: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 18"><rect width="30" height="6" fill="#ed2024"/><rect y="6" width="30" height="6" fill="white"/><rect y="12" width="30" height="6" fill="#278e43"/><polygon points="15.000,3.300 15.477,5.836 16.680,3.553 16.388,6.117 18.211,4.290 17.177,6.654 19.456,5.446 17.771,7.400 20.306,6.918 18.120,8.288 20.684,8.574 18.191,9.239 20.557,10.268 17.979,10.169 19.936,11.850 17.502,10.995 18.877,13.178 16.803,11.644 17.473,14.136 15.943,12.058 15.850,14.636 15.000,12.200 14.150,14.636 14.057,12.058 12.527,14.136 13.197,11.644 11.123,13.178 12.498,10.995 10.064,11.850 12.021,10.169 9.443,10.268 11.809,9.239 9.316,8.574 11.880,8.288 9.694,6.918 12.229,7.400 10.544,5.446 12.823,6.654 11.789,4.290 13.612,6.117 13.320,3.553 14.523,5.836" fill="#febd11"/></svg>',
 chechen: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 450 300"><path fill="#fff" d="M0 0h450v300H0"/><path fill="#d21" d="M42 204.2h409v96H42"/><path fill="#273" d="M42 0h409v177.2H42"/><path id="a" fill="none" stroke="#fc0" stroke-linecap="round" stroke-width="3.994" d="M21.096 159.392c-3.6.903-5.6 5.418-3 9.331 2.9 4.516 9.6 4.215 13-.501 3.4-4.716 1.7-11.239-2.6-15.252-5.3-4.917-14.2-4.014-18.4 2.91-5.2 8.73-1 18.262 4.8 24.984l10.7 10.536c5.8 6.723 10.1 16.255 4.8 24.985-4.1 6.923-13 7.927-18.2 3.11-4.4-4.114-6.1-10.535-2.7-15.251 3.4-4.716 10.1-5.017 13-.502 2.5 3.913.6 8.428-3 9.332"/><use xlink:href="#a" transform="translate(0 72.548)"/><use xlink:href="#a" transform="translate(0 -72.356)"/><use xlink:href="#a" transform="translate(0 -144.904)"/></svg>',
 scottish_gaelic: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 18"><rect width="30" height="18" fill="#0065bd"/><path d="M0 0L30 18M30 0L0 18" stroke="white" stroke-width="3.4"/></svg>',
 occitan: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 18"><rect width="30" height="18" fill="#c8102e"/><g transform="translate(15 9)" fill="none" stroke="#ffd700" stroke-width="1.15"><path id="ocarm" d="M-1.6-2.2L-2.5-5.8L0-4.9L2.5-5.8L1.6-2.2"/><use href="#ocarm" transform="rotate(90)"/><use href="#ocarm" transform="rotate(180)"/><use href="#ocarm" transform="rotate(270)"/><circle cx="-2.5" cy="-6.5" r=".65" fill="#ffd700"/><circle cx="0" cy="-5.7" r=".65" fill="#ffd700"/><circle cx="2.5" cy="-6.5" r=".65" fill="#ffd700"/><g transform="rotate(90)"><circle cx="-2.5" cy="-6.5" r=".65" fill="#ffd700"/><circle cx="0" cy="-5.7" r=".65" fill="#ffd700"/><circle cx="2.5" cy="-6.5" r=".65" fill="#ffd700"/></g><g transform="rotate(180)"><circle cx="-2.5" cy="-6.5" r=".65" fill="#ffd700"/><circle cx="0" cy="-5.7" r=".65" fill="#ffd700"/><circle cx="2.5" cy="-6.5" r=".65" fill="#ffd700"/></g><g transform="rotate(270)"><circle cx="-2.5" cy="-6.5" r=".65" fill="#ffd700"/><circle cx="0" cy="-5.7" r=".65" fill="#ffd700"/><circle cx="2.5" cy="-6.5" r=".65" fill="#ffd700"/></g><path d="M-1.6-2.2L-2.2-1.6L-2.2 1.6L-1.6 2.2L1.6 2.2L2.2 1.6L2.2-1.6L1.6-2.2" stroke="none"/></g></svg>',

 basque: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 18"><rect width="30" height="18" fill="#d52b1e"/><path d="M0 0L30 18M30 0L0 18" stroke="#009b48" stroke-width="3.3"/><path d="M15 0V18M0 9H30" stroke="#fff" stroke-width="2.8"/></svg>',
 breton: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 18"><rect width="30" height="18" fill="white"/><path d="M0 0H30V2H0ZM0 4H30V6H0ZM0 8H30V10H0ZM0 12H30V14H0ZM0 16H30V18H0Z" fill="#111"/><rect width="12" height="10" fill="white"/><defs><path id="ermine" d="M0 -1.05L.23 -.25L.95 -.55L.57 .22L.22 .1L.72 1.05L0 .65L-.72 1.05L-.22 .1L-.57 .22L-.95 -.55L-.23 -.25Z"/></defs><g fill="#111"><use href="#ermine" x="1.5" y="1.7"/><use href="#ermine" x="4.5" y="1.7"/><use href="#ermine" x="7.5" y="1.7"/><use href="#ermine" x="10.5" y="1.7"/><use href="#ermine" x="3" y="5"/><use href="#ermine" x="6" y="5"/><use href="#ermine" x="9" y="5"/><use href="#ermine" x="1.5" y="8.3"/><use href="#ermine" x="4.5" y="8.3"/><use href="#ermine" x="7.5" y="8.3"/><use href="#ermine" x="10.5" y="8.3"/></g></svg>'
};
function regionalFlagStyle(id) {
 const flag = regionalFlags[id];
 return flag ? {backgroundImage:'url("data:image/svg+xml,'+encodeURIComponent(flag)+'")',backgroundSize:'20px 12px',backgroundRepeat:'no-repeat',backgroundPosition:'5px center',paddingLeft:'30px'} : undefined;
}
const googleLanguageCodes = {nepali:'ne',burmese:'my',icelandic:'is',bambara:'bm',bosnian:'bs',macedonian:'mk',belarusian:'be',azeri:'az',maltese:'mt',tamil:'ta',ukrainian:'uk',scottish_gaelic:'gd',slovenian:'sl',slovak:'sk',serbian:'sr',mongolian:'mn',gujarati:'gu',hungarian:'hu',kabyle:'kab',greek_ancient:'grc',arabic:'ar',occitan:'oc',swedish:'sv',polish:'pl',latin:'la',malagasy:'mg',lingala:'ln',kyrgyz:'ky',kurmanji:'ku',chechen:'ce',quechua:'qu',portuguese_br:'pt-BR',lithuanian:'lt',estonian:'et',latvian:'lv',fon:'fon',thai:'th',khmer:'km',catalan:'ca',croatian:'hr',irish:'ga',breton:'br',finnish:'fi',pular:'ff',uzbek:'uz',korean:'ko',indonesian:'id',norwegian:'no',english:'en',spanish:'es',basque:'eu',danish:'da',vietnamese:'vi',czech:'cs',bulgarian:'bg',
 albanian:'sq', amharic:'am', german:'de', masri:'ar', sudanese:'ar', armenian:'hy',
 chinese:'zh-CN', darija:'ar', georgian:'ka', greek:'el', hebrew:'he',
 italian:'it', japanese:'ja', dutch:'nl', pashto:'ps', portuguese:'pt-PT',
 romanian:'ro', russian:'ru', swahili:'sw', tigrinya:'ti', turkish:'tr', wolof:'wo', xhosa:'xh', shona:'sn', zulu:'zu', hausa:'ha', farsi:'fa'
};
const isArabicScript = (id) => ['darija','masri','sudanese','hebrew','farsi','pashto','arabic'].includes(id);
// A single paragraph reaches Google Translate's mobile listener as one text,
 // rather than separate newline-delimited playback segments.
const audioParagraph = (value) => String(value ?? '').replace(/\*([^*]+)\*/g, '$1').replace(/\s+/gu,' ').trim();
const googleTranslateUrl = (languageId, phrase) =>
 'https://translate.google.com/?sl='+(googleLanguageCodes[languageId] || 'auto')+'&tl=fr&text='+encodeURIComponent(audioParagraph(phrase))+'&op=translate';

// Keep the full text available even if a mobile deep-link opens Translate
// without preserving its query parameter. Copy only on a deliberate link click.
function copyGoogleAudioText(url){
 let phrase;
 try{const parsed=new URL(url,window.location.href);if(parsed.hostname!=='translate.google.com')return;phrase=parsed.searchParams.get('text');}catch{return;}
 copyNativeText(phrase);
}
function copyNativeText(phrase){
 if(!phrase)return;
 const fallback=()=>{const area=document.createElement('textarea');area.value=phrase;area.setAttribute('readonly','');area.style.cssText='position:fixed;left:-10000px;top:0;opacity:0';document.body.append(area);area.select();try{document.execCommand('copy');}catch{}finally{area.remove();}};
 try{if(navigator.clipboard?.writeText){navigator.clipboard.writeText(phrase).catch(fallback);return;}}catch{}
 fallback();
}
function copyAudioFromClick(event){
 const link=event.target.closest?.('a[href]');
 if(link&&link.target==='_blank')copyGoogleAudioText(link.href);
}
function cleanAudioText(value,item){
 const known=new Set((item?.sourceNotes||[]).flatMap(g=>sourceNoteNumbers(g.number)));
 const text=String(value??'').replace(/\((\d+)\)/g,(m,n)=>known.has(n)?'':m).replace(item?.newSourceMethod?/[\[(]N\.?\s*\d+[\])]/gi:/$^/g,'');
 const cleaned=audioParagraph(item?.newSourceMethod?text.replace(/\*/g,''):text);
 return item?.id?.startsWith('no-m1-les-')?cleaned.replace(/`/g,''):cleaned;
}
function dialogueAudioText(content,item){
 if(item?.textOnly)return '';
 let rows=item?item.dialogue:content?.dialogue;
 if(['ko','id','th','km','ca','hr','ga','fi','ff','pular','uz','lt','et','lv','fon'].some(code=>item?.id?.startsWith(code+'-les-')))rows=item.dialogue;
 else if(item?.dialogueSection?.lines?.length)rows=item.dialogueSection.lines;
 else if(item?.dialogues?.length)rows=item.dialogues.flatMap(d=>d.lines||[]);
 else if(item?.readingSection?.lines?.length&&!rows?.length)rows=item.readingSection.lines;
 if(item?.sourceSupplementaryReading&&item.readingGroups?.length)rows=item.readingGroups.flatMap(g=>g.lines||[]);
 // These readings are displayed alongside the Amharic dialogues, not in another tab.
 if(item?.id?.startsWith('am-les-'))rows=[...(item.dialogues||[]).flatMap(d=>d.lines||[]),...(item.readings||[]).flatMap(r=>(r.lines||[]).map(row=>['',...row]))];
 if(item?.audioIntro)rows=[['',item.audioIntro],...(rows||[])];
 if(item?.newSourceMethod&&item.sourceExtraDialogue?.length)rows=[...(rows||[]),...item.sourceExtraDialogue.map(r=>['',...r])];
 return (rows||[]).filter((_,i)=>!item?.sourceTextOnlyRows?.includes(i)).map(row=>cleanAudioText(Array.isArray(row)?row[1]:row.original,item)).filter(Boolean).join(' ');
}

function splitDialogueAudio(text){
 const limits=s=>s.length<=4500&&encodeURIComponent(s).length<=8000;
 const parts=[];let current='';
 const flush=()=>{if(current){parts.push(current);current='';}};
 for(const line of text.match(/[^\n]*\n|[^\n]+$/g)||[]){
  if(limits(current+line)){current+=line;continue;}
  flush();if(limits(line)){current=line;continue;}
  for(const word of line.match(/\S+\s*|\s+/g)||[]){
   if(limits(current+word)){current+=word;continue;}
   flush();if(limits(word)){current=word;continue;}
   for(const char of word){if(!limits(current+char))flush();current+=char;}
  }
 }
 flush();return parts;
}
function FullDialogueAudio({languageId,text}){
 const parts=splitDialogueAudio(text);
 if(!parts.length)return null;
 if(parts.length===1)return <a className="full-dialogue-audio" href={googleTranslateUrl(languageId,parts[0])} target="_blank" rel="noreferrer" aria-label="Écouter tout le dialogue sur Google Traduction" title="Ouvrir tout le dialogue dans Google Traduction, puis appuyer sur le haut-parleur"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg></a>;
 return <details className="full-audio-menu"><summary className="full-dialogue-audio" aria-label="Écouter tout le dialogue sur Google Traduction" title="Écouter le dialogue par parties"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg></summary><div className="full-audio-parts"><p>Ce dialogue est long. Écoute les parties dans l’ordre pour ne rien perdre.</p><button type="button" onClick={()=>copyNativeText(text)}>Copier le dialogue intégral</button>{parts.map((part,index)=><a key={index} href={googleTranslateUrl(languageId,part)} target="_blank" rel="noreferrer">▶ Partie {index+1} / {parts.length}</a>)}</div></details>;
}



function LessonTitleScroll({children}){
 const ref=useRef(null);
 const [edges,setEdges]=useState({left:false,right:false});
 function update(){
  const el=ref.current;if(!el)return;
  const left=el.scrollLeft>1,right=el.scrollWidth-el.clientWidth-el.scrollLeft>1;
  setEdges(old=>old.left===left&&old.right===right?old:{left,right});
 }
 useEffect(()=>{
  const el=ref.current;if(!el)return;
  update();
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(update):null;
  ro?.observe(el);Array.from(el.children).forEach(n=>ro?.observe(n));
  window.addEventListener('resize',update);
  return ()=>{ro?.disconnect();window.removeEventListener('resize',update);};
 },[]);
 function slide(direction){const el=ref.current;el?.scrollBy({left:direction*Math.max(100,el.clientWidth*.75),behavior:'smooth'});}
 return <div className="lesson-title-slider"><div className="lesson-title-scroll" ref={ref} onScroll={update} tabIndex={0} aria-label="Titre de la leçon, défiler horizontalement pour lire la suite">{children}</div>{edges.left&&<button type="button" className="title-swipe-cue title-swipe-start" onClick={()=>slide(-1)} aria-label="Reculer dans le titre" title="Reculer dans le titre">‹</button>}{edges.right&&<button type="button" className="title-swipe-cue title-swipe-end" onClick={()=>slide(1)} aria-label="Lire la suite du titre" title="Faire défiler le titre">›</button>}</div>;
}

function PrivateGuidePages({item}){
 const pages=item.sourceGuidePages||[];
 const [index,setIndex]=useState(0),[zoom,setZoom]=useState(false);
 const current=pages[index];
 if(!current)return null;
 const img=sourceImageUrl(current);
 const move=delta=>setIndex(i=>Math.max(0,Math.min(pages.length-1,i+delta)));
 return <section className="supplementary-workspace private-guide" aria-label={item.sourceAnnex?item.title:"Guide de poche original"} style={{minWidth:0}}>
  <nav className="tabs"><button className="active" type="button">{item.sourceAnnex?item.title:"Guide de poche"}</button></nav>
  <section className="paper" style={{minWidth:0}}>
   <p className="muted" style={{fontSize:12,margin:'2px 0'}}>{item.sourceAnnex?"Tableaux originaux du manuel (1972), accessibles séparément des dialogues. Agrandissez une page pour lire les formes imprimées.":"Pages du document fourni, avec graphie, prononciation et français imprimés. Les renseignements pratiques reflètent l’édition de 2007."}</p>{item.sourceVocabulary?.length>0&&<p className="muted" style={{fontSize:12,margin:'2px 0'}}>{item.sourceVocabulary.length} entrées transcrites consultables dans Dictionnaire, dans les deux sens. Graphies à vérifier sur la page source en cas de doute.</p>}
   <div style={{display:'flex',gap:6,alignItems:'center',flexWrap:'wrap',margin:'4px 0'}}>
    <button type="button" onClick={()=>move(-1)} disabled={index===0} aria-label="Page précédente">‹</button>
    <details style={{position:"relative"}} className="guide-page-picker"><summary aria-label="Choisir la page du guide" style={{cursor:"pointer",fontSize:12}}>Page {current.printedPage} ▾</summary><div style={{position:"absolute",zIndex:5,background:"white",border:"1px solid #aebfbc",borderRadius:5,padding:5,width:160,maxHeight:240,overflowY:"auto",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:3}}>{pages.map((p,i)=><button type="button" aria-label={"Aller à la page "+p.printedPage} aria-pressed={i===index} key={i} onClick={e=>{setIndex(i);e.currentTarget.closest("details").open=false}}>{p.printedPage}</button>)}</div></details>
    <button type="button" onClick={()=>move(1)} disabled={index===pages.length-1} aria-label="Page suivante">›</button>
    <button type="button" aria-pressed={zoom} onClick={()=>setZoom(z=>!z)}>{zoom?'Réduire':'Agrandir'}</button>
   </div>
   <div style={{maxWidth:'100%',overflowX:'auto',overscrollBehaviorX:'contain'}}>{img&&<img src={img} alt={current.alt||('Page '+current.printedPage)} decoding="async" style={{display:'block',width:zoom?'185%':'100%',maxWidth:zoom?'none':720,height:'auto',margin:'0 auto'}}/>}</div>
   <p className="muted" style={{fontSize:11}}>Page {current.printedPage} · {index+1}/{pages.length} dans cette rubrique</p>
  </section>
 </section>;
}
function GeneratedCourseLesson({item,language}){
 const [active,setActive]=useState('dialogue');
 const [answers,setAnswers]=useState({});
 const lang=language.id;
 const groups=['Traduction','Phrases à compléter'];
 const refs=item.references||item.sources||item.sourceReferences||[];
 const audits=Array.isArray(item.sourceAuditNotes)?item.sourceAuditNotes:item.sourceAuditNotes?[item.sourceAuditNotes]:[];
 return <section className="supplementary-workspace generated-course" style={{minWidth:0}}>
  <nav className="tabs" aria-label="Rubriques de la leçon"><button type="button" className={active==='dialogue'?'active':''} aria-pressed={active==='dialogue'} onClick={()=>setActive('dialogue')}>Dialogue</button>{item.sourceVocabularyTab&&<button type="button" className={active==='vocabulary'?'active':''} aria-pressed={active==='vocabulary'} onClick={()=>setActive('vocabulary')}>Vocabulaire</button>}<button type="button" className={active==='exercise'?'active':''} aria-pressed={active==='exercise'} onClick={()=>setActive('exercise')}>Exercices</button>{item.cultureNotes?.length>0&&<button type="button" className={active==='culture'?'active':''} aria-pressed={active==='culture'} onClick={()=>setActive('culture')}>Clin d’œil</button>}</nav>
  {active==='culture'?<CulturePanel language={lang} item={item}/>:<section className="paper">
   {active==='dialogue'&&<><div className="dialogue-list">{item.dialogue.map((line,i)=><article key={i} className="dialogue-line dialogue-line-bilingual"><div className="line-meta"><span className="line-number">{String(i+1).padStart(2,'0')}</span><span className="speaker">{line[0]}</span></div><div className="language-column"><SourcePhrase item={item} row={line} index={i} languageId={lang}/>{line[2]&&<p className="transliteration" dir="ltr">{renderFrenchItalics(line[2])}</p>}</div><p className="french-line">{renderFrenchWithGloss(line[3],line[4])}</p></article>)}</div><SourceGrammar item={item} languageId={lang}/></>}
   {active==='vocabulary'&&<SourceVocabularySections item={item} languageId={lang}/>}
   {active==='exercise'&&<div className="exercise-list">{groups.map(group=><section key={group}><h4>{group}</h4>{item.exercises.filter(x=>x.group===group).map((ex,i)=>{const k=group+'-'+i;return <article className="exercise-card" key={k}><div className="exercise-heading">EXERCICE {i+1}</div><p dir="auto" style={{whiteSpace:'pre-wrap'}}>{ex.prompt}</p>{group==='Phrases à compléter'&&ex.translation&&ex.translation!==ex.prompt&&ex.translation!==ex.solution&&<p className="french-line">{ex.translation}</p>}<textarea className="answer-input" aria-label={'Ma réponse '+(i+1)} value={answers[k]||''} onChange={e=>setAnswers(a=>({...a,[k]:e.target.value}))} rows={2} style={{width:'100%',boxSizing:'border-box',fontSize:12}} placeholder="Votre réponse…"/><details><summary>Afficher la correction</summary><p className="answer-feedback correct" dir="auto">{ex.solution}</p></details></article>})}</section>)}</div>}
   <details className="lesson-source-details"><summary>Création et références</summary><p className="muted">Dialogue et exercices originaux, conçus pour Polyglotte. Niveau {item.level}. Les variantes sont précisées dans les notes.</p>{item.sourceEditorialNote&&<p>{item.sourceEditorialNote}</p>}{audits.map((n,i)=><p key={i}>{n}</p>)}{refs.map((r,i)=>typeof r==='object'&&r.url?<p key={i}><a href={r.url} target="_blank" rel="noreferrer">{r.title||r.url} ↗</a></p>:typeof r==='string'&&/^https?:\/\//.test(r)?<p key={i}><a href={r} target="_blank" rel="noreferrer">{r} ↗</a></p>:<p key={i}>{typeof r==='string'?r:null}</p>)}</details>
  </section>}
 </section>;
}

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
 const [showSupplementary,setShowSupplementary]=useState(false);
 const [showBasics,setShowBasics]=useState(false);
 const [supplementaryId,setSupplementaryId]=useState('faire-connaissance-1');
 const [supplementaryTab,setSupplementaryTab]=useState('dialogue');
 const [supplementaryAnswers,setSupplementaryAnswers]=useState({});
 const [supplementaryRevealed,setSupplementaryRevealed]=useState({});
 const [darijaTranslatorOpen,setDarijaTranslatorOpen]=useState(false);
 const [answers,setAnswers]=useState(['','','','']);
 const [submitted,setSubmitted]=useState(false);
 const [tool,setTool]=useState("course")
 const content=lessonContent[languageId]?.[level]?.[lesson];
 const visibleSupplementaryLessons=[...getSupplementaryLessons(languageId)].sort((a,b)=>(a.methodNumber??1)-(b.methodNumber??1)||(a.sourceLessonNumber??Number.MAX_SAFE_INTEGER)-(b.sourceLessonNumber??Number.MAX_SAFE_INTEGER));
 const basic=basicsData[languageId];
 const currentBook=!showBasics&&showSupplementary?(visibleSupplementaryLessons.find(x=>x.id===supplementaryId)||visibleSupplementaryLessons[0]):null;
 const fullDialogueText=showBasics?dialogueAudioText(null,{dialogue:basic?.dialogue||[],textOnly:basic?.textOnly}):dialogueAudioText(content,currentBook);
 const [reviewNoteRequest,setReviewNoteRequest]=useState(null);
 function jumpFromTitle(number){if(!currentBook)return;setTool('course');if(currentBook.isReview){setReviewNoteRequest({id:currentBook.id,number,stamp:Date.now()});}else jumpToSourceNote(currentBook,number,()=>setSupplementaryTab(currentBook.dialogue?.length?'dialogue':'grammar'));}
 const levelGroups=[['A0'],['A1','A2'],['B1','B2'],['C1','C2']];
 const cefrOrder=['A0','A1','A2','B1','B2','C1','C2'];
 const availableLevels=[...new Set([...language.levels,...visibleSupplementaryLessons.map(item=>item.level)])].sort((a,b)=>cefrOrder.indexOf(a)-cefrOrder.indexOf(b));
 const lessonOptionGroups=levelGroups.map(group=>({label:group.join(' – '),levels:group.filter(l=>availableLevels.includes(l)).map(l=>{
  const existing=Object.keys(lessonContent[languageId]?.[l]||{}).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);
  const created=visibleSupplementaryLessons.filter(item=>item.generatedCourse&&item.level===l);
  return {level:l,options:[...existing.map(n=>({key:'lesson:'+l+':'+n,level:l,lesson:n,supplementary:false,label:l+' – Leçon '+n})),...created.map((item,index)=>({key:'supp:'+item.id,level:l,lesson:item.sourceLessonNumber,supplementary:true,id:item.id,label:l+' – Leçon '+(existing.length+index+1)}))]};
 }).filter(l=>l.options.length)})).filter(group=>group.levels.length);
 if(basic)lessonOptionGroups.unshift({label:'Introduction',levels:[{level:'A0',options:[{key:'basics:'+languageId,id:'basics-'+languageId,level:'A0',lesson:0,supplementary:true,basics:true,label:'Basiques'}]}]});
 const methodGroups=new Map();
 for(const item of visibleSupplementaryLessons.filter(x=>!x.generatedCourse)){const n=item.methodNumber??1;if(!methodGroups.has(n))methodGroups.set(n,[]);methodGroups.get(n).push(item)}
 const numberedMethods=['german','dutch','greek'].includes(languageId)||visibleSupplementaryLessons.some(x=>x.newSourceMethod&&!x.pocketGuide&&!x.hieroglyphic);
 const methodOptions=[];
 for(const [methodNumber,items] of methodGroups){
  const themed=items.some(x=>x.pocketGuide||x.hieroglyphic||x.methodLabel==='Perf.');
  const methodLabel=items.some(x=>x.methodLabel==='Perf.')?'Perf.':items.some(x=>x.pocketGuide)?'Guide de poche':items.some(x=>x.hieroglyphic)?'Hiéroglyphes':languageId==='hebrew'&&items.some(x=>x.sourceVolume)?'Tome '+methodNumber:'Méth. '+methodNumber;
  let seq=0,reviewNumber=0;
  const opts=items.map((item,index)=>{
   const review=item.isReview===true||(item.isReview!==false&&/r[ée]visions?/i.test(item.title));
   const n=item.sourceLessonNumber??index+1;
   const name=(item.pocketGuide||item.sourceAppendix||item.sourceAnnex)?item.title:item.sourceSupplementaryReading?'Lectures complémentaires':review?'Révision '+(++reviewNumber):numberedMethods||themed?'Leçon '+n:'Méthode '+(++seq);
   return {key:'supp:'+item.id,level:(item.level||language.levels[0]||'A0').split(/[-–]/)[0],lesson:n,supplementary:true,id:item.id,label:numberedMethods||themed?methodLabel+' – '+name:name};
  });
  methodOptions.push(...opts);
  lessonOptionGroups.push({label:numberedMethods||themed?methodLabel:'Méthodes',levels:[{level:'method-'+methodNumber,options:opts}]});
 }
 const lessonOptions=lessonOptionGroups.flatMap(group=>group.levels.flatMap(level=>level.options));
 const selectedLessonKey=showBasics?'basics:'+languageId:showSupplementary?'supp:'+supplementaryId:'lesson:'+level+':'+lesson;
 const selectedLessonIndex=Math.max(0,lessonOptions.findIndex(item=>item.key===selectedLessonKey));
 function selectLessonOption(option){
  if(!option)return;setTool("course");
  if(option.basics){setShowBasics(true);setShowSupplementary(false);setLesson(0);setTab('dialogue');return;}
  setShowBasics(false);
  setLevel(option.level);
  if(option.supplementary){setLesson(option.lesson);setSupplementaryId(option.id);const selected=getSupplementaryLessons(languageId).find(x=>x.id===option.id);setSupplementaryTab(selected?.sourceAppendix&&(['icelandic','farsi'].includes(languageId)||selected?.id==='he-ty-les-19')?'grammar':selected?.dialogue?.length?'dialogue':['pt-les-1','conjugaison-passe'].includes(selected?.id)?'exercise':'grammar');setShowSupplementary(true)}
  else{setLesson(option.lesson);setShowSupplementary(false);setTab('dialogue');resetExercises()}
 }
 function moveLesson(direction){selectLessonOption(lessonOptions[selectedLessonIndex+direction])}
 useEffect(()=>{
  const handler=e=>{const target=lessonOptions.find(o=>o.id===e.detail?.id);if(!target)return;selectLessonOption(target);if(e.detail.section!=null)setReviewNoteRequest({id:target.id,number:e.detail.section,stamp:Date.now()});};
  window.addEventListener('polyglotte:source-lesson',handler);return()=>window.removeEventListener('polyglotte:source-lesson',handler);
 },[languageId,lessonOptions]);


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
 function changeLanguage(id){const next=languages.find(x=>x.id===id);setLanguageId(id);setLevel(next.levels[0]);setLesson(1);setTool('course');const methods=getSupplementaryLessons(id);const hasCourse=Object.keys(lessonContent[id]?.[next.levels[0]]||{}).length>0;const startOnMethod=methods.length>0&&(['turkish','amharic','albanian'].includes(id)||!hasCourse);setShowBasics(!!basicsData[id]&&!methods.length&&!hasCourse);setShowSupplementary(startOnMethod);if(startOnMethod)setSupplementaryId(methods[0].id);setSupplementaryTab('dialogue');setTab('dialogue');resetExercises()}
 function changeLevel(nextLevel){setLevel(nextLevel);setLesson(1);setShowSupplementary(false);setTab('dialogue');setSupplementaryTab('dialogue');resetExercises()}
 function updateAnswer(index,value){setAnswers(prev=>prev.map((answer,i)=>i===index?value:answer))}
 const score=content?content.exercises.reduce((total,exercise,index)=>total+(exercise.accepted.some(answer=>normalize(answer)===normalize(answers[index]))?1:0),0):0;
 const verbDictionaryView=<section className="paper verb-dictionary"><div className="section-kicker">DARija · OUTIL DE RÉFÉRENCE</div><h3>Dictionnaire des verbes</h3><p className="muted">Recherchez en français ou en darija (translittération ou alphabet arabe). Les formes du présent, du passé et du futur sont prises en compte.</p><label className="verb-search-label" htmlFor="verb-search">Rechercher en français ou en darija</label><input id="verb-search" className="verb-search-input" type="search" value={verbSearch} onChange={e=>setVerbSearch(e.target.value)} placeholder="Ex. : dormir, kayn3s, n3s…" autoComplete="off"/><div className="verb-search-meta">{verbSearch.trim()?`${matchingVerbs.length} résultat${matchingVerbs.length>1?'s':''} pour « ${verbSearch.trim()} »`:'Saisissez un mot pour afficher les résultats.'}</div>{verbSearch.trim()&&<div className="verb-results">{matchingVerbs.length?matchingVerbs.map((item,index)=><article className="verb-result" key={`${item.verb}-${index}`}><h4>{item.verb}</h4><div className="verb-result-columns"><div><span className="verb-column-label">Traduction / formes / phrase</span><p>{item.answer||'—'}</p></div>{item.extra&&<div><span className="verb-column-label">Complément</span><p>{item.extra}</p></div>}</div></article>):<p className="verb-no-results">Aucun verbe trouvé. Essayez une autre orthographe.</p>}</div>}</section>;
 return <div className="app-shell" data-source-size={languageId==='hebrew'?'18':isArabicScript(languageId)?'17':'13'} onClickCapture={copyAudioFromClick}>
  <header className="topbar compact-topbar">
   <div className="topbar-inner"><a className="brand" href="#" onClick={e=>{e.preventDefault();setTool('course')}}><span className="brand-mark" aria-hidden="true">✦</span><span>POLYGLOTTE<small>UN VOYAGE DANS LES LANGUES</small></span></a>
   <section className="translation-bar" aria-label="Barre de traduction"><form className="translation-form" onSubmit={openTranslation}><input className="translation-input" aria-label="Texte à traduire" value={translateText} onChange={e=>setTranslateText(e.target.value)} placeholder="Google Trad…" title="Google Traduction"/><button className="translation-submit" type="submit" aria-label="Traduire avec Google Traduction" disabled={!translateText.trim()||!isOnline}><span className="translate-long">Traduire</span><span className="translate-short" aria-hidden="true">Trad</span> ↗</button><button className="translation-options-toggle" type="button" onClick={()=>setTranslationOptionsOpen(v=>!v)} aria-expanded={translationOptionsOpen} aria-label="Options de traduction" title="Langues de traduction">⋯</button><span className={'connection-status compact-status '+(isOnline?'online':'offline')} title={isOnline?'En ligne':'Hors connexion'}><i/></span></form>{translationOptionsOpen&&<div className="translation-options"><label>De <select aria-label="Langue source" style={regionalFlagStyle(translateSource)} value={translateSource} onChange={e=>setTranslateSource(e.target.value)}><option value="auto">Détection automatique</option><option value="fr">Français</option>{languages.filter(l=>l.id!=='egyptian_ancient').map(l=><option key={l.id} value={l.id}>{languageFlags[l.id] ? languageFlags[l.id]+' ' : ''}{l.name}</option>)}</select></label><span>→</span><label>Vers <select aria-label="Langue cible" style={regionalFlagStyle(translateTarget)} value={translateTarget} onChange={e=>setTranslateTarget(e.target.value)}><option value="fr">Français</option>{languages.filter(l=>l.id!=='egyptian_ancient').map(l=><option key={l.id} value={l.id}>{languageFlags[l.id] ? languageFlags[l.id]+' ' : ''}{l.name}</option>)}</select></label></div>}{!isOnline&&<p className="translation-offline-note">La traduction en ligne sera disponible dès le retour du réseau. Vos leçons restent accessibles.</p>}</section></div>
  </header>
  <div className="course-navigation"><label className="language-picker"><span className="picker-label">Langue</span><select aria-label="Langues" style={regionalFlagStyle(languageId)} value={languageId} onChange={e=>changeLanguage(e.target.value)}>{languages.map(l=><option key={l.id} value={l.id}>{languageFlags[l.id] ? languageFlags[l.id]+' ' : ''}{l.name}</option>)}</select></label><label className="lesson-picker"><span className="picker-label">Niveau</span><select aria-label="Niveau et leçon" value={selectedLessonKey} onChange={e=>selectLessonOption(lessonOptions.find(option=>option.key===e.target.value))}>{lessonOptionGroups.map(group=><optgroup key={group.label} label={group.label}>{group.levels.map(lvl=>lvl.options.map(option=><option key={option.key} value={option.key}>{option.label}</option>))}</optgroup>)}</select></label></div>
  <div className="workspace compact-workspace">
   <div className="lesson-resource-strip"><div className="lesson-resources" aria-label="Ressources de la langue">{tool!=='course'&&<button type="button" onClick={()=>setTool('course')}>← Leçon</button>}<button type="button" aria-pressed={tool==='words'} onClick={()=>setTool(tool==='words'?'course':'words')}>Dictionnaire</button>{workbookData.quizzes[languageId]?.length>0&&languageId!=='darija'&&<button type="button" aria-pressed={tool==='wb-quiz'} onClick={()=>setTool(tool==='wb-quiz'?'course':'wb-quiz')}>Quiz</button>}{workbookData.verbs[languageId]?.length>0&&languageId!=='darija'&&<button type="button" aria-pressed={tool==='wb-verbs'} onClick={()=>setTool(tool==='wb-verbs'?'course':'wb-verbs')}>Dictionnaire de verbes</button>}{languageId==='darija'&&workbookData.darijaGrammar.length>0&&<button type="button" aria-pressed={tool==='wb-grammar'} onClick={()=>setTool(tool==='wb-grammar'?'course':'wb-grammar')}>Grammaire</button>}{languageId==='greek'&&greekVerbTable.sections?.length>0&&<button type="button" aria-pressed={tool==='greek-verbs'} onClick={()=>setTool(tool==='greek-verbs'?'course':'greek-verbs')}>Verbes</button>}{languageId==='darija'&&<><a href="https://www.marocemoi.com/" target="_blank" rel="noreferrer">Maroc Émoi</a><button type="button" onClick={()=>setDarijaTranslatorOpen(true)}>Tradidarija</button></>}{languageId==='masri'&&<button type="button" aria-pressed={tool==='egyptian-grammar'} onClick={()=>setTool(tool==='egyptian-grammar'?'course':'egyptian-grammar')}>Grammaire égyptienne</button>}{[languageVideoResources[languageId],languagePhrasebookResources[languageId]].filter(Boolean).map(resource=><a key={resource.url} href={resource.url} target="_blank" rel="noreferrer" title={resource.label}>{resource.label} ↗</a>)}</div>{fullDialogueText&&<FullDialogueAudio key={languageId+":"+selectedLessonKey} languageId={languageId} text={fullDialogueText}/>}</div><div className="lesson-strip lesson-title-row"><LessonTitleScroll key={languageId+":"+selectedLessonKey}><h2><b dir={currentBook?.hieroglyphic?'ltr':isArabicScript(languageId)?'rtl':'ltr'} lang={showBasics?'fr':currentBook?.hieroglyphic?'egy':googleLanguageCodes[languageId]||'und'}>{showBasics?'Basiques':currentBook?(currentBook.sourceTitleInlineRefs?.length?renderSourceRefs(currentBook.sourceTitle||currentBook.title,currentBook.sourceTitleInlineRefs,currentBook,jumpFromTitle):(currentBook.sourceTitleLanguage==='en'?frenchLabel(currentBook.title):currentBook.sourceTitle||frenchLabel(currentBook.title))):content?.title||language.name}{currentBook&&!currentBook.sourceTitleInlineRefs?.length&&currentBook.sourceTitleRefs?.length>0&&<SourceRefNumbers item={currentBook} refs={currentBook.sourceTitleRefs} onJump={jumpFromTitle}/>}</b></h2>{!showBasics&&currentBook?(<>{(currentBook.sourceTitleLatin||currentBook.latinTitle)&&!['german','portuguese','italian','english','spanish'].includes(languageId)&&<span className="lesson-title-latin">{renderFrenchItalics(currentBook.sourceTitleLatin||currentBook.latinTitle)}</span>}{currentBook.sourceTitleLanguage!=='en'&&currentBook.sourceTitle&&currentBook.title!==currentBook.sourceTitle&&<span className="lesson-title-fr">{renderFrenchWithGloss(frenchLabel(currentBook.title),currentBook.titleGloss)}</span>}</>):!showBasics&&content?.titleFr&&<span className="lesson-title-fr">{content.titleFr}</span>}{!showBasics&&(currentBook?.subtitle||(!currentBook&&content?.setting))&&<span className="lesson-setting">{frenchLabel(currentBook?.subtitle||content?.setting)}</span>}</LessonTitleScroll></div>
   {tool==='egyptian-grammar'&&languageId==='masri'&&<EgyptianGrammar url={googleTranslateUrl}/>}
   {tool==='greek-verbs'&&languageId==='greek'&&<GreekVerbs table={greekVerbTable} audio={googleTranslateUrl}/>}
   {tool==='wb-quiz'&&<WorkbookQuiz key={languageId+':wb-quiz'} rows={workbookData.quizzes[languageId]} language={language} audio={googleTranslateUrl}/>}
   {tool==='wb-verbs'&&<WorkbookVerbs key={languageId+':wb-verbs'} rows={workbookData.verbs[languageId]} language={language} audio={googleTranslateUrl}/>}
   {tool==='wb-grammar'&&languageId==='darija'&&<WorkbookDarijaGrammar sections={workbookData.darijaGrammar}/>}
   {tool!=='course'&&tool!=='egyptian-grammar'&&tool!=='greek-verbs'&&!tool.startsWith('wb-')&&<Reference key={languageId} tool={tool} language={language} options={lessonOptions} base={lessonContent[languageId]} books={[...visibleSupplementaryLessons,...(basic?[{id:'basics-'+languageId,vocabularySections:basic.sections,dialogue:basic.dialogue,textOnly:basic.textOnly}]:[])]} audio={googleTranslateUrl} go={o=>{selectLessonOption(o);document.querySelector('.course-navigation')?.scrollIntoView({block:'start'})}} special={languageId==='darija'?{'famille':familyVocabulary,'marche-fruits-legumes':marketVocabulary,'voyage-marrakech':travelVocabulary,'hotel-jack-amanda':hotelVocabulary,'maison-a-louer':housingVocabulary,'a-la-poste':postVocabulary,'restaurant-karla-jason':restaurantVocabulary,metiers:jobsVocabulary,urgences:emergencyVocabulary,'journee-suzanne':dayVocabulary,'kati-harcelement':katiVocabulary,'taxi-stand':[...taxiStandVocabulary,...taxiStandExpressions],'epicerie-marchandage':[...groceryVocabulary,...shoppingExpressions],...(darijaSourceMeta.vocabularyPatches||{})}:null}/>}
   <div hidden={tool!=='course'}>
    
   {showBasics&&basic?<main className="content supplementary-content"><Basics key={languageId} data={basic} language={language} nativeCode={googleLanguageCodes[languageId]||'und'} rtl={isArabicScript(languageId)} audio={googleTranslateUrl}/><div className="lesson-navigation"><button type="button" onClick={()=>moveLesson(1)} disabled={selectedLessonIndex>=lessonOptions.length-1}>Suivante →</button></div></main>:showSupplementary ? <main className="content supplementary-content">

    {visibleSupplementaryLessons.length===0 ? <section className="paper"><h3>Collection en préparation</h3><p className="muted">Les dialogues complémentaires de cette langue ne sont pas encore disponibles. Aucun dialogue d’une autre langue ne sera affiché ici.</p></section> : (()=>{const item=visibleSupplementaryLessons.find(x=>x.id===supplementaryId)||visibleSupplementaryLessons[0];const practice=supplementaryExercises[item.id]||[];const questionAnswers=darijaSourceMeta.questionDetails?.[item.id]??supplementaryQuestionAnswers[item.id]??[];const auditedVocabulary=darijaSourceMeta.vocabularyPatches?.[item.id];const printedExercises=darijaSourceMeta.sourceExercisePatches?.[item.id];const compactMethod=(item.newSourceMethod||['german','armenian','greek','dutch','portuguese','romanian','swahili','turkish','russian','bulgarian','japanese','xhosa','shona','zulu'].includes(languageId))&&!item.isReview&&!item.reviewPages&&!/révision|revision/i.test(item.title||'');const referenceAnnex=Boolean(item.sourceAppendix&&(['icelandic','farsi'].includes(languageId)||item.id==='he-ty-les-19'));const inlineGrammar=Boolean(!referenceAnnex&&!item.colloquialLayout&&item.dialogue?.length&&(compactMethod||item.sourceNotes?.length));const isBookMethod=item.newSourceMethod||compactMethod||/^(nl-les-|de-les-|el-les-|pt-les-|hy-les-|tr-les-|ru-les-)/.test(item.id);const hasTranslations=Array.isArray(item.exercises)&&item.exercises.some(ex=>ex.direction?.endsWith('-fr'));const hasCompletions=Array.isArray(item.exercises)&&item.exercises.some(ex=>ex.direction?.startsWith('fr-'));return item.sourceGuidePages?.length?<PrivateGuidePages key={item.id} item={item}/>:item.generatedCourse?<GeneratedCourseLesson key={item.id} item={item} language={language}/>:item.pocketGuide?<Colloquial key={item.id} item={item} language={language} url={googleTranslateUrl}/>:['korean','indonesian','thai','khmer','catalan','croatian','irish','finnish','pular','uzbek','lithuanian','estonian','latvian','fon'].includes(languageId)&&item.newSourceMethod&&!item.assimilSource&&!item.colloquialLayout ? <Colloquial key={item.id} item={item} language={language} url={googleTranslateUrl}/> : (item.id.startsWith('sq-les-')||item.sourceSupplementaryReading) ? <Albanian key={item.id} item={item} url={googleTranslateUrl}/> : item.id.startsWith('am-les-') ? <Amharic key={item.id} item={item} url={googleTranslateUrl}/> : item.id.startsWith('ka-les-') ? <Georgian key={item.id} {...{item,language,Course}} url={googleTranslateUrl}/> : item.isReview ? <Review key={item.id} {...{item,language,languageId}} noteRequest={reviewNoteRequest}/> : item.scans && !item.dialogue?.length && !item.exercises?.length && !item.sourceNotes?.length ? <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du manuel"><button className={supplementaryTab!=='culture'?'active':''} onClick={()=>setSupplementaryTab('dialogue')}>Manuel</button><button className={supplementaryTab==='culture'?'active':''} onClick={()=>setSupplementaryTab('culture')}>Clin d’œil</button></nav>{supplementaryTab==='culture'?<CulturePanel language={languageId} item={item}/>:<BookReader key={item.id} item={item} language={language}/>}</section> : item.id.startsWith('wo-') ? <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du dialogue complémentaire wolof"><button className={supplementaryTab==='dialogue'?'active':''} onClick={()=>setSupplementaryTab('dialogue')}>Dialogue</button><button className={supplementaryTab==='vocabulary'?'active':''} onClick={()=>setSupplementaryTab('vocabulary')}>Vocabulaire</button><button className={supplementaryTab==='exercise'?'active':''} onClick={()=>setSupplementaryTab('exercise')}>Exercices</button><button className={supplementaryTab==='culture'?'active':''} onClick={()=>setSupplementaryTab('culture')}>Clin d’œil</button></nav>{supplementaryTab==='culture'&&<CulturePanel language={languageId} item={item}/>}<section className="paper" hidden={supplementaryTab==='culture'||supplementaryTab==='verb-dictionary'}>{supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><article className="dialogue-line dialogue-line-bilingual" key={i}><div className="line-meta"><span className="line-number">{sourceRowNumber(item,i)}</span>{line[0]&&<span className="speaker">{line[0]}</span>}</div><div className="language-column"><SourcePhrase item={item} row={line} index={i} languageId={languageId}/></div><p className="french-line">{renderFrenchWithGloss(line[2], line[3])}</p></article>)}</div>}{supplementaryTab==='dialogue'&&<SourceGrammar item={item} languageId={languageId}/>}<details className="lesson-source-details" key={item.id+'-source'} open={supplementaryTab==='dialogue'&&!item.dialogue?.length?true:undefined}><summary>Source et remarques du document</summary><div className="section-kicker">WOLOF · {methodOptions.find(option=>option.id===item.id)?.label || 'Méthode'}{item.sourceLessonNumber!=null&&' · Leçon '+item.sourceLessonNumber+' du manuel'}</div><p className="muted">{item.subtitle}</p>{item.scans&&languageId==='turkish'&&supplementaryTab==='dialogue'&&<small>Aide à la prononciation adaptée des indications du manuel.</small>}</details> {supplementaryTab==='vocabulary'&&<div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Wolof</th><th>Français</th><th>Catégorie</th></tr></thead><tbody>{item.vocabulary.map((w,i)=><tr key={i}><td lang="wo">{w[0]}</td><td>{w[1]}</td><td>{w[2]}</td></tr>)}</tbody></table></div>}{supplementaryTab==='dialogue'&&item.determinerTable&&<><h3>Tableau des déterminants par classes nominales</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Classe</th><th>Simple 1</th><th>Simple 2</th><th>Démonstratif 1</th><th>Démonstratif 2</th><th>Démonstratif 1 (éloigné)</th><th>Démonstratif 2 (éloigné)</th><th>Interrogatif</th></tr></thead><tbody>{item.determinerTable.map((w,i)=><tr key={i}>{w.map((cell,j)=><td key={j} lang="wo">{cell}</td>)}</tr>)}</tbody></table></div></>}{supplementaryTab==='dialogue'&&item.placeMannerTable&&<><h3>Substituts de lieu et de manière</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Type</th><th>Formes simples</th><th>Proche</th><th>Intermédiaire</th><th>Éloigné</th><th>Très éloigné</th><th>Interrogatif</th></tr></thead><tbody>{item.placeMannerTable.map((w,i)=><tr key={i}>{w.map((cell,j)=><td key={j} lang="wo">{cell}</td>)}</tr>)}</tbody></table></div></>}{supplementaryTab==='exercise'&&<div className="exercise-list">{item.exerciseGroups.map((group,gi)=><section className="paper" key={gi}><h4>{group.title}</h4><p className="muted exercise-intro">{group.instruction}</p>{group.items.map((ex,i)=>{const key=item.id+'-'+gi+'-'+i;return <article className="exercise-card" key={key}><h4>{ex[0]}</h4><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[key]:!prev[key]}))}>{supplementaryRevealed[key]?'Masquer le modèle':'Afficher le modèle'}</button></div>{supplementaryRevealed[key]&&<div className="answer-feedback correct"><p lang="wo"><b>{ex[1]}</b></p></div>}</article>})}</section>)}</div>}{item.notes?.length>0&&<div className="notes-list">{item.notes.map((note,i)=><p key={i} className="muted">{note}</p>)}</div>}</section></section> : (isBookMethod||hasTranslations||hasCompletions) ? <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du dialogue complémentaire">{((!referenceAnnex&&compactMethod)||!isBookMethod||item.dialogue.length>0)&&<button className={supplementaryTab==='dialogue'?'active':''} onClick={()=>setSupplementaryTab('dialogue')}>{((languageId==='belarusian'&&!item.generatedCourse)||(languageId==='icelandic'&&item.methodNumber===2)||item.sourceTextKind==='examples'||referenceAnnex)?'Exemples':'Dialogue'}</button>}{!inlineGrammar&&(!isBookMethod||item.sourceNotes?.length>0||item.grammar?.length>0||item.sourcePronunciationNotes?.length>0)&&<button className={supplementaryTab==='grammar'?'active':''} onClick={()=>setSupplementaryTab('grammar')}>Grammaire</button>}{item.newSourceMethod&&(!!item.vocabulary?.length||(item.sourceVocabularyTab&&!!item.vocabularySections?.length))&&<button className={supplementaryTab==='vocabulary'?'active':''} onClick={()=>setSupplementaryTab('vocabulary')}>Vocabulaire</button>}{isBookMethod?(((['breton','kyrgyz'].includes(languageId)||(item.assimilSource&&['croatian','serbian'].includes(languageId)))?item.exercises?.length>0:((compactMethod&&!referenceAnnex)||item.exercises?.length>0))&&<button className={supplementaryTab==='exercise'?'active':''} onClick={()=>setSupplementaryTab('exercise')}>Exercices</button>):<>{<button className={supplementaryTab==='vocabulary'?'active':''} onClick={()=>setSupplementaryTab('vocabulary')}>Vocabulaire</button>}{hasTranslations&&<button className={supplementaryTab==='translation'?'active':''} onClick={()=>setSupplementaryTab('translation')}>Traduction</button>}{hasCompletions&&<button className={supplementaryTab==='completion'?'active':''} onClick={()=>setSupplementaryTab('completion')}>Phrases à compléter</button>}</>}{(languageId!=='kyrgyz'||item.cultureNotes?.length>0)&&<button className={supplementaryTab==='culture'?'active':''} onClick={()=>setSupplementaryTab('culture')}>Clin d’œil</button>}</nav>{supplementaryTab==='culture'&&<CulturePanel language={languageId} item={item}/>}<section className="paper" hidden={supplementaryTab==='culture'||supplementaryTab==='verb-dictionary'}>{supplementaryTab==='dialogue'&&<SourceSecondWave item={item} languageId={languageId}/>}{supplementaryTab==='dialogue'&&['he-t2-les-102','he-t2-les-103','el-m2-les-65'].includes(item.id)&&item.sourceAuditNotes&&<p className="muted" role="note">{Array.isArray(item.sourceAuditNotes)?item.sourceAuditNotes.join(' · '):item.sourceAuditNotes}</p>}{supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><React.Fragment key={i}><NewSourceRowHeading item={item} index={i}/><article className="dialogue-line dialogue-line-bilingual"><div className="line-meta"><span className="line-number">{sourceRowNumber(item,i)}</span><span className="speaker">{line[0]}</span></div><div className="language-column"><SourcePhrase item={item} row={line} index={i} languageId={languageId} onJump={number=>jumpToSourceNote(item,number,()=>setSupplementaryTab(inlineGrammar?'dialogue':'grammar'))}/>{languageId!=='portuguese'&&line[2]&&<p className="transliteration">{renderFrenchItalics(line[2])}</p>}</div><p className="french-line" style={item.newSourceMethod&&String(line[3]).includes("\n")?{whiteSpace:"pre-line"}:undefined}>{renderFrenchWithGloss(line[3], line[4])}</p></article></React.Fragment>)}</div>}{supplementaryTab==='dialogue'&&<NewSourceExtraDialogue item={item} languageId={languageId}/>}{((!inlineGrammar&&supplementaryTab==='grammar')||(inlineGrammar&&supplementaryTab==='dialogue'))&&<><SourceGrammar item={item} languageId={languageId} compact={inlineGrammar}/><NewSourceExtras item={item} languageId={languageId}/></>}<details className="lesson-source-details" key={item.id+'-source'} open={supplementaryTab==='dialogue'&&!item.dialogue?.length?true:undefined}><summary>Source et remarques du document</summary><div className="section-kicker">{language.name.toUpperCase()} · {methodOptions.find(option=>option.id===item.id)?.label || 'Méthode'}{item.sourceLessonNumber!=null&&' · Leçon '+item.sourceLessonNumber+' du manuel'}</div><p className="muted">{item.subtitle}</p>{item.introduction&&<p className="muted">{item.introduction}</p>}{item.editorialNote&&<p className="muted" style={{fontSize:11}}>{item.editorialNote}</p>}{item.newSourceMethod&&item.sourceEditorialNote&&<p className="muted" style={{fontSize:11}}>{item.sourceEditorialNote}</p>}{item.newSourceMethod&&(item.sourcePages||item.sourcePrintedPages)&&<p className="muted" style={{fontSize:11}}>Pages du manuel : {Array.isArray(item.sourcePages||item.sourcePrintedPages)?(item.sourcePages||item.sourcePrintedPages).join(', '):item.sourcePages||item.sourcePrintedPages}</p>}{item.partialNotes&&<p className="muted" style={{fontSize:11}}>{item.partialNotes}</p>}{item.newSourceMethod&&(item.sourceSecondWaveLesson??item.secondWaveLesson)!=null&&<p className="muted" style={{fontSize:11}}>Deuxième vague : {sourceMethodLink(languageId,item,item.sourceSecondWaveLesson??item.secondWaveLesson,null,'Leçon '+(item.sourceSecondWaveLesson??item.secondWaveLesson),'second-wave')}</p>}{item.newSourceMethod&&item.sourceAuditNotes&&<p className="muted" style={{fontSize:11}}>{Array.isArray(item.sourceAuditNotes)?item.sourceAuditNotes.join(' · '):String(item.sourceAuditNotes)}</p>}{item.pronunciationStatus&&<p className="muted" style={{fontSize:11}}>{item.pronunciationStatus==='generated-approximate-ipa'?'Prononciation indicative (alphabet phonétique international) ; extraits imprimés conservés dans les remarques.':item.pronunciationStatus}</p>}{item.newSourceMethod&&(item.pronunciationSource||item.sourcePronunciationStatus)&&<p className="muted" style={{fontSize:11}}>{item.pronunciationSource||item.sourcePronunciationStatus}</p>}{typeof item.sourcePronunciation==='string'&&item.sourcePronunciation&&<p className="muted" style={{fontSize:11}}>{item.sourcePronunciation}</p>}{item.partial&&!item.partialNotes&&<p className="muted" style={{fontSize:11}}>Transcription partielle : certaines rubriques restent à vérifier.{item.notesStatus&&' '+item.notesStatus}</p>}{item.sourceUnpairedFrench?.length>0&&<details className="muted"><summary>Traductions lisibles sans texte original (scan incomplet)</summary>{item.sourceUnpairedFrench.map((r,i)=><p key={i}>{r.line}. {renderFrenchItalics(r.text)}</p>)}</details>}{item.missingSourcePages?.length>0&&<p className="muted">Pages absentes du scan : {item.missingSourcePages.join(", ")}.</p>}{item.sourceAnchorReconstructedNumbers?.length>0&&<p className="muted">Renvois reconstitués d’après les expressions du texte (numéros masqués dans le scan) : {item.sourceAnchorReconstructedNumbers.join(', ')}.</p>}{item.missingAnchorNumbers?.length>0&&<p className="muted">Renvois non confirmés : {item.missingAnchorNumbers.join(", ")}. Les notes sont conservées.</p>}</details> {supplementaryTab==='vocabulary'&&item.newSourceMethod&&item.sourceVocabularyTab&&<SourceVocabularySections item={item} languageId={languageId}/>} {supplementaryTab==='vocabulary'&&item.newSourceMethod&&!item.sourceVocabularyTab&&<div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>{language.name}</th><th>Français</th></tr></thead><tbody>{item.vocabulary.map((w,i)=><tr key={i}><td lang={googleLanguageCodes[languageId]}>{Array.isArray(w)?w[0]:w.term}{Array.isArray(w)&&w[2]&&w[1]&&<p className="transliteration">{w[1]}</p>}</td><td>{Array.isArray(w)?w[2]??w[1]:w.meaning}</td></tr>)}</tbody></table></div>}{supplementaryTab==='vocabulary'&&!isBookMethod&&<div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Néerlandais</th><th>Aide à la prononciation</th><th>Français</th><th>Nature</th></tr></thead><tbody>{item.vocabulary.map((w,i)=><tr key={i}><td lang="nl">{w[0]}</td><td>{w[1]}</td><td>{w[2]}</td><td>{w[3]}</td></tr>)}</tbody></table></div>}{supplementaryTab==='exercise'&&isBookMethod&&((languageId==='hebrew'||item.colloquialLayout)&&item.newSourceMethod?<HebrewSourceExercises item={item} languageId={languageId}/>:<div className="exercise-list">{item.newSourceMethod&&item.sourceExerciseInstructions&&<p className="muted">{typeof item.sourceExerciseInstructions==='string'?item.sourceExerciseInstructions:Object.values(item.sourceExerciseInstructions).join(' · ')}</p>}<SourceMatchingChoices item={item} languageId={languageId}/><SourceExerciseCrops item={item}/>{(item.exercises||[]).some(e=>!e.direction||item.newSourceMethod&&(e.direction==='fr-fr'||!e.direction.endsWith('-fr')&&!e.direction.startsWith('fr-')))&&<section><h4>Exercices du manuel</h4>{(item.exercises||[]).filter(e=>!e.direction||item.newSourceMethod&&(e.direction==='fr-fr'||!e.direction.endsWith('-fr')&&!e.direction.startsWith('fr-'))).map((ex,i)=><article className="exercise-card" key={item.id+'-general-'+i}><div className="exercise-heading">EXERCICE {ex.number??i+1}</div>{ex.instruction&&<p className="muted">{frenchLabel(ex.instruction)}</p>}<p style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(ex.prompt)}</p><textarea aria-label={'Ma réponse '+(i+1)} placeholder="Ma réponse" rows={3} style={{width:'100%',boxSizing:'border-box',fontSize:14}}/><details><summary>Afficher la correction</summary><p style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(ex.solution??ex.answer??'Correction non fournie dans le manuel.')}</p></details></article>)}</section>}{(!['xhosa','shona','zulu'].includes(languageId)||hasTranslations)&&<section><h4>Traduction</h4>{(item.exercises||[]).filter(ex=>ex.direction!=='fr-fr'&&ex.direction?.endsWith('-fr')).length===0&&<p className="muted">{item.partial||item.partialNotes?'Exercices de traduction du PDF à transcrire ou à vérifier.':'Aucun exercice de traduction n’est présent dans cette leçon du document source.'}</p>}{(item.exercises||[]).filter(ex=>ex.direction!=='fr-fr'&&ex.direction?.endsWith('-fr')).map((ex,i)=>{const key=item.id+'-book-tr-'+i;return <article className="exercise-card" key={key}><div className="exercise-heading"><span>EXERCICE {i+1}</span><span>{language.name.toUpperCase()} → FRANÇAIS</span></div><p lang={googleLanguageCodes[languageId] || 'und'}>{ex.textOnly||item.textOnly?<b>{ex.prompt}</b>:<a href={googleTranslateUrl(languageId,ex.prompt)} target="_blank" rel="noreferrer" aria-label="Ouvrir dans Google Traduction"><b>{ex.prompt}</b> ▶</a>}</p><input aria-label={"Ma réponse "+(i+1)} placeholder="Ma réponse" autoComplete="off" style={{width:"100%",boxSizing:"border-box",padding:10,fontSize:16}}/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[key]:!prev[key]}))}>{supplementaryRevealed[key]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[key]&&<div className="answer-feedback correct"><p>{renderFrenchItalics(ex.solution)}</p></div>}</article>})}</section>}{(!['xhosa','shona','zulu'].includes(languageId)||hasCompletions)&&<section><h4>{['xhosa','shona','zulu'].includes(languageId)?'Traduction vers la langue et phrases à compléter':'Phrases à compléter'}</h4>{(item.exercises||[]).filter(ex=>ex.direction!=='fr-fr'&&ex.direction?.startsWith('fr-')).length===0&&<p className="muted">Aucune phrase à compléter n’a encore été relevée pour cette leçon.</p>}{(item.exercises||[]).filter(ex=>ex.direction!=='fr-fr'&&ex.direction?.startsWith('fr-')).map((ex,i)=>{const key=item.id+'-book-comp-'+i;return <article className="exercise-card" key={key}><div className="exercise-heading"><span>EXERCICE {i+1}</span><span>{ex.prompt===ex.solution?'TRADUIRE EN':'COMPLÉTER EN'} {language.name.toUpperCase()}</span></div>{ex.prompt!==ex.solution&&<p><b>{ex.prompt}</b></p>}{ex.translation&&<p className="french-line">{renderFrenchItalics(ex.translation)}</p>}<input aria-label={"Ma réponse "+(i+1)} placeholder="Ma réponse" autoComplete="off" style={{width:"100%",boxSizing:"border-box",padding:10,fontSize:16}}/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[key]:!prev[key]}))}>{supplementaryRevealed[key]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[key]&&<div className="answer-feedback correct"><p lang={googleLanguageCodes[languageId] || 'und'}><a href={googleTranslateUrl(languageId,ex.solution)} target="_blank" rel="noreferrer" aria-label="Ouvrir dans Google Traduction"><b>{ex.solution}</b> ▶</a></p></div>}</article>})}</section>}</div>)}{(supplementaryTab==='translation'||supplementaryTab==='completion')&&<><p className="muted exercise-intro">{supplementaryTab==='translation'?'Traduisez les phrases néerlandaises en français.':'Complétez les phrases en néerlandais à partir de la consigne française.'} Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.</p><div className="exercise-list">{item.exercises.filter(ex=>supplementaryTab==='translation'?ex.direction?.endsWith('-fr'):ex.direction?.startsWith('fr-')).map((ex,i)=><article className="exercise-card" key={i}><div className="exercise-heading"><span>EXERCICE {i+1}</span><span>{supplementaryTab==='translation'?language.name.toUpperCase()+' → FRANÇAIS':'FRANÇAIS → '+language.name.toUpperCase()}</span></div><h4>{ex.prompt}</h4><input className="answer-input" value={supplementaryAnswers[item.id+'-'+ex.direction+'-'+i]||''} onChange={e=>setSupplementaryAnswers(prev=>({...prev,[item.id+'-'+ex.direction+'-'+i]:e.target.value}))} placeholder={supplementaryTab==='translation'?'Votre traduction en français…':'Votre réponse dans la langue cible…'}/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[item.id+'-'+ex.direction+'-'+i]:!prev[item.id+'-'+ex.direction+'-'+i]}))}>{supplementaryRevealed[item.id+'-'+ex.direction+'-'+i]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[item.id+'-'+ex.direction+'-'+i]&&<div className="answer-feedback correct"><p lang={supplementaryTab==='translation'?'fr':(googleLanguageCodes[languageId]||'und')}><b>{ex.solution}</b></p></div>}</article>)}</div></>}</section></section> : <section className="supplementary-workspace"><nav className="tabs" aria-label="Rubriques du dialogue complémentaire">{(item.id==='conjugaison-passe'?[['exercise','Exercices']]:[['dialogue','Dialogue'],['vocabulary','Vocabulaire'],...(item.id==='darija-docx-present'?[['grammar','Grammaire']]:[]),['exercise','Exercices']]).map(([id,label])=><button key={id} className={supplementaryTab===id?'active':''} onClick={()=>setSupplementaryTab(id)}>{label}</button>)}{languageId==='darija'&&<button className={supplementaryTab==='verb-dictionary'?'active':''} onClick={()=>setSupplementaryTab('verb-dictionary')}>Dictionnaire de verbes</button>}<button className={supplementaryTab==='culture'?'active':''} onClick={()=>setSupplementaryTab('culture')}>Clin d’œil</button></nav>{supplementaryTab==='culture'&&<CulturePanel language={languageId} item={item}/>}{supplementaryTab==='verb-dictionary'&&verbDictionaryView}<section className="paper" hidden={supplementaryTab==='culture'||supplementaryTab==='verb-dictionary'}>{supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><article className="dialogue-line dialogue-line-bilingual" key={i}><div className="line-meta"><span className="line-number">{sourceRowNumber(item,i)}</span><span className="speaker">{line[0]}</span></div><div className="language-column"><a className="original-line" href={googleTranslateUrl(languageId,line[1])} target="_blank" rel="noreferrer" lang="ar" dir="rtl" title="Ouvrir cette phrase dans Google Traduction" aria-label="Ouvrir la phrase originale dans Google Traduction">{renderFrenchItalics(line[1])}<span className="audio-link" aria-hidden="true">▶</span></a><p className="transliteration" dir="ltr">{renderFrenchItalics(line[2])}</p></div><p className="french-line" style={item.newSourceMethod&&String(line[3]).includes("\n")?{whiteSpace:"pre-line"}:undefined}>{renderFrenchWithGloss(line[3], line[4])}</p></article>)}</div>}<details className="lesson-source-details" key={item.id+'-source'} open={supplementaryTab==='dialogue'&&!item.dialogue?.length?true:undefined}><summary>Source et remarques du document</summary><div className="section-kicker">DARIJA MAROCAIN · {methodOptions.find(option=>option.id===item.id)?.label || 'Méthode'}{item.sourceLessonNumber!=null&&' · Leçon '+item.sourceLessonNumber+' du manuel'}</div>{item.sourceAudit&&<p className="muted">Dialogue ou exercice du document original ; les corrections pédagogiques sont distinguées du texte source.</p>}{item.auditNotes?.length>0&&<details className="muted"><summary>Remarques sur la transcription</summary>{item.auditNotes.map((n,i)=><p key={i}>{n}</p>)}</details>}</details>{supplementaryTab==='vocabulary'&&<>{auditedVocabulary?.length?<><h3>Vocabulaire du document source</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{auditedVocabulary.map((v,i)=><tr key={i}><td>{v[0]}</td><td>{v[1]}</td><td dir="rtl">{v[2]}</td></tr>)}</tbody></table></div></>:item.id==='famille'?<><h3>Vocabulaire complet — la famille</h3><p className="muted">Le tableau thématique complet du document est conservé et traduit en français.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{familyVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='marche-fruits-legumes'?<><h3>Vocabulaire complet — au marché</h3><p className="muted">Tous les aliments et les quantités présents dans le dialogue sont conservés.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{marketVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='metiers'?<><h3>Vocabulaire complet — les métiers</h3><p className="muted">Métiers, actions et lieux de travail extraits du dialogue.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{jobsVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='kati-harcelement'?<><h3>Vocabulaire complet — réagir face au harcèlement</h3><p className="muted">Toutes les expressions de la liste source sont conservées et traduites en français.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{katiVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='taxi-stand'?<><h3>Vocabulaire — à la station de taxis</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{taxiStandVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div><h3>Expressions utiles</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{taxiStandExpressions.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='journee-suzanne'?<><h3>Vocabulaire complet — la journée</h3><p className="muted">Vocabulaire du récit : routine quotidienne, activités et moments de la journée.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{dayVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='urgences'?<><h3>Vocabulaire complet — aux urgences</h3><p className="muted">Vocabulaire médical du dialogue : symptômes, examen, hospitalisation et traitement.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{emergencyVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='restaurant-karla-jason'?<><h3>Vocabulaire complet — au restaurant</h3><p className="muted">Vocabulaire de la réservation, des plats, des boissons et de l’addition.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{restaurantVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='a-la-poste'?<><h3>Vocabulaire complet — à la poste</h3><p className="muted">Le tableau source est conservé : matériel postal, types d’envoi, verbes et expressions pratiques.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{postVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='hotel-jack-amanda'?<><h3>Vocabulaire — à l’hôtel</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{hotelVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='maison-a-louer'?<><h3>Vocabulaire complet — logement et immobilier</h3><p className="muted">Le tableau thématique est conservé, y compris les expressions utiles.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{housingVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='voyage-marrakech'?<><h3>Vocabulaire complet — transports et déplacements</h3><p className="muted">Les 48 entrées du tableau de transports du document source sont conservées et traduites en français.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{travelVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:item.id==='epicerie-marchandage'?<><h3>Vocabulaire complet — à l’épicerie</h3><p className="muted">La liste complète du document est conservée, sans sélection ni réduction.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{groceryVocabulary.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div><h3>Expressions utiles</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{shoppingExpressions.map((w,i)=><tr key={i}><td>{w[0]}</td><td>{w[1]}</td><td dir="rtl">{w[2]}</td></tr>)}</tbody></table></div></>:<><p className="muted">Expressions et phrases utiles extraites du dialogue, avec leur translittération.</p><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Français</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{item.dialogue.map((line,i)=><tr key={i}><td>{line[3]}</td><td>{line[2]}</td><td dir="rtl">{line[1]}</td></tr>)}</tbody></table></div></>}</>}{supplementaryTab==='grammar'&&item.id==='darija-docx-present'&&darijaSourceMeta.sourceGrammarTable&&<><h3>{darijaSourceMeta.sourceGrammarTable.title}</h3>{darijaSourceMeta.sourceGrammarTable.example?.map((t,i)=><p key={i} dir={i===0?'rtl':'ltr'}>{t}</p>)}<table className="supplementary-table"><thead><tr><th>Catégorie</th><th>Translittération</th><th>Darija</th></tr></thead><tbody>{darijaSourceMeta.sourceGrammarTable.entries?.map((v,i)=><tr key={i}><td>{v.category}</td><td>{v.latin}</td><td dir="rtl">{v.darija}</td></tr>)}</tbody></table><p className="muted">{darijaSourceMeta.sourceGrammarTable.notes}</p></>}{supplementaryTab==='exercise'&&<>{printedExercises&&<section><h3>Exercices du document source</h3>{(Array.isArray(printedExercises)?printedExercises:printedExercises.sourcePrompts||[]).map((v,i)=>{const fr=v.sourceFr??v.fr;const derived=practice.find(p=>normalize(String(p.fr||'').replace(/^[A-Z]\.\s*/,''))===normalize(fr));return <article className="exercise-card" key={i}><h4>{fr}</h4><p dir="rtl">{v.sourceDarija??v.darija}</p><p className="transliteration">{v.sourceLatin??v.latin}</p><textarea aria-label={'Ma réponse '+(i+1)} placeholder="Ma réponse" rows={2}/>{derived&&<details><summary>Afficher une réponse pédagogique proposée</summary><p dir="rtl">{derived.darija}</p><p>{derived.latin}</p><p>{fr}</p></details>}</article>})}{printedExercises.sourceCorrections&&<details><summary>Corrigé imprimé dans le document</summary>{(Array.isArray(printedExercises.sourceCorrections)?printedExercises.sourceCorrections:[printedExercises.sourceCorrections]).map((v,i)=><p key={i} dir="auto" style={{whiteSpace:'pre-wrap'}}>{typeof v==='string'?v:JSON.stringify(v)}</p>)}</details>}{printedExercises.notes&&<p className="muted">{printedExercises.notes}</p>}<h3>Entraînement complémentaire et réponses proposées</h3></section>}{!printedExercises&&!practice.length&&!questionAnswers.length&&<p className="muted">Le document original ne fournit pas d’exercice corrigé associé à ce passage.</p>}{practice.length>0&&<><p className="muted exercise-intro">{item.id==='conjugaison-passe'?'Conjuguez les verbes entre parenthèses au passé et traduisez les phrases en darija marocain. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':item.id==='journee-suzanne'?'Conjuguez les verbes entre parenthèses au présent habituel et traduisez les dix phrases en darija marocain. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':item.id==='conjugaison-recit'?'Conjuguez les verbes entre parenthèses au futur, comme demandé dans le document source. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':item.id==='prepositions-pronoms'?'Remplacez les groupes soulignés par les pronoms correspondants, en conservant les prépositions nécessaires. Les corrections restent masquées jusqu’à ce que vous demandiez à les afficher.':'Traduisez chaque phrase en darija marocain. Écrivez votre réponse en alphabet latin ; la correction en darija et sa translittération restent masquées jusqu’à ce que vous demandiez à les afficher.'}</p><div className="exercise-list">{practice.map((line,i)=><article className="exercise-card" key={i}><div className="exercise-heading"><span>{item.id==='prepositions-pronoms'?`REMPLACEMENT ${i+1}`:`TRADUCTION ${i+1}`}</span><span>{item.id==='prepositions-pronoms'?'NOMS → PRONOMS':'FRANÇAIS → DARIJA'}</span></div><h4>{line.fr}</h4>{line.note&&<p className="muted exercise-note">{line.note}</p>}<input className="answer-input" value={supplementaryAnswers[item.id+'-'+i]||''} onChange={e=>setSupplementaryAnswers(prev=>({...prev,[item.id+'-'+i]:e.target.value}))} placeholder="Votre réponse en translittération…"/><div className="exercise-submit"><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,[item.id+'-'+i]:!prev[item.id+'-'+i]}))}>{supplementaryRevealed[item.id+'-'+i]?'Masquer la correction':'Afficher la correction'}</button></div>{supplementaryRevealed[item.id+'-'+i]&&<div className="answer-feedback correct"><p dir="rtl"><b>{line.darija}</b></p><p>{line.latin}</p></div>}</article>)}</div></>}{item.id!=='conjugaison-passe'&&questionAnswers.length>0&&<><h3>Questions de compréhension</h3><p className="muted">Les réponses proposées sont déduites du dialogue lorsque le document ne donne pas de corrigé.</p><div className="comprehension-list">{questionAnswers.map((q,i)=><article className="exercise-card comprehension-card" key={i}><h4>{q.fr}</h4><p className="original-line" dir="rtl">{q.darija}</p><p className="transliteration">{q.latin}</p><button type="button" onClick={()=>setSupplementaryRevealed(prev=>({...prev,['q-'+item.id+'-'+i]:!prev['q-'+item.id+'-'+i]}))}>{supplementaryRevealed['q-'+item.id+'-'+i]?'Masquer la réponse':'Afficher la réponse'}</button>{supplementaryRevealed['q-'+item.id+'-'+i]&&<div className="answer-feedback correct"><p dir="rtl"><b>{q.answerDarija}</b></p><p>{q.answerLatin}</p><p>{q.answerFr}</p></div>}</article>)}</div></>}</> }</section></section>})()}
     <div className="lesson-navigation"><button type="button" onClick={()=>moveLesson(-1)} disabled={selectedLessonIndex===0}>← Précédente</button><button type="button" onClick={()=>moveLesson(1)} disabled={selectedLessonIndex>=lessonOptions.length-1}>Suivante →</button></div>
    </main> : <main className="content">
    <nav className="tabs" aria-label="Rubriques de la leçon">{[['dialogue','Dialogue'],['grammar','Grammaire'],['vocabulary','Vocabulaire'],['exercise','Exercices'],...(languageId==='darija'?[['verb-dictionary','Dictionnaire de verbes']]:[]),['culture','Clin d’œil']].map(([id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)} aria-current={tab===id?'page':undefined}>{label}</button>)}</nav>
    {tab==='verb-dictionary'&&languageId==='darija'&&verbDictionaryView}{tab==='culture'&&<CulturePanel language={language} options={lessonOptions} go={selectLessonOption}/>}
    {tab==='dialogue'&&<section className="paper dialogue-paper" aria-label="Dialogue">{!content&&<h3>Le dialogue du jour</h3>}{content?<div className="dialogue-list">{content.dialogue.map((line,index)=><article className="dialogue-line dialogue-line-bilingual" key={index}><div className="line-meta"><span className="line-number">{String(index+1).padStart(2,'0')}</span><span className="speaker">{line.speaker}</span></div><div className="language-column"><a className="original-line" href={googleTranslateUrl(languageId,line.original)} target="_blank" rel="noreferrer" lang={googleLanguageCodes[languageId] || 'und'} dir={isArabicScript(languageId)?'rtl':'ltr'} title="Écouter cette phrase sur Google Traduction" aria-label="Écouter la phrase originale sur Google Traduction">{renderFrenchItalics(line.original)}<span className="audio-link" aria-hidden="true">▶</span></a>{!['portuguese','german','italian'].includes(languageId)&&line.latin&&line.latin.trim().toLocaleLowerCase()!==line.original?.trim().toLocaleLowerCase()&&<p className="transliteration" dir="ltr">{renderFrenchItalics(line.latin)}</p>}</div><p className="french-line">{renderFrenchWithGloss(line.fr, line.literalGloss || line.gloss)}</p></article>)}</div>:<div className="empty-state"><div className="empty-icon">✈</div><h4>Votre prochaine conversation commence ici.</h4><p>Le dialogue de cette leçon sera intégré après rédaction et vérification : exactement 10 répliques, une traduction naturelle et, lorsque nécessaire, une translittération.</p><span className="status-pill">CONTENU EN PRÉPARATION</span></div>}</section>}
    {tab==='grammar'&&<section className="paper"><div className="section-kicker">02 — LES CLÉS DE LA LANGUE</div><h3>Grammaire essentielle</h3>{content?<div className="grammar-list">{content.grammar.map((point,index)=><article className="grammar-point" key={index}><div className="grammar-index">{String(index+1).padStart(2,'0')}</div><div><h4>{point.title}</h4><div className="grammar-example" dir={isArabicScript(languageId)?'rtl':'ltr'}>{point.example}</div><p>{point.explanation}</p></div></article>)}</div>:<div className="empty-state compact"><div className="empty-icon">✎</div><h4>Cinq points de grammaire par leçon</h4><p>Les explications seront directement liées au dialogue et adaptées à la progression du niveau {level}.</p></div>}</section>}
    {tab==='vocabulary'&&<section className="paper"><div className="section-kicker">03 — LE MOT JUSTE</div><h3>Vocabulaire du voyage</h3>{content?<div className="vocabulary-list">{content.vocabulary.map((word,index)=><article className="vocabulary-item" key={index}><div className="vocab-main"><span className="vocab-index">{String(index+1).padStart(2,'0')}</span><span className="vocab-term" dir={isArabicScript(languageId)?'rtl':'ltr'}>{word.term}</span>{word.latin&&!['german','portuguese','italian'].includes(languageId)&&word.latin.trim().toLocaleLowerCase()!==word.term?.trim().toLocaleLowerCase()&&<span className="vocab-latin">{word.latin}</span>}</div><div className="vocab-meaning"><strong>{word.meaning}</strong><span>{word.kind}</span>{word.forms&&<small>{word.forms}</small>}</div></article>)}</div>:<div className="empty-state compact"><div className="empty-icon">◇</div><h4>10 mots et expressions à retenir</h4><p>Les noms préciseront leur genre ; les verbes présenteront leurs formes au présent, au passé et au futur à la troisième personne du singulier.</p></div>}</section>}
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
 (block.startsWith('#')?<h4 key={i}>{frenchLabel(block.slice(1))}</h4>:<p key={i}>{renderFrenchItalics(block)}</p>):
 <div key={i} style={{overflowX:'auto',maxWidth:'100%',marginBlock:16}} tabIndex={0}>
 <table style={{borderCollapse:'collapse',width:'100%',textAlign:'left'}}><tbody>
 {block.map((row,r)=><tr key={r}>{row.map((cell,c)=>{
 const Cell=r?'td':'th'
 return <Cell key={c} style={{padding:8,verticalAlign:'top',border:'1px solid #bdc9cd',background:cell.startsWith('!')||!r?'#edf3f4':'white',color:'#203441',minWidth:90}}>
 {cell.replace(/^!/,'').split('~').map((part,k)=><div key={k} style={{fontStyle:k?'italic':'normal'}}>{renderFrenchItalics(r?part:frenchLabel(part))}</div>)}</Cell>
 })}</tr>)}
 </tbody></table></div>)
}
function AppendixNote({text}){
 const lines=String(text??'').split('\n'), chunks=[];
 for(const line of lines){
  const cells=line.includes(' | ')?line.split(' | ').map(x=>x.trim()):null;
  const last=chunks.at(-1);
  if(cells&&Array.isArray(last)&&last[0].length===cells.length)last.push(cells);
  else if(cells)chunks.push([cells]);
  else chunks.push(line);
 }
 return <>{chunks.map((chunk,i)=>typeof chunk==='string'?<div key={i} style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(chunk)}</div>:chunk.length>=2?<div key={i} className="source-appendix-table" style={{overflowX:'auto',maxWidth:'100%',marginBlock:8}} tabIndex={0}><table style={{borderCollapse:'collapse',width:'100%',textAlign:'left'}}><tbody>{chunk.map((row,j)=><tr key={j}>{row.map((cell,k)=><td key={k} style={{padding:5,minWidth:65,border:'1px solid #bdc9cd',verticalAlign:'top'}}>{renderFrenchItalics(cell)}</td>)}</tr>)}</tbody></table></div>:<div key={i} style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(chunk[0].join(' | '))}</div>)}</>;
}
function PrintedGrammarTable({table,languageId}){
 return <><div className="source-appendix-table" style={{overflowX:'auto',maxWidth:'100%',marginBlock:8}} tabIndex={0}><table style={{borderCollapse:'collapse',width:'100%',textAlign:'left'}}><thead><tr>{table.headers.map((h,i)=><th key={i} style={{padding:5,minWidth:66,border:'1px solid #bdc9cd',background:'#edf1f0',fontSize:12}}>{h}</th>)}</tr></thead><tbody>{table.rows.map((r,j)=><tr key={j}>{r.map((v,i)=><td key={i} lang={/tamoul/i.test(table.headers[i]||'')?googleLanguageCodes[languageId]:undefined} style={{padding:5,minWidth:65,border:'1px solid #bdc9cd',verticalAlign:'top',fontSize:/tamoul/i.test(table.headers[i]||'')?13:12,whiteSpace:'pre-wrap'}}>{renderFrenchItalics(v)}</td>)}</tr>)}</tbody></table></div>{table.printedPages?.length>0&&<small>Source : p. {table.printedPages.join(', ')}</small>}</>;
}
function Review({item,language,languageId,noteRequest}){
 const [supplementaryTab,setTab]=useState('review')
 const [open,show]=useState(false)
 const inlineNotes=Boolean(item.dialogue?.length&&(item.sourceNotes?.length||item.sourceRefs?.some(r=>r?.length)||item.sourceInlineRefs?.some(r=>r?.length)));
 useEffect(()=>{if(noteRequest?.id===item.id)jumpToSourceNote(item,noteRequest.number,()=>setTab(inlineNotes?'dialogue':'review'));},[noteRequest]);
 const hasBook=item.reviewPages||item.scans?.length||languageId==='portuguese'
 return <section className="supplementary-workspace" style={{minWidth:0}}>
 <nav className="tabs" aria-label="Chapitre de révision">
 <button className={supplementaryTab==='review'?'active':''} onClick={()=>setTab('review')}>{item.sourceAppendix?(item.lexicon?'Lexique':'Grammaire'):'Révision'}</button>
 {!!item.dialogue?.length&&<button className={supplementaryTab==='dialogue'?'active':''} onClick={()=>setTab('dialogue')}>Dialogue</button>}
 <button className={supplementaryTab==='culture'?'active':''} onClick={()=>setTab('culture')}>Clin d’œil</button></nav>
 {supplementaryTab==='culture'&&<CulturePanel language={languageId} item={item}/>}
 <section hidden={supplementaryTab==='culture'} className="paper" style={{minWidth:0,maxWidth:'100%',boxSizing:'border-box'}}>
 {supplementaryTab==='review'?<>
 <SourceSecondWave item={item} languageId={languageId}/>
 {item.partialNotes&&<p className="muted">{item.partialNotes}</p>}
 {item.newSourceMethod&&item.introduction&&<p style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(item.introduction)}</p>}
 <NewSourceVerbTable item={item} languageId={languageId}/>
 {item.newSourceMethod&&item.sourceAuditNotes&&<p className="muted" role="note">{Array.isArray(item.sourceAuditNotes)?item.sourceAuditNotes.join(' · '):item.sourceAuditNotes}</p>}
 {item.course?<Course text={item.course}/>:<>
 {!inlineNotes&&item.sourceNotes?.map((n,i)=><React.Fragment key={i}>{item.id==='ta-assimil-appendix-101'&&item.grammarTables?.some(t=>t.title===n.title)?<div id={sourceNoteId(item,n.number??i+1)} tabIndex={-1} style={{marginBlock:'1em'}}><strong>{n.number??''} {n.title&&frenchLabel(n.title)+' — '}</strong>{item.grammarTables.filter(t=>t.title===n.title).map((table,j)=><PrintedGrammarTable key={j} table={table} languageId={languageId}/>)}</div>:['gd-colloquial-grammar-17','sk-colloquial-appendix-17','sl-colloquial-appendix-14'].includes(item.id)?<div id={sourceNoteId(item,n.number??i+1)} tabIndex={-1} style={{marginBlock:'1em'}}><strong>{n.number??''} {n.title&&frenchLabel(n.title)+' — '}</strong><AppendixNote text={n.text}/></div>:<p id={sourceNoteId(item,n.number??(item.newSourceMethod?'unnumbered-'+(i+1):i+1))} tabIndex={-1} style={{whiteSpace:'pre-wrap'}}><strong>{n.number??''} {item.newSourceMethod&&n.title&&frenchLabel(n.title)+' — '}</strong>{renderFrenchItalics(n.text)}</p>}<SourceNoteCrops item={item} number={n.number??i+1}/></React.Fragment>)}
 {!inlineNotes&&!item.sourceNotes?.length&&item.grammar?.map((g,i)=>{const [title,example,body]=Array.isArray(g)?g:[g.title,g.example,g.text];return <div id={sourceNoteId(item,i+1)} tabIndex={-1} key={i}><h4>{frenchLabel(title)}</h4>{example&&<em style={{whiteSpace:'pre-wrap'}}>{example}</em>}<p style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(body)}</p>{g.rows?.length>0&&<SourceVocabularySections item={{vocabularySections:[g]}} languageId={languageId}/>}</div>})}
 
 {hasBook&&<><p>{item.sourceNotes?.length||item.grammar?.length?'Les pages originales restent consultables en complément.':'Transcription en cours. Le cours original reste disponible provisoirement.'}</p>
 <button aria-expanded={open} onClick={()=>show(!open)}>{open?'Masquer le cours original':'Ouvrir le cours original'}</button>
 {open&&(item.reviewPages?<TurkishReview/>:languageId==='portuguese'?<PortugueseBook item={item} language={language}/>:<BookReader item={item} language={language}/>)}</>}
 </>}
 {item.newSourceMethod&&Array.isArray(item.sourceSupplementaryText)&&item.sourceSupplementaryText.length>0&&<section><h4>Textes du manuel</h4>{item.sourceSupplementaryText.map((r,i)=><details key={i}><summary>{r.title||'Texte complémentaire'}</summary><p dir="auto" style={{whiteSpace:'pre-wrap'}}>{r.text}</p>{r.transliteration&&<p className="transliteration" style={{whiteSpace:'pre-wrap',fontSize:12}}>{renderFrenchItalics(r.transliteration)}</p>}{r.translation&&<p className="french-line" style={{whiteSpace:'pre-wrap'}}>{renderFrenchItalics(r.translation)}</p>}{r.pages&&<small>Source : p. {r.pages}</small>}</details>)}</section>}
 <SourceVocabularySections item={item} languageId={languageId}/><SourceMatchingChoices item={item} languageId={languageId}/><SourceExerciseCrops item={item}/>{item.exercises?.length>0&&(languageId==='hebrew'&&item.newSourceMethod?<HebrewSourceExercises item={item} languageId={languageId}/>:<section><h4>Exercices et corrigés</h4>{item.exercises.map((e,i)=><details key={i}><summary>{renderFrenchItalics(e.prompt)} {renderFrenchItalics(e.translation)}</summary><p>{renderFrenchItalics(e.solution??e.answer??'Correction non fournie dans le document.')}</p></details>)}</section>)}
 </>:<>
 <h3>{item.dialogueTitle||(/dialogue/i.test(item.title)&&item.sourceTitle)||'Dialogue de révision'}</h3>{item.dialogueTitleFrench&&<p className="title-translation">{renderFrenchItalics(item.dialogueTitleFrench)}</p>}
 {item.id==='pt-les-7-revision'&&<p>Pour terminer cette leçon de révision, voici un petit dialogue reprenant le vocabulaire abordé au cours des six leçons que vous avez étudiées cette semaine. Nous vous en proposerons un à la fin de chaque leçon de révision. Lisez-le à voix haute et traduisez-le en français.</p>}
 {supplementaryTab==='dialogue'&&<div className="dialogue-list">{item.dialogue.map((line,i)=><React.Fragment key={i}><NewSourceRowHeading item={item} index={i}/><article className="dialogue-line dialogue-line-bilingual"><div className="line-meta"><span className="line-number">{sourceRowNumber(item,i)}</span><span className="speaker">{line[0]}</span></div><div className="language-column"><SourcePhrase item={item} row={line} index={i} languageId={languageId} onJump={number=>jumpToSourceNote(item,number,()=>setTab(inlineNotes?'dialogue':'review'))}/>{languageId!=='portuguese'&&line[2]&&<p className="transliteration">{renderFrenchItalics(line[2])}</p>}</div><p className="french-line" style={item.newSourceMethod&&String(line[3]).includes("\n")?{whiteSpace:"pre-line"}:undefined}>{renderFrenchWithGloss(line[3], line[4])}</p></article></React.Fragment>)}</div>}{supplementaryTab==='dialogue'&&inlineNotes&&<SourceGrammar item={item} languageId={languageId} onlyNotes={Boolean(item.sourceNotes?.length)}/>}
 </>}
 </section></section>
}








