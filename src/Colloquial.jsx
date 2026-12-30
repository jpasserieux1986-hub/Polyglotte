import {FavoriteButton} from './StudyCards.jsx';
import {grammarFields,vocabFields} from './study-cards.js';
import React,{useState} from 'react';
import {frenchLabel} from './french-labels.js';
import {CulturePanel} from './Reference.jsx';

const sizes={fontSize:12,lineHeight:1.45,verticalAlign:'top',whiteSpace:'pre-wrap',overflowWrap:'anywhere'};
const clean=s=>String(s??'').replace(/\*\*/g,'').trim();
const Text=({text})=>String(text??'').split(/(\*\*[^*]+\*\*|\*[^*]+\*|\(litt\.[^)]*\))/g).map((part,i)=>part.startsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>:part.startsWith('*')?<em key={i}>{part.slice(1,-1)}</em>:part.startsWith('(litt.')?<em key={i}>{part}</em>:part);
function Audio({text,language,url}) {
 const native=({korean:'ko',indonesian:'id',thai:'th',khmer:'km',catalan:'ca',croatian:'hr',irish:'ga',finnish:'fi',pular:'ff',uzbek:'uz',darija:'ar',lithuanian:'lt',estonian:'et',latvian:'lv',fon:'fon'})[language.id]||'und';
 return <a className="original-line" lang={native} dir="auto" href={url(language.id,clean(text))} target="_blank" rel="noreferrer" aria-label="Écouter sur Google Traduction" style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',color:'#253d50',background:'transparent',boxShadow:'none',textDecoration:'none'}}><Text text={text}/> <small className="audio-link" aria-hidden="true">▶</small></a>;
}
function Pairs({rows=[],headers,language,url,audio=true}) {
 if(!rows.length)return null;
 const n=Math.max(...rows.map(r=>Array.isArray(r)?r.length:0));
 if(audio&&language.id==='darija'&&!headers&&n===3)return <div className="supplementary-table-wrap" style={{overflowX:'auto'}}><table className="supplementary-table" style={{tableLayout:'fixed',width:'100%'}}><thead><tr><th>Darija</th><th>Français</th></tr></thead><tbody>{rows.map((row,i)=><tr key={i}><td style={sizes}>{row[0]&&(/\p{Script=Arabic}/u.test(row[0])?<Audio text={row[0]} language={language} url={url}/>:<span className="original-line" dir="ltr"><Text text={row[0]}/></span>)}{row[1]&&<p className="transliteration" style={{margin:row[0]?'1px 0':'0',fontSize:12}}><Text text={row[1]}/></p>}</td><td style={sizes}><Text text={row[2]}/><FavoriteButton kind="vocabulary" front={row[0]} back={row[2]} extra={row[1]}/></td></tr>)}</tbody></table></div>;
 const labels=headers||(n===3?[language.name,'Prononciation','Français']:[language.name,'Français']);
 return <div className="supplementary-table-wrap" style={{overflowX:'auto'}}><table className="supplementary-table" style={{tableLayout:'fixed',width:'100%',minWidth:labels.length>=4?labels.length*105:undefined}}><thead><tr>{labels.map((h,i)=><th key={i} scope="col">{frenchLabel(h)}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{(Array.isArray(row)?row:[row]).map((cell,j)=><td key={j} style={sizes}>{j===0&&audio&&cell?<Audio text={cell} language={language} url={url}/>:<Text text={cell}/>}{j===0&&audio&&!headers&&row.length<=3&&<FavoriteButton kind="vocabulary" {...vocabFields(row)}/>}</td>)}</tr>)}</tbody></table></div>;
}
function Lines({rows=[],language,url,audio=true}) {
 return <div className="dialogue-list">{rows.map((row,i)=>{
 const [who,term,latin,fr]=row.length>=4?row:[row[0],row[1],'',row[2]];
 return <article className="dialogue-line dialogue-line-bilingual" key={i}><div className="line-meta"><span className="line-number">{String(i+1).padStart(2,'0')}</span>{who&&<span className="speaker">{who}</span>}<FavoriteButton front={term} back={fr} extra={latin}/></div><div className="language-column">{audio?<Audio text={term} language={language} url={url}/>:<span className="original-line" style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",color:"#253d50"}}><Text text={term}/></span>}{latin&&language.id!=='catalan'&&<p className="transliteration" dir="ltr"><Text text={latin}/></p>}</div><p className="french-line" style={{whiteSpace:'pre-wrap'}}><Text text={fr}/></p></article>;
 })}</div>;
}
function Passage({section,language,url}) {
 return <section className="method-study-section" style={{marginTop:8}}>
 {section.title&&<h4 className="method-inline-title">{section.title}{section.frTitle&&section.frTitle!==section.title&&<span> · {section.frTitle}</span>}</h4>}
 {section.label&&!section.title&&<h4>{frenchLabel(section.label)}</h4>}
 {section.context&&<p style={sizes}><Text text={section.context}/></p>}{section.text&&<p style={sizes}><Text text={section.text}/></p>}
 <Lines rows={section.lines||[]} language={language} url={url} audio={section.audio!==false}/>
 {section.vocabulary?.length>0&&<><h4>Vocabulaire</h4><Pairs rows={section.vocabulary} language={language} url={url}/></>}
 {section.note&&<p className="muted" style={sizes}><Text text={section.note}/></p>}
 {section.rows?.length>0&&<Pairs rows={section.rows} headers={section.headers} language={language} url={url} audio={section.audio!==false&&section.tableAudio!==false}/>}
 {section.extra?.map((e,i)=><Passage key={i} section={e} language={language} url={url}/>)}
 </section>;
}
function balticSectionKind(s) {
 const label=String(s.title||'').toLocaleLowerCase('fr');
 if(/^(dialogue|conversation)/.test(label))return 'dialogue';
 if(/^(vocabulaire|lexique)/.test(label))return 'vocabulary';
 if(/^(grammaire|en pratique|mise en pratique|langue|prononciation)/.test(label))return 'grammar';
 if(/exercice|^(corrigé|révision|questions)/.test(label))return 'exercise';
 if(/^(clin d[’']œil|culture|repères culturels)/.test(label))return 'culture';
 return 'reading';
}
function LatvianExercise({section,language,url,index}){
 const separateAnswers=section.audio===false||/corrigé|proverbes/i.test(section.title||'');
 const rows=section.rows||[];
 return <section className="method-study-section" style={{marginTop:8}}>
 <h4>{frenchLabel(section.title)}</h4>{section.text&&<p style={sizes}><Text text={section.text}/></p>}
 <Lines rows={section.lines||[]} language={language} url={url} audio={section.audio!==false}/>
 {rows.map((r,j)=><article className="exercise-card" key={j}><p style={sizes}><Text text={r[0]}/></p>{r.length>2&&r[1]&&<p className="transliteration"><Text text={r[1]}/></p>}{!separateAnswers&&r.length>2&&r[2]&&<p className="french-line"><Text text={r[2]}/></p>}<textarea aria-label={'Ma réponse '+(index+1)+'-'+(j+1)} placeholder="Votre réponse…" rows={2} style={{width:'100%',boxSizing:'border-box',fontSize:12}}/>{separateAnswers&&r.at(-1)&&r.length>1&&<details><summary>Voir la correction ou la traduction</summary><p className="answer-feedback correct" style={sizes}><Text text={r.at(-1)}/></p></details>}</article>)}
 {!rows.length&&<textarea aria-label={'Ma réponse '+(index+1)} placeholder="Votre réponse…" rows={4} style={{width:'100%',boxSizing:'border-box',fontSize:12}}/>}
 </section>;
}
function LatvianGroup({sections,tab,language,url}){
 return <>{sections.filter(s=>balticSectionKind(s)===tab).map((s,i)=>tab==='exercise'?(/^corrigé/i.test(s.title||'')?<details key={i} className="lesson-source-details"><summary>Afficher {s.title.toLocaleLowerCase('fr')}</summary><Passage section={s} language={language} url={url}/></details>:<LatvianExercise key={i} section={s} language={language} url={url} index={i}/>):<Passage key={i} section={{...s,tableAudio:tab!=='grammar'}} language={language} url={url}/>)}</>;
}
export default function Colloquial({item,language,url}) {
 const fon=language.id==='fon';
 const latvianSections=language.id==='latvian'&&Array.isArray(item.chapterTabs)&&item.chapterTabs.length?item.chapterTabs:null;
 const sourceSituations=item.situations||[];
 const hasMain=Boolean(item.dialogues?.length||item.dialogueSection?.lines?.length);
 const dialogue=fon?[{title:item.sourceTextKind==='reading'?'Texte':'Dialogue',lines:item.dialogue||[]}]:item.dialogues?.length?item.dialogues:item.dialogueSection?.lines?.length?[item.dialogueSection]:sourceSituations.length?sourceSituations:item.dialogue?.length?[{lines:item.dialogue}]:[];
 const readings=item.readings?.length?item.readings:item.readingSection?[item.readingSection]:[];
 const situations=hasMain?sourceSituations:[];
 const grammar=item.grammar?.length?item.grammar:item.sourceNotes||[];
 const exercises=item.exerciseGroups||[];
 const vocab=item.vocabulary||[];
 const exactThree=['finnish','pular'].includes(language.id);
 const tabs=exactThree?[['dialogue','Dialogue'],['grammar',language.id==='finnish'?'Bon à savoir':'Grammaire'],['exercise','Exercices']]:[dialogue.length&&['dialogue','Dialogue'],situations.length&&['situations','Situations'],readings.length&&['reading','Lecture'],grammar.length&&['grammar','Grammaire'],(vocab.length||item.vocabularySections?.length)&&['vocabulary','Vocabulaire'],exercises.length&&['exercise','Exercices'],item.cultureNotes?.length&&['culture','Clin d’œil']].filter(Boolean);
 const customTabs=language.id==='uzbek'&&Array.isArray(item.chapterTabs)&&item.chapterTabs.length?item.chapterTabs.map((s,i)=>['chapter-'+i,frenchLabel(s.title)||'Partie '+(i+1)]):null;
 const fonTabs=[['vocabulary','Vocabulaire et Expressions'],['grammar','Grammaire'],['dialogue',item.sourceTextKind==='reading'?'Texte':'Dialogue'],['culture','Clin d’œil'],['exercise','Exercices']];
 const lvTabs=latvianSections?[['dialogue','Dialogue'],['grammar','Grammaire'],['vocabulary','Vocabulaire'],['reading','Lecture'],['exercise','Exercices'],['culture','Clin d’œil']].filter(([id])=>latvianSections.some(s=>balticSectionKind(s)===id)):null;
 const visibleTabs=fon?fonTabs:lvTabs||customTabs||tabs;
 const [tab,setTab]=useState(visibleTabs[0]?.[0]||'dialogue'),[answers,setAnswers]=useState({});
 const [pocketSearch,setPocketSearch]=useState(''),[pocketLimit,setPocketLimit]=useState(100);
 const fold=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('fr');
 const pocketQuery=fold(pocketSearch.trim());
 const pocketSections=item.lexicon? (item.vocabularySections||[]).map(section=>({...section,rows:(section.rows||[]).filter(r=>r.some(v=>fold(v).includes(pocketQuery)))})).filter(s=>s.rows.length):item.vocabularySections||[];
 const pocketTotal=pocketSections.reduce((n,s)=>n+s.rows.length,0);
 let pocketRemaining=pocketLimit;
 const shownPocketSections=item.lexicon?pocketSections.map(s=>{const rows=s.rows.slice(0,Math.max(0,pocketRemaining));pocketRemaining-=rows.length;return {...s,rows}}).filter(s=>s.rows.length):pocketSections;

 return <section className="supplementary-workspace colloquial-workspace" style={{minWidth:0}}>
 <nav className="tabs" aria-label={'Rubriques du manuel de '+language.name.toLowerCase()}>{visibleTabs.map(([id,label])=><button type="button" className={tab===id?'active':''} aria-pressed={tab===id} key={id} onClick={()=>setTab(id)}>{label}</button>)}</nav>
 {latvianSections?<section className="paper" style={{minWidth:0}}><LatvianGroup sections={latvianSections} tab={tab} language={language} url={url}/><details className="lesson-source-details"><summary>Source du document</summary><p>{item.sourcePages&&'Pages '+item.sourcePages} · {item.pronunciationNote}</p>{item.sourceAuditNotes&&<p>{Array.isArray(item.sourceAuditNotes)?item.sourceAuditNotes.join(' · '):item.sourceAuditNotes}</p>}</details></section>:tab==='culture'?<CulturePanel language={language.id} item={item}/>:<section className="paper" style={{minWidth:0}}>
 {item.pocketGuide&&item.arabicScriptStatus&&<p className="muted" style={sizes}>{item.arabicScriptStatus}</p>}
 {customTabs&&tab.startsWith('chapter-')&&<Passage section={item.chapterTabs[Number(tab.slice(8))]} language={language} url={url}/>}
 {!item.gapOriginalNote&&item.partialNotes&&<p className="muted" role="note">{String(item.partialNotes)}</p>}{tab==='dialogue'&&item.introduction&&<p className="muted" style={sizes}><Text text={item.introduction}/></p>}
 {tab==='dialogue'&&item.sourceNativeScriptStatus&&<p className="muted" style={sizes}><Text text={item.sourceNativeScriptStatus==='reconstructed from printed romanization'?'Graphie thaïe reconstituée à partir de la romanisation imprimée.':frenchLabel(item.sourceNativeScriptStatus)}/></p>}{fon&&tab==='dialogue'&&<p className="muted" style={sizes}>Le texte du manuel est conservé ; traduction française proposée lorsque non imprimée. Google Traduction accepte le fon, mais la lecture vocale dépend de la langue.</p>}{tab==='dialogue'&&item.pronunciationSource&&<p className="muted" style={sizes}>{item.pronunciationSource}</p>}{tab==='dialogue'&&item.romanizationNote&&<p className="muted" style={sizes}>{item.romanizationNote}</p>}{tab==='dialogue'&&dialogue.map((s,i)=><Passage section={s} language={language} url={url} key={i}/>)}
 {tab==='dialogue'&&exactThree&&situations.map((s,i)=><Passage section={s} language={language} url={url} key={'s'+i}/>)}
 {tab==='dialogue'&&exactThree&&readings.map((s,i)=><Passage section={s} language={language} url={url} key={'r'+i}/>)}
 {tab==='dialogue'&&exactThree&&vocab.length>0&&<><h4>Vocabulaire</h4><Pairs rows={vocab} language={language} url={url}/></>}
 {tab==='dialogue'&&exactThree&&item.vocabularySections?.map((s,i)=><section key={'v'+i}><h4>{frenchLabel(s.title)||'Vocabulaire'}</h4>{s.text&&<p style={sizes}><Text text={s.text}/></p>}<Pairs rows={s.rows||[]} headers={s.headers} language={language} url={url}/></section>)}
 {tab==='situations'&&situations.map((s,i)=><Passage section={s} language={language} url={url} key={i}/>)}
 {tab==='reading'&&readings.map((s,i)=><Passage section={s} language={language} url={url} key={i}/>)}
 {tab==='grammar'&&!grammar.length&&<p className="muted">Aucune rubrique grammaticale distincte dans le document pour cette partie.</p>}
 {tab==='grammar'&&grammar.map((s,i)=><section key={i} className="method-study-section" style={{marginTop:8}}><h4>{s.number!=null?s.number+'. ':''}{frenchLabel(s.title)||(language.id==='finnish'?'Bon à savoir':'Grammaire')}<FavoriteButton kind="grammar" {...grammarFields(s,i)}/></h4>{s.text&&<p style={sizes}><Text text={s.text}/></p>}{s.example&&<p style={sizes}><Text text={s.example}/></p>}<Pairs rows={s.rows||[]} headers={s.headers} language={language} url={url} audio={false}/>{s.lines?.length>0&&<Lines rows={s.lines} language={language} url={url}/>}</section>)}
 {tab==='grammar'&&exactThree&&item.cultureNotes?.length>0&&<section style={{marginTop:8}}><h4>Repères culturels</h4>{item.cultureNotes.map((n,i)=><article key={i} style={{margin:'6px 0'}}><h4>{n.title||'Repère culturel'}</h4><p style={sizes}><Text text={n.text}/></p>{n.pages&&<small className="muted">Source : {Array.isArray(n.pages)?n.pages.join(', '):n.pages}</small>}</article>)}</section>}
 {tab==='vocabulary'&&<>{item.lexicon&&<><input aria-label="Rechercher dans le lexique" type="search" dir="auto" value={pocketSearch} onChange={e=>{setPocketSearch(e.target.value);setPocketLimit(100)}} placeholder="Mot, expression ou transcription…" style={{width:'100%',boxSizing:'border-box',margin:'6px 0',padding:7,fontSize:13}}/><p className="muted" role="status">{pocketTotal} résultat(s) du lexique</p></>}<Pairs rows={vocab} language={language} url={url}/>{shownPocketSections.map((s,i)=><section key={i}><h4>{frenchLabel(s.title)||'Vocabulaire'}</h4>{s.text&&<p style={sizes}><Text text={s.text}/></p>}<Pairs rows={s.rows||[]} headers={s.headers} language={language} url={url}/></section>)}{item.lexicon&&pocketTotal>pocketLimit&&<button type="button" onClick={()=>setPocketLimit(n=>n+100)}>Voir plus de résultats ↓</button>}{fon&&!vocab.length&&!item.vocabularySections?.length&&<p>Aucune section de vocabulaire fournie.</p>}</>}
 {tab==='exercise'&&!exercises.length&&<p className="muted">Aucun exercice fourni dans le document pour cette partie.</p>}
 {tab==='exercise'&&<>{item.answerPages&&<p className="muted">Corrigé du manuel : {Array.isArray(item.answerPages)?item.answerPages.join(', '):item.answerPages}. Les consignes et les traductions anglaises sont adaptées au français.</p>}{item.sourceAnswerNotes?.map((n,i)=><p key={i} className="muted"><Text text={n}/></p>)}{exercises.map((g,i)=><section key={i} style={{marginTop:10}}><h4>{frenchLabel(g.title)||'Exercice '+(i+1)}</h4>{g.example&&<p style={sizes}><Text text={g.example}/></p>}{g.note&&<p style={sizes}><Text text={g.note}/></p>}<Pairs rows={g.vocabulary||[]} language={language} url={url}/><Pairs rows={g.choices||[]} headers={['Option','Choix']} language={language} url={url} audio={false}/>{(g.rows||[]).map((r,j)=>{
 const prompt=Array.isArray(r)?r[0]:r.prompt, solution=Array.isArray(r)?r[1]:r.solution;
 const key=i+'-'+j, inputId=item.id+'-answer-'+key;
 return <article className="exercise-card" key={key}><label htmlFor={inputId} style={{...sizes,display:'block',marginBottom:6}}>{j+1}. <Text text={prompt}/></label><textarea id={inputId} className="answer-input" rows={String(prompt).length>180?4:2} style={{width:'100%',boxSizing:'border-box',fontSize:12}} placeholder="Votre réponse…" value={answers[key]||''} onChange={e=>setAnswers(a=>({...a,[key]:e.target.value}))}/>{solution?<details style={{marginTop:6}}><summary>Voir la correction</summary><p className="answer-feedback correct" style={sizes}><Text text={solution}/></p></details>:<p className="muted">Corrigé non fourni dans le document.</p>}</article>;
 })}</section>)}</>}
 <details className="lesson-source-details"><summary>{item.gapOriginalNote?"Informations sur la leçon":"Source du document"}</summary>{item.gapOriginalWhole?<p>Complément pédagogique</p>:item.gapOriginalNote?<p>Source et compléments pédagogiques</p>:null}{!item.gapOriginalWhole&&<p>{item.sourceBook||item.sourcePdf||('Colloquial '+language.name)} · Unité {item.sourceLessonNumber}{item.sourceTitleLanguage==='en'&&item.sourceTitle?' · '+item.sourceTitle:''}{item.sourcePages&&' · '+(Array.isArray(item.sourcePages)?item.sourcePages.join(', '):item.sourcePages)}</p>}{item.gapOriginalNote&&item.partialNotes&&<p>{item.partialNotes}</p>}{(item.sourceTranslationStatus||item.translationNote)&&<p>{item.sourceTranslationStatus||item.translationNote}</p>}{item.sourceLimitations&&<p style={sizes}><Text text={Array.isArray(item.sourceLimitations)?item.sourceLimitations.join(' · '):item.sourceLimitations}/></p>}{item.sourceAuditNotes&&<p style={sizes}>{Array.isArray(item.sourceAuditNotes)?item.sourceAuditNotes.join(" · "):item.sourceAuditNotes}</p>}</details>
 </section>}
 </section>;
}




