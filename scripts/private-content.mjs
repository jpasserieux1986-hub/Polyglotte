import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises';
import { createDecipheriv, createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const rawKey=process.env.POLYGLOTTE_OVERLAY_KEY_V2;
if(!rawKey){if(process.env.VERCEL)throw new Error('Private content key unavailable for Vercel build.');console.log('Polyglotte: no private content configured; keeping base modules.');process.exit(0);}
const here=new URL('.',import.meta.url);
const key=Buffer.from(rawKey,'base64');assert.equal(key.length,32,'Invalid private overlay key');
const envelope=JSON.parse(await readFile(new URL('polyglotte-private-overlay.enc',here),'utf8'));assert.equal(envelope.version,2);
const decipher=createDecipheriv('aes-256-gcm',key,Buffer.from(envelope.nonce,'base64'));
decipher.setAAD(Buffer.from('Polyglotte private overlay v2'));decipher.setAuthTag(Buffer.from(envelope.tag,'base64'));
const gz=Buffer.concat([decipher.update(Buffer.from(envelope.data,'base64')),decipher.final()]);
const payload=JSON.parse(gunzipSync(gz));assert.equal(payload.version,2);
const files=Object.entries(payload.modules);assert.equal(files.length,7);
const exported={};
for(const [file,spec] of files){
 assert(/^[a-z-]+$/.test(file)&&/^[A-Za-z][A-Za-z0-9]+$/.test(spec.exportName),'Invalid private overlay module');
 const url=new URL('../src/'+file+'.js',here);
 let raw=await readFile(url);
 const blobSha=bytes=>createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex');
 let importUrl=url.href;
 if(blobSha(raw)!==spec.sha&&file==='bulgarian-supplementary'){
   // The public branch may receive independently prepared Bulgarian source edits.
   // Preserve the branch changes, but load the exact pinned base for the already
   // source-audited private overlay; no duplicate public source text is added.
   const pinned=JSON.parse(await readFile(new URL('polyglotte-private-base-bg-0015.enc',here),'utf8'));
   assert.equal(pinned.version,1);assert.equal(pinned.file,file);
   const pinKey=Buffer.from(process.env.POLYGLOTTE_OVERLAY_KEY_L0015||'','base64');assert.equal(pinKey.length,32);
   const pinDecipher=createDecipheriv('aes-256-gcm',pinKey,Buffer.from(pinned.nonce,'base64'));
   pinDecipher.setAAD(Buffer.from('Polyglotte private base Bulgarian'));
   pinDecipher.setAuthTag(Buffer.from(pinned.tag,'base64'));
   raw=gunzipSync(Buffer.concat([pinDecipher.update(Buffer.from(pinned.data,'base64')),pinDecipher.final()]));
   assert.equal(blobSha(raw),spec.sha,'Pinned Bulgarian base mismatch');
   importUrl='data:text/javascript;base64,'+raw.toString('base64');
   console.log('Polyglotte: preserved independent public Bulgarian edits; using authenticated source-audited private base.');
 }
 assert.equal(blobSha(raw),spec.sha,'Source changed since private overlay was prepared: '+file);
 const source=(await import(importUrl))[spec.exportName];
 assert(Array.isArray(source));assert.equal(source.length,spec.lessonCount);
 const seen=new Set();
 const next=source.map(item=>{
   const patch=spec.changes[item.id];if(!patch)return item;
   assert(!seen.has(item.id));seen.add(item.id);
   assert(Object.keys(patch).every(k=>k!=='id'&&k!=='sourceLessonNumber'),'Immutable field in private overlay');
   const row={...item,...patch};
   assert(Array.isArray(row.dialogue),'Missing dialogue after private overlay');
   return row;
 });
 assert.equal(seen.size,Object.keys(spec.changes).length,'Private overlay IDs not found');
 const append=spec.append||[];
 assert(Array.isArray(append),'Invalid appended method entries');
 const ids=new Set(next.map(x=>x.id));
 for(const item of append){
   assert(item&&typeof item.id==='string'&&!ids.has(item.id),'Duplicate appended lesson: '+item?.id);
   assert(Number.isInteger(item.sourceLessonNumber)&&item.sourceLessonNumber>0&&typeof item.title==='string','Invalid appended method');
   assert(Array.isArray(item.dialogue)&&Array.isArray(item.exercises),'Invalid appended lesson sections');
   ids.add(item.id);next.push(item);
 }
 exported[spec.exportName]=next;
 const lines=next.filter(x=>!x.isReview).reduce((n,x)=>n+(x.dialogue?.length||0),0);
 console.log('Polyglotte: '+file+' updated '+seen.size+' entries; '+lines+' dialogue rows.');
}
const allowedExtras=['xhosaSupplementaryLessons','shonaSupplementaryLessons','zuluSupplementaryLessons','hausaCourse','farsiCourse'];
const extra=payload.extraExports||{};
for(const name of allowedExtras){
 const value=extra[name]??(name.endsWith('Lessons')?[]:{});
 assert(typeof value==='object'&&value!==null,'Invalid new language data');
 if(name.endsWith('Lessons')){
   assert(Array.isArray(value));
   const ids=new Set();
   for(const lesson of value){assert(typeof lesson.id==='string'&&!ids.has(lesson.id),'Invalid new lesson ID');ids.add(lesson.id);assert(Array.isArray(lesson.dialogue)&&Array.isArray(lesson.exercises),'Missing method sections');}
 }
 exported[name]=value;
 if(name.endsWith('Lessons'))console.log('Polyglotte: '+name+' '+value.length+' source lessons.');
 else console.log('Polyglotte: '+name+' '+Object.values(value).reduce((n,l)=>n+Object.keys(l).length,0)+' original lessons.');
}
assert(Object.keys(extra).every(k=>allowedExtras.includes(k)),'Unexpected extra language export');
// Private additions are independently encrypted so subsequent work does not
// need access to earlier secret keys. Vercel builds decrypt each layer in order.
// Existing public base modules are read without changing their source bytes;
// source-fidelity corrections to these courses can be applied privately.
for(const [file,name] of [['german-supplementary','germanSupplementaryLessons'],['greek-supplementary','greekSupplementaryLessons'],['portuguese-supplementary','portugueseSupplementaryLessons']]){
 const source=(await import(new URL('../src/'+file+'.js',here).href))[name];assert(Array.isArray(source),'Missing method '+name);exported[name]=source;
}
exported.darijaSourceMeta={questionDetails:{},vocabularyPatches:{},sourceExercisePatches:{}};
exported.originalCourseAdditions={};
exported.albanianMethodAdditions=[];
exported.albanianReadingAdditions=[];
exported.georgianCourseData=(await import(new URL('../src/kaContent.js',here).href)).default;
exported.georgianSourceLatin={};
exported.originalCourseMetadata={titles:{},corrections:[]};
exported.russianSupplementaryBase=(await import(new URL('../src/russian-supplementary.js',here).href)).russianSupplementaryLessons;
exported.romanianSupplementaryLessons=[];
exported.turkishSupplementaryAdditions=[];
exported.russianSupplementaryAdditions=[];
exported.cultureNotes={};
exported.newSourceMethods={};
exported.basicsData={};
exported.pronunciationData={};
exported.workbookData={quizzes:{},verbs:{},darijaGrammar:[]};
exported.greekVerbTable={sections:[]};
const layers=(await readdir(here)).filter(name=>/^polyglotte-private-layer-\d{4}\.enc$/.test(name)).sort();
const patchable=new Set(['sourceNotes','exercises','partialNotes','subtitle','sourceLimitations','notesStatus','partial','sourceUnpairedFrench','introduction','course','sourceRefs','sourceInlineRefs','rowNumbers','pronunciationStatus','fillExercises','sourceOtherExercises','sourceTitleRefs','titleGloss','sourceTitleLatin','missingPrintedPages','title','dialogue','sourceTitleInlineRefs','sourceTitle','missingSourcePages','sourcePages','dialogueTitle','dialogueTitleFrench','sourcePhysicalPages','sourcePronunciationNotes','isReview','grammar','sourcePrintedPages','leaves','sourcePronunciation','sourcePronunciationPages','missingAnchorNumbers','sourceAnchorReconstructedNumbers','sourcePronunciationStatus','sourceContext','sourceEditorialNote','sourceAdditionalReading','sourceGrammarRecap','sourceUnpairedCorrections','writingPractice','sourceMethodNotes','titleOriginal','pronunciationNotes']);
for(const file of layers){
 const layerNo=file.match(/(\d{4})\.enc$/)[1];
 const envKey='POLYGLOTTE_OVERLAY_KEY_L'+layerNo;
 const layerKey=Buffer.from(process.env[envKey]||'','base64');
 assert.equal(layerKey.length,32,'Missing private layer key '+layerNo);
 const packet=JSON.parse(await readFile(new URL(file,here),'utf8'));
 assert.equal(packet.version,3);assert.equal(packet.layer,layerNo);
 const d=createDecipheriv('aes-256-gcm',layerKey,Buffer.from(packet.nonce,'base64'));
 d.setAAD(Buffer.from('Polyglotte private layer '+layerNo));
 d.setAuthTag(Buffer.from(packet.tag,'base64'));
 let ciphertext;
 if(Array.isArray(packet.parts)){
  assert(packet.parts.length>0&&packet.parts.length<128&&new Set(packet.parts).size===packet.parts.length&&packet.parts.every((part,i)=>part==='polyglotte-private-layer-'+layerNo+'.part-'+String(i).padStart(3,'0')+'.bin'),'Invalid encrypted layer parts '+layerNo);
  ciphertext=Buffer.concat(await Promise.all(packet.parts.map(part=>readFile(new URL(part,here)))));
 }else ciphertext=Buffer.from(packet.data,'base64');
 const ops=JSON.parse(gunzipSync(Buffer.concat([d.update(ciphertext),d.final()])));
 assert.equal(ops.version,3);assert.equal(ops.layer,layerNo);assert(Array.isArray(ops.operations));
 for(const op of ops.operations){
  assert(Object.hasOwn(exported,op.exportName),'Unknown private layer export');
  if(op.kind==='workbookData'){
   assert(op.exportName==='workbookData'&&op.data&&typeof op.data==='object','Invalid workbook data');
   const d=op.data, target=exported.workbookData;
   assert(!Object.keys(target.quizzes).length&&!Object.keys(target.verbs).length&&!target.darijaGrammar.length,'Unexpected workbook overwrite');
   assert(d.quizzes&&d.verbs&&Array.isArray(d.darijaGrammar)&&d.darijaGrammar.length,'Invalid workbook sections');
   for(const [language,rows] of Object.entries(d.quizzes)){
    assert(language!=='darija'&&Array.isArray(rows)&&rows.length<=360&&new Set(rows.map(r=>r.id)).size===rows.length&&rows.every(r=>typeof r.id==='string'&&typeof r.french==='string'&&r.french.trim()&&typeof r.target==='string'&&r.target.trim()),'Invalid workbook quiz '+language);
   }
   for(const [language,rows] of Object.entries(d.verbs))assert(Array.isArray(rows)&&rows.every(r=>typeof r.id==='string'&&typeof r.verb==='string'&&(typeof r.target==='string'||typeof r.forms==='string')),'Invalid workbook verbs '+language);
   exported.workbookData=d;
   continue;
  }
  if(op.kind==='workbookQuizRepair'){
   assert(op.exportName==='workbookData'&&Array.isArray(op.entries)&&op.entries.length===1,'Invalid workbook data repair');
   const {language,id,expected,replacement}=op.entries[0];assert(language==='pashto'&&id==='phr-106','Unexpected workbook repair');
   const row=exported.workbookData.quizzes[language].find(x=>x.id===id);
   assert(row&&JSON.stringify(row)===JSON.stringify(expected)&&row.source.startsWith('blank filled:')&&row.raw.normalize('NFC')===replacement.raw.normalize('NFC')&&row.french===replacement.french,'Unexpected existing workbook data');
   assert(Object.keys(row).every(k=>['target','latin','raw'].includes(k)||row[k]===replacement[k]),'Repair changed original translation');
   Object.assign(row,replacement);continue;
  }
  if(op.kind==='workbookQuizAdditions'){
   assert(op.exportName==='workbookData'&&op.quizzes&&typeof op.quizzes==='object','Invalid workbook additions');
   for(const [language,rows] of Object.entries(op.quizzes)){
    const dest=exported.workbookData.quizzes[language];assert(Array.isArray(dest)&&Array.isArray(rows)&&dest.length+rows.length<=360&&language!=='darija','Invalid workbook quiz addition language');
    const ids=new Set(dest.map(r=>r.id));
    for(const r of rows){assert(typeof r.id==='string'&&!ids.has(r.id)&&typeof r.french==='string'&&r.french.trim()&&typeof r.target==='string'&&r.target.trim(),'Duplicate or invalid workbook addition');ids.add(r.id);dest.push(r);}
    dest.sort((a,b)=>parseInt(a.id.replace('phr-',''),10)-parseInt(b.id.replace('phr-',''),10));
   }
   continue;
  }
  if(op.kind==='greekVerbTable'){
   assert(op.exportName==='greekVerbTable'&&op.table&&Array.isArray(op.table.sections)&&op.table.sections.length>0,'Invalid Greek verb table');
   assert(exported.greekVerbTable.sections.length===0,'Greek verb table must not be overwritten');
   for(const section of op.table.sections){
    assert(Array.isArray(section.columns)&&section.columns.length>0&&section.columns.every(c=>typeof c==='string')&&Array.isArray(section.rows)&&section.rows.length>0,'Invalid Greek verb section');
    for(const row of section.rows)assert(Number.isInteger(row.page)&&row.page>=282&&row.page<=288&&Array.isArray(row.cells)&&row.cells.length===section.columns.length&&row.cells.every(c=>typeof c==='string')&&(row.searchFrench==null||typeof row.searchFrench==='string')&&(row.searchGreek==null||typeof row.searchGreek==='string'),'Invalid Greek verb entry');
   }
   assert([282,283,284,285,286,287,288].every(p=>op.table.sections.some(section=>section.rows.some(row=>row.page===p))),'Greek verb pages incomplete');
   exported.greekVerbTable=op.table;console.log('Polyglotte: Greek verb table '+op.table.sections.reduce((n,s)=>n+s.rows.length,0)+' entries.');continue;
  }
  if(op.kind==='originalGapInsertGerman'){
   assert(op.exportName==='germanSupplementaryLessons'&&Array.isArray(op.entries)&&op.entries.length===8,'Invalid German bridge insertion');
   const list=exported.germanSupplementaryLessons,ids=new Set(list.map(x=>x.id));
   assert(!list.some(x=>x.sourceLessonNumber>=1&&x.sourceLessonNumber<=8),'German source lessons already present');
   for(const [i,e] of op.entries.entries()){
    assert(e.id==='de-les-'+(i+1)&&e.sourceLessonNumber===i+1&&!ids.has(e.id)&&typeof e.gapOriginalNote==='string'&&e.gapOriginalWhole===true,'Invalid German bridge ID or provenance');
    assert(Array.isArray(e.dialogue)&&e.dialogue.length>0&&e.dialogue.every(r=>Array.isArray(r)&&r.length>=4&&r.slice(0,4).every(v=>typeof v==='string'))&&Array.isArray(e.exercises)&&e.exercises.length>0&&Array.isArray(e.sourceNotes),'Invalid German bridge content');
    list.push(e);ids.add(e.id);
   }
   list.sort((a,b)=>(a.sourceLessonNumber??0)-(b.sourceLessonNumber??0));
   console.log('Polyglotte: inserted eight original German bridge lessons.');continue;
  }
  if(op.kind==='newSourceMethodPatch'){
   assert(op.exportName==='newSourceMethods'&&typeof op.language==='string'&&Array.isArray(op.entries),'Invalid new source patch');
   const list=exported.newSourceMethods[op.language];assert(Array.isArray(list),'Unknown new source patch language');
   const permitted=new Set(['sourceExtraDialogue','sourceExtraDialoguePronunciationSource','sourcePronunciationFragments','pronunciationSource','pronunciationStatus','dialogue','cultureNotes','sourceNotes','sourceRefs','sourceInlineRefs','sourceTitleRefs','exercises','sourceOtherExercises','sourceExerciseInstructions','sourcePages','partialNotes','sourceReviewRefs','sourceTitle','title','sourceStructures','sourceFootnotes','situations','dialogueSection','sourceBook','sourceStatus','sourceAuditNotes','dialogues','grammar','exerciseGroups','sourceVocabulary','vocabularySections','sourceSections','sourceVocabularyTab','sourceTitleLanguage']);
   for(const e of op.entries){const item=list.find(x=>x.id===e.id);const huSource=op.language==='hungarian'&&/^hu-assimil-les-\d+$/.test(e.id);const neSource=op.language==='nepali'&&/^ne-m1-ty-les-\d+$/.test(e.id);const laoSource=op.language==='lao'&&/^lao-method1-les-\d+$/.test(e.id);const dariSource=op.language==='dari'&&/^dari-m1-les-\d+$/.test(e.id);const igboGlossary=op.language==='igbo'&&e.id==='igbo-m2-glossary';const burmesePrelim=op.language==='burmese'&&e.id==='my-col185-preliminaire';const gapLang=['arabic','occitan','japanese','ukrainian','kannada','telugu','slovenian','hungarian','tamil','tagalog','english','hebrew','masri','tamazight'].includes(op.language);const isGap=gapLang&&typeof e.fields.gapOriginalNote==='string';const sdSource=op.language==='sindhi'&&/^sd-m1-guide-\d+$/.test(e.id);const asianExercise=['telugu','kannada'].includes(op.language)&&/^(telugu|kannada)-method-\d+-les-\d+$/.test(e.id);assert(item&&e.fields&&Object.keys(e.fields).every(k=>permitted.has(k)||(Number(layerNo)>=186&&item.newSourceMethod===true&&['sourcePrintedPages','sourcePdfPages','sourceCultureNotes','sourceEditorialNote','sourceTitleLatin','sourcePronunciation','pronunciationStatus','sourceExerciseLayout','partial','coverageStatus','dialogueTitle','dialogueTitleFrench'].includes(k))||(huSource&&['sourcePrintedPages','sourceTitleLatin'].includes(k))||(neSource&&['partial','sourceEditorialNote'].includes(k))||((laoSource||dariSource)&&k==='sourceEditorialNote')||(sdSource&&k==='sourcePdfPages')||(asianExercise&&k==='sourceExerciseLayout')||(igboGlossary&&k==='sourcePage')||(burmesePrelim&&k==='sourcePrintedLessonNumber'&&e.fields[k]===0)||(isGap&&['gapOriginalNote','gapOriginalWhole','rowNumbers','sourceNoteMissingRefs','sourceEditorialNote','sourceExerciseLayout','partial','sourcePrintedPages','sourcePdfPages','sourcePage','sourceStructures','sourceMissingPages','missingSourcePages','sourceVocabularyTab','sourcePrintedLessonNumber','sourceStatus','partialNotes','vocabulary','lexiconSections','sourceGlossary','sourcePronunciationNotes','sourceExerciseInstructions','sourceSolutionKind','sourceExerciseCrops','sourceUnpairedFrench'].includes(k))),'Invalid new source patch fields');if(isGap){assert(e.fields.gapOriginalNote.trim().length>0,'Missing original gap provenance');if(Object.hasOwn(e.fields,'rowNumbers'))assert(Array.isArray(e.fields.rowNumbers),'Invalid original gap row numbering');if(Object.hasOwn(e.fields,'gapOriginalWhole'))assert(typeof e.fields.gapOriginalWhole==='boolean','Invalid original gap provenance flag');}if(neSource&&Object.hasOwn(e.fields,'partial'))assert(typeof e.fields.partial==='boolean','Invalid source partial marker');if(igboGlossary&&Object.hasOwn(e.fields,'sourcePage'))assert(typeof e.fields.sourcePage==='string','Invalid glossary source page');if(sdSource&&Object.hasOwn(e.fields,'sourcePdfPages'))assert(Array.isArray(e.fields.sourcePdfPages)&&e.fields.sourcePdfPages.every(n=>Number.isInteger(n)&&n>0),'Invalid Sindhi source page metadata');if(asianExercise&&Object.hasOwn(e.fields,'sourceExerciseLayout'))assert(e.fields.sourceExerciseLayout==='groups','Invalid exercise layout');if((neSource||laoSource||dariSource)&&Object.hasOwn(e.fields,'sourceEditorialNote'))assert(typeof e.fields.sourceEditorialNote==='string','Invalid source editorial note');if(huSource&&Object.hasOwn(e.fields,'sourcePrintedPages'))assert(Array.isArray(e.fields.sourcePrintedPages)&&e.fields.sourcePrintedPages.every(n=>Number.isInteger(n)&&n>0),'Invalid Hungarian source page metadata');if(huSource&&Object.hasOwn(e.fields,'sourceTitleLatin'))assert(typeof e.fields.sourceTitleLatin==='string','Invalid Hungarian source title pronunciation');if(Object.hasOwn(e.fields,'sourceVocabularyTab'))assert(typeof e.fields.sourceVocabularyTab==='boolean','Invalid vocabulary tab flag');if(Object.hasOwn(e.fields,'sourceTitleLanguage'))assert(e.fields.sourceTitleLanguage==='en','Invalid source title language');Object.assign(item,e.fields);}
   continue;
  }
  if(op.kind==='basicsData'){
   assert(op.exportName==='basicsData'&&op.basics&&typeof op.basics==='object','Invalid lesson zero records');
   const allowed=new Set(['arabic_lebanese','arabic_algerian','arabic_tunisian','arabic_jordanian','arabic_saudi','tajik','bengali','hindi','welsh','somali','afrikaans','urdu','malay','kazakh','swahili','russian','telugu','kannada','punjabi','malayalam','igbo','dari','sindhi','odia','tagalog','lao','tamazight','marathi','bhojpuri','nepali','burmese','egyptian_ancient','albanian','german','masri','sudanese','armenian','chinese','darija','georgian','greek','hebrew','italian','japanese','dutch','pashto','portuguese','romanian','russian','swahili','tigrinya','wolof','bulgarian','turkish','amharic','english','spanish','basque','danish','vietnamese','czech','norwegian','korean','indonesian','thai','khmer','catalan','croatian','irish','breton','finnish','pular','uzbek','lithuanian','estonian','latvian','fon','xhosa','shona','zulu','hausa','farsi','lingala','kyrgyz','kurmanji','chechen','quechua','portuguese_br','malagasy','swedish','polish','latin','kabyle','greek_ancient','arabic','occitan','hungarian','tamil','ukrainian','scottish_gaelic','slovenian','slovak','serbian','mongolian','gujarati','icelandic','bambara','bosnian','macedonian','belarusian','azeri','maltese']);
   for(const [language,item] of Object.entries(op.basics)){
    assert(allowed.has(language)&&item.language===language&&!Object.hasOwn(exported.basicsData,language),'Invalid/duplicate basics '+language);
    assert(Array.isArray(item.sections)&&item.sections.length>=4&&item.sections.every(s=>typeof s.title==='string'&&Array.isArray(s.rows)&&s.rows.every(r=>Array.isArray(r)&&r.length===3&&r.every(v=>typeof v==='string')&&r[0]&&r[2])),'Invalid basics rows '+language);
    const numbers=item.sections.find(s=>s.title==='Nombres');
    assert(numbers&&numbers.rows.length===22&&numbers.rows.every((r,i)=>r[2]===String(i<20?i+1:i===20?100:1000)),'Missing basics numbers '+language);
    assert(Array.isArray(item.dialogue)&&(item.dialogue.length>=2||(item.noDialogue===true&&item.dialogue.length===0))&&item.dialogue.every(r=>Array.isArray(r)&&r.length===4&&r.every(v=>typeof v==='string')&&r[1]&&r[3]),'Invalid basics dialogue '+language);
    exported.basicsData[language]=item;
   }
   continue;
  }
  if(op.kind==='pronunciationData'){
   assert(op.exportName==='pronunciationData'&&op.pronunciation&&typeof op.pronunciation==='object','Invalid pronunciation records');
   for(const [language,item] of Object.entries(op.pronunciation)){
    assert(item.language===language&&typeof item.summary==='string'&&item.summary.trim()&&Array.isArray(item.sections)&&item.sections.length>=2&&item.sections.every(s=>typeof s.title==='string'&&Array.isArray(s.rows)&&s.rows.length>0&&s.rows.every(r=>Array.isArray(r)&&r.length===3&&r.every(v=>typeof v==='string'&&v.trim()))),'Invalid pronunciation '+language);
    assert(!Object.hasOwn(exported.pronunciationData,language),'Duplicate pronunciation '+language);
    exported.pronunciationData[language]=item;
   }
   continue;
  }
  if(op.kind==='newSourceMethods'){
   assert(op.exportName==='newSourceMethods'&&op.courses&&typeof op.courses==='object','Invalid new source courses');
   const allowed=new Set(['arabic_lebanese','arabic_algerian','arabic_tunisian','arabic_jordanian','arabic_saudi','tajik','bengali','hindi','romanian','welsh','somali','afrikaans','urdu','malay','kazakh','swahili','russian','telugu','kannada','punjabi','malayalam','igbo','dari','sindhi','odia','tagalog','lao','tamazight','marathi','bhojpuri','nepali','burmese','amharic','egyptian_ancient','farsi','german','dutch','italian','english','spanish','basque','danish','vietnamese','czech','norwegian','hebrew','greek','korean','indonesian','thai','khmer','catalan','croatian','irish','breton','finnish','pular','uzbek','lithuanian','estonian','latvian','fon','lingala','kyrgyz','kurmanji','chechen','quechua','portuguese_br','malagasy','swedish','polish','latin','kabyle','greek_ancient','arabic','occitan','hungarian','turkish','darija','masri','bulgarian','japanese','chinese','tamil','ukrainian','scottish_gaelic','slovenian','slovak','serbian','mongolian','gujarati','icelandic','bambara','bosnian','macedonian','belarusian','azeri','maltese']);
   for(const [language,entries] of Object.entries(op.courses)){
    assert(allowed.has(language)&&Array.isArray(entries),'Unknown new source language');
    const list=exported.newSourceMethods[language]??=[];
    const ids=new Set(list.map(x=>x.id));
    const lastByMethod=new Map();
    const newOriginalLanguages=new Set(['arabic_lebanese','arabic_algerian','arabic_tunisian','arabic_jordanian','arabic_saudi','tajik','bengali','welsh','somali','afrikaans','urdu','malay','kazakh','telugu','kannada','punjabi','malayalam','igbo','dari','sindhi','odia','tagalog','lao','tamazight','marathi','bhojpuri',"amharic", "english", "arabic", "bambara", "basque", "bosnian", "breton", "bulgarian", "catalan", "korean", "croatian", "danish", "egyptian_ancient", "spanish", "estonian", "finnish", "fon", "scottish_gaelic", "greek_ancient", "gujarati", "indonesian", "irish", "icelandic", "khmer", "latin", "latvian", "lithuanian", "malagasy", "mongolian", "norwegian", "occitan", "uzbek", "polish", "portuguese_br", "pular", "serbian", "slovak", "slovenian", "swedish", "tamil", "czech", "thai", "turkish", "ukrainian", "vietnamese", "nepali", "burmese"]);
    const methodKey=(method,item)=>(newOriginalLanguages.has(language)||['hungarian','kyrgyz','macedonian','belarusian','azeri','maltese'].includes(language))&&item.generatedCourse?'original-'+method:method;
    for(const item of list){const k=methodKey(item.methodNumber,item);lastByMethod.set(k,Math.max(lastByMethod.get(k)||0,item.sourceLessonNumber));}
    for(const entry of entries){
     const freshOriginal=entry.generatedCourse===true&&newOriginalLanguages.has(language);
     const method=Number(layerNo)>=185?entry.methodNumber:freshOriginal?entry.methodNumber:['telugu','kannada','punjabi','malayalam','igbo','dari','sindhi','odia','tagalog','lao','tamazight','marathi','bhojpuri','gujarati','latvian','slovenian'].includes(language)?entry.methodNumber:language==='hebrew'?(entry.sourceVolume??entry.methodNumber):['uzbek','korean','german','italian','indonesian','kabyle','masri','croatian','serbian','icelandic','azeri','farsi'].includes(language)?entry.methodNumber:['dutch','greek','darija'].includes(language)?2:1;
     if(freshOriginal){
      assert(method===1&&entry.sourceLessonNumber>=1&&entry.sourceLessonNumber<=25&&typeof entry.id==='string'&&/(?:-original-les-)\d+$/.test(entry.id),'Invalid original course entry');
      assert(!['greek_ancient','egyptian_ancient'].includes(language)||entry.textOnly===true,'Historical course is text-only');
     }
     assert(freshOriginal||language!=='german'||[2,3].includes(method),'Invalid German method');
     assert(Number(layerNo)>=185||!['italian','indonesian','kabyle','icelandic','azeri','farsi'].includes(language)||[1,2].includes(method),'Invalid method number');
     assert(language!=='croatian'||[1,2,3,4].includes(method),'Invalid Croatian method number');
     assert(language!=='serbian'||[1,2,3].includes(method),'Invalid Serbian method number');
     assert(Number.isInteger(method)&&method>=1&&method<=8,'Invalid method index');
     assert(language!=='greek_ancient'||entry.textOnly===true,'Ancient Greek source must be text-only');
     assert(language!=='korean'||[1,2].includes(method),'Invalid Korean source method');
     assert(language!=='darija'||entry.pocketGuide===true,'Invalid Darija pocket guide');
     assert(language!=='masri'||(method===1&&entry.hieroglyphic===true&&entry.textOnly===true)||(method===2&&!entry.hieroglyphic&&!entry.textOnly&&(/^egypt-colloq-les-\d+$/.test(entry.id)||(entry.sourceAnnex===true&&({17:'egypt-colloq-proverbes',18:'egypt-colloq-lecture',19:'egypt-colloq-lexicon'})[entry.sourceLessonNumber]===entry.id))),'Egyptian source methods must remain distinct: ancient text-only and modern spoken Egyptian');
     assert(freshOriginal||language!=='uzbek'||([1,2].includes(method)&&entry.sourceLessonNumber<=(method===1?16:20)&&entry.id===(method===1?'uz-les-':'uz-m2-les-')+entry.sourceLessonNumber),'Invalid Uzbek method');
     const start=Number(layerNo)>=185?1:freshOriginal?1:language==='hebrew'&&method===2?64:language==='breton'?0:language==='turkish'?51:language==='bulgarian'?53:language==='japanese'?52:1;
     const key=methodKey(method,entry);const last=lastByMethod.get(key)??(start-1);
     assert(Number(layerNo)>=185||language!=='greek'||(entry.sourceLessonNumber<=92&&entry.id==='el-m2-les-'+entry.sourceLessonNumber),'Invalid Greek Méth.2 lesson');
     assert(language!=='hebrew'||([1,2].includes(method)&&entry.sourceLessonNumber<=(method===1?63:120)&&entry.id==='he-t'+method+'-les-'+entry.sourceLessonNumber)||(method===3&&entry.id==='he-ty-les-'+entry.sourceLessonNumber),'Invalid Hebrew source volume');
     assert(typeof entry.id==='string'&&!ids.has(entry.id)&&entry.methodNumber===method&&entry.newSourceMethod===true&&entry.sourceLessonNumber===last+1,'Duplicate or non-contiguous new source lesson: '+language+' volume '+method);
     assert(typeof entry.title==='string'&&typeof entry.sourceTitle==='string'&&Array.isArray(entry.dialogue)&&entry.dialogue.every(r=>Array.isArray(r)&&r.length>=4)&&Array.isArray(entry.sourceNotes)&&Array.isArray(entry.exercises),'Invalid source content: '+entry.id);
     list.push(entry);ids.add(entry.id);lastByMethod.set(key,entry.sourceLessonNumber);
    }
    console.log('Polyglotte: new method '+language+' through '+[...lastByMethod].map(([m,n])=>m+':'+n).join(', '));
   }
   continue;
  }
  if(op.kind==='cultureNotes'){
   assert(op.exportName==='cultureNotes'&&op.notes&&typeof op.notes==='object','Invalid private culture notes');
   const allowed=new Set(['german','bulgarian','armenian','japanese','russian','portuguese','greek','dutch','romanian','swahili','turkish']);
   let count=0;
   for(const [language,lessons] of Object.entries(op.notes)){
    assert(allowed.has(language)&&lessons&&typeof lessons==='object','Invalid culture language');
    const dest=exported.cultureNotes[language]??={};
    for(const [n,notes] of Object.entries(lessons)){
     assert(/^\d+$/.test(n)&&+n>0&&+n<=100&&Array.isArray(notes)&&notes.length&&notes.every(x=>typeof x.title==='string'&&typeof x.text==='string'&&x.text.trim()&&(typeof x.pages==='string'||Array.isArray(x.pages))),'Invalid culture passage');
     dest[n]=notes;count+=notes.length;
    }
   }
   console.log('Polyglotte: layer '+layerNo+' '+count+' verified culture passages.');continue;
  }
  if(op.kind==='georgianPatch'){
   assert(op.exportName==='georgianCourseData'&&op.patch&&typeof op.patch==='object','Invalid Georgian patch');const data=exported.georgianCourseData,p=op.patch;
   const change=(e,field,value,expected)=>{assert(e.lesson>=1&&e.lesson<=10&&Number.isInteger(e.turn)&&e.turn>0,'Invalid Georgian source turn');const lines=data[e.lesson][0].split('\n'),i=e.turn+1;assert(i<lines.length,'Unknown Georgian dialogue row');const row=lines[i].split('|');assert(row.length>=3&&(!expected||row[field]===expected),'Georgian source changed');row[field]=value;lines[i]=row.join('|');data[e.lesson][0]=lines.join('\n');};
   for(const e of p.dialoguePatches)change(e,2,e.french,e.oldFrench);for(const e of p.georgianPatches)change(e,1,e.georgian);
   for(const e of p.introductionPatches){const lines=data[e.lesson][0].split('\n'),row=lines[1].split('|');assert(row.length>=2,'Georgian introduction missing');row[1]=e.french;lines[1]=row.join('|');data[e.lesson][0]=lines.join('\n');}
   if(p.removeInventedGloss)for(let n=1;n<=10;n++){const lines=data[n][0].split('\n');data[n][0]=lines.map((l,i)=>i>1?l.split('|').slice(0,3).join('|'):l).join('\n');}
   assert(p.sourceLatinLesson1?.turns?.length===21,'Printed Georgian pronunciation missing');exported.georgianSourceLatin={1:p.sourceLatinLesson1};console.log('Polyglotte: layer '+layerNo+' verified Georgian source dialogue correction.');continue;
  }
  if(op.kind==='albanianReadings'){
   assert(op.exportName==='albanianReadingAdditions'&&op.entries.length===1,'Invalid Albanian reading addendum');const x=op.entries[0];assert(x.id==='sq-lectures-complementaires'&&x.sourceLessonNumber===null&&x.sourceSupplementaryReading&&x.readingGroups.length===3&&x.exerciseGroups.length===0,'Invalid source reading');exported.albanianReadingAdditions=op.entries;console.log('Polyglotte: layer '+layerNo+' added three unnumbered Albanian readings.');continue;
  }
  if(op.kind==='albanianRestore'){
   assert(op.exportName==='albanianMethodAdditions'&&Array.isArray(op.entries),'Invalid Albanian restoration');
   const list=exported.albanianMethodAdditions;let last=list.at(-1)?.sourceLessonNumber??16;
   for(const item of op.entries){assert(item.id==='sq-les-'+(last+1)&&item.sourceLessonNumber===last+1&&typeof item.sourceTitle==='string'&&Array.isArray(item.grammar)&&Array.isArray(item.situations)&&Array.isArray(item.exerciseGroups)&&Array.isArray(item.dialogue)&&Array.isArray(item.vocabulary),'Invalid Albanian source unit');list.push(item);last++;}
   console.log('Polyglotte: layer '+layerNo+' restored Albanian source units through '+last);continue;
  }
  if(op.kind==='darijaPatch'){
   assert(op.exportName==='supplementaryLessons'&&Array.isArray(op.entries)&&Array.isArray(op.newLessons),'Invalid Darija patch');
   const list=exported.supplementaryLessons;assert(Array.isArray(list));const ids=new Set(list.map(x=>x.id));
   const dialogueValid=rows=>Array.isArray(rows)&&rows.every(r=>Array.isArray(r)&&r.length===4&&r.every(v=>typeof v==='string'));
   for(const e of op.entries){const item=list.find(x=>x.id===e.id);assert(item&&Object.keys(e.fields).every(k=>['dialogue','questions'].includes(k))&&dialogueValid(e.fields.dialogue)&&Array.isArray(e.fields.questions),'Invalid source Darija lesson');Object.assign(item,e.fields,{auditNotes:e.auditNotes||[],sourceAudit:true});}
   for(const item of op.newLessons){assert(/^darija-docx-[a-z-]+$/.test(item.id)&&!ids.has(item.id)&&dialogueValid(item.dialogue)&&Array.isArray(item.questions)&&typeof item.title==='string','Invalid new Darija source');ids.add(item.id);list.push({...item,sourceAudit:true});}
   const meta=op.meta;assert(meta&&Object.keys(meta).every(k=>['questionDetails','vocabularyPatches','sourceExercisePatches','sourceGrammarTable'].includes(k)),'Unexpected Darija meta');
   for(const [id,rows]of Object.entries(meta.questionDetails)){assert(ids.has(id)&&Array.isArray(rows)&&rows.every(q=>['fr','darija','latin','answerDarija','answerLatin','answerFr'].every(k=>typeof q[k]==='string')),'Invalid Darija source questions');}
   for(const [id,rows]of Object.entries(meta.vocabularyPatches)){assert(ids.has(id)&&Array.isArray(rows)&&rows.every(r=>Array.isArray(r)&&r.length===3&&r.every(v=>typeof v==='string')),'Invalid source vocabulary');}
   for(const id of Object.keys(meta.sourceExercisePatches))assert(ids.has(id),'Unknown Darija exercise lesson');
   Object.assign(exported.darijaSourceMeta,meta);
   console.log('Polyglotte: layer '+layerNo+' Darija '+op.entries.length+' source audits and '+op.newLessons.length+' additional lessons.');continue;
  }
  if(op.kind==='originalCourses'){
   assert(op.exportName==='originalCourseAdditions'&&op.courses&&typeof op.courses==='object','Invalid original course bundle');
   for(const [language,levels]of Object.entries(op.courses)){
    assert(/^[a-z]+$/.test(language));const current=exported.originalCourseAdditions[language]??={};
    for(const [level,lessons]of Object.entries(levels)){assert(/^(A0|A1|A2|B1|B2|C1|C2)$/.test(level)&&!Object.hasOwn(current,level),'Duplicate original course level');assert.deepEqual(Object.keys(lessons),['1','2','3','4','5']);
     for(const lesson of Object.values(lessons)){assert(typeof lesson.title==='string'&&typeof lesson.titleFr==='string'&&typeof lesson.setting==='string'&&lesson.dialogue?.length===10&&lesson.dialogue.every(r=>['speaker','original','fr'].every(k=>typeof r[k]==='string')&&(language==='portuguese'?r.latin==null||r.latin==='':typeof r.latin==='string'))&&lesson.grammar?.length&&lesson.vocabulary?.length&&lesson.exercises?.length,'Incomplete original lesson');}
     current[level]=lessons;
    }
   }
   console.log('Polyglotte: layer '+layerNo+' new original courses '+Object.keys(op.courses).length+' languages.');continue;
  }
  if(op.kind==='originalMetadata'){
   assert(op.exportName==='originalCourseMetadata'&&op.titles&&Array.isArray(op.corrections),'Invalid original metadata');
   for(const levels of Object.values(op.titles))for(const lessons of Object.values(levels))for(const data of Object.values(lessons))assert(typeof data.title==='string'&&typeof data.titleFr==='string','Invalid bilingual title');
   exported.originalCourseMetadata={titles:op.titles,corrections:op.corrections};console.log('Polyglotte: layer '+layerNo+' verified bilingual titles and corrections.');continue;
  }
  if(op.kind==='darijaOriginalRevision'){
   assert(op.exportName==='originalCourseMetadata'&&op.lessons&&typeof op.lessons==='object','Invalid Darija original revision');
   assert.deepEqual(Object.keys(op.lessons),['A1','A2','B1','B2','C1','C2']);
   for(const [level,lessons] of Object.entries(op.lessons)){
    assert.deepEqual(Object.keys(lessons),['1','2','3','4','5']);
    for(const sections of Object.values(lessons)){
     assert.deepEqual(Object.keys(sections),['dialogue','grammar','vocabulary','exercises']);
     assert(sections.dialogue.length===10&&sections.dialogue.every(r=>['speaker','original','latin','fr'].every(k=>typeof r[k]==='string'&&r[k].trim())),'Invalid Darija dialogue');
     assert(sections.grammar.length&&sections.grammar.every(r=>['title','example','explanation'].every(k=>typeof r[k]==='string'&&r[k].trim())),'Invalid Darija grammar');
     assert(sections.vocabulary.length&&sections.vocabulary.every(r=>['term','latin','meaning'].every(k=>typeof r[k]==='string'&&r[k].trim())),'Invalid Darija vocabulary');
     assert(sections.exercises.length===4&&sections.exercises.every(r=>typeof r.question==='string'&&Array.isArray(r.accepted)&&r.accepted.length&&r.accepted.every(a=>typeof a==='string'&&a.trim())),'Invalid Darija exercise');
    }
   }
   exported.originalCourseMetadata.darijaOriginalRevision=op.lessons;
   console.log('Polyglotte: reviewed 30 original Darija lessons (300 dialogue rows).');continue;
  }
  if(op.kind==='originalQualityPatch'){
   assert(op.exportName==='originalCourseMetadata'&&Array.isArray(op.corrections)&&Array.isArray(op.exerciseCorrections),'Invalid quality patch');
   const validKey=e=>typeof e.language==='string'&&/^[a-z_]+$/.test(e.language)&&/^(A0|A1|A2|B1|B2|C1|C2)$/.test(e.level)&&Number.isInteger(e.lesson)&&e.lesson>=1&&e.lesson<=5;
   for(const e of op.corrections){assert(validKey(e)&&Number.isInteger(e.row)&&e.row>=1&&e.row<=10&&typeof e.expectedOriginal==='string'&&Object.keys(e.fields).length&&Object.entries(e.fields).every(([k,v])=>['fr','original','latin','literalGloss'].includes(k)&&typeof v==='string'&&v.trim()),'Invalid quality dialogue patch');}
   for(const e of op.exerciseCorrections){assert(validKey(e)&&Number.isInteger(e.index)&&e.index>=0&&e.index<4&&typeof e.expectedPrompt==='string'&&Object.keys(e.fields).length&&Object.entries(e.fields).every(([k,v])=>k==='accepted'?Array.isArray(v)&&v.length&&v.every(a=>typeof a==='string'&&a.trim()):['question','prompt','solution','explanation'].includes(k)&&typeof v==='string'&&v.trim()),'Invalid quality exercise patch');}
   const grammar=op.grammarCorrections||[];
   assert(Array.isArray(grammar),'Invalid grammar patch');
   for(const e of grammar){assert(validKey(e)&&Number.isInteger(e.index)&&e.index>=0&&typeof e.expectedTitle==='string'&&Object.keys(e.fields).length&&Object.entries(e.fields).every(([k,v])=>['title','example','explanation'].includes(k)&&typeof v==='string'&&v.trim()),'Invalid quality grammar patch');}
   const meta=exported.originalCourseMetadata;
   meta.corrections=[...(meta.corrections||[]),...op.corrections];
   meta.exerciseCorrections=[...(meta.exerciseCorrections||[]),...op.exerciseCorrections];
   meta.grammarCorrections=[...(meta.grammarCorrections||[]),...grammar];
   console.log('Polyglotte: original course quality patch '+op.corrections.length+' dialogue rows, '+op.exerciseCorrections.length+' exercises.');continue;
  }
  if(op.kind==='coursePatch'){
   assert(op.exportName==='hausaCourse','Only the original Hausa course is patchable by this operation');
   assert(Array.isArray(op.entries),'Missing course patch entries');
   const course=exported[op.exportName];
   for(const edit of op.entries){
    const path=edit.path.match(/^\/(A0|A1)\/([1-5])\/(grammar|dialogue|vocabulary)\/(\d+|-)(?:\/(explanation|fr|meaning))?$/);
    assert(path,'Invalid Hausa course patch path');
    const [,level,lesson,section,index,field]=path;
    assert(Object.hasOwn(course,level)&&Object.hasOwn(course[level],lesson),'Unknown Hausa lesson');
    const rows=course[level][lesson][section];assert(Array.isArray(rows),'Invalid Hausa section');
    if(edit.op==='add'){
     assert(section==='grammar'&&index==='-'&&!field&&typeof edit.value.title==='string'&&typeof edit.value.example==='string'&&typeof edit.value.explanation==='string','Invalid grammar addition');
     rows.push(edit.value);
    }else if(edit.op==='replace'){
     const n=Number(index);assert(Number.isInteger(n)&&n>=0&&n<rows.length&&field&&Object.hasOwn(rows[n],field)&&typeof edit.value==='string','Unknown Hausa field');
     rows[n][field]=edit.value;
    }else throw new Error('Unsupported Hausa patch operation.');
   }
   console.log('Polyglotte: layer '+layerNo+' Hausa original course patched '+op.entries.length+' fields.');
   continue;
  }
  const list=exported[op.exportName];assert(Array.isArray(list),'Layer requires a method array');
  if(op.kind==='wolofPatch'){
   assert(op.exportName==='wolofSupplementaryLessons'&&op.entries.length===5&&list.length===5,'Invalid Wolof source collection');
   const keys=new Set(['title','subtitle','sourcePages','dialogue','grammar','vocabulary','exerciseGroups','notes','sourceTitle','sourceSubtitle','sourceLessonNumber','sourceNotes','sourceInlineRefs','sourceRefs','rowNumbers','notesStatus','determinerTable','placeMannerTable']);
   for(const [i,entry] of op.entries.entries()){
    assert(entry.id==='wo-les-'+(i+1)&&entry.sourceLessonNumber===i+1,'Unexpected Wolof source ID');
    const item=list.find(x=>x.id===entry.id);assert(item,'Unknown Wolof lesson');const f=entry.fields;
    assert(Object.keys(f).every(k=>keys.has(k))&&f.sourceLessonNumber===i+1,'Bad Wolof fields');
    assert(Array.isArray(f.dialogue)&&f.dialogue.every(r=>Array.isArray(r)&&r.length===3&&r.every(v=>typeof v==='string')),'Invalid Wolof dialogue');
    assert(f.rowNumbers.length===f.dialogue.length&&f.sourceInlineRefs.length===f.dialogue.length,'Wrong Wolof numbering');
    for(const [j,refs] of f.sourceInlineRefs.entries()){let at=0;for(const [anchor,nums] of refs||[]){const n=f.dialogue[j][1].indexOf(anchor,at);assert(n>=0&&nums.every(x=>f.sourceNotes.some(z=>Number(z.number)===Number(x))),'Unmatched Wolof source note');at=n+anchor.length;}}
    assert(Array.isArray(f.exerciseGroups)&&f.exerciseGroups.every(g=>Array.isArray(g.items)&&g.items.every(r=>Array.isArray(r)&&r.length>=2&&r.every(v=>typeof v==='string'))),'Invalid Wolof printed exercises');
    Object.assign(item,f);
   }
   console.log('Polyglotte: layer '+layerNo+' patched 5 Wolof source lessons.');
  }else if(op.kind==='earlyRussian'){
   assert(op.exportName==='russianSupplementaryBase'&&list.length===2&&op.entries.length===6,'Unexpected Russian source baseline');
   for(const [i,item] of op.entries.entries()){assert(item.id==='ru-les-'+(i+1)&&item.sourceLessonNumber===i+1&&Array.isArray(item.dialogue)&&Array.isArray(item.exercises),'Invalid early Russian source');}
   exported[op.exportName]=op.entries;
   console.log('Polyglotte: layer '+layerNo+' verified 6 early Russian source lessons.');
  }else if(op.kind==='append'){
   const latest=Math.max(0,...list.map(x=>Number(x.sourceLessonNumber)||0));
   assert.equal(latest,op.expectedLast,'Private layer source number changed '+op.exportName);
   const ids=new Set(list.map(x=>x.id));let last=latest||((op.firstSourceNumber??1)-1);
   for(const item of op.entries){
    assert(item&&typeof item.id==='string'&&!ids.has(item.id),'Duplicate method lesson');
    assert(Number.isInteger(item.sourceLessonNumber)&&item.sourceLessonNumber===last+1,'Non-contiguous method layer');
    assert(typeof item.title==='string'&&Array.isArray(item.dialogue)&&Array.isArray(item.exercises),'Invalid method content');
    ids.add(item.id);list.push(item);last=item.sourceLessonNumber;
   }
   console.log('Polyglotte: layer '+layerNo+' '+op.exportName+' appended '+op.entries.length+' lessons through '+last);
  }else if(op.kind==='insert'){
   // The original Turkish revision 7 was a UI scan placeholder, not a row
   // in the private append sequence 11–50. Insert only this verified lesson.
   assert(op.exportName==='turkishSupplementaryAdditions'&&op.entries.length===1,'Unsupported private insertion');
   const item=op.entries[0];assert(item.id==='tr-les-7'&&item.sourceLessonNumber===7&&item.isReview===true,'Invalid revision insertion');
   assert(!list.some(x=>x.id===item.id||x.sourceLessonNumber===7),'Duplicate inserted revision');
   assert(Array.isArray(item.dialogue)&&Array.isArray(item.exercises)&&Array.isArray(item.grammar)&&item.grammar.length===11,'Incomplete Turkish source revision');
   list.push(item);console.log('Polyglotte: layer '+layerNo+' inserted verified Turkish revision 7.');
  }else if(op.kind==='patch'){
   for(const entry of op.entries){
    const sourceId=op.exportName==='bulgarianSupplementaryLessons'&&entry.id==='bg-les-34'&&entry.sourceLessonNumber===34?'bg-manuel-34':entry.id;
    const matches=list.filter(x=>x.id===sourceId);
    assert.equal(matches.length,1,'Unknown lesson for private layer '+op.exportName+' '+entry.id);
    if(op.exportName==='dutchSupplementaryLessons'&&matches[0].sourceLessonNumber==null){assert(entry.id==='nl-les-'+entry.sourceLessonNumber&&entry.sourceLessonNumber>=1&&entry.sourceLessonNumber<=10,'Unexpected Dutch source number');matches[0].sourceLessonNumber=entry.sourceLessonNumber;}
    assert.equal(matches[0].sourceLessonNumber,entry.sourceLessonNumber);
    const fields=Object.entries(entry.fields);
    assert(fields.every(([k])=>patchable.has(k)),'Private layer attempted disallowed field');
    if(Object.hasOwn(entry.fields,'isReview'))assert(typeof entry.fields.isReview==='boolean','Invalid review marker');
    if(Object.hasOwn(entry.fields,'dialogue'))assert(Array.isArray(entry.fields.dialogue)&&entry.fields.dialogue.every(r=>Array.isArray(r)&&r.length>=4&&r.slice(0,4).every(v=>typeof v==='string')),'Invalid replacement dialogue');
    Object.assign(matches[0],entry.fields);
   }
   console.log('Polyglotte: layer '+layerNo+' '+op.exportName+' patched '+op.entries.length+' entries.');
  }else if(op.kind==='exerciseAdditions'){
   for(const entry of op.entries){
    const matches=list.filter(x=>x.id===entry.id);assert.equal(matches.length,1,'Unknown lesson for exercise additions');
    const item=matches[0];assert.equal(item.sourceLessonNumber,entry.sourceLessonNumber);
    for(const [field,additions] of Object.entries(entry.fields)){
     assert(['exercises','fillExercises','sourceOtherExercises'].includes(field)&&Array.isArray(additions),'Invalid exercise additions');
     const existing=item[field]||[];
     const keys=new Set(existing.map(e=>JSON.stringify([e.prompt,e.solution??e.answer??''])));
     for(const e of additions){assert(typeof e.prompt==='string','Missing additional prompt');const k=JSON.stringify([e.prompt,e.solution??e.answer??'']);if(!keys.has(k)){existing.push(e);keys.add(k)}}
     item[field]=existing;
    }
   }
   console.log('Polyglotte: layer '+layerNo+' '+op.exportName+' added source exercises to '+op.entries.length+' entries.');
  }else throw new Error('Invalid private layer operation.');
 }
}
// The Shona source separates translation, completion and transformation tasks.
for(const item of exported.shonaSupplementaryLessons||[]){
 const ex=item.exercises||[];
 const extras=[...(item.fillExercises||[]).map(e=>({...e,direction:'fr-sn'})),...(item.sourceOtherExercises||[]).map(e=>({...e,prompt:[e.instruction,e.prompt].filter(Boolean).join(' — ')}))];
 const keys=new Set(ex.map(e=>JSON.stringify([e.prompt,e.solution??e.answer??''])));
 for(const e of extras){const k=JSON.stringify([e.prompt,e.solution??e.answer??'']);if(!keys.has(k)){ex.push(e);keys.add(k)}}
 item.exercises=ex;
}
// Keep authenticated source images out of the initial JS bundle. They are emitted
// only inside the protected Vercel build, never as plaintext in the repository.
const imageDir=new URL('../public/private-source-images/',here);
await mkdir(imageDir,{recursive:true});
let sourceImageCount=0,sourceImageBytes=0;
for(const entries of Object.values(exported.newSourceMethods||{})){
 for(const item of entries){
  for(const field of ['sourceGlyphCrops','sourceNoteCrops','sourceExerciseCrops','sourceGuidePages']){
   for(const crop of item[field]||[]){
    if(!crop.data)continue;
    const ext=({'image/png':'png','image/webp':'webp','image/jpeg':'jpg'})[crop.mimeType];
    assert(ext&&/^[A-Za-z0-9+/=]+$/.test(crop.data),'Invalid authenticated image');
    const bytes=Buffer.from(crop.data,'base64');
    const hash=createHash('sha256').update(bytes).digest('hex');
    const file=hash+'.'+ext;
    await writeFile(new URL(file,imageDir),bytes);
    crop.url='/private-source-images/'+file; delete crop.data;
    sourceImageCount++; sourceImageBytes+=bytes.length;
   }
  }
 }
}
console.log('Polyglotte: deferred '+sourceImageCount+' protected source images ('+sourceImageBytes+' bytes).');
const output=Object.entries(exported).map(([name,value])=>'export const '+name+' = '+JSON.stringify(value)+';');
await writeFile(new URL('../src/private-methods.js',here),output.join('\n')+'\n');
console.log('Polyglotte: authenticated private content and added languages applied, '+layers.length+' later layers.');







