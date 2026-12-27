import {georgianCourseData as kaLessons,georgianSourceLatin} from './private-methods.js'
import {transcripts} from './transcripts.js'
import React,{useEffect,useState} from 'react'

const collections=[["turkish","tr","a",8,[20,23,26,29,32,34,37,41,44,47,50,52,55],55,[20,34,52,55]],["turkish","tr","t",21,[3,8,11,14,16,19,21,24,28,32,35,39,42,46,49,54,59,62,66,70,74,78,82,85,89,93,96,101,104,108],111,[3,11,21,24,42,49,54,85,89,96,108]],["russian","ru","r",3,[5,7,9,11,13,15,18,20,22,24,27,29,32,34,36,39,41,44,46,49,51,53,55,57,59,61,63,65,67,69,70,72,75,77,79,81,84,86,88,90,93,95,98,100,102,105,108,111],113,[15,22,24,34,36,41,46,70,72,77,79,81,95,102,111]],["georgian","ka","g",1,[1,16,28,42,56,68,84,96,110,122],135,[]],["armenian","hy","f",53,[445,449,453,456,458,462,466,470,473,476,480,482,486,491,494,497,501,504,506,510,513,516,519,523,526,528,531,535,538,541,545,549,552],555,[445,449,453,456,458,462,466,470,473,476,480,482,486,491,494,497,501,504,506,510,513,516,519,523,526,528,531,535,538,541,545,549,552]],["armenian","hy","f",3,[316],317,[]],["german","de","f",11,[5],7,[]]]
const pages=(k,start,end,base)=>Array.from({length:end-start+1},(_,i)=>{
 const page=start+i, group=base+3*Math.floor((page-base)/3)
 return {page,src:'/methodes/'+k+group+'.json',offset:page-group}
})
const byLanguage={}
for(const [lang,prefix,k,n,starts,last,shared] of collections){
 const list=byLanguage[lang]??=[]
 starts.forEach((start,i)=>{
  const num=n+i,next=starts[i+1],end=next?next-(shared.includes(next)?0:1):last
  const scans=lang==='georgian'?null:pages(k,start,end,k==='t'?1:starts[0])
  if(k==='a'&&num===20)scans.push(...pages('t',1,3,1))
  const revision=lang!=='georgian'&&num%7===0
  const name=lang==='georgian'?['Rencontre dans la rue','Au téléphone','Chez Tamaz','Le pain du four traditionnel','Au marché des producteurs','Louer un appartement','À la librairie','À la banque','À la cafétéria','Les transports'][i]:''
  list.push({id:prefix+'-les-'+num,sourceLessonNumber:num,level:['armenian','german'].includes(lang)?'A1':'A0',
    title:revision?'Révisions '+num/7:'Leçon '+num+(name?' · '+name:''),dialogue:[],scans,grammar:[],exercises:[],
    ...(lang==='georgian'?{
      audioIntro:kaLessons[num][0].split('\n')[1]?.split('|')[0]||'',
      dialogue:kaLessons[num][0].split('\n').slice(2).map((row,i)=>{const [who,s,fr]=row.split('|');return [who,s,georgianSourceLatin[num]?.turns?.[i]||'',fr]}),
      vocabulary:kaLessons[num][1].split('\n').map(row=>row.replace(/^([^| ]+) (?!.*\|)/,'$1|').split('|').map(x=>x.trim()))
    }:{})})
 })
}
byLanguage.portuguese=[{id:'pt-les-1',level:'A1',sourceLessonNumber:1,title:'Leçon 1 · Exercices',subtitle:'Le recueil commence à la fin de la leçon 1. Le dialogue manque dans le document fourni.',dialogue:[],grammar:[],sourceNotes:[{number:6,text:'Dans ce contexte, Bem-vinda ao clube! Bienvenue au club ! a le même sens qu’en français : Tu es dans la même situation que moi ou Moi aussi.'}],exercises:[
 ...[['Olá, Ritinha! Tudo bem?','Salut, Ritinha ! Tout va bien ?'],['Bem, obrigado. E tu?','Bien, merci. Et toi ?'],['Estou cansada.','Je suis fatiguée.'],['Estás bem?','Tu vas bien ?'],['Bem-vinda ao clube!','Bienvenue au club !']].map(([prompt,solution])=>({prompt,solution,direction:'pt-fr'})),
 ...[['Como .....?','Comment vas-tu ?','Como estás?'],['..... bem, ........ .','Je vais très bien, merci (masculin).','Muito bem, obrigado.'],['..., Rita. .... ...?','Salut, Rita. Tout va bien ?','Olá, Rita. Tudo bem?'],['..... cansada?','Tu es fatiguée ?','Estás cansada?'],['........ ao clube!','Bienvenue au club.','Bem-vinda ao clube!']].map(([prompt,translation,solution])=>({prompt,translation,solution,direction:'fr-pt'}))
]}]
export function includeBooks(lang,existing){
 const fixes={'de-les-22-revision':21,'de-les-29-revision':28,'el-les-15-revision-dialogue':14}
 const normalized=existing.map(item=>{
  const num=fixes[item.id]??item.sourceLessonNumber??Number(item.id.match(/^(?:nl|wo)-les-([0-9]+)/)?.[1])
  return num?{...item,sourceLessonNumber:num}:item
 })
 const books=byLanguage[lang]||[]
 const originals=new Map(books.map(x=>[x.id,x]))
 return [...normalized.map(x=>originals.has(x.id)?{...originals.get(x.id),...x}:x),
   ...books.filter(x=>!normalized.some(a=>a.id===x.id)).map(x=>transcripts[x.id]?{...x,...transcripts[x.id]}:x)]
}
export function BookReader({item,language}){
 const [zoom,setZoom]=useState(1),[imgs,setImgs]=useState(null),[retry,setRetry]=useState(0)
 useEffect(()=>{
  const controller=new AbortController(), cache=new Map()
  setImgs(null)
  Promise.all(item.scans.map(({src,offset})=>{
   if(!cache.has(src))cache.set(src,fetch(src,{signal:controller.signal}).then(response=>{if(!response.ok)throw Error();return response.json()}))
   return cache.get(src).then(data=>{if(!data[offset])throw Error();return data[offset]})
  })).then(p=>{if(!controller.signal.aborted)setImgs(p)}).catch(()=>{if(!controller.signal.aborted)setImgs([])})
  return ()=>controller.abort()
 },[item.id,retry])
 return <section className="paper" style={{minWidth:0,maxWidth:'100%',boxSizing:'border-box'}}>
 <div className="section-kicker">{language.name} · Méthode originale</div><h3>{item.title}</h3>
 <p className="muted">{language.id==='georgian'?'Édition géorgien–anglais. ':''}Pages du manuel. Une même page peut contenir la fin du chapitre précédent ou le début du suivant.</p>
 {!imgs?<p role="status">Chargement des pages…</p>:!imgs.length?<button onClick={()=>setRetry(retry+1)}>Réessayer le chargement</button>:<>
 <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap',marginBottom:12}}>
 <button type="button" aria-label="Réduire" disabled={zoom===1} onClick={()=>setZoom(zoom-.5)}>−</button>
 <button type="button" onClick={()=>setZoom(1)}>Ajuster · {zoom*100} %</button>
 <button type="button" aria-label="Agrandir" disabled={zoom===4} onClick={()=>setZoom(zoom+.5)}>+</button>
 <span>{imgs.length} pages du PDF</span></div>
 <div style={{overflowX:'auto',width:'100%'}} tabIndex={0}>
 {imgs.map((src,i)=><img key={i} alt={item.title+' · page '+(i+1)+' sur '+imgs.length} style={{display:'block',width:zoom*100+'%',maxWidth:'none',marginBottom:12}} src={src}/>)}
 </div></>}
 </section>
}

export function PortugueseBook({item,language}){
 const n=item.sourceLessonNumber
 const starts=[192,192,194,196,197,199,201,203,205,207,209,211,213,215,219,221,223,226,228,230,232,236,238,240,243,245,246,248,252,254,255,257,259,261,263,266,268,270,272,274,276,278,282,284,286,288,290,292,294,298]
 return <BookReader item={{...item,scans:pages('pt',starts[n-1],starts[n]||299,192)}} language={language}/>
}
