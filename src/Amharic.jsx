import { frenchLabel } from './french-labels.js';
import React,{useState} from 'react'
import {CulturePanel} from './Reference.jsx'
const baseTabs=['Dialogue','Vocabulaire','Notes','Grammaire','Exercices']
function Original({text,latin,url}){
 return <div><a lang="am" href={url('amharic',text)} target="_blank" rel="noreferrer" style={{fontSize:18,lineHeight:1.55,overflowWrap:'anywhere'}} aria-label={'Ouvrir dans Google Traduction : '+text}>{text} <small aria-hidden="true">▶</small></a>{latin&&<div style={{fontSize:12,opacity:.8,marginTop:3}}>{latin}</div>}</div>
}
function StudyTable({headers,rows}){
 return <div className="supplementary-table-wrap" style={{overflowX:'auto'}}><table className="supplementary-table"><thead><tr>{headers.map((h,i)=><th key={i}>{frenchLabel(h)}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j} style={{fontSize:/[\u1200-\u137f]/.test(cell)?18:12,lineHeight:1.5}}>{cell}</td>)}</tr>)}</tbody></table></div>
}
function StudySections({sections}){
 return sections.map((s,i)=><section key={i} style={{marginBlock:'1.2rem'}}><h3>{frenchLabel(s.title)}</h3>{s.text&&<p>{s.text}</p>}{s.rows&&<StudyTable headers={s.headers} rows={s.rows}/>} {s.after&&<p>{s.after}</p>}</section>)
}
export default function Amharic({item,url}){
 const [tab,setTab]=useState(0),[answers,setAnswers]=useState({})
 const tabs=[...(item.dialogues.length?baseTabs:['Lectures',...baseTabs.slice(1)]),'Clin d’œil']
 return <section className="supplementary-workspace" style={{minWidth:0}}>
  <nav className="tabs" aria-label="Rubriques de la leçon d’amharique" style={{flexWrap:'wrap'}}>{tabs.map((t,i)=><button type="button" className={tab===i?'active':''} aria-pressed={tab===i} key={t} onClick={()=>setTab(i)}>{t}</button>)}</nav>
  {tab===5&&<CulturePanel language="amharic" item={item}/>}
  <section className="paper" hidden={tab===5} style={{minWidth:0}}>
   
   {tab===0&&item.dialogues.map((d,i)=><section key={i} className="method-study-section">
    <h3>Dialogue {i+1} · {d.title}</h3>
    <p className="muted">{d.intro} <small>Audio du manuel : {d.audio}</small></p>
    {d.lines.map(([who,original,latin,fr],j)=><article key={j} style={{paddingBlock:12,borderTop:'1px solid #ccd5dc'}}>
      <strong style={{display:'block',fontSize:12,marginBottom:6}}>{String(j+1).padStart(2,'0')} · {who}</strong>
      <div style={{display:'grid',gridTemplateColumns:'minmax(0,1.1fr) minmax(0,1fr)',gap:14}}>
       <Original text={original} latin={latin} url={url}/><p className="french-line" style={{fontSize:12,margin:0,lineHeight:1.6}}>{fr}</p>
      </div>
    </article>)}
   </section>)}
   {tab===0&&item.readings?.map((r,i)=><section key={'reading-'+i} className="method-study-section">
    <h3>{r.title}</h3><p className="muted">{r.intro}</p>
    {r.lines.map(([original,latin,fr],j)=><article key={j} style={{paddingBlock:12,borderTop:'1px solid #ccd5dc',display:'grid',gridTemplateColumns:'minmax(0,1.1fr) minmax(0,1fr)',gap:14}}>
     <Original text={original} latin={latin} url={url}/><p className="french-line" style={{fontSize:12,margin:0,lineHeight:1.6}}>{fr}</p>
    </article>)}
   </section>)}
   <details className="lesson-source-details"><summary>Source du document</summary><p>Amharique · Méthode {item.sourceLessonNumber} · Colloquial Amharic, 3e éd. · {item.sourcePages}</p></details>
   {tab===1&&item.vocabularyGroups.map(g=><section key={g.title} className="method-study-section"><h3>{frenchLabel(g.title)}</h3><div className="supplementary-table-wrap"><table className="supplementary-table"><thead><tr><th>Amharique et translittération</th><th>Français</th></tr></thead><tbody>{g.words.map(([w,l,f],i)=><tr key={i}><td><Original text={w} latin={l} url={url}/></td><td style={{fontSize:12,lineHeight:1.6}}>{f}</td></tr>)}</tbody></table></div></section>)}
   {tab===2&&<StudySections sections={item.notes}/>}
   {tab===3&&<StudySections sections={item.grammar}/>}
   {tab===4&&<><p className="muted">{item.exercises.length?<>Corrections du manuel : {item.answerPages}. Les exercices ouverts ne comportent pas de corrigé officiel.</>:<>Cette unité ne comporte pas d’exercices numérotés séparés dans le manuel. Les traductions des lectures (corrigé : {item.answerPages}) se trouvent dans l’onglet Lectures.</>}</p>
    {item.exercises.map((group,i)=><section key={i} className="method-study-section"><h3>{frenchLabel(group.title)}</h3><p>{group.instruction}</p>{group.rows.map(([prompt,solution],j)=>{
     const key=i+'-'+j
     return <article className="exercise-card" key={key}><label htmlFor={'am-answer-'+key} style={{fontSize:/[\u1200-\u137f]/.test(prompt)?18:12,display:'block',marginBottom:8,overflowWrap:'anywhere',whiteSpace:'pre-line'}}>{j+1}. {prompt}</label>
      <textarea id={'am-answer-'+key} className="answer-input" rows={solution?2:4} style={{width:'100%',boxSizing:'border-box',fontSize:18}} placeholder="Votre réponse…" value={answers[key]||''} onChange={e=>setAnswers(a=>({...a,[key]:e.target.value}))}/>
      {solution?<details style={{marginTop:10}}><summary style={{cursor:'pointer'}}>Voir la correction</summary><p className="answer-feedback correct" style={{fontSize:/[\u1200-\u137f]/.test(solution)?18:12,overflowWrap:'anywhere'}}>{solution}</p></details>:<p className="muted">Exercice ouvert, pas de corrigé dans le manuel.</p>}
     </article>
    })}</section>)}</>}
  </section>
 </section>
}
