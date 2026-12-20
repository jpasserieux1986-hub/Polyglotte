import React,{useState} from 'react'
import {BookReader} from './BookReader.jsx'
import lessons from './kaContent.js'
const tabs=['Dialogue','Vocabulaire','Expressions','Grammaire','Exercices']
const abc=Object.fromEntries([...'აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ'].map((c,i)=>[c,"a b g d e v z t i k’ l m n o p’ zh r s t’ u p k gh q’ sh ch ts dz ts’ ch’ x j h".split(' ')[i]]))
const latin=s=>[...s].map(c=>abc[c]||c).join('')
const pages=[,,,[29,31,32,33,38,40],[43,45,46,47,52,54],[57,59,60,61,65,66],[69,73,74,75,80,82],[85,87,88,88,92,95],[97,99,100,101,106,109],[111,113,113,114,118,120],[123,125,126,126,132,134]]
function Original({s,url}){
 return <div><a lang="ka" style={{fontSize:18,lineHeight:1.55}} href={url('georgian',s)} target="_blank" rel="noreferrer">{s} <small>▶</small></a><div style={{fontSize:12,opacity:.8}}>{latin(s)}</div></div>
}
function Pending({item,language,index}){
 const [open,toggle]=useState(false)
 const range=pages[item.sourceLessonNumber]
 const scans=item.scans.filter(p=>p.page>=range[index]&&p.page<=(index===0?range[1]-1:range[index+1]))
 return <><p>Transcription en cours. Cette rubrique reste accessible dans le manuel géorgien–anglais.</p>
 <button aria-expanded={open} onClick={()=>toggle(!open)}>{open?'Fermer':'Consulter la rubrique originale'}</button>
 {open&&<BookReader language={language} item={{...item,scans}}/>}</>
}
export default function Georgian({item,language,url,Course}){
 const [tab,set]=useState(0)
 const n=item.sourceLessonNumber, lesson=lessons[n]||[]
 const [header,intro,...lines]=(lesson[0]||'').split('\n')
 const [title,fr]=header.split('|')
 return <section className="supplementary-workspace" style={{minWidth:0}}>
 <nav className="tabs" style={{flexWrap:'wrap'}} aria-label="Leçon de géorgien">{tabs.map((t,i)=><button key={i} aria-pressed={i===tab} className={i===tab?'active':''} onClick={()=>set(i)}>{t}</button>)}</nav>
 <section className="paper" style={{minWidth:0}}>
 <div className="section-kicker">Géorgien · Leçon {n}</div>
 {title?<><h3 lang="ka">{title}</h3><p className="title-translation">{latin(title)} · {fr}</p></>:<h3>{item.title}</h3>}
 <div key={tab} style={{fontSize:12,lineHeight:1.6,overflowWrap:'anywhere'}}>
 {!lesson[tab]?<Pending {...{item,language}} index={tab}/>:tab===0?<><p>Traduction française d’après l’anglais du manuel. Le mot à mot entre parenthèses est une aide ajoutée.{n>1?' Translittération ajoutée selon les conventions de la première leçon.':''}</p>
 {[intro,...lines].map((line,i)=>{
 if(line==='||')return null
 const [who,s,f,g]=(i?line:'|'+line).split('|')
 return <article key={i} style={{paddingBlock:12,borderTop:'1px solid #ccd5dc'}}>
 {who&&<strong>{String(i).padStart(2,'0')} · {who} · {latin(who)}</strong>}
 <div style={{display:'grid',gridTemplateColumns:'minmax(0,1.1fr) minmax(0,1fr)',gap:14}}>
 <Original s={s} url={url}/><div>{f}<div><em>({g})</em></div></div></div></article>})}</>:
 tab===3?<Course text={lesson[tab]}/>:<>
 {tab===4&&<p>Écris ta réponse, puis compare-la à la correction proposée pour Polyglotte.</p>}
 {lesson[tab].split('\n').map((line,i)=>{
 if(line.startsWith('#'))return <h3 key={i}>{line.slice(1)}</h3>
 const [s,f,note]=(line.includes('|')?line:line.replace(' ','|')).split('|')
 return <article key={i} style={{borderTop:'1px solid #ccd5dc',paddingBlock:12}}>
 {tab===4?<><label style={{display:'block',fontSize:16}}>{s}<textarea rows={2} style={{display:'block',width:'100%',boxSizing:'border-box',fontSize:18}} lang="ka"/></label><details><summary>Voir la correction</summary><Original s={f} url={url}/></details></>:
 <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}><Original s={s} url={url}/><div><strong>{f}</strong><div>{note}</div></div></div>}
 </article>})}</>}
 </div></section></section>
}