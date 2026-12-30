import {FavoriteButton} from './StudyCards.jsx';
import { frenchLabel } from './french-labels.js';
import React,{useState,useMemo} from 'react'
import './reference.css'
import {cultureNotes} from './private-methods.js'

const extra={
 "tr-les-1": "genç=jeune;iyi=bon;öğrenci=étudiant, étudiante;kız=fille;güzel=joli, beau;bir=un, une",
 "tr-les-2": "merhaba=bonjour, salut;nasılsın=comment vas-tu;çok=très, beaucoup;teşekkür ederim=merci;sen=tu, toi",
 "tr-les-3": "affedersiniz=pardon, excusez-moi;beyefendi=monsieur;otel=hôtel;hayır=non;yok=il n’y a pas;var=il y a;buralarda=dans les environs",
 "tr-les-4": "ben=je, moi;Türk=turc;Fransız=français;nerelisiniz=d’où êtes-vous",
 "tr-les-5": "sabah=matin;bu=ce, cette;balıkçı=pêcheur;balık=poisson;Boğaz=Bosphore, détroit;rüzgar=vent;sandal=barque;onlar=ils, elles",
 "tr-les-6": "bahçe=jardin;kitap=livre;yalnız=seul;okuyor=il ou elle lit;geliyor=il ou elle vient",
 "tr-les-8": "imam=imam;hırsız=voleur;doktor=médecin",
 "tr-les-9": "vapur=ferry, bateau à vapeur;lokanta=restaurant;nereye=où (destination)",
 "tr-les-13": "kapıcı=concierge;apartman görevlisi=gardien d’immeuble",
 "tr-les-15": "hamam=hammam, bain turc",
 "tr-les-16": "kilim=tapis tissé",
 "tr-les-23": "Arnavut=Albanais;bakkal=épicier;ev=maison;eski=ancien;ahşap=en bois;meyve=fruit;peynir=fromage;tahta=en bois;çatal=fourchette;çarşı=marché, bazar;yiyecek=nourriture",
 "ru-les-4": "блин=crêpe;блины=crêpes;сахар=sucre;пожалуйста=s’il vous plaît;кофе=café;чай=thé;один=un;тоже=aussi;нет=non;спасибо=merci",
 "pt-les-1": "olá=bonjour, salut;obrigado=merci;cansada=fatiguée",
 "pt-les-2": "morar=habiter;pronúncia=accent, prononciation;de onde=d’où;Açores=Açores",
 "pt-les-3": "funcionário=employé;funcionárias=employées;muito prazer=enchanté;bem-vindo=bienvenue;trabalhar=travailler",
 "pt-les-4": "filha=fille;boca=bouche;menina=petite fille",
 "pt-les-5": "língua=langue;escrever=écrire;falar=parler",
 "pt-les-6": "mãe=mère;amigo=ami",
 "pt-les-8": "café=café;bica=expresso à Lisbonne;cimbalino=expresso à Porto;descafeinado=décaféiné",
 "pt-les-9": "ponte=pont;prédio=immeuble;casa=maison;trabalho=travail",
 "pt-les-13": "irmã=sœur;médico=médecin;vinho=vin",
 "pt-les-15": "manjerico=basilic",
 "pt-les-19": "viagem=voyage;avião=avion;aeroporto=aéroport;presente=cadeau",
 "pt-les-20": "elétrico=tramway;relógio=montre, horloge;a pé=à pied",
 "pt-les-24": "parque=parc",
 "pt-les-25": "feira=marché;ladra=voleuse",
 "pt-les-26": "garganta=gorge;febre=fièvre;sobrinho=neveu;avô=grand-père;medicamentos=médicaments",
 "pt-les-29": "sopa=soupe;carne=viande;batatas fritas=frites;prato principal=plat principal",
 "pt-les-31": "consulta=consultation;urgências=urgences;hospital=hôpital;vizinho=voisin",
 "pt-les-32": "primo=cousin;mapa=carte géographique;família=famille",
 "pt-les-33": "igreja=église;museu=musée;amanhã=demain",
 "pt-les-34": "avó=grand-mère;doença=maladie;reformado=retraité",
 "pt-les-36": "história=histoire;gramática=grammaire",
 "pt-les-37": "cunhada=belle-sœur;festa=fête",
 "pt-les-38": "faca=couteau;garfo=fourchette;mesa=table;mão=main",
 "pt-les-39": "torre=tour;turista=touriste",
 "pt-les-40": "netos=petits-enfants;emprego=emploi",
 "pt-les-41": "fotografia=photo;desenho=dessin;exposição=exposition",
 "pt-les-50": "campo=campagne;férias=vacances;vida=vie;cansado=fatigué",
 "hy-les-3": "աղբյուր=source, fontaine;ջուր=eau;մաքուր=propre;սառը=froid",
 "hy-les-29": "սենյակ=chambre;ազատ=libre",
 "hy-les-37": "հաց=pain;միրգ=fruit;ճաշ=repas",
 "hy-les-38": "կոշիկներ=chaussures",
 "hy-les-52": "գազար=carotte;լոլիկ=tomate;վարունգ=concombre;միս=viande",
 "el-les-32": "δρόμος=route, chemin;ήλιος=soleil;γάλα=lait;παιδί=enfant;εισιτήριο=billet;πρωί=matin",
 "el-les-33": "οικογένεια=famille;δείπνο=dîner;βράδυ=soir",
 "el-les-34": "λεωφορείο=bus;στάση=arrêt",
 "el-les-41": "βιβλίο=livre;ημέρα=jour",
 "de-les-10": "Sonntag=dimanche;Geld=argent;Stadt=ville;Geschäfte=magasins;heute=aujourd’hui;morgen=demain"
}
const clean=s=>String(s??'').replace(/[\[\]*]/g,'').trim()
const fold=s=>clean(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05bd\u05bf-\u05c7\u0640\u064b-\u065f\u0670]/g,'').replace(/ı/g,'i').replace(/œ/g,'oe').replace(/ς/g,'σ').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim()
export function buildIndex(options,base,books,special){
 const seen=new Map(),bookById=new Map(books.map(b=>[b.id,b]))
 for(const o of options){
  const x=o.supplementary?bookById.get(o.id):base?.[o.level]?.[o.lesson]
  if(!x)continue
  const wholeTextOnly=Boolean(x.textOnly||x.hieroglyphic)
  function add(t,f,l='',kind='',example=false,noAudio=false){
   const term=clean(t),fr=clean(f),latin=clean(l);kind=String(kind??'')
   if(!term||!fr)return
   const id=JSON.stringify([term,fr,latin,example])
   if(!seen.has(id))seen.set(id,{id,term,fr,latin,kind,example,noAudio:Boolean(wholeTextOnly||noAudio),src:[fold(term),fold(latin),...(kind.startsWith('Note grammaticale')?[fold(fr)]:[])],dest:fold(fr),refs:[]})
   const row=seen.get(id)
   row.noAudio=row.noAudio||wholeTextOnly||noAudio
   if(!row.refs.some(ref=>ref.key===o.key))row.refs.push(o)
   return row
  }
  function vocab(r,kind='Lexique'){
   if(!r)return
   if(Array.isArray(r)){
    if(r.length===2)add(r[0],r[1],'',kind)
    else if(r.length>=3&&x.id?.startsWith('wo-'))add(r[0],r[1],'',r[2]||kind)
    else if(r.length>=3)add(r[0],r[2],r[1],r[3]||kind)
   }else{
    const native=r.term||r.native||r.original||r.word||r.transliteration
    const french=r.meaning??r.fr??r.french??r.translation??r.definition
    const entry=add(native,french,r.latin??(r.native?r.transliteration:'')??r.pronunciation??'',r.kind||kind,false,r.textOnly||r.noAudio)
    if(entry&&x.lexicon===true&&Number.isInteger(r.printedPage)){const attestations=Array.isArray(r.sourceAttestations)?r.sourceAttestations:[];const forms=attestations.length?attestations.filter(v=>Number.isInteger(v.printedPage)).map(v=>({forms:[v.latin,v.sourceGrammar].filter(Boolean).join(' · '),page:v.printedPage,sense:v.fr})): [{forms:r.sourceForms||'',page:r.printedPage,lesson:r.sourceLessonNumber,englishPage:r.sourceEnglishPrintedPage,formsEdition:r.sourceFormsEdition,lessonEdition:r.sourceLessonNumberEdition}];entry.sourceLexicon??=[];for(const form of forms){if(!entry.sourceLexicon.some(v=>v.page===form.page&&v.forms===form.forms&&v.sense===form.sense))entry.sourceLexicon.push(form)}}
   }
  }
  function line(d,kind='Dialogue',noAudio=false,reading=false){
   if(!d)return
   if(Array.isArray(d)){
    if(d.length>=4){add(d[1]||(wholeTextOnly?d[2]:''),d[3],d[1]?d[2]:'',kind,true,noAudio);if(x.sourceAudioLanguage==='jv'&&d[4])add(d[4],d[3],'','Version indonésienne — source',true,true)}
    else if(d.length===2)add(d[0],d[1],'',kind,true,noAudio)
    else if(d.length===3&&reading&&x.id?.startsWith('am-les-'))add(d[0],d[2],d[1],kind,true,noAudio)
    else if(d.length===3)add(d[1],d[2],'',kind,true,noAudio)
   }else add(d.original??d.native??d.term??d.text,d.fr??d.french??d.translation,d.latin??d.transliteration??d.pronunciation,kind,true,noAudio||d.textOnly)
  }
  function collect(section,kind='Lecture',reading=false){
   if(!section)return
   for(const r of section.vocabulary||[])vocab(r)
   for(const [i,d] of (section.lines||section.dialogue||[]).entries())line(d,kind,section.audio===false||section.textOnly||section.sourceTextOnlyRows?.includes(i),reading)
   // Source tables with explicit bilingual headers are paired, not arbitrary notes.
   const headers=section.headers||[]
   if(section.rows&&(/^(Vocabulaire|Lexique|Lecture|Expressions)/i.test(section.title||'')||headers.some(h=>/fran[cç]ais|french/i.test(h)))){
    const frIndex=headers.findIndex(h=>/fran[cç]ais|french/i.test(h))
    const localIndex=headers.findIndex(h=>/^(fran[cç]ais|french|prononciation|translittération)$/i.test(h)===false)
    for(const row of section.rows)if(Array.isArray(row)){
     if(frIndex>=0&&localIndex>=0&&localIndex!==frIndex){const pronIndex=headers.findIndex(h=>/prononciation|translittération/i.test(h));add(row[localIndex],row[frIndex],pronIndex>=0?row[pronIndex]:'','Lexique',false,section.audio===false)}
     else vocab(row)
    }
   }
   for(const extra of section.extra||[])collect(extra,kind,reading)
  }
  // All available lexicons, including the introductory Basics and pocket guides.
  for(const section of x.vocabularySections||[])for(const r of section.rows||[])vocab(r)
  for(const w of x.vocabulary||[])vocab(w)
  for(const w of x.sourceVocabulary||[])vocab(w,x.hieroglyphic?'Hiéroglyphes — lexique':'Lexique du manuel')
  for(const section of [...(x.situations||[]),...(x.dialogues||[]),x.dialogueSection])collect(section,'Dialogue')
  for(const section of [...(x.readings||[]),x.readingSection,...(x.readingGroups||[]),...(x.chapterTabs||[])])collect(section,'Lecture',true)
  for(const section of x.exerciseGroups||[])collect(section,'Exercice')
  for(const r of x.sourceReadings||[])add(r.original??r.text,r.french??r.translation,r.transliteration,'Lecture',true,r.textOnly)
  for(const r of x.sourceExtraDialogue||[])if(Array.isArray(r)&&r.length>=3)add(r[0],r[2],r[1],'Dialogue complémentaire',true)
  if(o.supplementary){
   for(const [f,l,t] of special?.[o.id]||[])add(t,f,l)
   for(const pair of extra[o.id]?.split(';')||[])add(...pair.split('='))
  }
  for(const [index,d] of (x.dialogue||[]).entries())line(d,x.hieroglyphic?'Hiéroglyphes — contexte':'Dialogue',wholeTextOnly||x.sourceTextOnlyRows?.includes(index))
  for(const e of x.exercises||[]){
   if(e.sourceUnanswered||!e.solution)continue
   const noAudio=wholeTextOnly||e.textOnly||x.sourceAudioLanguage==='jv'
   const translation=/traduction|traduire/i.test(e.group||e.instruction||'')
   if(e.direction?.endsWith('-fr')&&!/écriture|dictée|prononciation/i.test(e.group||''))add(e.prompt,e.solution,e.pronunciation??e.transliteration,'Exercice — traduction',true,noAudio)
   else if(e.direction?.startsWith('fr-')&&translation)add(e.solution,e.prompt,e.pronunciation??e.transliteration,'Exercice — traduction',true,noAudio)
   else if(!e.direction&&x.generatedCourse&&translation)add(e.solution,e.prompt,'','Exercice — traduction',true,noAudio)
   else if(e.translation&&e.prompt)add(e.prompt,e.translation,e.pronunciation??e.transliteration,'Exercice — contexte (texte à trous)',true,true)
  }
  // Grammar examples are a context lookup, not falsely advertised as word-for-word dictionary definitions.
  for(const g of x.sourceNotes||[]){
   if(g.text)add(g.example||g.title||'Note grammaticale',g.text,'','Note grammaticale — contexte',true,true)
   for(const v of g.vocabulary||[])vocab(v)
  }
 }
 return [...seen.values()]
}
export function lookup(index,q,mode){
 const query=fold(q)
 const rank=s=>!query?0:s===query?0:(' '+s+' ').includes(' '+query+' ')?1:s.startsWith(query)?2:s.includes(query)?3:9
 return index.map(row=>{
  const a=mode==='fr'?9:Math.min(...row.src.map(rank)),b=mode==='local'?9:rank(row.dest)
  return {row,score:Math.min(a,b),reverse:b<a}
 }).filter(r=>r.score<9).sort((a,b)=>a.score-b.score||Number(a.row.example)-Number(b.row.example)||Number(a.row.kind.startsWith('Note grammaticale'))-Number(b.row.kind.startsWith('Note grammaticale'))||a.row.term.localeCompare(b.row.term))
}
function cultureFor(language,lesson){return cultureNotes[language]?.[String(lesson)]||[]}
function Note({data,lesson}){
 return <article className="culture-note"><h3>{data.title||'Repère culturel'}</h3><p>{data.text}</p><small>{['Manuel · Leçon '+lesson,data.source,Array.isArray(data.pages)?data.pages.join(', '):data.pages,data.format].filter(Boolean).join(' · ')}</small>{data.sourceText&&<details className="culture-original"><summary>Lire l’extrait déjà intégré : {data.sourceTextTitle||data.title}</summary><p>{data.sourceText}</p><small>{data.sourceTextPages}</small></details>}</article>
}
export function CulturePanel({language,item,options,go}){
 const id=typeof language==='string'?language:language.id;
 const n=item?.sourceLessonNumber;
 if(item){const data=item.newSourceMethod?item.cultureNotes||[]:cultureFor(id,n);return <section className="paper culture-panel" aria-label="Clin d’œil">{data.length?data.map((note,i)=><Note key={i} data={note} lesson={n}/>):<p className="muted">Aucun passage culturel intégré à cette leçon.</p>}</section>}
 const nums=Object.keys(cultureNotes[id]||{}).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);
 return <section className="paper culture-panel" aria-label="Clin d’œil">{!nums.length&&<p className="muted">Aucun repère culturel intégré pour cette langue.</p>}{nums.map(n=><section key={n}>{cultureFor(id,n).map((note,i)=><Note key={i} data={note} lesson={n}/>)}{options?.find(o=>o.supplementary&&o.lesson===n)&&go&&<button className="pg-jump" onClick={()=>go(options.find(o=>o.supplementary&&o.lesson===n))}>Ouvrir la leçon {n} →</button>}</section>)}</section>
}
export function Reference({language,options,base,books,special,go,audio,tool}){
 const [q,setQ]=useState(''),[mode,setMode]=useState('both'),[limit,setLimit]=useState(25)
 const index=useMemo(()=>buildIndex(options,base,books,special),[language.id])
 const results=useMemo(()=>lookup(index,q,mode),[index,q,mode])
 const count=index.filter(r=>!r.example).length
 const reverse=mode==='fr'
 if(tool==='notes')return <main className="content pg-ref"><CulturePanel language={language} options={options} go={go}/></main>
 return <main className="content pg-ref"><section className="paper">
 <div className="section-kicker">{language.name} ↔ Français</div><h3>Dictionnaire des leçons</h3>
 <input autoFocus type="search" dir="auto" aria-label="Rechercher dans le dictionnaire" placeholder="Mot, expression ou translittération…" value={q} onChange={e=>{setQ(e.target.value);setLimit(25)}}/>
 <div className="pg-modes">{[['both','Les deux sens'],['local',language.name+' → Français'],['fr','Français → '+language.name]].map(([id,label])=><button key={id} aria-pressed={mode===id} onClick={()=>{setMode(id);setLimit(25)}}>{label}</button>)}</div>
 <p className="muted" role="status">{q?results.length+' résultat(s)':count?count+' mots et expressions · '+(index.length-count)+' exemples':index.length+' phrases et exemples (lexique à compléter)'}</p>
 {books.some(b=>b.scans||b.reviewPages||b.sourceGuidePages)&&<small>Les pages uniquement scannées restent à consulter dans les leçons ; les entrées transcrites sont indexées. Les phrases servent de contexte, sans inventer de traduction mot à mot.</small>}
 {!results.length&&<p>Essaie une forme plus courte ou les deux sens de recherche.</p>}
 {results.slice(0,limit).map(({row:r,reverse:flip})=>{
 const local=<div className="pg-native">{r.noAudio||(language.id==='darija'&&r.refs.every(o=>o.id?.startsWith('darija-pocket-'))&&!/\p{Script=Arabic}/u.test(r.term))?<span dir="auto">{r.term}</span>:<a href={audio(language.id,r.term)} target="_blank" rel="noreferrer" dir="auto">{r.term} ↗</a>}{r.latin&&r.latin.trim().toLocaleLowerCase()!==r.term.trim().toLocaleLowerCase()&&!['portuguese','german','italian','english','spanish','catalan'].includes(language.id)&&<small dir="ltr">{r.latin}</small>}</div>
 const french=<div className="pg-french">{r.fr}<FavoriteButton kind={r.example?'phrase':'vocabulary'} front={r.term} back={r.fr} extra={r.latin} lesson={r.refs[0]?.label}/></div>
 return <article className="pg-row" key={r.id}><div>{reverse||flip?french:local}{reverse||flip?local:french}</div><section className="pg-refs">{r.sourceLexicon?.map((v,i)=><small key={'source-lexicon-'+i} style={{display:'block',whiteSpace:'normal'}}>Lexique du manuel · p. {v.page}{v.sense?' · '+v.sense:''}{v.englishPage?' · Mot vérifié dans l’édition anglaise p. '+v.englishPage:''}{v.lesson?' · Leçon '+v.lesson+(v.lessonEdition==='EN'?' (éd. anglaise)':''):''}{v.forms?' · Formes'+(v.formsEdition==='EN'?' (éd. anglaise)':'')+' : '+v.forms:''}</small>)}<small>{frenchLabel(r.kind)||(r.example?'Exemple':'Lexique')}{r.noAudio?' · Texte seul':''}</small>{r.refs.map(o=><button key={o.key} className="pg-jump" onClick={()=>go(o)}>{o.label} ↗</button>)}</section></article>
 })}
 {results.length>limit&&<button className="pg-jump" onClick={()=>setLimit(limit+25)}>Voir plus de résultats ↓</button>}
 </section></main>
}






