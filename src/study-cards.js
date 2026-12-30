export const STUDY_CARDS_KEY='polyglotte.study-cards.v1';
export const CARD_KINDS={phrase:'Phrase',vocabulary:'Vocabulaire',grammar:'Grammaire'};
const clean=value=>typeof value==='string'?value.replace(/\*\*([^*]+)\*\*/g,'$1').replace(/\*([^*]+)\*/g,'$1').trim():'';
function hash(text){
 let a=2166136261,b=5381;for(let i=0;i<text.length;i++){a=Math.imul(a^text.charCodeAt(i),16777619);b=Math.imul(b,33)^text.charCodeAt(i);}return (a>>>0).toString(36)+(b>>>0).toString(36);
}
export function normalizeCard(language,kind,front,back,extra='',lesson=''){
 front=clean(front);back=clean(back);extra=clean(extra);lesson=clean(lesson);
 if(!language||!CARD_KINDS[kind]||!front||!back||front===back)return null;
 return {id:language+'-'+kind+'-'+hash(JSON.stringify([front,back])),language,kind,front,back,extra,lesson};
}
export function grammarFields(g,i=0){
 const title=clean(Array.isArray(g)?g[0]:g?.title),example=clean(Array.isArray(g)?g[1]:g?.example),text=clean(typeof g==='string'?g:Array.isArray(g)?g[2]:g?.text??g?.explanation);
 if(!text)return null;
 // An untitled source note gets a short verbatim cue, not an invented explanation.
 const cue=title&&!/^\d+$/.test(title)?title:example||('Note '+(g?.number??i+1)+' : '+text.slice(0,55)+(text.length>55?'…':''));
 return {front:cue,back:text,extra:example&&example!==cue?example:''};
}
export function phraseFields(row){
 return Array.isArray(row)?{front:row[1],back:row.length>=4?row[3]:row[2],extra:row.length>=4?row[2]:''}:{front:row?.original??row?.term??row?.native,back:row?.fr??row?.meaning??row?.translation,extra:row?.latin??row?.transliteration};
}
export function vocabFields(row,allowFour=false){
 if(Array.isArray(row)){
  if(row.length===2)return {front:row[0],back:row[1],extra:''};
  if(row.length===3&&/^(nom|verbe|adjectif|adverbe|pronom|expression|salutation|préposition|conjonction|particule|interjection|numéral|article|locution)\b/i.test(clean(row[2])))return {front:row[0],back:row[1],extra:row[2]};
  if(row.length===3||(allowFour&&row.length===4))return {front:row[0],back:row[2],extra:row[1]};
  return null;
 }
 return {front:row?.term??row?.original??row?.native??row?.transliteration,back:row?.meaning??row?.fr??row?.translation,extra:row?.latin??row?.pronunciation??''};
}
export function collectLessonCards(language,lesson,item,base,basic,special=[]){
 const out=new Map();
 function add(kind,fields){if(!fields)return;const card=normalizeCard(language,kind,fields.front,fields.back,fields.extra,lesson);if(card&&!out.has(card.id))out.set(card.id,card);}
 function phrases(rows){if(Array.isArray(rows))rows.forEach(row=>add('phrase',phraseFields(row)));}
 function words(rows,allowFour=false){if(Array.isArray(rows))rows.forEach(row=>add('vocabulary',vocabFields(row,allowFour)));}
 function notes(rows){if(Array.isArray(rows))rows.forEach((g,i)=>add('grammar',grammarFields(g,i)));}
 function passage(s){if(!s||typeof s!=='object')return;phrases(s.lines);words(s.vocabulary);(s.extra||[]).forEach?.(passage);}
 if(base){phrases(base.dialogue);words(base.vocabulary);notes(base.grammar);}
 if(basic){phrases(basic.dialogue);(basic.sections||[]).forEach(s=>words(s.rows));notes(basic.notes);}
 if(item){
  phrases(item.dialogue);words(item.vocabulary,true);words(item.sourceVocabulary);
  (item.vocabularySections||[]).forEach(s=>words(s.rows));
  (item.vocabularyGroups||[]).forEach(s=>words(s.words));
  (item.situations||[]).forEach?.(passage);passage(item.dialogueSection);
  (item.dialogues||[]).forEach?.(passage);(item.readings||[]).forEach?.(passage);
  if(Array.isArray(item.sourceExtraDialogue))item.sourceExtraDialogue.forEach(row=>add('phrase',{front:row[0],extra:row[1],back:row[2]}));
  notes(item.sourceNotes?.length?item.sourceNotes:item.grammar);
 }
 // Legacy Darija tables have the French column first, contrary to other courses.
 special.forEach(row=>Array.isArray(row)&&add('vocabulary',{front:row[2],extra:row[1],back:row[0]}));
 return [...out.values()];
}
const DAY=86400000;
export function scheduleCard(card,rating,now=Date.now()){
 const previous=Math.max(0,Number(card.interval)||0);
 let interval,delay;
 if(rating==='again'){interval=0;delay=10*60000;}
 else if(rating==='hard'){interval=1;delay=DAY;}
 else if(rating==='easy'){interval=previous<3?3:Math.min(180,Math.max(7,Math.round(previous*2.7)));delay=interval*DAY;}
 else {interval=previous===0?1:previous===1?3:Math.min(180,Math.max(7,Math.round(previous*2)));delay=interval*DAY;}
 return {...card,interval,dueAt:now+delay,reviewedAt:now,reviews:(Number(card.reviews)||0)+1};
}
export function dueCards(cards,now=Date.now()){
 return cards.filter(c=>Number(c.dueAt)<=now).sort((a,b)=>a.dueAt-b.dueAt||a.createdAt-b.createdAt);
}
export function readCards(storage){
 try{
 const raw=JSON.parse(storage.getItem(STUDY_CARDS_KEY)||'[]');
 return Array.isArray(raw)?raw.filter(c=>c&&typeof c.id==='string'&&typeof c.language==='string'&&CARD_KINDS[c.kind]&&typeof c.front==='string'&&typeof c.back==='string'&&Number.isFinite(c.dueAt)):[];}
 catch{return [];}
}
