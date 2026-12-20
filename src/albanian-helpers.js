const pairs=s=>s.trim().split('\n').map(l=>l.split('|'))
const situation=(v,d)=>({vocabulary:pairs(v),lines:pairs(d)})
const exercise=(title,rows)=>({title,rows:pairs(rows)})
const grammar=(title,text,rows)=>({title,text,rows:rows?pairs(rows):[]})
const unit=(n,sourcePages,sourceTitle,frTitle,sections)=>{
 const {dialogue,exercises,...rest}=sections
 return {id:'sq-les-'+n,level:'A0',sourceLessonNumber:n,title:'Unit '+n+' · '+frTitle,sourceTitle,sourcePages,...rest,dialogueSection:dialogue,exerciseGroups:exercises,dialogue:dialogue.lines.map(([speaker,original,fr])=>({speaker,original,fr})),vocabulary:[...rest.situations.flatMap(s=>s.vocabulary),...(rest.readingSection?.vocabulary||[]),...dialogue.vocabulary,...(dialogue.extra||[]).flatMap(e=>e.rows),...exercises.flatMap(g=>g.vocabulary||[])].map(([term,meaning])=>({term,meaning})),exercises:[]}
}
const tableGrammar=(title,text,headers,rows)=>({title,text,headers,rows:pairs(rows)})
export {pairs,situation,exercise,grammar,unit,tableGrammar}
