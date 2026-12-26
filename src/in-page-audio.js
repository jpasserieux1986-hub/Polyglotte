import {useEffect,useRef,useState} from 'react';

// Use only the speech engine provided by the user's browser/device.
// Google Translate remains a normal external link, never an undocumented audio API.
const locales={
 albanian:'sq-AL',german:'de-DE',amharic:'am-ET',masri:'ar-EG',sudanese:'ar-SD',
 armenian:'hy-AM',bulgarian:'bg-BG',chinese:'zh-CN',darija:'ar-MA',georgian:'ka-GE',
 greek:'el-GR',hausa:'ha-NG',hebrew:'he-IL',italian:'it-IT',japanese:'ja-JP',
 dutch:'nl-NL',pashto:'ps-AF',farsi:'fa-IR',portuguese:'pt-PT',romanian:'ro-RO',
 russian:'ru-RU',shona:'sn-ZW',swahili:'sw-KE',tigrinya:'ti-ER',turkish:'tr-TR',
 wolof:'wo-SN',xhosa:'xh-ZA',zulu:'zu-ZA'
};
const normalizeLocale=value=>String(value||'').replace(/_/g,'-').toLowerCase().replace(/^iw(?=-|$)/,'he').replace(/^cmn(?=-|$)/,'zh');
export function chooseVoice(voices,languageId){
 const wanted=normalizeLocale(locales[languageId]),base=wanted.split('-')[0];
 if(!base)return null;
 const candidates=(voices||[]).filter(v=>{
  const code=normalizeLocale(v.lang);
  if(code.split('-')[0]!==base)return false;
  // Do not silently use a Brazilian voice in the European Portuguese course.
  return languageId!=='portuguese'||code===wanted||code==='pt';
 });
 const score=v=>{const code=normalizeLocale(v.lang);return (code===wanted?100:code===base?50:20)+(v.localService?8:0)+(v.default?2:0)+(/google/i.test(v.name)?1:0)};
 return candidates.sort((a,b)=>score(b)-score(a))[0]||null;
}
export function speechChunks(text){
 // Read each turn in order. Chunk long paragraphs at whitespace so mobile
 // speech engines do not truncate long utterances. No words are dropped.
 const chunks=[];
 for(const raw of String(text||'').split(/\r?\n/)){
  let line=raw.trim();
  while(line){
   const chars=Array.from(line);
   if(chars.length<=200){chunks.push(line);break;}
   let end=200;
   for(let i=199;i>=100;i--)if(/\s|[。！？.!?؛،]/u.test(chars[i])){end=i+1;break;}
   chunks.push(chars.slice(0,end).join('').trim());
   line=chars.slice(end).join('').trimStart();
  }
 }
 return chunks.filter(Boolean);
}
export function translationSpeechText(anchor){
 try{
  const url=new URL(anchor.href);
  if(url.hostname!=='translate.google.com'||!url.searchParams.has('text'))return '';
  return url.searchParams.get('text')||'';
 }catch{return '';}
}
const idle={active:false,error:'',text:'',kind:'',voice:'',dialect:false,automatic:false,diagnostic:''};
export function useInPageAudio(languageId,lessonKey){
 const [state,setState]=useState(idle);
 const run=useRef(null),generation=useRef(0),highlight=useRef(null),timer=useRef(null);
 const synth=()=>typeof window!=='undefined'?window.speechSynthesis:null;
 function clearTimer(){if(timer.current!==null){clearTimeout(timer.current);timer.current=null;}}
 function clearHighlight(){highlight.current?.classList.remove('speech-playing-line');highlight.current=null;}
 function reset(update=true){
  generation.current++;clearTimer();clearHighlight();
  const current=run.current;run.current=null;
  if(current){try{synth()?.cancel();}catch{}}
  if(update)setState(idle);
 }
 useEffect(()=>{
  reset();
  try{synth()?.getVoices();}catch{}
  const stop=()=>reset(false);
  const esc=event=>{if(event.key==='Escape')reset();};
  window.addEventListener('pagehide',stop);
  window.addEventListener('keydown',esc);
  return ()=>{window.removeEventListener('pagehide',stop);window.removeEventListener('keydown',esc);reset(false);};
 },[languageId,lessonKey]);
 function fail(text,kind,error,diagnostic=''){
  reset(false);setState({...idle,error,text,kind,diagnostic});
 }
 function play(text,kind='line',element=null){
  text=String(text||'').trim();
  if(!text)return;
  if(run.current&&(kind==='full'||(run.current.kind===kind&&run.current.text===text))){reset();return;}
  reset(false);
  const engine=synth();
  if(!engine||typeof window.SpeechSynthesisUtterance!=='function'){
   fail(text,kind,'Ce navigateur ne permet pas la lecture intégrée. Essaie dans Chrome.','Synthèse vocale non prise en charge.');return;
  }
  let voices=[];
  try{voices=engine.getVoices()||[];}catch{}
  const voice=chooseVoice(voices,languageId);
  const desiredLocale=locales[languageId];
  // Some Android browsers expose an empty voice list even when the OS TTS
  // engine works. Ask the engine to select the explicitly requested locale.
  // If known voices exist but none matches, never knowingly choose a different language.
  const automatic=!voice&&voices.length===0&&Boolean(desiredLocale);
  const diagnostic=voices.length+' voix signalée(s) · langue '+(desiredLocale||'inconnue');
  if(!voice&&!automatic){
   fail(text,kind,'La voix de cette langue n’est pas installée sur cet appareil. Vérifie les données vocales du moteur Google ou Samsung.',diagnostic);return;
  }
  const chunks=speechChunks(text);
  if(!chunks.length){setState(idle);return;}
  const token=++generation.current;
  const dialect=['darija','masri','sudanese'].includes(languageId)&&normalizeLocale(voice?.lang)!==normalizeLocale(desiredLocale);
  run.current={token,text,kind,utterance:null};
  if(element){highlight.current=element.closest('article')||element;highlight.current.classList.add('speech-playing-line');}
  setState({...idle,active:true,text,kind,voice:voice?.name||voice?.lang||desiredLocale,dialect,automatic});
  const valid=()=>run.current?.token===token&&generation.current===token;
  function read(index){
   if(!valid())return;
   if(index>=chunks.length){reset();return;}
   clearTimer();
   const utterance=new SpeechSynthesisUtterance(chunks[index]);
   if(voice)utterance.voice=voice;
   utterance.lang=voice?.lang||desiredLocale;utterance.rate=0.93;
   run.current.utterance=utterance;
   const noAudio=()=>{if(valid())fail(text,kind,'La voix de l’appareil n’a pas répondu. Essaie Chrome ou vérifie la synthèse vocale dans les paramètres du téléphone.',diagnostic+' · délai dépassé');};
   timer.current=setTimeout(noAudio,12000);
   utterance.onstart=()=>{if(valid()){clearTimer();timer.current=setTimeout(noAudio,Math.max(45000,chunks[index].length*350));}};
   utterance.onend=()=>{if(valid()){clearTimer();read(index+1);}};
   utterance.onerror=event=>{if(valid())fail(text,kind,'La lecture sur cet appareil a échoué. Vérifie que le moteur de synthèse vocale et les données de langue sont installés.',diagnostic+' · '+String(event?.error||'erreur du moteur'));};
   try{engine.speak(utterance);}catch{noAudio();}
  }
  // Start synchronously from the user's tap (important on mobile browsers).
  read(0);
 }
 function handleClick(event){
  if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const target=event.target;
  if(!(target instanceof Element)||target.closest('button'))return;
  let anchor=target.closest('a[href]');
  const source=target.closest('.source-original');
  if(!anchor&&source)anchor=source.querySelector('a.audio-link');
  if(!anchor||!anchor.matches('.dialogue-line .original-line,.dialogue-line .audio-link,.method-study-section a[lang],.ka-study a[lang]'))return;
  const text=translationSpeechText(anchor);
  if(!text.trim())return;
  event.preventDefault();event.stopPropagation();
  play(text,'line',source||anchor);
 }
 return {state,play,stop:()=>reset(),dismiss:()=>reset(),handleClick};
}
