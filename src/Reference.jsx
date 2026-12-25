import React,{useState,useMemo} from 'react'
import './reference.css'
import {cultureNotes} from './private-methods.js'

const stories=[
 [
  "portuguese",
  "8",
  "204",
  "Un café, plusieurs noms",
  "Au Portugal, il est très commun de se retrouver entre amis à tout moment de la journée autour d’un café ou de l’une de ses nombreuses variations. Selon les régions, votre expresso aura différentes dénominations. Par exemple, à Lisbonne, vous prendrez uma bica, à Porto vous prendrez um cimbalino. Votre café pourra être normal, cheio (dans les cas où votre tasse de café est pleine) ou curto (quand, à l’inverse, il s’agit d’un café serré). Si vous préférez un café très serré, vous demanderez uma italiana (une italienne) et, si vous avez peur de ne pas réussir à dormir, vous pourrez demander um carioca […], un café très léger ou bien um descafeinado (un déca). Lors des grandes chaleurs, les Portugais apprécient particulièrement le mazagran qui est un café froid."
 ],
 [
  "portuguese",
  "9",
  "206",
  "Le pont qui a changé de nom",
  "Saviez-vous que le célèbre pont du 25 avril (Ponte 25 de Abril) à Lisbonne, qui ressemble beaucoup au Golden Gate Bridge à San Francisco aux États-Unis, ne s’est pas toujours appelé ainsi ? En effet, le pont, construit durant la dictature de Salazar et inauguré en 1966, s’appelait alors Salazar. Le pont relie Lisbonne et la rive nord (margem norte) à Almada et la rive sud (margem sul). Suite à la Révolution des Œillets de 1974 et le retour à la démocratie, le pont a été rebaptisé avec la date historique de la révolution, c’est-à-dire le 25 avril 1974. Mais il ne s’agit pas du seul pont que vous trouverez à Lisbonne ! En effet, un peu plus au nord de la capitale, vous pourrez emprunter le pont Vasco da Gama, en hommage au célèbre navigateur portugais. Celui-ci a été inauguré en 1998, année de l’Exposition universelle à Lisbonne."
 ],
 [
  "portuguese",
  "15",
  "220",
  "Saint Antoine et les amoureux",
  "Saviez-vous que saint Antoine de Padoue, communément appelé saint Antoine, est né à Lisbonne en 1195 ? S’il est décédé en Italie, c’est au Portugal, et plus précisément à Lisbonne, qu’il y est célébré tous les ans durant les fêtes populaires de la capitale, le 13 juin, jour de la saint Antoine. Durant les fêtes de Lisbonne, la tradition veut que l’on offre de jolis petits pots de manjerico (basilic) ornés d’un œillet en papier crépon et d’un petit texte faisant allusion à l’amour car on dit que saint Antoine porte bonheur aux amoureux !"
 ],
 [
  "portuguese",
  "19",
  "229",
  "Au bout du fil",
  "Il est commun de répondre au téléphone en disant Estou ! / Está ! / Está sim !, qui sont les équivalents de Allo ! en français. Si votre interlocuteur ne vous (re)connaît pas, il pourra dire Quem é ? (Qui est-ce ?) ou Quem fala ? (Qui est à l’appareil ?). De la même façon, vous finirez la conversation en utilisant une formule de clôture comme adeus (au revoir), até amanhã (à demain) ou beijinhos (bisous). Avant de raccrocher le téléphone, beaucoup de Portugais utilisent également l’expression de politesse com licença (pardon / excusez-moi)."
 ],
 [
  "portuguese",
  "20",
  "232",
  "Lisbonne en tramway",
  "À Lisbonne, les tramways, les célèbres elétricos, sont le moyen de transport idéal pour découvrir certains des lieux les plus intéressants du patrimoine historique et architectural de la ville, ou simplement pour se promener. La couleur jaune fait partie de l’image de marque du tramway, et le numéro 28, qui est le plus connu, figure dans tous les guides touristiques car il passe devant de célèbres monuments de la ville. Mais saviez-vous qu’il existe une version rouge du tramway, qui est historique, plus confortable et comprend une visite guidée pour ne manquer aucuns détails du trajet ?"
 ],
 [
  "portuguese",
  "24",
  "242",
  "Coimbra, le fado et les amours d’Inês",
  "Saviez-vous que l’emblématique parc Manuel Braga se trouve à Coimbra ? Cette ville, classée au patrimoine mondial de l’humanité par l’UNESCO en 2013, se situe au centre du Portugal et est bordée par le fleuve Mondego. Amplement connue pour sa célèbre université, l’une des plus anciennes d’Europe, et pour ses fêtes et traditions académiques, elle possède également un fado qui lui est propre, le fado de Coimbra, joué et chanté par les étudiants de l’université vêtus d’une cape noire. Selon la tradition, ce fado est exécuté uniquement par des hommes. Coimbra, ville de lettres et de culture, fut la première capitale du pays et elle est également connue comme la ville des « amours » car elle a été le théâtre de l’une des plus belles et des plus tragiques histoires d’amour de l’imaginaire portugais : l’amour interdit entre le prince D. Pedro de Portugal et D. Inês de Castro, une noble galicienne, dont on dit qu’elle a été couronnée reine après sa mort. Il existe de nombreuses œuvres d’art inspirées de cette histoire d’amour tragique, notamment La Reine Morte de Henry de Montherlant."
 ],
 [
  "portuguese",
  "25",
  "244",
  "La Feira da Ladra",
  "À Lisbonne, il vous faudra découvrir le marché le plus original de la ville, la Feira da Ladra le marché de la voleuse, qui ressemble au marché aux puces. Il a lieu tous les mardis et samedis au Campo de Santa Clara, derrière le monastère de São Vicente de Fora. Traditionnellement dédié au commerce d’objets d’occasion, vous y trouverez de véritables trésors parmi divers objets hétéroclites, notamment des azulejos, des antiquités ou des objets d’artisanat. Ce marché remonte à 1272 et s’est tenu à divers endroits de la ville jusqu’à ce qu’il soit installé dans ce lieu emblématique. De là, vous pourrez facilement visiter le Panthéon national et le monastère de São Vicente de Fora, l’idéal est donc de visiter cet endroit un jour de marché."
 ],
 [
  "portuguese",
  "29",
  "253",
  "Du caldo-verde au cozido",
  "La gastronomie portugaise est très riche et variée ! Le caldo-verde est une recette de soupe portugaise préparée avec du chou, des pommes de terre, des oignons, de l’ail, du chorizo ou de la saucisse portugaise et de l’huile d’olive. Cette soupe est traditionnellement servie avec du pain au maïs et du vinho verde (vin vert). La recette, qui aurait été créée par des agriculteurs de la région du Minho, dans le nord du Portugal, figure dans la liste des sept merveilles de la gastronomie portugaise. Le cozido à portuguesa est, quant à lui, un plat aux saveurs intenses, composé d’une grande variété de viandes (volaille, porc et bœuf), de saucisses (des chorizos, des boudins) et de légumes (haricots, pommes de terre, carottes, navets et chou), et est normalement accompagné de riz nature. C’est un plat savoureux, nutritif et riche, idéal pour les jours d’hiver."
 ],
 [
  "portuguese",
  "31",
  "257",
  "Les voyages des mots portugais",
  "Saviez-vous que la plupart des mots portugais dérivent du latin populaire, qui était la langue parlée dans les derniers siècles de l’empire romain ? On trouve également des mots issus d’autres langues telles que le grec, les langues germaniques et l’arabe. Plus récemment, la langue portugaise s’est enrichie de mots étrangers empruntés à l’espagnol, à l’italien, à l’allemand, à l’anglais (comme nous le voyons dans notre dialogue avec les mots Internet et online) mais également au français ! Les invasions de Napoléon y sont très certainement pour quelque chose !"
 ],
 [
  "portuguese",
  "39",
  "273",
  "De Belém à Alfama",
  "Lisbonne, la capitale du Portugal, est une ville riche en histoire, en culture et en beauté architecturale. Il y a de nombreux endroits intéressants à visiter dans la ville comme la célèbre tour de Belém. Datant du XVIᵉ siècle, c’est l’une des icônes de la ville. Il s’agit d’une tour fortifiée au bord du Tage, classée au patrimoine mondial de l’UNESCO. Elle offre une vue à couper le souffle et présente une architecture unique. Le monastère des Hiéronymites, situé à côté de la tour de Belém, est également inscrit au patrimoine mondial de l’UNESCO. C’est un chef-d’œuvre du style manuélin qui abrite les tombes d’explorateurs portugais tels que Vasco de Gama. Saviez-vous qu’elle abrite également la tombe du célèbre poète Fernando Pessoa, décédé en 1935 ? N’hésitez pas à vous perdre dans les rues étroites et découvrez de vieilles églises, les miradouros (points de vue) et les restaurants traditionnels de l’un des quartiers les plus anciens de la ville qu’est Alfama. Connu pour ses rues étroites, ses maisons colorées, son fado et la musique traditionnelle portugaise, ce quartier est l’un des plus typiques de la vieille ville."
 ],
 [
  "turkish",
  "8",
  "22",
  "Nasreddin Hodja",
  "Nasreddin Hodja, selon la légende, aurait été l’imam, c’est-à-dire l’autorité religieuse, d’un village anatolien. Les histoires qu’on lui attribue sont connues de tous en Turquie et l’on utilise couramment ses « bons mots » sous forme d’expressions ou de dictons. Ces histoires ont été traduites dans de nombreuses langues."
 ],
 [
  "turkish",
  "9",
  "25",
  "Les vapur du Bosphore",
  "Les vapur sont les bateaux à vapeur qui sillonnent toute la journée le Bosphore et la Marmara pour le transport des voyageurs. C’est généralement le moyen le plus rapide de passer d’une rive à l’autre et une traversée en bateau est toujours un plaisir… sauf peut-être aux heures de pointe."
 ],
 [
  "turkish",
  "13",
  "34",
  "Le kapıcı",
  "Le kapıcı en Turquie est une véritable institution. Non seulement il apporte le courrier, mais souvent il fait les courses et va payer les factures d’eau et d’électricité. Il règle également les petits problèmes quotidiens de l’immeuble. Toutefois, il faut signaler que, comme en France où le concierge est devenu « gardien d’immeuble », le kapıcı a laissé place au apartman görevlisi, responsable d’immeuble."
 ],
 [
  "turkish",
  "15",
  "43",
  "Le hammam",
  "Le hammam (attention, il n’y a qu’un « m » en turc) tenait une grande place dans la vie traditionnelle turque, c’est-à-dire celle des villages et petites villes, ou bien parmi les couches populaires des grandes agglomérations. En plus de sa fonction utilitaire, le hammam était, comme le café, un lieu de rencontre et de délassement, mais à la différence de ce dernier, il n’était pas exclusivement réservé aux hommes. Les femmes pouvaient aussi le fréquenter, mais dans la partie qui leur était destinée, si le hammam était double comme dans beaucoup de villes, ou bien à des heures différentes de celles des hommes, ce qui était le cas dans les petits bourgs. Nettoyage en profondeur, savonnage et massage stimulants, puis repos avec dégustation d’un café, sont les grands plaisirs d’une séance au hammam que l’on peut encore s’offrir dans un petit bourg d’Anatolie ou bien dans les hammams touristiques à Istanbul ou Bursa…"
 ],
 [
  "turkish",
  "16",
  "46",
  "Tapis et kilims",
  "À la différence des tapis qui sont noués, les kilims sont tissés. En laine, comme les tapis, ils sont plus minces et plus secs, et servent surtout à couvrir des banquettes, des coffres, ou bien ils sont utilisés comme tentures. Ils sont tissés dans les villages avec des motifs traditionnels, bien souvent par les jeunes filles qui préparent leur trousseau."
 ],
 [
  "turkish",
  "23",
  "13",
  "Arnavutköy, village du Bosphore",
  "Arnavutköy est l’ancien village des Albanais (Arnavut) situé sur la rive européenne du Bosphore, à peu près à distance égale des deux ponts suspendus qui enjambent le détroit. Ce village est maintenant devenu une banlieue d’Istanbul. C’est un des rares coins sur le Bosphore à avoir gardé un grand nombre de vieilles maisons en bois, un certain cachet et beaucoup de charme, bien qu’une route passe désormais devant ses célèbres petits restaurants « du bord de l’eau »…"
 ],
 [
  "russian",
  "4",
  "8",
  "Un blini ou des blinis ?",
  "Bien sûr, vous connaissez les blinis, mais attention : si vous demandez un blini en Russie, non seulement on vous en apportera plusieurs (car c’est un pluriel), mais de plus ce seront des crêpes ! Блины́ [bliny] est le pluriel de блин [blin]… Ce qu’on appelle des blinis en France porte un autre nom en Russie. Vous connaissez peut-être également les pirojkis, ces petits pâtés russes. Souvent, ils sont fourrés de viande, de riz et de légumes (choux, pommes de terre ou carotte, souvent mélangés)."
 ],
 [
  "greek",
  "32",
  "152",
  "Les autocars KTEL",
  "Ces autocars de liaison bleu et crème sont sur toutes les photos de toutes les époques, ou presque. Quel routard n’a jamais voyagé dans un de ces cars interurbains en Grèce ? Mais, au fait, que signifie KTEL ? KTEL (ΚΤΕΛ : Κοινά Ταμεία Εισπράξεων Λεωφορείων, caisse commune des compagnies d’autobus) est un ensemble de coopératives régionales de transports interurbains couvrant tout le territoire grec, même les parties les plus reculées du pays. Les autobus des KTEL transportent la grande majorité des passagers qui voyagent à l’intérieur de la Grèce. Il faut dire qu’ils ont encore une situation de monopole, même si au début des années 2000, les KTEL sont devenus des entreprises privées."
 ],
 [
  "armenian",
  "3",
  "317",
  "Les sources d’Arménie",
  "Le mot աղբյուր (aghpiour) peut être traduit par “fontaine” ou “source” selon le cas. Les sources d’eau sont extrêmement nombreuses en Arménie, et de très bonne qualité. Pour ne parler que des eaux minérales, 250 sources ont été répertoriées sur le territoire, mais à ce jour, seules 11 d’entre elles sont exploitées. Les plus réputées ont pour nom Ջերմուկ “Djermouk” et Արզնի “Arzni” et possèdent, selon les experts, des qualités curatives certaines."
 ]
]
const extra={
 "tr-les-1": "genç=jeune;iyi=bon;öğrenci=étudiant, étudiante;kız=fille;güzel=joli, beau;bir=un, une",
 "tr-les-2": "merhaba=bonjour, salut;nasılsın=comment vas-tu;çok=très, beaucoup;teşekkür ederim=merci;sen=tu, toi",
 "tr-les-3": "affedersiniz=pardon, excusez-moi;beyefendi=monsieur;otel=hôtel;hayır=non;yok=il n’y a pas;var=il y a;buralarda=dans les environs",
 "tr-les-4": "ben=je, moi;Türk=turc;Fransız=français;nerelisiniz=d’où êtes-vous",
 "tr-les-5": "sabah=matin;bu=ce, cette;balıkçı=pêcheur;balık=poisson;Boğaz=Bosphore, détroit;rüzgar=vent;sandal=barque;onlar=ils, elles",
 "tr-les-6": "bahçe=jardin;kitap=livre;yalnız=seul;okuyor=il ou elle lit;geliyor=il ou elle vient",
 "tr-les-8": "imam=imam;hırsız=voleur;doktor=médecin",
 "tr-les-9": "vapur=ferry, bateau à vapeur;lokanta=restaurant;nereye=où (destination)",
 "tr-les-13": "kapıcı=concierge;apartman görevlisi=gardien d’immeuble",
 "tr-les-15": "hamam=hammam, bain turc",
 "tr-les-16": "kilim=tapis tissé",
 "tr-les-23": "Arnavut=Albanais;bakkal=épicier;ev=maison;eski=ancien;ahşap=en bois;meyve=fruit;peynir=fromage;tahta=en bois;çatal=fourchette;çarşı=marché, bazar;yiyecek=nourriture",
 "ru-les-4": "блин=crêpe;блины=crêpes;сахар=sucre;пожалуйста=s’il vous plaît;кофе=café;чай=thé;один=un;тоже=aussi;нет=non;спасибо=merci",
 "pt-les-1": "olá=bonjour, salut;obrigado=merci;cansada=fatiguée",
 "pt-les-2": "morar=habiter;pronúncia=accent, prononciation;de onde=d’où;Açores=Açores",
 "pt-les-3": "funcionário=employé;funcionárias=employées;muito prazer=enchanté;bem-vindo=bienvenue;trabalhar=travailler",
 "pt-les-4": "filha=fille;boca=bouche;menina=petite fille",
 "pt-les-5": "língua=langue;escrever=écrire;falar=parler",
 "pt-les-6": "mãe=mère;amigo=ami",
 "pt-les-8": "café=café;bica=expresso à Lisbonne;cimbalino=expresso à Porto;descafeinado=décaféiné",
 "pt-les-9": "ponte=pont;prédio=immeuble;casa=maison;trabalho=travail",
 "pt-les-13": "irmã=sœur;médico=médecin;vinho=vin",
 "pt-les-15": "manjerico=basilic",
 "pt-les-19": "viagem=voyage;avião=avion;aeroporto=aéroport;presente=cadeau",
 "pt-les-20": "elétrico=tramway;relógio=montre, horloge;a pé=à pied",
 "pt-les-24": "parque=parc",
 "pt-les-25": "feira=marché;ladra=voleuse",
 "pt-les-26": "garganta=gorge;febre=fièvre;sobrinho=neveu;avô=grand-père;medicamentos=médicaments",
 "pt-les-29": "sopa=soupe;carne=viande;batatas fritas=frites;prato principal=plat principal",
 "pt-les-31": "consulta=consultation;urgências=urgences;hospital=hôpital;vizinho=voisin",
 "pt-les-32": "primo=cousin;mapa=carte géographique;família=famille",
 "pt-les-33": "igreja=église;museu=musée;amanhã=demain",
 "pt-les-34": "avó=grand-mère;doença=maladie;reformado=retraité",
 "pt-les-36": "história=histoire;gramática=grammaire",
 "pt-les-37": "cunhada=belle-sœur;festa=fête",
 "pt-les-38": "faca=couteau;garfo=fourchette;mesa=table;mão=main",
 "pt-les-39": "torre=tour;turista=touriste",
 "pt-les-40": "netos=petits-enfants;emprego=emploi",
 "pt-les-41": "fotografia=photo;desenho=dessin;exposição=exposition",
 "pt-les-50": "campo=campagne;férias=vacances;vida=vie;cansado=fatigué",
 "hy-les-3": "աղբյուր=source, fontaine;ջուր=eau;մաքուր=propre;սառը=froid",
 "hy-les-29": "սենյակ=chambre;ազատ=libre",
 "hy-les-37": "հաց=pain;միրգ=fruit;ճաշ=repas",
 "hy-les-38": "կոշիկներ=chaussures",
 "hy-les-52": "գազար=carotte;լոլիկ=tomate;վարունգ=concombre;միս=viande",
 "el-les-32": "δρόμος=route, chemin;ήλιος=soleil;γάλα=lait;παιδί=enfant;εισιτήριο=billet;πρωί=matin",
 "el-les-33": "οικογένεια=famille;δείπνο=dîner;βράδυ=soir",
 "el-les-34": "λεωφορείο=bus;στάση=arrêt",
 "el-les-41": "βιβλίο=livre;ημέρα=jour",
 "de-les-10": "Sonntag=dimanche;Geld=argent;Stadt=ville;Geschäfte=magasins;heute=aujourd’hui;morgen=demain"
}
const clean=s=>String(s??'').replace(/[\[\]*]/g,'').trim()
const fold=s=>clean(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05bd\u05bf-\u05c7\u0640\u064b-\u065f\u0670]/g,'').replace(/ı/g,'i').replace(/œ/g,'oe').replace(/ς/g,'σ').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim()
export function buildIndex(options,base,books,special){
 const seen=new Map()
 for(const o of options){
  const x=o.supplementary?books.find(b=>b.id===o.id):base?.[o.level]?.[o.lesson]
  if(!x)continue
  function add(t,f,l='',kind='',example=false){
   const term=clean(t),fr=clean(f),latin=clean(l)
   if(!term||!fr)return
   const id=JSON.stringify([term,fr,latin,example])
   if(!seen.has(id))seen.set(id,{id,term,fr,latin,kind,example,src:[fold(term),fold(latin)],dest:fold(fr),refs:[]})
   const row=seen.get(id)
   if(!row.refs.includes(o))row.refs.push(o)
  }
  for(const w of x.vocabulary||[]){
   if(!Array.isArray(w))add(w.term,w.meaning,w.latin,w.kind)
   else if(x.id?.startsWith('wo-'))add(w[0],w[1],'',w[2])
   else add(w[0],w[2],w[1],w[3])
  }
  if(o.supplementary){
   for(const [f,l,t] of special?.[o.id]||[])add(t,f,l)
   for(const pair of extra[o.id]?.split(';')||[])add(...pair.split('='))
  }
  for(const d of x.dialogue||[]){
   if(Array.isArray(d)){if(x.id?.startsWith('wo-'))add(d[1],d[2],'','Dialogue',true);else add(d[1],d[3]??d[2],d.length>3?d[2]:'','Dialogue',true)}
   else add(d.original,d.fr,d.latin,'Dialogue',true)
  }
  for(const e of x.exercises||[]){
   if(e.direction?.endsWith('-fr'))add(e.prompt,e.solution,'','Exercice',true)
   if(e.direction?.startsWith('fr-')&&e.translation)add(e.solution,e.translation,'','Exercice',true)
  }
 }
 return [...seen.values()]
}
export function lookup(index,q,mode){
 const query=fold(q)
 const rank=s=>!query?0:s===query?0:(' '+s+' ').includes(' '+query+' ')?1:s.startsWith(query)?2:s.includes(query)?3:9
 return index.map(row=>{
  const a=mode==='fr'?9:Math.min(...row.src.map(rank)),b=mode==='local'?9:rank(row.dest)
  return {row,score:Math.min(a,b),reverse:b<a}
 }).filter(r=>r.score<9).sort((a,b)=>a.score-b.score||Number(a.row.example)-Number(b.row.example)||a.row.term.localeCompare(b.row.term))
}
const legacyStory = ([lang,n,page,title,text])=>({title,text,pages:'PDF '+page,source:lang==='turkish'?(+n<21?'Turc 1 à 20':'Turc 21 à 50'):lang==='russian'?'Russe 1 à 50':'Recueil multilingue'});
function cultureFor(language,lesson){
 const verified=cultureNotes[language]?.[String(lesson)];
 if(Array.isArray(verified)&&verified.length)return verified;
 return stories.filter(([lang,n])=>language===lang&&Number(n)===Number(lesson)).map(legacyStory);
}
function Note({data,lesson}){
 return <article className="culture-note"><h3>{data.title||'Repère culturel'}</h3><p>{data.text}</p><small>{['Manuel · Leçon '+lesson,data.source,Array.isArray(data.pages)?data.pages.join(', '):data.pages].filter(Boolean).join(' · ')}</small></article>
}
export function CulturePanel({language,item,options,go}){
 const id=typeof language==='string'?language:language.id;
 const n=item?.sourceLessonNumber;
 if(item){const data=cultureFor(id,n);return <section className="paper culture-panel" aria-label="Clin d’œil">{data.length?data.map((note,i)=><Note key={i} data={note} lesson={n}/>):<p className="muted">Aucun passage culturel intégré à cette leçon.</p>}</section>}
 const nums=[...new Set([...stories.filter(([lang])=>lang===id).map(([,n])=>Number(n)),...Object.keys(cultureNotes[id]||{}).map(Number)])].filter(Number.isFinite).sort((a,b)=>a-b);
 return <section className="paper culture-panel" aria-label="Clin d’œil">{!nums.length&&<p className="muted">Aucun repère culturel intégré pour cette langue.</p>}{nums.map(n=><section key={n}>{cultureFor(id,n).map((note,i)=><Note key={i} data={note} lesson={n}/>)}{options?.find(o=>o.supplementary&&o.lesson===n)&&go&&<button className="pg-jump" onClick={()=>go(options.find(o=>o.supplementary&&o.lesson===n))}>Ouvrir la leçon {n} →</button>}</section>)}</section>
}
export function Reference({language,options,base,books,special,go,audio,tool}){
 const [q,setQ]=useState(''),[mode,setMode]=useState('both'),[limit,setLimit]=useState(25)
 const index=useMemo(()=>buildIndex(options,base,books,special),[language.id])
 const results=useMemo(()=>lookup(index,q,mode),[index,q,mode])
 const count=index.filter(r=>!r.example).length
 const reverse=mode==='fr'
 if(tool==='notes')return <main className="content pg-ref"><CulturePanel language={language} options={options} go={go}/></main>
 return <main className="content pg-ref"><section className="paper">
 <div className="section-kicker">{language.name} ↔ Français</div><h3>Dictionnaire des leçons</h3>
 <input autoFocus type="search" dir="auto" aria-label="Rechercher dans le dictionnaire" placeholder="Mot, expression ou translittération…" value={q} onChange={e=>{setQ(e.target.value);setLimit(25)}}/>
 <div className="pg-modes">{[['both','Les deux sens'],['local',language.name+' → Français'],['fr','Français → '+language.name]].map(([id,label])=><button key={id} aria-pressed={mode===id} onClick={()=>{setMode(id);setLimit(25)}}>{label}</button>)}</div>
 <p className="muted" role="status">{q?results.length+' résultat(s)':count?count+' mots et expressions · '+(index.length-count)+' exemples':index.length+' phrases et exemples (lexique à compléter)'}</p>
 {books.some(b=>b.scans||b.reviewPages)&&<small>Les pages en image sont partiellement indexées.</small>}
 {!results.length&&<p>Essaie une forme plus courte ou les deux sens de recherche.</p>}
 {results.slice(0,limit).map(({row:r,reverse:flip})=>{
 const local=<div><a href={audio(language.id,r.term)} target="_blank" rel="noreferrer" dir="auto">{r.term} ↗</a>{r.latin&&r.latin.trim().toLocaleLowerCase()!==r.term.trim().toLocaleLowerCase()&&!['portuguese','german','italian'].includes(language.id)&&<small dir="ltr">{r.latin}</small>}</div>
 const french=<div>{r.fr}</div>
 return <article className="pg-row" key={r.id}><div>{reverse||flip?french:local}{reverse||flip?local:french}</div><section className="pg-refs"><small>{r.kind||(r.example?'Exemple':'Lexique')}</small>{r.refs.map(o=><button key={o.key} className="pg-jump" onClick={()=>go(o)}>{o.label} ↗</button>)}</section></article>
 })}
 {results.length>limit&&<button className="pg-jump" onClick={()=>setLimit(limit+25)}>Voir plus de résultats ↓</button>}
 </section></main>
}
