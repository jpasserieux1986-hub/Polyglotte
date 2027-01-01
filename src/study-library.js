import {searchNormalize} from './language-geography.js';
// Legacy methods without sourceBook are identified only where the supplied manual
// name/collection is established by its inventory or the project import history.
// The stable IDs, ordering and source material remain untouched.
const established={
 'albanian:1':'Colloquial','amharic:1':'Colloquial','german:1':'Assimil','german:2':'Assimil','german:3':'Assimil','english:1':'Assimil','arabic:1':'Assimil','armenian:1':'Assimil','basque:1':'Assimil','bulgarian:1':'Assimil','catalan:1':'Colloquial','chinese:1':'Assimil','korean:1':'Colloquial','croatian:1':'Colloquial','danish:1':'Assimil','darija:2':'Assimil','egyptian_ancient:1':'Assimil','spanish:1':'Assimil','estonian:1':'Colloquial','greek:1':'Assimil','greek:2':'Assimil','greek_ancient:1':'Assimil','hebrew:1':'Assimil','hebrew:2':'Assimil','indonesian:1':'Colloquial','indonesian:2':'Assimil','italian:1':'Assimil','italian:2':'Assimil','japanese:1':'Assimil','khmer:1':'Colloquial','latin:1':'Assimil','latvian:1':'Colloquial','dutch:1':'Assimil','dutch:2':'Assimil','norwegian:1':'Assimil','occitan:1':'Assimil','polish:1':'Assimil','portuguese:1':'Assimil','romanian:1':'Assimil','russian:1':'Assimil','swedish:1':'Assimil','swahili:1':'Assimil','czech:1':'Assimil','thai:1':'Colloquial','turkish:1':'Assimil','vietnamese:1':'Assimil','xhosa:1':'Teach Yourself','zulu:1':'Teach Yourself',
};
const specific={
 'bambara:1':'Parlons bambara','belarusian:1':'Fundamentals of Modern Belarusian','bosnian:1':'Bosnian, Croatian, Serbian','croatian:3':'Bosnian, Croatian, Serbian','serbian:3':'Bosnian, Croatian, Serbian','dari:1':'Beginner’s Dari','darija:1':'Méthode 1','igbo:2':'FSI Basic Course','kannada:3':'Kanarese Grammar','lao:1':'Lao Basics','odia:1':'Using Transliteration in Oriya','sindhi:1':'Sindhi Basic Language Survival Guide','telugu:2':'Grammaire littéraire en 30 jours',
};
const specialSubtitle={
 'german:3':'Perfectionnement','italian:2':'Perfectionnement','hebrew:1':'Tome 1','hebrew:2':'Tome 2','arabic:1':'Tomes 1 et 2','swedish:1':'Tomes 1 et 2','japanese:1':'Tomes 1 et 2','darija:1':'Dialogues complémentaires','darija:2':'L’arabe marocain de poche','egyptian_ancient:1':'L’égyptien hiéroglyphique',
};
function methodIdentity(languageId,number,items){
 const key=languageId+':'+number;
 const sourceBooks=[...new Set(items.map(x=>typeof x.sourceBook==='string'?x.sourceBook.trim():'').filter(Boolean))];
 const books=sourceBooks.filter(x=>!/polyglotte|création originale/i.test(x));
 const joined=books.join(' · ');
 let brand=established[key]||'';
 if(!brand){
  if(/Teach\s*Yourself/i.test(joined))brand='Teach Yourself';
  else if(/Colloquial/i.test(joined))brand='Colloquial';
  else if(/Assimil|sans peine/i.test(joined))brand='Assimil';
  else if(/Peace Corps|Corps de la Paix/i.test(joined))brand='Peace Corps';
  else if(key==='kabyle:2')brand='Assimil';
 }
 const base=specific[key]||brand||'Méthode '+number;
 let subtitle=specialSubtitle[key]||'';
 if(!subtitle&&items.some(x=>x.pocketGuide))subtitle='Guide de poche';
 if(!subtitle&&items.some(x=>x.methodLabel==='Perf.'))subtitle='Perfectionnement';
 if(!subtitle&&books.length){
  // A short identifying source line, not all variant citations from each lesson.
  subtitle=books[0].replace(/\s*(?:[—–-]\s*)?PDF fourni(?: par Julien)?\.?\s*$/i,'').replace(/\s*\(manuel fourni[^)]*\)\s*$/i,'').replace(/,?\s*document fourni\.?\s*$/i,'');
 }
 if(subtitle===base)subtitle='';
 const editionYear=books[0]?.match(/\b(?:19|20)\d{2}\b/)?.[0]||'';
 return {base,brand,subtitle,editionYear};
}
function cleanText(value){
 return String(value??'').replace(/\*([^*]+)\*/g,'$1').replace(/\s+/g,' ').trim();
}
function lessonDisplay(option,source,base,position){
 let title=cleanText(source?(source.titleFr||source.dialogueTitleFrench||source.title||source.sourceTitle):(base?.titleFr||base?.title));
 if(option.basics||option.pronunciation)return {...option,displayLabel:option.label,displayTitle:''};
 let label;
 if(!source||source.generatedCourse)label=option.label;
 else if(source.isReview===true||(source.isReview!==false&&/\br[ée]visions?\b/i.test(source.title||''))){
  label=option.label.match(/Révision\s+\d+/i)?.[0]||'Révision';
 }else if(source.pocketGuide){label='Rubrique '+(source.sourceLessonNumber??position+1);}
 else if(source.sourceAppendix||source.sourceAnnex||source.sourceSupplementaryReading){label=source.sourceSupplementaryReading?'Lectures complémentaires':'Annexe';}
 else if(source.id==='my-col185-preliminaire')label='Introduction';
 else label='Leçon '+(source.sourcePrintedLessonNumber??source.sourceLessonNumber??position+1);
 if(title===label||title===option.label)title='';
 else title=title.replace(/^(?:leçon|unit[eé]?|chapitre)\s+\d+\s*[·:–—-]\s*/i,'');
 return {...option,displayLabel:label,displayTitle:title,searchText:searchNormalize([label,title,source?.sourceTitle,source?.sourceTitleFrench,base?.title,option.label].filter(Boolean).join(' '))};
}
export function makeStudyLibrary(languageId,groups,items,baseLessons){
 const byId=new Map(items.map(item=>[item.id,item]));
 const intro=[], originals=[], sources=[];
 for(const group of groups){
  for(const lvl of group.levels){
   const choices=lvl.options.map((option,i)=>lessonDisplay(option,byId.get(option.id),baseLessons?.[option.level]?.[option.lesson],i));
   if(group.label==='Introduction'){intro.push(...choices);continue;}
   if(!lvl.level.startsWith('method-')){originals.push({label:lvl.level,choices});continue;}
   const methodNumber=Number(lvl.level.slice(7));
   const methodItems=lvl.options.map(x=>byId.get(x.id)).filter(Boolean);
   const id=methodIdentity(languageId,methodNumber,methodItems);
   sources.push({id:'method:'+methodNumber,number:methodNumber,...id,sections:[{label:'',choices}]});
  }
 }
 const counts={};for(const g of sources)counts[g.base]=(counts[g.base]||0)+1;
 const seq={};
 for(const g of sources){seq[g.base]=(seq[g.base]||0)+1;g.title=g.base+(counts[g.base]>1?' '+seq[g.base]:'');if(counts[g.base]>1&&g.editionYear&&g.subtitle&&!g.subtitle.startsWith(g.editionYear))g.subtitle=g.editionYear+' · '+g.subtitle;}
 const collections=[...(originals.length?[{id:'polyglotte',title:'Dialogues Polyglotte',brand:'',subtitle:'Par niveau',sections:originals}]:[]),...sources];
 // Do not infer completion from ordering. All keys are the existing stable lesson keys.
 return {intro,collections};
}
export function allLibraryChoices(library){return [...library.intro,...library.collections.flatMap(g=>g.sections.flatMap(s=>s.choices))];}
export function libraryProgressGroups(library){return [...(library.intro.length?[{label:'Introduction',levels:[{level:'intro',options:library.intro}]}]:[]),...library.collections.map(g=>({label:g.title,levels:g.sections.map((s,i)=>({level:s.label||String(i),options:s.choices}))}))];}
