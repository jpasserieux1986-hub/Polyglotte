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
 const seen=new Map()
 for(const o of options){
  const x=o.supplementary?books.find(b=>b.id===o.id):base?.[o.level]?.[o.lesson]
  if(!x)continue
  function add(t,f,l='',kind='',example=false){
   const term=clean(t),fr=clean(f),latin=clean(l)
   if(!term||!fr)return
   const id=JSON.stringify([term,fr,latin,example])
   if(!seen.has(id))seen.set(id,{id,term,fr,latin,kind,example,src:[fold(term),fold(latin)],dest:fold(fr),refs:[]})
   const row=seen.get(id)
   if(!row.refs.includes(o))row.refs.push(o)
  }
  if(/^(ko|id|th|km|ca|hr|ga|fi|ff|pular|uz|lt|et|lv|fon)-les-/.test(x.id||'')){
   const collect=(section)=>{for(const r of section?.vocabulary||[]){if(Array.isArray(r))add(r[0],r.length===2?r[1]:r[2],r.length>2?r[1]:'','Lexique');else add(r.term,r.meaning,r.latin,r.kind)}for(const extra of section?.extra||[])collect(extra)};
   for(const section of [...(x.situations||[]),...(x.dialogues||[]),...(x.readings||[]),x.dialogueSection,x.readingSection,...(x.exerciseGroups||[]),...(x.chapterTabs||[])])collect(section);
  }
  if(/^(uz|lv)-/.test(x.id||''))for(const section of x.chapterTabs||[])if(section.audio!==false&&(!x.id.startsWith('lv-')||/^(Vocabulaire|Lexique|Lecture)/i.test(section.title||'')))for(const r of section.rows||[])if(Array.isArray(r)&&r.length>=2)add(r[0],r.length===2?r[1]:r[2],r.length>2?r[1]:'','Lexique');
  for(const section of x.vocabularySections||[])for(const r of section.rows||[])if(Array.isArray(r))add(r[0],r.length===2?r[1]:r[2],r.length>2?r[1]:'','Lexique');
  for(const w of x.vocabulary||[]){
   if(!Array.isArray(w))add(w.term,w.meaning,w.latin,w.kind)
   else if(x.id?.startsWith('wo-')||(/^(ko|id|th|km|ca|hr|ga|fi|ff|pular|uz|lt|et|lv|fon)-les-/.test(x.id||'')&&w.length===2))add(w[0],w[1],'',w[2])
   else add(w[0],w[2],w[1],w[3])
  }
  if(o.supplementary){
   for(const [f,l,t] of special?.[o.id]||[])add(t,f,l)
   for(const pair of extra[o.id]?.split(';')||[])add(...pair.split('='))
  }
  for(const [index,d] of (x.dialogue||[]).entries()){
   if(x.textOnly||x.sourceTextOnlyRows?.includes(index))continue;
   if(Array.isArray(d)){if(x.id?.startsWith('wo-'))add(d[1],d[2],'','Dialogue',true);else add(d[1],d[3]??d[2],d.length>3?d[2]:'','Dialogue',true)}
   else add(d.original,d.fr,d.latin,'Dialogue',true)
  }
  for(const e of x.exercises||[]){
   if(x.textOnly||e.textOnly)continue;
   if(e.direction?.endsWith('-fr'))add(e.prompt,e.solution,'','Exercice',true)
   if(e.direction?.startsWith('fr-')&&e.translation)add(e.solution,e.translation,'','Exercice',true)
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
 }).filter(r=>r.score<9).sort((a,b)=>a.score-b.score||Number(a.row.example)-Number(b.row.example)||a.row.term.localeCompare(b.row.term))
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
 {books.some(b=>b.scans||b.reviewPages)&&<small>Les pages en image sont partiellement indexées.</small>}
 {!results.length&&<p>Essaie une forme plus courte ou les deux sens de recherche.</p>}
 {results.slice(0,limit).map(({row:r,reverse:flip})=>{
 const local=<div>{language.id==='darija'&&r.refs.every(o=>o.id?.startsWith('darija-pocket-'))&&!/\p{Script=Arabic}/u.test(r.term)?<span dir="ltr">{r.term}</span>:<a href={audio(language.id,r.term)} target="_blank" rel="noreferrer" dir="auto">{r.term} ↗</a>}{r.latin&&r.latin.trim().toLocaleLowerCase()!==r.term.trim().toLocaleLowerCase()&&!['portuguese','german','italian','english','spanish','catalan'].includes(language.id)&&<small dir="ltr">{r.latin}</small>}</div>
 const french=<div>{r.fr}</div>
 return <article className="pg-row" key={r.id}><div>{reverse||flip?french:local}{reverse||flip?local:french}</div><section className="pg-refs"><small>{frenchLabel(r.kind)||(r.example?'Exemple':'Lexique')}</small>{r.refs.map(o=><button key={o.key} className="pg-jump" onClick={()=>go(o)}>{o.label} ↗</button>)}</section></article>
 })}
 {results.length>limit&&<button className="pg-jump" onClick={()=>setLimit(limit+25)}>Voir plus de résultats ↓</button>}
 </section></main>
}




