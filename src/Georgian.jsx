import { frenchLabel } from './french-labels.js';
import React,{useState} from 'react'
import {CulturePanel} from './Reference.jsx'
import {georgianCourseData as lessons,georgianSourceLatin} from './private-methods.js'
const tabs=['Dialogue','Vocabulaire','Expressions','Grammaire','Exercices','Clin d’œil']
const abc=Object.fromEntries([...'აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ'].map((c,i)=>[c,"a b g d e v z t i k’ l m n o p’ zh r s t’ u p k gh q’ sh ch ts dz ts’ ch’ x j h".split(' ')[i]]))
export const latin=s=>[...s].map(c=>abc[c]||c).join('')
function Original({s,url,reading}){
 return <div><a lang="ka" style={{fontSize:18,lineHeight:1.55}} href={url('georgian',s)} target="_blank" rel="noreferrer">{s} <small>▶</small></a><div style={{fontSize:12,opacity:.8,marginTop:3}}>{reading??latin(s)}</div></div>
}
export default function Georgian({item,url,Course}){
 const [tab,set]=useState(0)
 const [answers]=useState(()=>({}))
 const n=item.sourceLessonNumber, lesson=lessons[n]||[]
 const [header,intro,...lines]=(lesson[0]||'').split('\n')
 const [title,fr]=header.split('|'); const source=georgianSourceLatin[n]
 return <section className="supplementary-workspace" style={{minWidth:0}}>
 <nav className="tabs" style={{flexWrap:'wrap'}} aria-label="Leçon de géorgien">{tabs.map((t,i)=><button key={i} aria-pressed={i===tab} className={i===tab?'active':''} onClick={()=>set(i)}>{t}</button>)}</nav>
 {tab===5&&<CulturePanel language="georgian" item={item}/>}
 <section className="paper" hidden={tab===5} style={{minWidth:0}}>
 {title&&title!==item.sourceTitle&&<h4 className="method-inline-title" lang="ka">{title} <span>· {source?.title??latin(title)} · {fr}</span></h4>}
 <div key={tab} className="ka-study" style={{fontSize:12,lineHeight:1.6,overflowWrap:'anywhere'}}>
 <style>{'.ka-study p,.ka-study td,.ka-study th{line-height:1.65}.ka-study td,.ka-study th{font-size:12px}.ka-study a[lang=ka]{white-space:normal;word-break:normal}.ka-study details{margin:8px 0}.ka-study summary{cursor:pointer}.ka-study textarea{padding:8px;border-radius:8px;border:1px solid #96a9b5}'}</style>
 {tab===5?null:tab===0?<>
 {[intro,...lines].map((line,i)=>{
 if(line==='||')return null
 const [who,s,f,g]=(i?line:'|'+line).split('|')
 return <article key={i} style={{paddingBlock:12,borderTop:'1px solid #ccd5dc'}}>
 {who&&<strong>{String(i).padStart(2,'0')} · {who} · {latin(who)}</strong>}
 <div style={{display:'grid',gridTemplateColumns:'minmax(0,1.1fr) minmax(0,1fr)',gap:14}}>
 <Original s={s} url={url} reading={i?source?.turns?.[i-1]:source?.introduction}/><div>{String(f??'').split(/(\([^)]*\))/g).map((part,k)=>part.startsWith('(')?<em key={k}>{part}</em>:part)}</div></div></article>})}</>:
 tab===3?lesson[tab].split("\n\n").map((text,i)=><Course key={i} text={text}/>):<>
 {tab===4&&<p>Écris ta réponse, puis compare-la à la correction proposée pour Polyglotte.</p>}
 {lesson[tab].split('\n').map((line,i)=>{
 if(line.startsWith('#'))return <h3 key={i}>{frenchLabel(line.slice(1))}</h3>
 const [s,f,note]=(line.includes('|')?line:line.replace(' ','|')).split('|')
 return <article key={i} style={{borderTop:'1px solid #ccd5dc',paddingBlock:12}}>
 {tab===4?<><label style={{display:'block',fontSize:16}}>{s}<textarea rows={2} style={{display:'block',width:'100%',boxSizing:'border-box',fontSize:18}} lang="ka" defaultValue={answers[i]||''} onChange={e=>{answers[i]=e.target.value}}/></label><details><summary>Voir la correction</summary><Original s={f} url={url}/></details></>:
 <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}><Original s={s} url={url}/><div><strong>{f}</strong><div>{note}</div></div></div>}
 </article>})}</>}
 </div><details className="lesson-source-details"><summary>Source et remarques du document</summary><p>Géorgien · Méthode {n}</p><p>Traduction française d’après l’anglais du manuel. Les mots à mots ne sont affichés que lorsqu’ils figurent dans le manuel.{n>1?' Translittération ajoutée selon les conventions de la première leçon.':' Translittération imprimée du manuel.'}{n===10?' À la réplique 15, le texte géorgien indique le troisième arrêt ; la traduction anglaise imprimée indique le deuxième. Le français suit le géorgien.':''}</p></details></section></section>
}