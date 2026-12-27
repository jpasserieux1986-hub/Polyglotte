import React,{useRef,useState} from 'react';

export function GreekVerbs(){
 const box=useRef(null), pane=useRef(null);
 const [pages,setPages]=useState(null), [index,setIndex]=useState(0), [zoom,setZoom]=useState(100);
 async function open(){
   box.current.showModal();
   if(!pages){
     try {setPages((await import('./greek-verb-pages.js')).default)}
     catch {setPages(false)}
   }
 }
 function go(n){setIndex(n);pane.current.scrollTo(0,0)}
 return <><button type="button" onClick={open}>Verbes</button>
 <dialog ref={box} aria-label="Index des verbes grecs" style={{width:'min(94vw,900px)',padding:8,border:0,borderRadius:12}}>
 <div style={{display:'flex',flexWrap:'wrap',gap:6,alignItems:'center',marginBottom:8}}>
 <strong>Verbes · Méth. 2</strong>
 <button type="button" disabled={!index} onClick={()=>go(index-1)}>←</button>
 <select aria-label="Page du PDF" style={{width:'auto'}} value={index} onChange={e=>go(+e.target.value)}>{Array.from({length:7},(_,i)=><option key={i} value={i}>p. {282+i}</option>)}</select>
 <button type="button" disabled={index===6} onClick={()=>go(index+1)}>→</button>
 <button type="button" disabled={zoom===100} onClick={()=>setZoom(zoom-50)}>−</button>{zoom} %
 <button type="button" disabled={zoom===400} onClick={()=>setZoom(zoom+50)}>+</button>
 <button type="button" onClick={()=>box.current.close()}>Fermer</button></div>
 <div ref={pane} style={{overflow:'auto',maxHeight:'70dvh'}}>{pages?<img style={{display:'block',width:zoom+'%',maxWidth:'none'}} src={pages[index]} alt={'Index des verbes grecs, page '+(282+index)}/>:pages===false?'Chargement impossible. Fermez puis réessayez.':'Chargement…'}</div>
 </dialog></>
}

export const greekSecond=[{
 id:'greek-m2-1',level:'A1',methodNumber:2,newSourceMethod:true,sourceLessonNumber:1,sourcePrintedPages:[1,2,3,4,5,6],
 sourceTitle:'Δε(ν) συμφωνείς (1) ;',sourceTitleLatin:'dhènn simmfoniss ?',title:'Tu n’es pas d’accord ?',
 dialogue:[
 ['1','Ο Γιώργος είναι συμπαθητικός, δε(ν) συμφωνείς ; (2) (3)','o yorGHoss inè simmbathiticoss, dhènn simmfoniss ?','(Le) Yorgos est sympathique, [tu] n’es pas d’accord ?'],
 ['2','Ναι, είναι πολύ συμπαθητικός. (4) (5)','nè, inè poli simmbathiticoss.','Oui, [il] est très sympathique.'],
 ['3','Και η Μαρία ; είναι συμπαθητική η Μαρία ; (6) (7)','kè i maria ? inè simmbathitiki i maria ?','Et (la) Maria ? Est[-elle] sympathique, (la) Maria ?'],
 ['4','Όχι, δεν είναι συμπαθητική. Είναι αντιπαθητική.','ochi, dhènn inè simmbathitiki. inè anndipathitiki.','Non, [elle] n’est pas sympathique. [Elle] est antipathique.'],
 ['5','Το σπίτι τους είναι όμορφο ; (8)','to spititouss inè omorfo ?','Leur maison est [-elle] belle ? *(la maison leur est belle ?)*'],
 ['6','Ναι, είναι όμορφο αλλά μικρό. Το σπίτι τους δεν είναι μεγάλο. (9)','nè, inè omorfo ala micro. to spititouss dhènn inè mèGHalo.','Oui, [elle] est belle mais petite. Leur maison n’est pas grande *(la maison leur n’est pas grande)*.'],
 ['7','Ναι, όχι, είναι, ο, η, το, συμπαθητικός-συμπαθητική-συμπαθητικό. (10)','nè, ochi, inè, o, i, to, simmbathiticoss, simmbathitiki, simmbathitico.','Oui, non, (il ou elle) est, le, la, le (το, article neutre), sympathique (masc., fém., neutre).']
 ],
 notesStatus:'résumées',sourceNotes:[
 'Δε(ν) précède le verbe et exprime la négation. Le ν se conserve notamment devant une voyelle.',
 'Le prénom est généralement précédé de l’article défini ο au masculin, η au féminin.',
 'Dans Γιώργος, le premier γ se rapproche du y français, le second se prononce plus en arrière dans la gorge.',
 'Dans συμπαθητικός, μπ après une voyelle se prononce comme un b précédé d’une nasale.',
 'La terminaison verbale indique la personne. On ajoute le pronom sujet surtout pour insister.',
 'Dans Είναι συμπαθητική η Μαρία ; le sujet η Μαρία vient à la fin et reste au nominatif.',
 'L’inversion est facultative. Η Μαρία είναι συμπαθητική ; est également possible.',
 'Τους, leur, suit le nom et renvoie aux possesseurs. Το σπίτι τους signifie leur maison.',
 'L’adjectif s’accorde avec le nom. Comparer όμορφος, όμορφη et όμορφο. Σπίτι est neutre.',
 'Pour χ devant ι, rapprocher les côtés de la langue des dents et souffler comme pour un i sans faire vibrer les cordes vocales.'
 ].map((text,i)=>({number:i+1,text})),
 exercises:[
 ...[['Η Μαρία δεν είναι συμπαθητική.','(La) Maria n’est pas sympathique.'],['Ο Γιώργος δεν είναι αντιπαθητικός.','(Le) Yorgos n’est pas antipathique.'],['Η Μαρία είναι όμορφη, ο Γιώργος είναι όμορφος, το σπίτι είναι όμορφο.','(La) Maria est belle, (le) Yorgos est beau, la maison est belle.'],['Είναι μεγάλο το σπίτι ;','Est-elle grande, la maison ?'],['Όχι, είναι μικρό.','Non, [elle] est petite.']].map(([prompt,solution])=>({prompt,solution,direction:'el-fr'})),
 ...[['. Γιώργος ..... συμπαθητικός.','Ο, είναι','(Le) Yorgos est sympathique.'],['. Μαρία είναι .... αντιπαθητική, αλλά . Γιώργος ... είναι αντιπαθητικός.','Η, πολύ, ο, δεν','(La) Maria est très antipathique, mais (le) Yorgos n’est pas antipathique.'],['.. σπίτι είναι ..... .','Το, μικρό','La maison est petite (la maison est neutre en grec).'],['..... ...... το σπίτι ;','Είναι όμορφο','Est-elle belle, la maison ?']].map(([prompt,solution,translation])=>({prompt,solution,translation,direction:'fr-el',exerciseType:'mots'}))
 ]
}];
