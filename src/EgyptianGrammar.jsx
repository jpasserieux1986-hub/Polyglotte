import React,{useState} from 'react'
import {egyptianGrammar} from './egyptian-grammar.js'
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'')
export default function EgyptianGrammar({url}){
 const [id,setId]=useState(egyptianGrammar[0].id),[search,setSearch]=useState('')
 const groups=[...new Set(egyptianGrammar.map(c=>c.group))]
 const q=normalize(search.trim())
 const found=q?egyptianGrammar.filter(c=>normalize([c.title,c.sourceTitle,...c.topics.flatMap(t=>[t.title,t.body,...t.examples.flat()])].join(' ')).includes(q)):egyptianGrammar
 const chapter=found.find(c=>c.id===id)||found[0]
 return <main className="content" style={{minWidth:0}}>
  <div className="lesson-heading"><div><p className="eyebrow">ARABE ÉGYPTIEN</p><h2>Grammaire</h2></div></div>
  <section className="paper" style={{minWidth:0}}>
   <p>Consultez la grammaire de l’arabe parlé en Égypte, par chapitre. Adaptation française des points essentiels de la méthode.</p>
   <label htmlFor="egyptian-grammar-search" style={{display:'block',marginBottom:6,fontWeight:600}}>Rechercher dans la grammaire</label>
   <input id="egyptian-grammar-search" className="answer-input" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Ex. négation, futur, pronoms…" style={{width:'100%',boxSizing:'border-box',marginBottom:16}}/>
   <label htmlFor="egyptian-grammar-chapter" style={{display:'block',marginBottom:6,fontWeight:600}}>Chapitre</label>
   <select id="egyptian-grammar-chapter" value={chapter?.id||''} onChange={e=>setId(e.target.value)} style={{width:'100%',padding:10,marginBottom:16,boxSizing:'border-box'}}>
    {!found.length&&<option value="">Aucun résultat</option>}
    {groups.map(g=>found.some(c=>c.group===g)&&<optgroup key={g} label={g}>{found.filter(c=>c.group===g).map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</optgroup>)}
   </select>
   {chapter?<><h3>{chapter.title}</h3><p className="muted">{chapter.sourceTitle} · pages {chapter.pages} du PDF</p>
    {chapter.topics.map((t,i)=><section key={i} style={{marginTop:22}}><h3>{t.title}</h3><p>{t.body}</p>
     {t.examples.length>0&&<div className="supplementary-table-wrap"><table className="supplementary-table" style={{width:'100%',tableLayout:'fixed',overflowWrap:'anywhere'}}><thead><tr><th scope="col">Égyptien et translittération</th><th scope="col">Français</th></tr></thead>
      <tbody>{t.examples.map(([ar,latin,fr],j)=><tr key={j}><td style={{verticalAlign:'top'}}><a href={url('masri',ar)} target="_blank" rel="noreferrer" lang="ar-EG" dir="rtl" style={{fontSize:18,lineHeight:1.6,display:'block',textAlign:'right'}}>{ar} <small aria-hidden="true">▶</small></a><div style={{fontSize:12,lineHeight:1.5,marginTop:3}}>{latin}</div></td><td style={{fontSize:12,lineHeight:1.55,verticalAlign:'top'}}>{fr}</td></tr>)}</tbody>
     </table></div>}
    </section>)}
    <nav aria-label="Navigation dans la grammaire" style={{display:'flex',justifyContent:'space-between',gap:12,marginTop:24}}>
     <button type="button" disabled={found.indexOf(chapter)===0} onClick={()=>setId(found[found.indexOf(chapter)-1].id)}>Chapitre précédent</button>
     <button type="button" disabled={found.indexOf(chapter)===found.length-1} onClick={()=>setId(found[found.indexOf(chapter)+1].id)}>Chapitre suivant</button>
    </nav></>:<p>Aucun chapitre ne correspond à cette recherche.</p>}
   <footer style={{marginTop:24,borderTop:'1px solid currentColor',paddingTop:12}}><small className="muted">Source : <a href="https://www.lisaanmasry.org/" target="_blank" rel="noreferrer">Egyptian Arabic Grammar, version 1.1 — www.lisaanmasry.org</a>. © 2007–2020 Mike Green. Adaptation pédagogique non commerciale, non exhaustive ; les références indiquent les pages du PDF original.</small></footer>
  </section>
 </main>
}
