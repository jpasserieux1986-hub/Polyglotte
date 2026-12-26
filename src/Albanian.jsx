import { frenchLabel } from './french-labels.js';
import React,{useState} from 'react'
import {CulturePanel} from './Reference.jsx'

const tables={width:'100%',tableLayout:'fixed',overflowWrap:'anywhere'}
const size={fontSize:12,lineHeight:1.55,verticalAlign:'top'}
function Marked({text}){return String(text).split(/(\*\*[^*]+\*\*)/).map((part,i)=>part.startsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>:part)}
function French({text}){return String(text??'').split(/(\*[^*]+\*|\(litt\.[^)]*\))/g).map((part,i)=>part.startsWith('*')&&part.endsWith('*')?<em key={i}>{part.slice(1,-1)}</em>:part.startsWith('(litt.')?<em key={i}>{part}</em>:part)}
function Audio({text,url}){
 return <a lang="sq" href={url('albanian',text)} target="_blank" rel="noreferrer" aria-label={'Ouvrir dans Google Traduction : '+text} className="original-line" style={{fontSize:12,lineHeight:1.35,background:"transparent",boxShadow:"none",textDecoration:"none"}}>{text} <small aria-hidden="true">▶</small></a>
}
function PairTable({rows,url,headers=['Albanais','Français'],audio=true}){
 return <div className="supplementary-table-wrap" style={{overflowX:"auto"}}><table className="supplementary-table" style={{...tables,minWidth:headers.length>=4?headers.length*115:undefined}}><thead><tr>{headers.map((h,i)=><th key={i} scope="col">{frenchLabel(h)}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j} style={size}>{j===0&&audio?<Audio text={cell} url={url}/>:cell}</td>)}</tr>)}</tbody></table></div>
}
function Lines({rows,url}){
 return <div className="dialogue-list">{rows.map(([who,sq,fr],i)=><article key={i} className="dialogue-line dialogue-line-bilingual"><div className="line-meta"><span className="line-number">{String(i+1).padStart(2,'0')}</span>{who&&<span className="speaker">{who}</span>}</div><div className="language-column"><Audio text={sq} url={url}/></div><p className="french-line"><French text={fr}/></p></article>)}</div>
}
export default function Albanian({item,url}){
 const tabs=['I · Situations','II · Grammaire',...(item.readingSection?['III · Lecture','IV · Dialogue','V · Exercices']:[item.reading?'III · Lecture':'III · Dialogue','IV · Exercices'])]
 const exerciseIndex=tabs.length-1;
 tabs.push('Clin d’œil');
 const [tab,setTab]=useState(item.readingSection?3:2),[answers,setAnswers]=useState({})
 if(item.sourceSupplementaryReading)return <section className="supplementary-workspace"><section className="paper"><p className="muted">{item.sourcePages} · {item.sourceTranslationStatus}</p>{item.readingGroups.map((g,i)=><section key={i}><h3 lang="sq">{g.title}</h3><p className="title-translation">{g.frTitle}</p>{g.credit&&<p className="muted">{g.credit}</p>}<Lines rows={g.lines} url={url}/></section>)}</section></section>;
 const dialogue=item.dialogueSection
 const currentText=tab===2&&item.readingSection?item.readingSection:dialogue
 const textTab=tab===2||(item.readingSection&&tab===3)
 return <section className="supplementary-workspace" style={{minWidth:0}}>
  <nav className="tabs" aria-label="Rubriques de l’unité d’albanais" style={{flexWrap:'wrap'}}>{tabs.map((t,i)=><button type="button" className={tab===i?'active':''} aria-pressed={tab===i} key={t} onClick={()=>setTab(i)}>{t}</button>)}</nav>
  {tab===tabs.length-1&&<CulturePanel language="albanian" item={item}/>}
  <section className="paper" hidden={tab===tabs.length-1} style={{minWidth:0}}>
   {textTab&&currentText.title!==item.sourceTitle&&<h4 className="method-inline-title" lang="sq">{currentText.title} <span>· {currentText.frTitle}</span></h4>}
   {tab===0&&item.situations.map((s,i)=><section key={i} style={{marginTop:10}}>
    <h3>{frenchLabel(s.label)||("Situation "+(i+1))}</h3>{s.vocabulary.length>0&&<PairTable rows={s.vocabulary} url={url}/>}<Lines rows={s.lines} url={url}/>
   </section>)}
   {tab===1&&item.grammar.map((s,i)=><section key={i} style={{marginTop:10}}><h3>{frenchLabel(s.title)}</h3><p>{s.text}</p>{s.rows?.length>0&&<PairTable rows={s.rows} url={url} headers={s.headers||(s.title==='Numbers to 100'?['Nombres','Nombres']:['Albanais','Équivalent / forme associée'])} audio={false}/>}</section>)}
   {textTab&&<>
    <Lines rows={currentText.lines} url={url}/>
    {currentText.vocabulary.length>0&&<section style={{marginTop:10}}><h3>Vocabulaire</h3>{currentText.note&&<p className="muted" style={size}>{currentText.note}</p>}<PairTable rows={currentText.vocabulary} url={url}/></section>}
    {currentText.extra?.map((e,i)=><section key={i} style={{marginTop:10}}><h3>{frenchLabel(e.title)}</h3>{e.text&&<p>{e.text}</p>}<PairTable rows={e.rows} url={url}/></section>)}
   </>}
   <details className="lesson-source-details"><summary>Source du document</summary><p>Unité {item.sourceLessonNumber} · Colloquial Albanian · Isa Zymberi · {item.sourcePages}</p></details>
   {tab===exerciseIndex&&<><p className="muted">Corrigé du manuel : pages {item.answerPages}. Les exercices de traduction vers l’anglais sont adaptés au français.</p>{item.sourceAnswerNotes?.length>0&&<aside className="muted"><h4>Remarques sur le corrigé imprimé</h4>{item.sourceAnswerNotes.map((n,i)=><p key={i}>{n}</p>)}</aside>}
    {item.exerciseGroups.map((g,i)=><section key={i} style={{marginTop:10}}><h3>{frenchLabel(g.title)}</h3>{g.example&&<p style={size}>{g.example}</p>}{g.note&&<p className="muted" style={size}>{g.note}</p>}{g.vocabulary?.length>0&&<PairTable rows={g.vocabulary} url={url}/>} {g.choices?.length>0&&<PairTable rows={g.choices} url={url} headers={["Lettre","Options"]} audio={false}/>}<div>{g.rows.map(([prompt,solution],j)=>{
     const key=i+'-'+j
     return <article className="exercise-card" key={key}><label htmlFor={'sq-answer-'+key} style={{fontSize:12,display:'block',marginBottom:8,overflowWrap:'anywhere',whiteSpace:'pre-wrap'}}>{j+1}. <Marked text={prompt}/></label>
      <textarea id={'sq-answer-'+key} className="answer-input" rows={prompt.length>180?5:2} style={{width:'100%',boxSizing:'border-box',fontSize:12}} placeholder="Votre réponse…" value={answers[key]||''} onChange={e=>setAnswers(a=>({...a,[key]:e.target.value}))}/>
      {solution&&<details style={{marginTop:10}}><summary style={{cursor:'pointer'}}>Voir la correction</summary><p className="answer-feedback correct" style={{fontSize:12,whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{solution}</p></details>}
     </article>
    })}</div></section>)}</>}
  </section>
 </section>
}
