import React,{useMemo,useState} from 'react';

// Workbook schema (all entries kept in original spreadsheet order):
// { quizzes: { [languageId]: [{id, french, target, latin?, alternatives?: string[]}] },
//   verbs: { [languageId]: [{id, verb, french, target, latin?, forms?, translation?}] },
//   darijaGrammar: [{id, title, text?, rows?: string[][], headers?: string[], tableRows?: [{sourceRow, cells:[{column,text,colSpan,rowSpan,header?,bold?}]}], sections?: GrammarSection[]}] }
// No invented data or grading. Entries can also be represented as arrays as noted below.
// Mount with key={language.id + ':' + tool} to reset on language or resource change.
const str=x=>String(x??'');
const folded=x=>str(x).normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('fr').replace(/œ/g,'oe').replace(/\s+/g,' ').trim();
const exact=x=>str(x).normalize('NFC').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/\s+/g,' ').replace(/[.?!…。！？؟]+$/u,'').trim();
const rowsOf=x=>Array.isArray(x)?x:[];
const quizRow=(r,i)=>Array.isArray(r)?{id:i,french:r[0],target:r[1],latin:r[2]}:{id:i,...r};
const verbRow=(r,i)=>Array.isArray(r)?{id:i,verb:r[0],french:r[1],target:r[2],latin:r[3],translation:r[4]}:{id:i,...r};
const compact={margin:'4px 0',lineHeight:1.4,whiteSpace:'pre-wrap',overflowWrap:'anywhere'};
const buttons={display:'flex',gap:'6px',alignItems:'center',flexWrap:'wrap',margin:'8px 0'};
const buttonStyle={padding:'6px 9px',fontSize:12,minHeight:32};
const Button=({children,...props})=><button type="button" className="pg-jump" style={buttonStyle} {...props}>{children}</button>;
const shuffled=length=>{const a=Array.from({length},(_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function Target({row,language,audio}){
 const url=audio?.(language.id,str(row.target));
 return <div dir="auto" style={{...compact,color:'#253d50'}}>
  {url?<a href={url} target="_blank" rel="noreferrer" className="original-line" aria-label="Écouter sur Google Traduction" style={{color:'#253d50',overflowWrap:'anywhere',whiteSpace:'pre-wrap',textDecoration:'none'}}>{row.target} <small aria-hidden="true">▶</small></a>:row.target}
  {row.latin&&<p className="transliteration" dir="ltr" style={compact}>{row.latin}</p>}
  {row.translation&&<p className="muted" style={compact}>{row.translation}</p>}
 </div>
}
export function WorkbookQuiz({rows,language,audio}){
 const items=useMemo(()=>rowsOf(rows).map(quizRow).filter(r=>str(r.french).trim()&&str(r.target).trim()),[rows]);
 const [order,setOrder]=useState(null),[position,setPosition]=useState(0),[attempts,setAttempts]=useState({}),[shown,setShown]=useState({}),[consulted,setConsulted]=useState({});
 const ordered=order&&order.length===items.length?order:Array.from({length:items.length},(_,i)=>i);
 const index=ordered[Math.min(position,items.length-1)];
 const row=items[index],answer=attempts[index]||'',isShown=!!shown[index];
 const reviewed=Object.keys(consulted).filter(k=>consulted[k]&&Number(k)<items.length).length;
 const match=isShown&&answer.trim()&&[row?.target,...rowsOf(row?.alternatives)].some(v=>str(v).trim()&&exact(v)===exact(answer));
 const move=delta=>setPosition(p=>Math.max(0,Math.min(items.length-1,p+delta)));
 const newOrder=()=>{setOrder(shuffled(items.length));setPosition(0)};
 const reset=()=>{setOrder(null);setPosition(0);setAttempts({});setShown({});setConsulted({})};
 return <main className="content pg-ref"><section className="paper" aria-label={'Quiz '+language.name} style={{minWidth:0}}>
  <div className="section-kicker">Français → {language.name}</div>
  <h3 style={{margin:'4px 0'}}>Quiz</h3>
  {!row?<p className="muted" role="status">Aucune phrase disponible pour cette langue.</p>:<>
   {items.length<360&&<p className="muted" style={compact}> {items.length} phrases disponibles sur 360 · Complément en cours</p>}<div role="status" className="muted" style={compact}>Phrase {position+1} / {items.length} · {reviewed} / {items.length} corrections consultées</div>
   <progress aria-label="Corrections consultées" value={reviewed} max={items.length} style={{width:'100%',height:7,accentColor:'#285a66'}}/>
   <form onSubmit={e=>{e.preventDefault();setShown(s=>({...s,[index]:true}));setConsulted(s=>({...s,[index]:true}))}}>
    <article className="exercise-card" style={{padding:'8px 0',margin:'4px 0'}}>
     <label htmlFor="wb-quiz-answer" style={{display:'block',fontWeight:600,...compact}}>{row.french}</label>
     <textarea key={index} id="wb-quiz-answer" className="answer-input" aria-label={'Ta traduction en '+language.name} placeholder={'Écris ta traduction en '+language.name+'…'} value={answer} onChange={e=>{const value=e.target.value;setAttempts(a=>({...a,[index]:value}))}} dir="auto" rows={2} style={{width:'100%',maxWidth:'none',boxSizing:'border-box',minHeight:45,padding:7,fontSize:14,resize:'vertical'}} autoComplete="off" spellCheck={false}/>
     <div style={buttons}><button type="submit" className="pg-jump" style={buttonStyle}>{isShown?'Comparer ma réponse':'Voir la correction'}</button>{isShown&&<Button onClick={()=>setShown(s=>({...s,[index]:false}))}>Masquer</Button>}</div>
     {isShown&&<div className="answer-feedback" aria-live="polite" style={{...compact,border:'1px solid #d6dfeb',borderRadius:4,padding:'6px 8px',background:'#f0f5f4'}}>
       <small><b>{str(row.source).startsWith('blank filled:')?'Traduction proposée':'Réponse attendue'}</b></small><Target row={row} language={language} audio={audio}/>{str(row.source).startsWith('blank filled:')&&<small className="muted">Traduction indicative ; d’autres formulations peuvent être correctes.{['tigrinya','pashto','wolof','sudanese','armenian','georgian','farsi'].includes(language.id)?' À confirmer avec un locuteur si nécessaire.':''}</small>}
       {rowsOf(row.alternatives).length>0&&<p style={compact}><small>Variantes : </small>{row.alternatives.join(' · ')}</p>}
       {answer.trim()&&<small>{match?'Ta réponse correspond au modèle.':'Compare avec le modèle ; une autre formulation peut être juste.'}</small>}
      </div>}
    </article>
   </form>
   <div style={buttons}>
    <Button disabled={position===0} onClick={()=>move(-1)}>← Précédente</Button>
    <Button disabled={position>=items.length-1} onClick={()=>move(1)}>Suivante →</Button>
    <Button onClick={newOrder}>Mélanger</Button>
    <Button onClick={reset}>Recommencer</Button>
   </div>
   {position===items.length-1&&reviewed===items.length&&<p className="muted" role="status">Toutes les corrections ont été consultées.</p>}
  </>}
 </section></main>
}
export function WorkbookVerbs({rows,language,audio}){
 const [query,setQuery]=useState(''),[limit,setLimit]=useState(30);
 const items=useMemo(()=>rowsOf(rows).map(verbRow).filter(r=>str(r.verb).trim()&&(str(r.target).trim()||str(r.forms).trim())),[rows]);
 const q=folded(query);
 const matches=useMemo(()=>items.map((r,i)=>({r,i,score:!q?0:folded(r.verb)===q?0:folded(r.verb).startsWith(q)?1:folded(r.verb).includes(q)?2:9})).filter(x=>x.score<9).sort((a,b)=>a.score-b.score||a.i-b.i),[items,q]);
 return <main className="content pg-ref"><section className="paper verb-dictionary" aria-label={'Dictionnaire de verbes '+language.name} style={{minWidth:0}}>
  <div className="section-kicker">{language.name} · Outil de référence</div>
  <h3 style={{margin:'4px 0'}}>Dictionnaire de verbes</h3>
  <label className="verb-search-label" htmlFor="wb-verb-search">Rechercher un verbe en français</label>
  <input id="wb-verb-search" className="verb-search-input" type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(30)}} placeholder="Ex. : manger, aider…" autoComplete="off"/>
  <div className="verb-search-meta" role="status">{q?matches.length+' résultat(s) pour « '+query.trim()+' »':items.length+' entrées'}</div>
  <div className="verb-results">{matches.slice(0,limit).map(({r,i})=><article className="verb-result" key={i} style={{padding:'6px 0'}}>
   <h4 style={{margin:'2px 0 5px',fontSize:14}}>{r.verb}</h4>
   {r.forms&&<p dir="auto" style={{...compact,marginBottom:6}}>{r.forms}</p>}<div className="verb-result-columns" style={{minWidth:0}}>
    {r.target&&<div style={{minWidth:0}}><span className="verb-column-label">{language.name}</span><Target row={r} language={language} audio={audio}/></div>}
    {r.french&&<div style={{minWidth:0}}><span className="verb-column-label">Français</span><p style={compact}>{r.french}</p></div>}
   </div>
  </article>)}</div>
  {!matches.length&&<p className="muted">Aucun verbe trouvé. Essaie une forme plus courte.</p>}
  {matches.length>limit&&<Button onClick={()=>setLimit(n=>n+30)}>Afficher plus ↓</Button>}
 </section></main>
}
const grammarLabels={
 'NUMBERS':'NOMBRES','Short Forms':'Formes courtes','Singular Form':'Singulier','Dual Form':'Duel','Masculine':'Masculin','Feminine':'Féminin','Plural':'Pluriel','Masculine Singular':'Masculin singulier','Feminine Singular':'Féminin singulier','ADJECTIVES':'ADJECTIFS','Possessive Pronouns':'Pronoms possessifs','INTERROGATIVES':'INTERROGATIFS','TIME VOCABULARY':'VOCABULAIRE DU TEMPS','Days of the Week':'Jours de la semaine','Months of the Year':'Mois de l’année','The Seasons':'Les saisons','Time Expressions':'Expressions de temps','EXPRESSIONS':'EXPRESSIONS','Present Tense':'Présent','Past Tense':'Passé','Future Tense':'Futur','Examples FUTURE :':'Exemples au futur :','Some Irregular Imperatives':'Impératifs irréguliers','IMPERATIVE':'IMPÉRATIF','CONDITIONNAL':'CONDITIONNEL','Conjunctions':'Conjonctions','Other Expressions':'Autres expressions','At the store':'Au magasin','Spices':'Épices','A t the Butcher’s':'Chez le boucher','Bargaining Expressions':'Expressions de marchandage','Colors':'Couleurs','Food':'Aliments','At a Café':'Au café',
 'number (full form) + d (د) + plural noun with definite article':'nombre (forme pleine) + d (د) + nom pluriel avec article défini',
 'number (short form) + plural noun (no definite article)':'nombre (forme courte) + nom pluriel (sans article défini)',
 'For numbers 11 thru 19, we can combine a number and a noun like this:':'Pour les nombres 11 à 19, on combine le nombre et le nom ainsi :',
 'number +  + singular noun (no definite article)':'nombre +  + nom singulier (sans article défini)',
 'number + t (ت) + singular noun':'nombre + t (ت) + nom singulier',
 'REGULARS :  مزيان (m) مزيانة (f) مزيانين (m,pl) مزيانات (f,pl)':'RÉGULIERS :  مزيان (m) مزيانة (f) مزيانين (m,pl) مزيانات (f,pl)',
 'IRREGULARS (I → A in pl) قديم (m) قديمة (f) قدام (m&f pl)':'IRRÉGULIERS (I → A au pluriel) قديم (m) قديمة (f) قدام (m&f pl)',
 'COMPARATIVES : withdraw ي  OR replace ي or و  by ى':'COMPARATIFS : supprimer ي OU remplacer ي ou و par ى',
 'SUPERLATIVES : ال or أ':'SUPERLATIFS : ال ou أ',
 'To want to  FUTURE : غادي + V *(variation f and pl) **(variation « ga »)':'Vouloir / FUTUR : غادي + V *(variations féminin et pluriel) **(variante « ga »)',
 'Using the Participle غادي to Mean “Going”':'Participe غادي au sens d’« aller »',
 'DIFFERENT FROM “GADI” used for current action present (not auxiliary verb but participle)':'Différent de « GADI » pour une action présente en cours (participe, non auxiliaire)',
 'To like (equivalent please me)':'Aimer (équivalent de « me plaire »)',
 'Type I Conditional: A Possible Condition in the Present/Future ( إلا)':'Conditionnel I : condition possible au présent ou au futur ( إلا)',
 'Type II Conditional: An Impossible Condition in the Past/Present (كون)':'Conditionnel II : condition impossible au passé ou au présent (كون)',
 'PREPOSITION “ ل ” means « to, for »':'Préposition « ل » : à, pour',
 'PREPOSITION “ على ” means “on,” “about,” “to,” “at,”':'Préposition « على » : sur, à propos de, à',
 'PREPOSITION “ معَ ” means « with »':'Préposition « معَ » : avec',
 'PREPOSITION “ف ” means “in,” “about,” “at,” “on,”':'Préposition « ف » : dans, à propos de, à, sur',
 'This preposition, with pronouns, can also have the meaning of the verb “to be.”':'Avec des pronoms, cette préposition peut aussi avoir le sens du verbe « être ».',
 'And sometimes it takes the meaning of “to have” in the expression “to have in it/them.”':'Parfois, elle a le sens d’« avoir » dans l’expression « avoir dedans ».',
 'PREPOSITION “ ب” means « with », but also « by, in, about, for »':'Préposition « ب » : avec, mais aussi par, dans, à propos de, pour',
 'When negated = “no longer, not anymore”':'À la forme négative : « ne… plus »',
 'This conjunction requires the present tense without the prefix ka (كَـ), even if the past is referred to.':'Cette conjonction requiert le présent sans le préfixe ka (كَـ), même pour évoquer le passé.'
};
function GrammarCellText({value}) {
 const translated=grammarLabels[value];
 return translated?<span title={'Texte source : '+value}>{translated}</span>:value;
}
function GrammarSection({entry,depth=0}){
 return <section className="method-study-section" style={{margin:'8px 0',overflowWrap:'anywhere'}}>
 {entry.title&&<h4 style={{margin:'3px 0',fontSize:depth?13:14}}>{entry.title}</h4>}
 {entry.text&&<p dir="auto" style={compact}>{entry.text}</p>}
 {rowsOf(entry.tableRows).length>0&&<div className="supplementary-table-wrap" style={{overflowX:'auto',maxWidth:'100%'}}><table className="supplementary-table" style={{fontSize:12,width:'100%'}}>
  <tbody>{entry.tableRows.map(r=><tr key={r.sourceRow}>{r.cells.map(c=>{const Tag=c.header?'th':'td';return <Tag key={c.column} dir="auto" colSpan={c.colSpan||1} rowSpan={c.rowSpan||1} style={{whiteSpace:'pre-wrap',verticalAlign:'top',fontWeight:c.bold||c.header?600:400,background:c.header?'#e7efef':undefined,color:'#253d50'}}><GrammarCellText value={c.text}/></Tag>})}</tr>)}</tbody>
 </table></div>}
 {rowsOf(entry.rows).length>0&&<div className="supplementary-table-wrap" style={{overflowX:'auto',maxWidth:'100%'}}><table className="supplementary-table" style={{fontSize:12,width:'100%'}}>
  {rowsOf(entry.headers).length>0&&<thead><tr>{entry.headers.map((v,i)=><th key={i} scope="col" dir="auto">{v}</th>)}</tr></thead>}
  <tbody>{entry.rows.map((r,i)=><tr key={i}>{(Array.isArray(r)?r:[r]).map((v,j)=><td key={j} dir="auto" style={{whiteSpace:'pre-wrap',verticalAlign:'top'}}>{v}</td>)}</tr>)}</tbody>
 </table></div>}
 {rowsOf(entry.sections).map((child,i)=><GrammarSection key={i} entry={child} depth={depth+1}/>)}
 </section>
}
export function WorkbookDarijaGrammar({sections}){
 const [selected,setSelected]=useState('all');
 const all=rowsOf(sections);
 return <main className="content pg-ref"><section className="paper" aria-label="Grammaire du darija" style={{minWidth:0}}>
  <div className="section-kicker">Darija · Outil de référence</div><h3 style={{margin:'4px 0'}}>Grammaire</h3><p className="muted" style={compact}>Rubriques du classeur, intitulés traduits en français. Les exemples et formulations d’origine restent conservés.</p>
  {!rowsOf(sections).length&&<p className="muted">Aucune rubrique disponible.</p>}
  {all.length>0&&<><label htmlFor="wb-grammar-select" className="verb-search-label">Rubrique</label><select id="wb-grammar-select" value={selected} onChange={e=>setSelected(e.target.value)} style={{width:'100%',padding:6,fontSize:13,maxWidth:'100%',border:'1px solid #cfdedd',borderRadius:4}}><option value="all">Toutes les rubriques</option>{all.map((entry,i)=><option key={i} value={str(entry.id??i)}>{entry.title}</option>)}</select></>}
  {all.map((entry,i)=>selected==='all'?<details key={i} style={{margin:'6px 0',borderBottom:'1px solid #d6dfeb',padding:'4px 0'}}><summary style={{fontSize:14,fontWeight:600,cursor:'pointer'}}>{entry.title}</summary><GrammarSection entry={{...entry,title:''}}/></details>:str(entry.id??i)===selected?<GrammarSection key={i} entry={{...entry,title:''}}/>:null)}
 </section></main>
}
