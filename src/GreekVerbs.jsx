import React,{useMemo,useState} from 'react';
const normalize = s => String(s??'').toLocaleLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ς/g,'σ').trim();
const pagesLabel=pages=>Array.isArray(pages)&&pages.length?pages[0]+'–'+pages[pages.length-1]:'282–288';
export default function GreekVerbs({table,audio}){
 const [query,setQuery]=useState('');
 const [page,setPage]=useState('');
 const pages=[...new Set(table.sections.flatMap(s=>s.rows.map(r=>r.page)))].sort((a,b)=>a-b);
 const sections=useMemo(()=>{
  const tokens=normalize(query).split(/\s+/).filter(Boolean);
  return table.sections.map(s=>({...s,rows:s.rows.filter(r=>(!page||String(r.page)===page)&&tokens.every(token=>normalize([...r.cells,r.searchFrench,r.searchGreek].filter(Boolean).join(' ')).includes(token)))})).filter(s=>s.rows.length);
 },[table,query,page]);
 const total=table.sections.reduce((n,s)=>n+s.rows.length,0);
 const count=sections.reduce((n,s)=>n+s.rows.length,0);
 const hasGreek=s=>/[\u0370-\u03ff\u1f00-\u1fff]/u.test(s);
 return <section className="paper greek-verbs-panel" aria-label="Tableau des verbes grecs">
 <h3>Verbes grecs</h3><p className="muted greek-verb-source">Méth. 2 · p. {pagesLabel(table.sourcePages)}{table.sourceTitle?' · '+table.sourceTitle:''}</p>
 <div className="greek-verb-controls"><label><span className="verb-field-label">Rechercher un verbe</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Grec ou français…" aria-label="Rechercher un verbe grec ou français"/></label><label><span className="verb-field-label">Page</span><select aria-label="Page du tableau" value={page} onChange={e=>setPage(e.target.value)}><option value="">Toutes</option>{pages.map(p=><option key={p} value={p}>{p}</option>)}</select></label></div>
 <p className="muted greek-verb-count" role="status">{count} / {total} entrées · faire glisser le tableau horizontalement</p>
 {table.note&&<p className="muted">{table.note}</p>}{table.sourceNotes?.map((n,i)=><p key={i} className="muted">{n.text}</p>)}
 {!count&&<p>Aucun verbe ne correspond à la recherche.</p>}
 {sections.map((s,i)=>{const presentIndex=Math.max(0,s.columns.findIndex(c=>normalize(c).includes('present')));return <section className="greek-verb-section" key={i}>{s.title&&<h4>{s.title}</h4>}<div className="greek-verb-scroll" tabIndex={0} aria-label="Tableau des formes verbales, défilement horizontal"><table className="greek-verb-table"><thead><tr>{s.columns.map((c,j)=><th key={j} scope="col">{c}</th>)}<th scope="col">Page PDF / impr.</th></tr></thead><tbody>{s.rows.map((r,j)=><React.Fragment key={r.page+':'+j}>{r.group&&(j===0||s.rows[j-1].group!==r.group)&&<tr className="greek-verb-group"><th colSpan={s.columns.length+1} scope="rowgroup">{r.group}</th></tr>}<tr data-source-page={r.page}>{r.cells.map((c,k)=><td key={k} lang={hasGreek(c)?'el':undefined}>{k===presentIndex&&hasGreek(c)?<a href={audio('greek',c)} target="_blank" rel="noreferrer" aria-label={'Écouter : '+c}>{c}</a>:c}</td>)}<td className="greek-verb-page">{r.page}{r.printedPage?` / ${r.printedPage}`:""}</td></tr></React.Fragment>)}</tbody></table></div></section>})}
 </section>;
}
