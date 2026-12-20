import {pairs,situation,exercise,grammar,unit,tableGrammar} from './albanian-helpers.js'
export const albanianUnits09to12=[]
albanianUnits09to12.push(unit(9,'p. 83–90','NË PIKNIK','Au pique-nique',{
reading:true,
situations:[
situation(`konstruktoj|construire, fabriquer
kompjuter|ordinateur
sillet|se comporte
si ashtu|comment ça ?
sa herë|chaque fois que
fajësoj|accuser, rejeter la faute sur`,`A|E kam konstruktuar një kompjuter që sillet pothuaj si njeri.|J’ai construit un ordinateur qui se comporte presque comme un être humain.
B|Si ashtu?|Comment ça ?
A|Sa herë bën ndonjë gabim, e fajëson kompjuterin tjetër.|Chaque fois qu’il fait une erreur, il accuse l’autre ordinateur.`),
situation(`heq|enlever, retirer
gjips|plâtre
duart|les mains
kurrë|jamais`,`A|Shok mjek, kur të ma hiqni gjipsin nga duart, a do të mund të luaj në piano?|Camarade docteur, quand vous m’aurez enlevé le plâtre des mains, pourrai-je jouer du piano ?
B|Sigurisht.|Bien sûr.
A|Shumë mirë. Më parë kurrë s’kam mundur të luaj në piano.|Très bien. Avant, je n’ai jamais su jouer du piano.`),
{vocabulary:[],lines:pairs(`Babai|Çka ke mësuar sot, Luli?|Qu’as-tu appris aujourd’hui, Luli ?
Luli|Sot mësova të shkruaj.|Aujourd’hui, j’ai appris à écrire.
Babai|O, shumë mirë. Çka shkrove?|Oh, très bien. Qu’as-tu écrit ?
Luli|Nuk di. Ende nuk kam mësuar të lexoj.|Je ne sais pas. Je n’ai pas encore appris à lire.`)},
situation(`kanal|chaîne
televizor|téléviseur`,`A|Ku është Kanali Anglez?|Où est la chaîne anglaise ?
B|Nuk di, nuk na e zë televizori.|Je ne sais pas, notre téléviseur ne la capte pas.`),
situation(`duke + participe|indique une action en cours
mbrapsht|à l’envers
po si jo|bien sûr
lehtë|facile`,`A|A e di se je duke e lexuar gazetën mbrapsht?|Sais-tu que tu lis le journal à l’envers ?
B|E di, po si jo. Mos po mendon se është lehtë.|Je le sais, bien sûr. Ne va pas croire que c’est facile.`)
],
grammar:[
{title:'The Simple Past of Non-active Verbs',text:'Comparaison du passé simple de laj (laver, actif) et lahem (se laver, être lavé, non actif). Les terminaisons sont identiques, sauf à la troisième personne du singulier de la forme non active, qui n’a pas de terminaison. Toutes les formes non actives sont précédées du clitique u. U lava veut dire « je me suis lavé » ou « j’ai été lavé ».',headers:['laj (sing.)','laj (pl.)','lahem (sing.)','lahem (pl.)'],rows:pairs(`lava|lamë|u lava|u lamë
lave|latë|u lave|u latë
lau|lanë|u la|u lanë`)},
{title:'The third person singular — active and non-active',text:'La connaissance du participe aide à deviner la forme du passé simple.',headers:['Active','Non-active','Français'],rows:pairs(`punoi|u punua|a travaillé / a été travaillé
gjeti|u gjet|a trouvé / a été trouvé
bleu|u ble|a acheté / a été acheté
shkroi|u shkrua|a écrit / a été écrit
foli|u fol|a parlé / a été parlé
mori|u mor|a pris / a été pris
zgjodhi|u zgjodh|a choisi / a été choisi`)},
{title:'The Plural of Nouns',text:'Voici quelques terminaisons caractéristiques du pluriel. Certains noms masculins au singulier deviennent féminins au pluriel avec -e, comme kujtim. La terminaison -a s’utilise avec les noms féminins et masculins, sans forcément changer le genre du nom. Les autres terminaisons données avant -a sont masculines.',headers:['Ending','Singular','Plural','Français'],rows:pairs(`-ë|fshatar|fshatarë|villageois
-nj|bari|barinj|berger
-enj|lumë|lumenj|rivière
-inj|shkop|shkopinj|bâton
-llarë|baba|baballarë|père
-rë|bri|brirë|corne
-ër|prind|prindër|parent
-a|vajzë|vajza|fille
-e|kujtim|kujtime|souvenir
-ra|gjë|gjëra|chose
—|shtëpi|shtëpi|maison`)},
{title:'Changes in the stem',text:'Certains noms forment leur pluriel en modifiant le radical. Ils constituent parfois de petits groupes qui facilitent la mémorisation.',headers:['Singular','Plural','Français'],rows:pairs(`fik|fiq|figue
mik|miq|ami
armik|armiq|ennemi
zog|zogj|oiseau
portokall|portokaj|orange
shekull|shekuj|siècle
buall|buaj|buffle
bir|bij|fils
lepur|lepuj|lièvre, lapin`)},
{title:'Changes in the stem and plural ending',text:'D’autres noms combinent modification du radical et terminaison du pluriel.',headers:['Singular','Plural','Français'],rows:pairs(`rrezik|rreziqe|danger
lëng|lëngje|jus
breg|brigje|colline`)},
{title:'Irregular plurals',text:'Le pluriel sera désormais indiqué avec chaque nouveau nom dans le vocabulaire du manuel. Le mieux est de l’apprendre en même temps que le singulier.',headers:['Singular','Plural','Français'],rows:pairs(`dorë|duar|main
derë|dyer|porte
grua|gra|femme
djalë|djem|garçon
dash|desh|bélier
thes|thasë|sac
kalë|kuaj|cheval
ka|qe|bœuf
rreth|rrathë|cercle`)}
],
dialogue:{title:'NË PIKNIK',frTitle:'Au pique-nique',lines:pairs(`|Dje, të rinjtë dhe të rejat nga Anglia, bashkë me disa shokë e shoqe nga Prishtina, e kaluan një ditë në piknik. Herët në mëngjes u takuan para hotelit.|Hier, les jeunes gens et les jeunes filles venus d’Angleterre ont passé une journée en pique-nique avec quelques amis et amies de Pristina. Tôt le matin, ils se sont retrouvés devant l’hôtel.
|Në orën tetë u nisën për në Deçan. Deçani është një qytezë rreth pesëmbëdhjetë kilometra larg Pejës. Aty gjendet një manastir i vjetër të cilin e vizituan studentët sapo arritën atje. Manastiri ndodhet në një grykë të bukur malesh. Nëpër grykë gjarpëron një lumë i vogël me ujë të pastër si loti.|À huit heures, ils sont partis pour Deçan. Deçan est une petite ville à environ quinze kilomètres de Peja. Il s’y trouve un ancien monastère que les étudiants ont visité dès leur arrivée. Le monastère est situé dans de magnifiques gorges montagneuses. Une petite rivière serpente dans les gorges, dont l’eau est limpide comme une larme.
|Pak më lart nga manastiri, midis pishave të larta, është një motel. Aty studentët hëngrën drekë pasi që e vizituan manastirin. Pas drekës ata shëtitën nëpër malin me drunj të lartë dhe buzë lumit. Pas një shëtitjeje bukur të gjatë shumica u ndien të lodhur, veçanërisht Nora. Pastaj të gjithë zbritën buzë lumit, gjetën një vend të përshtatshëm dhe u ulën për të pushuar. Pushuan aty disa orë duke dëgjuar muzikë, duke biseduar, duke treguar shaka. Me vete patën lëngje pemësh dhe pije të tjera. Disa prej tyre patën aparate fotografike dhe bënë shumë fotografi të bukura. Moti qe i bukur, me diell. Të gjithë u kënaqën.|Un peu plus haut que le monastère, au milieu de grands pins, se trouve un motel. Les étudiants y ont déjeuné après avoir visité le monastère. Après le déjeuner, ils se sont promenés dans la forêt aux grands arbres et au bord de la rivière. Après une assez longue promenade, la plupart se sont sentis fatigués, particulièrement Nora. Puis ils sont tous descendus au bord de la rivière, ont trouvé un endroit approprié et se sont assis pour se reposer. Ils s’y sont reposés quelques heures en écoutant de la musique, en discutant et en racontant des blagues. Ils avaient emporté du jus de fruits et d’autres boissons. Certains avaient des appareils photo et ont pris beaucoup de belles photographies. Il faisait beau et ensoleillé. Tous ont passé un bon moment.
|Rreth orës pesë pasdite u nisën për në Prishtinë. Në Prishtinë arritën rreth orës shtatë.|Vers cinq heures de l’après-midi, ils sont repartis pour Pristina. Ils y sont arrivés vers sept heures.`),
vocabulary:pairs(`piknik, -ë|pique-nique
të rinjtë|les jeunes (masc. pl.)
të rejat|les jeunes (fém. pl.)
kaloj|passer (du temps)
nis|commencer, partir
për në|vers, pour
qytezë, -a|petite ville
rreth|environ, autour
kilometër, -ra|kilomètre
aty|là
gjendem|se trouver
ndodhem|se trouver
grykë, -a|gorge
mal, -e|forêt (fém. au pluriel), montagne
nëpër|à travers, dans
gjarpëroj|serpenter
lumë, -enj|rivière
ujë, -ra|eau
i/e pastër|propre, limpide
lot, -|larme
pak më lart|un peu plus haut
midis|au milieu de
pishë, -a|pin
lartë|haut, élevé
pas|après
dru, druri, drunj|arbre
buzë lumit|au bord de la rivière
shëtitje, -|promenade
gjatë|long
shumica|la plupart
ndihem|se sentir
veçanërisht|particulièrement
zbres|descendre
i përshtatshëm|approprié (masc.)
e përshtatshme|appropriée (fém.)
duke dëgjuar|en écoutant
duke treguar|en racontant
shaka, -ja, -|blague
lëng pemësh|jus de fruits
pije, -|boisson
aparate fotografike|appareils photo
me diell|ensoleillé
kënaqem|s’amuser, passer un bon moment
pasdite|après-midi`)},
exercises:[
exercise('1. Answer the following questions on the reading passage',`Çka bënë dje të rinjtë dhe të rejat nga Anglia?|Shkuan në piknik.
Me kë shkuan në piknik?|Me disa shokë e shoqe nga Prishtina.
Ku shkuan në piknik?|Në Deçan.
Ku është Deçani?|Deçani është pesëmbëdhjetë kilometra larg Pejës.
Çka ka në Deçan?|Aty gjendet një manastir i vjetër.
Çka bënë studentët pasi që e vizituan manastirin?|Hëngrën drekë në një motel.
Po pasi që hëngrën drekë?|Shëtitën nëpër malin me drunj të lartë dhe buzë lumit.
A u ndien të lodhur pas shëtisë?|Po, shumica u ndien të lodhur.
Kush qe veçanërisht e lodhur?|Veçanërisht qe e lodhur Nora.
Ku shkuan pastaj?|Shkuan buzë lumit dhe u ulën për të pushuar.
Çka bënë aty?|Dëgjuan muzikë, biseduan, treguan shaka.
Kur u nisën për në Prishtinë?|Rreth orës pesë pasdite.
Kur arritën në Prishtinë?|Në Prishtinë arritën rreth orës shtatë.`),
{title:'2. Put the object noun in the plural',example:'E dua shokun. → I dua shokët.',rows:pairs(`E pashë një student.|I pashë ca studentë.
E takova shoqen.|I takova shoqet.
Bleva një libër.|Bleva ca libra.
Mora një letër.|Mora ca letra.
Hëngra një mollë.|Hëngra ca mollë.
Bleva një gazetë.|Bleva ca gazeta.
Vizitova një fshat.|Vizitova ca fshatra.
E kuptova mësimin (leçon).|I kuptova mësimet.
Bisedova me një djalë.|Bisedova me ca djem.`)},
{title:'3. Change the following sentences using the dative case instead of the accusative',example:'Po flas me shokun. → Po i flas shokut.',rows:pairs(`Po flas me Norën.|Po i flas Norës.
Po flas me ty.|Po të flas ty.
Po flas me disa shokë.|Po u flas disa shokëve.
Po flas me ty e me Denisin.|Po të flas ty e Denisit.
Po flas me motrat.|Po u flas motrave.
Po flas me vëllanë.|Po i flas vëllait.
Po flas me nënën.|Po i flas nënës.
Po flas me Merin shqip.|Po i flas Merit shqip.
Drita po flet me Norën anglisht.|Drita po i flet Norës anglisht.
Nora po flet me Dritën shqip.|Nora po i flet Dritës shqip.`)},
{title:'4. Put the noun in brackets in the right case',example:'Pushojmë buzë (lumë). → Pushojmë buzë lumit.',rows:pairs(`Po shkojmë te (Petrit).|Po shkojmë te Petriti.
Erdha nga (Prizren).|Erdha nga Prizreni.
Nora është nga (Londër).|Nora është nga Londra.
Ky libër është (Zanë).|Ky libër është i Zanës.
Ia dhashë gazetën (Riçard).|Ia dhashë gazetën Riçardit.
U nisën për në (Deçan).|U nisën për në Deçan.
E mora librin prej një (shok).|E mora librin prej një shoku.
U shkrova një letër (prindër).|U shkrova një letër prindërve.
I telefonova (motër).|I telefonova motrës.
E mora një kartolinë prej një (studente).|E mora një kartolinë prej një studenteje.`)},
{title:'5. Make sentences following the pattern in the example',example:'Bardhi — kafe, çaj → Bardhi e do kafenë, por më shumë i pëlqen çaji.',rows:pairs(`Ata — skijim (ski), not (natation)|Ata e duan skijimin, por më shumë u pëlqen noti.
Unë — futboll, basketboll|Unë e dua futbollin, por më shumë më pëlqen basketbolli.
Beti — qytet, fshat|Beti e do qytetin, por më shumë i pëlqen fshati.
Ai — shi (pluie), dëborë (neige)|Ai e do shiun, por më shumë i pëlqen dëbora.
Marku — film, teatër|Marku e do filmin, por më shumë i pëlqen teatri.
Riçardi — punë, pushim|Riçardi e do punën, por më shumë i pëlqen pushimi.
Petriti — televizion, radio|Petriti e do televizionin, por më shumë i pëlqen radioja.
Meri — Londër, Oksford|Meri e do Londrën, por më shumë i pëlqen Oksfordi.
Ti — pemë (pl.), perime|Ti i do pemët, por më shumë të pëlqejnë perimet.
Ajo — mollë (pl.), portokaj|Ajo i do mollët, por më shumë i pëlqejnë portokajt.`)}
]
}))
albanianUnits09to12[0].answerPages='280–281'
albanianUnits09to12.push(unit(10,'p. 90–98','NËNA E BRENGOSUR','La mère inquiète',{
reading:true,situationHeading:'I/ SITUATIONS AND PROVERBS',
situations:[
situation(`koprrac, -ë|avare (homme)
nga një gotë|un verre chacun
tavolinë|table
pranë|à côté de
sharmante|charmante (fém.)
liker|liqueur
thërras|inviter, appeler
edhe pak|encore un peu
mu|juste, précisément
kam ndërmend|avoir l’intention de`,`|Dy koprracë po e pinin nga një gotë në një kafene. Në tavolinën pranë tyre dy shoqe sharmante po pinin kafe e liker.|Deux avares buvaient chacun un verre dans un café. À la table voisine, deux charmantes amies buvaient du café et de la liqueur.
Njëri|A t’i thërrasim në tavolinën tonë?|Les invitons-nous à notre table ?
Tjetri|Më mirë të presim edhe pak. Mu tash e kanë ndërmend të paguajnë.|Mieux vaut attendre encore un peu. Justement, elles s’apprêtent à payer.`),
situation(`përgjigjem|répondre
thirrje|appel
ishte|était
bukuroshe, -|belle femme, beauté
përtej|de l’autre côté
desha|je voulus (le manuel indique « imparfait » ; il s’agit du passé simple)
gjithçka|tout
fik|éteindre`,`|Derisa burri po shikonte në dritare, gruaja iu përgjigj thirrjes në telefon.|Pendant que son mari regardait par la fenêtre, la femme répondit au téléphone.
Burri|Kush ishte?|Qui était-ce ?
Gruaja|Bukuroshja e shtëpisë përtej rrugës.|La belle femme de la maison de l’autre côté de la rue.
Burri|Ç’deshi në këtë kohë?|Que voulait-elle à cette heure-ci ?
Gruaja|Pyeti a shikove gjithçka dhe a mund ta fikë dritën tash.|Elle a demandé si tu avais tout vu et si elle pouvait maintenant éteindre la lumière.`),
{label:'Proverb',vocabulary:pairs(`hap|ouvrir
pus, -e|puits (fém. au pluriel)
(i) ri|nouveau
pështyj|cracher
i vjetri|l’ancien (masc.)`),lines:pairs(`|Nëse hap pus të ri, mos pështyj në të vjetrin.|Si tu creuses un nouveau puits, ne crache pas dans l’ancien.`)}
],
grammar:[
{title:'The Imperfect',text:'L’imparfait correspond aux actions habituelles ou en cours dans le passé. Voici ses terminaisons caractéristiques.',headers:['Singular','Plural'],rows:pairs(`-ja|-nim
-je|-nit
-te/-nte/-ste|-nin`)},
{title:'Example: punoj',text:'Exemple avec punoj (travailler).',headers:['Singular','Plural'],rows:pairs(`punoja|punonim
punoje|punonit
punonte|punonin`)},
{title:'The Imperfect of jam, kam and them',text:'Seul l’imparfait de jam, kam et them diffère un peu de celui des autres verbes.',headers:['jam (sing.)','jam (pl.)','kam (sing.)','kam (pl.)','them (sing.)','them (pl.)'],rows:pairs(`isha|ishim|kisha|kishim|thosha|thoshim
ishe|ishit|kishe|kishit|thoshe|thoshit
ishte|ishin|kishte|kishin|thoshte|thoshin`)},
{title:'Changes in the stem',text:'Pour les verbes dont la deuxième personne du pluriel du présent change de radical, ce changement se maintient à toutes les personnes de l’imparfait.',headers:['Verb','Present (2nd pl.)','Imperfect (1st sing.)','Français'],rows:pairs(`heq|hiqni|hiqja|enlever, retirer
blej|blini|blija|acheter
pjek|piqni|piqja|cuire
vras|vritni|vritja|tuer
zë|zini|zija|attraper
bie|bini|bija|apporter, tomber
dua|doni|doja|vouloir
djeg|digjni|digjja|brûler`)},
{title:'The Imperfect of non-active verbs',text:'Voici les terminaisons de l’imparfait des verbes non actifs.',headers:['Singular','Plural'],rows:pairs(`-(h)esha|-(h)eshim
-(h)eshe|-(h)eshit
-(h)ej|-(h)eshin`)},
{title:'Active and non-active forms of laj',text:'Comparaison du verbe laj (laver) et lahem (se laver / être lavé).',headers:['Active (sing.)','Active (pl.)','Non-active (sing.)','Non-active (pl.)'],rows:pairs(`laja|lanim|lahesha|laheshim
laje|lanit|laheshe|laheshit
lante|lanin|lahej|laheshin`)},
grammar('Uses of the Imperfect','L’imparfait décrit une action qui se déroule dans le passé, sans préciser son début ou sa fin. Avec la particule po, il exprime une action en cours à un moment donné. Il exprime aussi une habitude passée et s’utilise au discours indirect en concordance avec le temps du verbe principal.',`po punoja|je travaillais
po lahesha|je me lavais / j’étais lavé
Atëherë shkoja shpesh në teatër.|À cette époque, j’allais souvent au théâtre.
Atëherë lahesha shpesh në lumë.|À cette époque, je me baignais souvent dans la rivière.
Nora tha se nuk donte të shkonte në peshkim.|Nora a dit qu’elle ne voulait pas aller à la pêche.
Nora tha se donte të lahej.|Nora a dit qu’elle voulait se laver.`),
{title:'The Imperfect Subjunctive',text:'Le subjonctif imparfait se forme en ajoutant të devant les formes de l’imparfait.',headers:['punoj (sing.)','punoj (pl.)','nisem (sing.)','nisem (pl.)'],rows:pairs(`të punoja|të punonim|të nisesha|të niseshim
të punoje|të punonit|të niseshe|të niseshit
të punonte|të punonin|të nisej|të niseshin`)},
grammar('Uses of the Imperfect Subjunctive','Le subjonctif imparfait est souvent employé en concordance avec le passé simple ou l’imparfait du verbe principal.',`Filloi të punonte në kopsht.|Il/elle commença à travailler dans le jardin.
Filloi të zhdukej në errësirë.|Il/elle commença à disparaître dans l’obscurité.`)
],
dialogue:{title:'NËNA E BRENGOSUR',frTitle:'La mère inquiète',lines:pairs(`|Një mbrëmje, Vjollca u brengos shumë për birin e saj, Shkumbinin. Shkumbini rrallëherë del në mbrëmje. Pothuaj kurrë nuk shkon në kafene me shokë. Nuk pi alkohol, nuk pi cigare, është i përpiktë në çdo punë.|Un soir, Vjollca s’inquiéta beaucoup pour son fils, Shkumbin. Shkumbin sort rarement le soir. Il ne va presque jamais au café avec ses amis. Il ne boit pas d’alcool, ne fume pas et est toujours ponctuel.
|Vjollca kishte arsye të brengosej. Kur u bë bukur vonë, ajo filloi t’u telefononte shokëve të Shkumbinit. Të gjithë shokët e Shkumbinit i thanë se nuk dinin gjë për të. «Diçka nuk është në rregull», mendoi ajo. «Do ta qortoj kur të vijë në shtëpi», tha me vete.|Vjollca avait de bonnes raisons de s’inquiéter. Lorsqu’il se fit assez tard, elle commença à téléphoner aux amis de Shkumbin. Tous lui dirent qu’ils ne savaient rien à son sujet. « Quelque chose ne va pas », pensa-t-elle. « Je vais le gronder lorsqu’il rentrera à la maison », se dit-elle.
|Ora ishte gati dymbëdhjetë kur cingëroi zilja e derës. Vjollca e hapi derën. Ishte Shkumbini. Në fytyrë i vërehej një ndjenjë faji. Kundërmonte alkohol.|Il était presque minuit lorsque la sonnette de la porte retentit. Vjollca ouvrit la porte. C’était Shkumbin. On lisait un sentiment de culpabilité sur son visage. Il sentait l’alcool.
|«Mos je i dehur, Shkumbin?» e pyeti Vjollca.|« Tu ne serais pas ivre, Shkumbin ? », demanda Vjollca.
|«Jo, nuk jam i dehur fare», u përgjigj ai.|« Non, je ne suis pas du tout ivre », répondit-il.
|«Po të vjen era alkohol», i tha e ëma.|« Mais tu sens l’alcool », lui dit sa mère.
|«E piva vetëm një gotë me një shok», shtoi Shkumbini.|« J’ai seulement bu un verre avec un ami », ajouta Shkumbin.
|«Me cilin shok ishe? U telefonova të gjithë shokëve të tu. Ulu dhe më trego ku ke qenë», i tha ajo.|« Avec quel ami étais-tu ? J’ai téléphoné à tous tes amis. Assieds-toi et raconte-moi où tu étais », lui dit-elle.
|«Në të vërtetë isha me një shoqe», tha Shkumbini turpshëm.|« En réalité, j’étais avec une amie », dit timidement Shkumbin.
|«S’ka asgjë të keqe në këtë, biri i nënës, por ti kurrë nuk shkon në kafene.»|« Il n’y a rien de mal à cela, mon fils, mais tu ne vas jamais au café. »
|«E di, nënë, është dashur të të lajmëroj se do të vonohem», tha Shkumbini pa pritur ta mbarojë fjalën e ëma.|« Je sais, maman, j’aurais dû te prévenir que j’allais rentrer tard », dit Shkumbin sans attendre que sa mère termine sa phrase.
|«A s’do të më tregosh cila është ajo shoqe?» e pyeti e ëma.|« Ne vas-tu pas me dire qui est cette amie ? », lui demanda sa mère.
|«Do të të tregoj, nënë, por jo tash. Ende është herët. Çdo gjë me kohë», tha Shkumbini.|« Je te le dirai, maman, mais pas maintenant. C’est encore trop tôt. Chaque chose en son temps », dit Shkumbin.
|«Ani, biri im. Ti e di më së miri. Kur ta merr mendja se është koha, mund ta sjellësh në drekë. Do t’ju bëj një drekë të mirë», i tha e ëma.|« D’accord, mon fils. Tu sais mieux que moi. Quand tu penseras que le moment est venu, tu pourras l’amener déjeuner. Je vous préparerai un bon déjeuner », lui dit sa mère.
|«Falemnderit, nënë», i tha Shkumbini nënës së tij të zhbrengosur.|« Merci, maman », dit Shkumbin à sa mère rassurée.`),
vocabulary:pairs(`i/e brengosur|inquiet
brengosem|s’inquiéter
bir, bij|fils
rrallëherë|rarement
dal|sortir
alkohol|alcool
pi cigare|fumer
i/e përpiktë|ponctuel
arsye, -|raison
u bë vonë|il s’est fait tard
filloj|commencer
në rregull|en ordre, ça va
qortoj|gronder
me vete|à soi-même
cingëroj|sonner
zile, -|sonnette
fytyrë, -a|visage
vërehem|être remarqué
ndjenjë, -a|sentiment
faj, -e|faute, culpabilité (fém. au pl.)
kundërmoj|sentir, exhaler une odeur
pyes|demander
fare|du tout
erë, -ra|odeur, parfum ; vent
të vjen era|tu sens (une odeur)
e ëma|sa mère
shtoj|ajouter
në të vërtetë|en réalité
turpshëm|timidement
s’ka asgjë të keqe|il n’y a rien de mal
është dashur të …|j’aurais dû …
lajmëroj|informer, prévenir
vonohem|être en retard
pa pritur|sans attendre
mbaroj|finir
mbaroj fjalën|finir de parler (litt. terminer la parole)
çdo gjë me kohë|chaque chose en son temps
më së miri|le mieux
mendje, -|esprit
ma merr mendja|je pense
sjell|apporter, amener
i/e zhbrengosur|rassuré, apaisé`)},
exercises:[
exercise('1. Answer the following questions on the reading passage',`Për kë u brengos Vjollca një mbrëmje?|Për birin e saj, Shkumbinin.
A del Shkumbini shpesh?|Jo, ai nuk del shpesh.
A shkon ai shpesh në kafene me shokë?|Jo, pothuaj kurrë nuk shkon në kafene me shokë.
Çfarë është Shkumbini?|Është i përpiktë.
Ç’bëri Vjollca kur u bë vonë?|U telefonoi shokëve të Shkumbinit.
Ç’i thanë shokët e Shkumbinit?|I thanë se nuk dinin gjë për të.
Ç’tha ajo me vete?|Tha: «Diçka nuk është në rregull».
Sa ishte ora kur erdhi Shkumbini në shtëpi?|Ora ishte gati dymbëdhjetë.
Ç’i vërehej në fytyrë Shkumbinit?|Një ndjenjë faji.
Me kë ishte Shkumbini në kafene?|Me një shoqe.`),
{title:'2. Put the following sentences into indirect speech',example:'Mos je i dehur? Vjollca e pyeti Shkumbinin … → Vjollca e pyeti Shkumbinin mos ishte i dehur.',rows:pairs(`Nuk jam i dehur fare. Shkumbini i tha Vjollcës se …|Shkumbini i tha Vjollcës se nuk ishte i dehur.
Me cilin shok ishe? Vjollca e pyeti Shkumbinin …|Vjollca e pyeti Shkumbinin me cilin shok ishte.
Ulu dhe më trego ku ke qenë. Vjollca i tha Shkumbinit të ulej dhe …|Vjollca i tha Shkumbinit të ulej dhe t’i tregonte ku kishte qenë.
Në të vërtetë isha me një shoqe. Shkumbini i tha Vjollcës se …|Shkumbini i tha Vjollcës se në të vërtetë ishte me një shoqe.
Ti kurrë nuk shkon në kafene. Vjollca i tha Shkumbinit se …|Vjollca i tha Shkumbinit se ai kurrë nuk shkonte në kafene.`)},
{title:'3. Put the following sentences into indirect speech',example:'Po e lexoj një libër. → Tha se po e lexonte një libër.',rows:pairs(`Po mësoj shqip.|Tha se po mësonte shqip.
Po u shkruaj prindërve.|Tha se po u shkruante prindërve.
Po punoj në kopsht.|Tha se po punonte në kopsht.
Qeni po luan me macen.|Tha se qeni po luante me macen.
Po e shikoj një film në televizion.|Tha se po e shikonte një film në televizion.
Po blej ca pemë e perime.|Tha se po blinte ca pemë e perime.
Po pi kafe me Petritin.|Tha se po pinte kafe me Petritin.
Nora e Drita po hanë drekë.|Tha se Nora e Drita po hanin drekë.
Riçardi e Denisi po pushojnë.|Tha se Riçardi e Denisi po pushonin.
Drita po bisedon me disa turistë.|Tha se Drita po bisedonte me turistë.`)},
{title:'4. Complete the following sentences with the imperfect subjunctive',example:'Filloi / shkruaj një letër → Filloi të shkruante një letër.',rows:[
['Desha / blej një libër','Desha të blija një libër.'],
['Shkuan / luaj futboll','Shkuan të luanin futboll.'],
['U ulëm / pushoj nën hije (à l’ombre)','U ulëm të pushonim nën hije.\nLe corrigé imprime « të pushonin » ; la forme est adaptée au sujet de la première personne du pluriel.'],
['Doli / blej gazetën','Doli ta blinte gazetën.\nLe corrigé imprime « ta blinin » ; la forme est adaptée au sujet singulier.'],
['Erdhën / bisedoj me ne','Erdhën të bisedonin me ne.'],
['U ulën / ha darkë','U ulën të hanin darkë.'],
['Filluan / analizoj (analyser) filmin','Filluan ta analizonin filmin.'],
['Deshën / shpëtoj (sauver) shokun','Deshën ta shpëtonin shokun.'],
['Erdhën / rri me mua','Erdhën të rrinin me mua.'],
['Më thanë / marr ombrellën (parapluie) me vete','Më thanë ta merrja ombrellën me vete.']
]},
exercise('5. Translate the following sentences into Albanian',`Quand la sonnette a retenti, j’étais en train de m’habiller (vishem).|Kur cingëroi zilja, unë po vishesha.
Quand le téléphone a sonné, il était en train de se raser (rruhem).|Kur cingëroi telefoni, ai po rruhej.
Quand Drita est arrivée, Nora se lavait.|Kur erdhi Drita, Nora po lahej.
Quand maman est arrivée, Drita se coiffait (krihem).|Kur erdhi nëna, Drita po krihej.
Quand Mary est arrivée, Betty se reposait (çlodhem).|Kur erdhi Meri, Beti po pushonte.
Quand nous sommes sortis, il pleuvait (bie shi).|Kur dolëm jashtë, po binte shi.
Quand Liz est rentrée, Nora dormait (fle).|Kur u kthye Liza, Nora po flinte.
Quand Nora s’est réveillée (zgjohem), Liz lisait.|Kur u zgjua Nora, Liza po lexonte.`),
exercise('6. Translate into Albanian',`Mark devait se laver et s’habiller rapidement ce matin. Il devait se rendre à Brighton aujourd’hui pour rendre visite à un ami. En sortant, il vit qu’il pleuvait. Il rentra et prit son parapluie. Ensuite, il courut (vrapoj) pour attraper le train. Lorsqu’il arriva, le train attendait encore. Il n’eut pas le temps d’acheter son billet, mais il savait qu’il pouvait l’acheter dans le train. Lorsqu’il arriva à Brighton, son ami l’attendait à la gare. Ils avaient beaucoup de choses à se raconter (njëri-tjetrin), car leur dernière (fundit) rencontre remontait à juin dernier (kaluar). Mark raconta à son ami sa visite au Kosovo. Ils passèrent toute la journée ensemble. Mark rentra chez lui en train. Lorsqu’il arriva chez lui vers dix heures et demie, il pleuvait encore.|Marku duhej të lahej e të vishej shpejt këtë mëngjes. I duhej të shkonte në Brajton ta vizitonte një shok. Kur doli jashtë pa se po binte shi. U kthye dhe e mori ombrellën. Pastaj vrapoi që ta zinte trenin. Kur arriti treni ende po priste. Nuk pati kohë ta blinte biletën por e dinte se mund ta blinte në tren. Kur arriti në Brajton shoku po e priste në stacion. Patën shumë t’i tregonin njëri-tjetrit sepse hera e fundit që u takuan ishte në qershorin e kaluar. Marku i tregoi shokut për vizitën në Kosovë. E kaluan gjithë ditën bashkë. Marku u kthye në shtëpi me tren. Kur arriti në shtëpi rreth orës dhjetë e gjysmë ende po binte shi.`),
{title:'7. Translate into French',note:'Le manuel indique qu’à partir de cette unité, les traductions vers l’anglais ne figurent plus dans le corrigé. La traduction française proposée ci-dessous est donc une adaptation, non un corrigé imprimé.',rows:[[
'Dje, Petriti e Marku shkuan e i morën fotografitë që i bënë në Deçan. Kur u kthyen te hoteli, i gjetën shokët dhe shoqet e tyre ulur përjashta. Ata po pinin kafe dhe po bisedonin. Marku e Petriti u ulën me ta. Marku i nxori fotografitë nga çanta dhe filluan t’i shikonin. Kishte shumë fotografi. Të gjitha ishin të bukura. Fotografitë kalonin nga dora në dorë. Në një fotografi shiheshin disa prej tyre duke pushuar pranë lumit. Në një tjetër Meri e Beti po freskoheshin në lumë. Në shumë prej tyre shihej mali me pisha të larta.\n«Shikoni sa bukur ka dalë Nora këtu!» tha njëri.\n«Nuk po shihet se është e lodhur fare», tha tjetri.\n«Shikojeni këtë», tha një tjetër. «A nuk po shihet këtu se Riçardi ka uri (faim)?»\nTë gjithë qeshën (rire). Ata vazhduan (continuer) t’i shikonin fotografitë, të talleshin (plaisanter) e të qeshnin deri sa erdhi koha të shkonin në darkë.',
'Hier, Petrit et Mark sont allés chercher les photographies qu’ils avaient prises à Deçan. En revenant à l’hôtel, ils ont trouvé leurs amis et amies assis dehors. Ils buvaient du café et discutaient. Mark et Petrit se sont assis avec eux. Mark a sorti les photographies de son sac et ils ont commencé à les regarder. Il y en avait beaucoup. Elles étaient toutes belles. Les photos passaient de main en main. Sur l’une des photos, on voyait certains d’entre eux se reposer près de la rivière. Sur une autre, Mary et Betty se rafraîchissaient dans la rivière. Sur beaucoup d’entre elles, on voyait la forêt aux grands pins.\n« Regardez comme Nora est réussie sur cette photo ! », dit l’un.\n« On ne voit pas du tout qu’elle est fatiguée », dit l’autre.\n« Regardez celle-ci », dit un autre. « Ne voit-on pas ici que Richard a faim ? »\nTous éclatèrent de rire. Ils continuèrent à regarder les photos, à plaisanter et à rire jusqu’à l’heure du dîner.'
]]}
]
}))
albanianUnits09to12[1].answerPages='281–283'
albanianUnits09to12.push(unit(11,'p. 99–110','NË RESTORANT','Au restaurant',{
reading:true,
situations:[
situation(`kamarier, -ë|serveur
çfarë|comment, de quelle sorte
i mesëm/e mesme|moyen(ne), modérément sucré
mineral-e|minéral`,`A|Kamarier!|Garçon !
B|Urdhëroni.|Je vous en prie.
A|Na sjell dy kafe, të lutem.|Apporte-nous deux cafés, s’il te plaît.
B|Çfarë i doni kafetë?|Comment voulez-vous vos cafés ?
A|Një pa sheqer dhe një të mesme.|Un sans sucre et un moyennement sucré.
B|A dëshironi ujë mineral?|Désirez-vous de l’eau minérale ?
A|Po, na sjell edhe dy gota ujë mineral.|Oui, apporte-nous aussi deux verres d’eau minérale.`),
situation(`e fortë|forte
jam mësuar me|avoir l’habitude de
mbetem|rester (non actif)
gjumë|sommeil`,`A|A të pëlqen kafja turke?|Aimes-tu le café turc ?
B|Po, më pëlqen shumë, por është pak e fortë.|Oui, je l’aime beaucoup, mais il est un peu fort.
A|Ashtu është, por unë jam mësuar me të.|C’est vrai, mais j’y suis habitué.
B|Nëse pi kafe turke në mbrëmje, mbetem pa gjumë.|Si je bois du café turc le soir, je reste sans dormir.`),
situation(`listë, -a|liste
gjellë, -|plat
lista e gjellëve|menu`,`A|Urdhëroni?|Je vous en prie ?
B|Dëshirojmë të hamë drekë.|Nous souhaitons déjeuner.
A|Ja lista e gjellëve.|Voici le menu.
B|Falemnderit.|Merci.`),
situation(`birrë, -a|bière
i/e fërguar|frit
mish|viande
i/e përzier|mélangé
skarë, -a|gril
sallatë, -a|salade
tarator, -ë|plat à base de yaourt
shishe, -|bouteille
verë, -ra|vin
i kuq, e kuqe|rouge`,`A|A jeni gati të porositni?|Êtes-vous prêts à commander ?
B|Po, na sillni dy birra së pari. Pastaj një peshk të fërguar për mua dhe mish të përzier nga skara për shokun.|Oui, apportez-nous d’abord deux bières. Ensuite, un poisson frit pour moi et un assortiment de viandes grillées pour mon ami.
A|A dëshironi sallatë?|Désirez-vous de la salade ?
B|Po. Një sallatë të përzier dhe një tarator.|Oui. Une salade composée et un tarator.
A|Dëshironi diçka nga pijet?|Désirez-vous quelque chose à boire ?
B|Një shishe verë të kuqe, ju lutem.|Une bouteille de vin rouge, s’il vous plaît.`),
situation(`postë, -a|bureau de poste
drejt|tout droit
kthej|tourner
në të majtë|à gauche
metër, -a|mètre
nja|environ
në të djathtë|à droite
cilido|n’importe lequel (masc.)
qoshk, -qe|kiosque (fém. au pl.)`,`A|Më falni, ju lutem.|Excusez-moi, s’il vous plaît.
B|Urdhëroni.|Je vous écoute.
A|A dini të më tregoni ku është posta?|Pouvez-vous me dire où se trouve la poste ?
B|Shkoni drejt, pastaj ktheni në rrugën e parë në të majtë. Ecni nja pesëdhjetë metra dhe do të jeni te posta. Posta është në të djathtë.|Allez tout droit, puis prenez la première rue à gauche. Marchez environ cinquante mètres et vous serez à la poste. La poste est à droite.
A|Ju falemnderit.|Merci.
B|Me nder qofshi.|Je vous en prie.
A|… Uh, gati harrova…|Oh, j’ai failli oublier…
B|Urdhëroni, urdhëroni.|Je vous écoute.
A|Ku mund të blej pulla postale?|Où puis-je acheter des timbres-poste ?
B|Mund të blini në postë, por edhe në cilido qoshk.|Vous pouvez en acheter à la poste, mais aussi dans n’importe quel kiosque.
A|Falemnderit shumë dhe më falni që ju mora kohë.|Merci beaucoup et pardonnez-moi de vous avoir pris du temps.
B|S’ka gjë.|Ce n’est rien.`)
],
grammar:[
tableGrammar('Agreement of Adjectives — Masculine Singular','Beaucoup d’adjectifs sont précédés d’un clitique adjectival, de forme identique au clitique du génitif. Les adjectifs suivent habituellement le nom et s’accordent en genre, nombre et cas. Ils peuvent aussi le précéder pour des raisons stylistiques, selon des règles particulières.', ['Case','Indefinite','Definite'],`Nom.|një djalë i mirë|djali i mirë
Acc.|një djalë të mirë|djalin e mirë
Gen.|i/e një djali të mirë|i/e djalit të mirë
Dat.|një djali të mirë|djalit të mirë
Abl.|(prej) një djali të mirë|(prej) djalit të mirë`),
tableGrammar('Feminine Singular','Accord au féminin singulier.', ['Case','Indefinite','Definite'],`Nom.|një vajzë e mirë|vajza e mirë
Acc.|një vajzë të mirë|vajzën e mirë
Gen.|i/e një vajze të mirë|i/e vajzës së mirë
Dat.|një vajze të mirë|vajzës së mirë
Abl.|(prej) një vajze të mirë|(prej) vajzës së mirë`),
tableGrammar('Masculine Plural','Accord au masculin pluriel.', ['Case','Indefinite','Definite'],`Nom.|ca djem të mirë|djemtë e mirë
Acc.|ca djem të mirë|djemtë e mirë
Gen.|i/e ca djemve të mirë|i/e djemve të mirë
Dat.|ca djemve të mirë|djemve të mirë
Abl.|(prej) ca djemësh të mirë|(prej) djemve të mirë`),
tableGrammar('Feminine Plural','Accord au féminin pluriel. Avec les noms singuliers et masculins pluriels de ces exemples, seul le clitique change de forme selon le cas.', ['Case','Indefinite','Definite'],`Nom.|ca vajza të mira|vajzat e mira
Acc.|ca vajza të mira|vajzat e mira
Gen.|i/e ca vajzave të mira|i/e vajzave të mira
Dat.|ca vajzave të mira|vajzave të mira
Abl.|(prej) ca vajzash të mira|(prej) vajzave të mira`),
tableGrammar('Feminine adjective endings','Certains adjectifs féminins prennent une terminaison féminine en plus du clitique e ; certains perdent la voyelle ë.', ['Masculine','Feminine','Français'],`i sjellshëm|e sjellshme|poli(e)
i sotëm|e sotme|d’aujourd’hui
i mesëm|e mesme|moyen(ne)`),
grammar('Adjectives without clitics','Certains adjectifs n’ont pas de clitique et ne varient pas selon le cas. La terminaison -e est féminine.',`trim-e|courageux, courageuse
dinak-e|rusé
gojëmjaltë|mielleux
zemërkeq-e|méchant, au mauvais cœur
zemërmadh-e|généreux, au grand cœur`),
tableGrammar('Masculine adjectives — irregular plurals','La plupart des adjectifs masculins forment le pluriel (nominatif indéfini) en remplaçant i par të. Quelques-uns modifient aussi leur forme.', ['Singular','Plural','Français'],`i keq|të këqij|mauvais
i lig|të ligj|faible
i madh|të mëdhenj|grand
i vogël|të vegjël|petit
i zi|të zinj|noir
i ri|të rinj|jeune, nouveau`),
tableGrammar('Masculine adjectives without clitics — plural ending -ë','Une première catégorie reçoit la terminaison -ë.', ['Singular','Plural','Français'],`abstrakt|abstraktë|abstrait
absurd|absurdë|absurde
kimik|kimikë|chimique`),
grammar('Masculine adjectives without clitics — no plural ending','Une seconde catégorie ne reçoit pas de terminaison du pluriel.',`krijues|créatif
veprues|actif, agissant
pyetës|interrogatif`),
grammar('Nouns used as adjectives and compound adjectives','Si l’adjectif est un nom employé comme adjectif, ou si le deuxième élément d’un composé est un nom masculin, on utilise le pluriel de ce nom. Si ce second élément est féminin ou indénombrable, l’adjectif ne prend pas de terminaison du pluriel.',`djem trima|garçons courageux
kokëkunguj|à tête de courge
hundëshkabë|au nez crochu
kokëmish|stupide, tête de bois`),
tableGrammar('Feminine adjectives — plural','Au nominatif indéfini, certains adjectifs remplacent seulement e par të ; d’autres prennent aussi une terminaison de pluriel ; certains sont irréguliers.', ['Singular','Plural','Français'],`e sotme|të sotme|d’aujourd’hui
e sjellshme|të sjellshme|polie
e afërt|të afërta|proche
e mirë|të mira|bonne
e zezë|të zeza|noire
e keqe|të këqia|mauvaise
e madhe|të mëdha|grande`),
grammar('Feminine adjectives without clitics — no plural ending','Certains ne prennent aucune terminaison au pluriel.',`dinake|rusée
trime|courageuse
sygacë|aux yeux brillants`),
tableGrammar('Feminine adjectives without clitics — plural ending -a','D’autres prennent -a, parfois avec un changement de radical.', ['Singular','Plural','Français'],`plakë|plaka|âgée
gojëmadhe|gojëmëdha|à grande bouche
fatkeqe|fatkëqia|malheureuse`),
tableGrammar('Adjective preceding the noun','Si l’adjectif précède le nom (emploi stylistique), il prend les terminaisons que le nom reçoit habituellement, et le nom reste inchangé. Il en va de même au pluriel.', ['Case','Masculine','Feminine'],`Nom.|i miri djalë|e mira vajzë
Acc.|të mirin djalë|të mirën vajzë
Gen.|(i/e) të mirit djalë|(i/e) së mirës vajzë
Dat.|të mirit djalë|së mirës vajzë
Abl.|(prej) të mirit djalë|(prej) së mirës vajzë`),
tableGrammar('Several adjectives — Masculine Singular Definite','Plusieurs adjectifs peuvent qualifier un même nom. Avec un nom indéfini, le second a la même forme que le premier. Avec un nom défini, des changements interviennent.', ['Case','Example'],`Nom.|djali i mirë dhe i sjellshëm
Acc.|djalin e mirë dhe të sjellshëm
Gen.|i/e djalit të mirë dhe të sjellshëm
Dat.|djalit të mirë dhe të sjellshëm
Abl.|(prej) djalit të mirë dhe të sjellshëm`),
tableGrammar('Several adjectives — Masculine Plural Definite','Accord des deux adjectifs.', ['Case','Example'],`Nom.|djemtë e mirë dhe të sjellshëm
Acc.|djemtë e mirë dhe të sjellshëm
Gen.|i/e djemve të mirë dhe të sjellshëm
Dat.|djemve të mirë dhe të sjellshëm
Abl.|(prej) djemve të mirë dhe të sjellshëm`),
tableGrammar('Several adjectives — Feminine Singular Definite','Accord des deux adjectifs.', ['Case','Example'],`Nom.|vajza e mirë dhe e sjellshme
Acc.|vajzën e mirë dhe të sjellshme
Gen.|i/e vajzës së mirë dhe të sjellshme
Dat.|vajzës së mirë dhe të sjellshme
Abl.|(prej) vajzës së mirë dhe të sjellshme`),
tableGrammar('Several adjectives — Feminine Plural Definite','Accord des deux adjectifs.', ['Case','Example'],`Nom.|vajzat e mira dhe të sjellshme
Acc.|vajzat e mira dhe të sjellshme
Gen.|i/e vajzave të mira dhe të sjellshme
Dat.|vajzave të mira dhe të sjellshme
Abl.|(prej) vajzave të mira dhe të sjellshme`),
tableGrammar('Colours','Les couleurs (ngjyrat) s’emploient comme adjectifs ou comme adverbes. Exemple adverbial : E ngjyrosi murin bardh. (Il a peint le mur en blanc.)',['Masculine','Feminine','Adverb','Français'],`i bardhë|e bardhë|bardh|blanc
i zi|e zezë|zi|noir
i kuq|e kuqe|kuq|rouge
i kaltër|e kaltër|kaltër|bleu
i gjelbër|e gjelbër|gjelbër|vert
i verdhë|e verdhë|verdh|jaune`)
],
dialogue:{title:'NË RESTORANT',frTitle:'Au restaurant',lines:pairs(`|Sot të rinjtë anglezë janë ftuar për drekë nga disa shokë shqiptarë. Ata do të hanë drekë në restorantin «Rugova». Ky restorant ka një dekor karakteristik. Muret e restorantit janë të mbuluara me punime të ndryshme dore të artizanatit — me vegla muzikore folklorike, me pjesë të veshjes kombëtare e të tjera. Shpesh edhe kamarierët janë të veshur me veshje kombëtare.|Aujourd’hui, les jeunes Anglais ont été invités à déjeuner par quelques amis albanais. Ils déjeuneront au restaurant « Rugova ». Ce restaurant possède un décor caractéristique. Les murs du restaurant sont couverts de différents ouvrages artisanaux faits à la main : instruments de musique folklorique, éléments de costume national, etc. Souvent, les serveurs portent eux aussi des vêtements traditionnels.
|Në këtë restorant, pos gjellëve të zakonshme, përgatiten edhe gjellë karakteristike shqiptare. Petriti me shokë me qëllim e zgjodhën pikërisht këtë restorant.|Dans ce restaurant, outre les plats habituels, on prépare aussi des spécialités albanaises. Petrit et ses amis ont délibérément choisi précisément ce restaurant.
|Dreka do të jetë në orën dy, pasi që të kthehen nga vizita në Shpellën e Gadimës. Shpella e Gadimës nuk është larg nga Prishtina. Kjo është një shpellë që u zbulua rastësisht nga një fshatar para dhjetë-pesëmbëdhjetë vjetësh. Shpella është e mermertë dhe shumë shkencëtarë mendojnë se është e vetmja e këtij tipi në botë. Brenda në shpellë mund të shihet edhe një fenomen ende i pashpjegueshëm. Fjala është për degëzimin e disa stalaktiteve në kundërshtim me ligjet e fizikës. Petriti është i bindur se shpella do t’u duket shumë interesante shokëve e shoqeve nga Anglia.|Le déjeuner aura lieu à deux heures, après leur retour de la visite de la grotte de Gadime. La grotte de Gadime n’est pas loin de Pristina. Cette grotte a été découverte par hasard par un villageois il y a dix à quinze ans. Elle est en marbre et beaucoup de scientifiques pensent qu’elle est la seule de ce type au monde. À l’intérieur de la grotte, on peut aussi observer un phénomène encore inexplicable : la ramification de certaines stalactites en contradiction avec les lois de la physique. Petrit est convaincu que la grotte semblera très intéressante à ses amis et amies d’Angleterre.`),
vocabulary:pairs(`ftoj|inviter
dekor, -e|décor (fém. au pl.)
karakteristik-e|caractéristique
mur, -e|mur (fém. au pl.)
mbuloj|couvrir
i/e mbuluar|couvert
punim, -e|ouvrage (fém. au pl.)
i ndryshëm|différent (masc.)
e ndryshme|différente (fém.)
artizanat, -e|artisanat (fém. au pl.)
vegël, -a|outil, instrument
muzikor-e|musical
folklorik-e|folklorique
pjesë, -|partie
pos|outre, à part
i zakonshëm|habituel (masc.)
e zakonshme|habituelle (fém.)
përgatiten|sont préparés
me qëllim|exprès
pikërisht|précisément
rezervoj|réserver
shpellë, -a|grotte
zbuloj|découvrir
rastësisht|par hasard
fshatar, -ë|villageois
i/e mermertë|en marbre
shkencëtar, -ë|scientifique
e vetmja|la seule (fém.)
tip, -a|type
botë, -ra|monde
fenomen, -e|phénomène (fém. au pl.)
i pashpjegueshëm|inexplicable (masc.)
e pashpjegueshme|inexplicable (fém.)
degëzim, -e|ramification (fém. au pl.)
stalaktit, -e|stalactite (fém. au pl.)
në kundërshtim me|en contradiction avec
ligj, -e|loi
fizikë|physique
bindur|convaincu
dukem|sembler`)},
exercises:[
exercise('1. Answer the following questions on the reading passage',`Nga kush janë ftuar për drekë sot të rinjtë anglezë?|Të rinjtë anglezë u ftuan për drekë nga disa shokë shqiptarë.
Në cilin restorant do të hanë drekë?|Në restorantin «Rugova».
Me çka janë të mbuluara muret e këtij restoranti?|Me punime të ndryshme të artizanatit.
Çka përgatitet në këtë restorant pos gjellëve të zakonshme?|Përgatiten edhe gjellë karakteristike shqiptare.
Në orën sa do të jetë dreka?|Dreka do të jetë në orën dy.
Çka do të vizitojnë studentët?|Do ta vizitojnë Shpellën e Gadimës.
Si u zbulua Shpella e Gadimës?|Shpella e Gadimës u zbulua rastësisht.
Çka mendojnë disa shkencëtarë për të?|Mendojnë se është e vetmja e këtij tipi në botë.
Ç’fenomen i pashpjegueshëm mund të shihet në shpellë?|Degëzimi i stalaktiteve në kundërshtim me ligjet e fizikës.
A është i bindur Petriti se shpella do t’u duket interesante studentëve anglezë?|Po, Petriti është i bindur se shpella do t’u duket interesante studentëve anglezë.`),
{title:'2. Complete the following sentences with the appropriate form of the adjective i/e/të/së mirë-a',example:'Kam një shtëpi … → Kam një shtëpi të mirë.',rows:pairs(`Ky është vend …|Ky është vend i mirë.
Ata janë studentë …|Ata janë studentë të mirë.
Ato janë nxënëset …|Ato janë nxënëset e mira.
Kjo shtëpi ka disa dhoma …|Kjo shtëpi ka disa dhoma të mira.
Ajo ishte një dramë (drame) …|Ajo ishte një dramë e mirë.
Ky është libri i vajzës …|Ky është libri i vajzës së mirë.
Këtë letër e mora prej ca shokësh …|Këtë letër e mora prej ca shokësh të mirë.
E pashë djalin …|E pashë djalin e mirë.
Ua dhashë vajzave …|Ua dhashë vajzave të mira.
Ai është libri i nxënësit …|Ai është libri i nxënësit të mirë.
Bisedova me mësuesin …|Bisedova me mësuesin e mirë.
E mësova prej mësuesit …|E mësova prej mësuesit të mirë.
Vizituan vende …|Vizituan vende të mira.
Pushuan në kopshte …|Pushuan në kopshte të mira.`)},
{title:'3. Make the following sentences plural',example:'Kjo është vajzë e sjellshme. → Këto janë vajza të sjellshme.',rows:pairs(`Bisedova me një djalë të mirë.|Bisedova me ca djem të mirë.
Kjo është një pishë e lartë.|Këto janë ca pisha të larta.
Kjo dhomë është e vogël.|Këto dhoma janë të vogla.
Lapsi i vogël është mbi (sur) tryezë.|Lapsat e vegjël janë mbi tryezë.
Kjo derë është e madhe.|Këto dyer janë të mëdha.
Ky libër është i keq.|Këta libra janë të këqij.
Ky djalë është i ri.|Këta djem janë të rinj.
Ajo vajzë është e re.|Ato vajza janë të reja.
Ky mal është i bukur.|Këto male janë të bukura.
Ai njeri është zemërkeq.|Ata njerëz janë zemërkëqij.
Plani i sotëm është i mirë.|Planet e sotme janë të mira.
Ky peshk është i madh.|Këta peshq janë të mëdhenj.
Ky qytet është i vjetër.|Këto qytete janë të vjetra.
Kjo mollë është e freskët.|Këto mollë janë të freskëta.`)},
{title:'4. Put the following sentences into the plural',example:'Ky libër është i mirë. → Këta libra janë të mirë.',rows:pairs(`Kjo ndërtesë (bâtiment) është e madhe.|Këto ndërtesa janë të mëdha.
Ky djalë është i vogël.|Këta djem janë të vegjël.
Ky vend është i bukur.|Këto vende janë të bukura.
Ky lumë është i gjatë.|Këta lumenj janë të gjatë.
Ky mal është i lartë.|Këto male janë të larta.
Kjo pishë është e lartë.|Këto pisha janë të larta.
Ky qytet është i vjetër.|Këto qytete janë të vjetra.
Kjo angleze është e lodhur.|Këto angleze janë të lodhura.
Ky plak (vieil homme) është i mençur.|Këta pleq janë të mençur.
Ky kalë është i shpejtë (rapide).|Këta kuaj janë të shpejtë.`)},
{title:'5. Change the following sentences as in the example',example:'Vajza e vogël ka një mace të zezë. → Macja e vajzës së vogël është e zezë.',rows:pairs(`Lumi i vogël ka ujë të pastër.|Uji i lumit të vogël është i pastër.
Kopshti i madh ka lule të bukura.|Lulet e kopshtit të madh janë të bukura.
Nxënësja e mirë ka një dhomë të vogël.|Dhoma e nxënëses së mirë është e vogël.
Shtëpia e bardhë ka kopsht të madh.|Kopshti i shtëpisë së bardhë është i madh.
Restoranti i mirë nuk ka gjellë të këqia.|Gjellët e restorantit të mirë nuk janë të këqia.
Njeriu i sjellshëm ka fjalë të mira.|Fjalët e njeriut të sjellshëm janë të mira.
Rruga kryesore ka drunj të mëdhenj.|Drunjtë e rrugës kryesore janë të mëdhenj.
Dimri i gjatë ka ditë të ftohta.|Ditët e dimrit të gjatë janë të ftohta.
Vajzat e bukura kanë fat të keq.|Fati i vajzave të bukura është i keq.
Shpella interesante ka një fenomen të pashpjegueshëm.|Fenomeni i shpellës interesante është i pashpjegueshëm.`)},
{title:'6. Change the following sentences as in the example',example:'Banesa ime është e vogël. → Unë kam një banesë të vogël.',rows:pairs(`Shoqja ime është e bukur.|Kam një shoqe të bukur.
Shoku im është i sjellshëm dhe i mirë.|Kam një shok të sjellshëm dhe të mirë.
Pishat e Deçanit janë të bukura dhe të larta.|Deçani ka pisha të bukura dhe të larta.
Qeni i Markut është i madh dhe i mençur.|Marku ka një qen të madh dhe të mençur.
Uji i lumenjve është i ftohtë.|Lumenjtë kanë ujë të ftohtë.
Dritarja e dhomës sime (ma) është e madhe.|Dhoma ime ka dritare të madhe.
Ajri (air) i bjeshkës është i pastër.|Bjeshka ka ajër të pastër.
Valixhja e Norës është bukur e rëndë.|Nora ka një valixhe bukur të rëndë.
Shoku i Denisit është i përpiktë.|Denisi ka një shok të përpiktë.
Shtëpia e tyre është e madhe.|Ata kanë shtëpi të madhe.
Birra në këtë restorant është e ftohtë.|Ky restorant ka birrë të ftohtë.
Lulet e kopshtit të Betit janë të kuqe.|Kopshti i Betit ka lule të kuqe.`)}
]
}))
albanianUnits09to12[2].answerPages='283–284'
albanianUnits09to12.push(unit(12,'p. 110–121','NË FSHAT','À la campagne',{
reading:true,
situations:[
situation(`orë dore|montre-bracelet
ndal|arrêter
kohë pas kohe|de temps en temps (litt. temps après temps)
nevojë, -a|besoin, nécessité
pastroj|nettoyer
dëftesë, -a|reçu
qenka|admiratif de jam : est + surprise
që sa vjet|depuis combien d’années
kujtim, -e|souvenir
javën e ardhshme|la semaine prochaine`,`A|Mirëdita.|Bonjour.
B|Mirëdita. Urdhëroni.|Bonjour. Je vous écoute.
A|A mund ta shikoni këtë orë dore. Po më ndalet kohë pas kohe.|Pouvez-vous regarder cette montre ? Elle s’arrête de temps en temps.
B|Sigurisht… Ka nevojë të pastrohet.|Bien sûr… Elle a besoin d’être nettoyée.
A|Sa do të kushtojë?|Combien cela coûtera-t-il ?
B|1500 dinarë.|1 500 dinars.
A|A më duhet dëftesë?|Ai-je besoin d’un reçu ?
B|Gjithsesi. Qenka orë e mirë. Që sa vjet e keni?|Certainement. Tiens, c’est une bonne montre ! Depuis combien d’années l’avez-vous ?
A|E kam që dhjetë vjet. E kam kujtim nga gjyshi. Kur mund të vij ta marr?|Je l’ai depuis dix ans. C’est un souvenir de mon grand-père. Quand puis-je venir la chercher ?
B|Javën e ardhshme, të martën.|La semaine prochaine, mardi.
A|Shumë mirë. Ditën e mirë!|Très bien. Bonne journée !
B|Ditën e mirë!|Bonne journée !`),
situation(`orëndreqës, -|horloger
mos ka ndodhur|est-il arrivé quelque chose ?
paska|admiratif de kam : a + surprise
aksident, -e|accident (fém. au pl.)
dje|hier
ashtu?|ah bon ?
lëndoj|blesser
megjithatë|néanmoins
thashë|j’ai pensé (litt. j’ai dit)
menjëherë|immédiatement`,`A|Mirëdita, Agron.|Bonjour, Agron.
B|Mirëdita, Blerim.|Bonjour, Blerim.
A|Ku ishe?|Où étais-tu ?
B|E lashë orën te orëndreqësi.|J’ai laissé ma montre chez l’horloger.
A|Të kërkova në shtëpi.|Je t’ai cherché chez toi.
B|Mos ka ndodhur gjë?|Est-il arrivé quelque chose ?
A|Agimi qenka në spital.|Il paraît qu’Agim est à l’hôpital !
B|Çka paska?|Qu’est-ce qu’il a ?
A|Paska pasur një aksident të vogël dje.|Apparemment, il a eu un petit accident hier.
B|Ashtu?! A është lënduar shumë?|Ah bon ? Est-il gravement blessé ?
A|Jo shumë, por megjithatë duhet të rrijë në spital disa ditë. Thashë ndoshta dëshiron të shkojmë e ta vizitojmë bashkë.|Pas trop, mais il doit quand même rester quelques jours à l’hôpital. J’ai pensé que tu voudrais peut-être que nous allions lui rendre visite ensemble.
B|Ani, po shkojmë menjëherë.|D’accord, allons-y tout de suite.`),
situation(`mbrëmë|hier soir
regjistër, -a|registre
motër, -a|infirmière ; sœur`,`A|Mirëdita, djem. Urdhëroni.|Bonjour, les garçons. Je vous écoute.
B|E kemi një shok këtu në spital, por nuk dimë në ç’dhomë është.|Nous avons un ami ici à l’hôpital, mais nous ignorons dans quelle chambre il se trouve.
A|Si quhet?|Comment s’appelle-t-il ?
B|Agim Shpati.|Agim Shpati.
A|Kur ka ardhur në spital?|Quand est-il arrivé à l’hôpital ?
B|Mbrëmë.|Hier soir.
A|Vetëm një moment të shikoj në regjistër… Agimi është në dhomën 304.|Un instant, que je regarde le registre… Agim est dans la chambre 304.
B|A mund ta shohim?|Pouvons-nous le voir ?
A|Po, tash është koha e vizitave.|Oui, c’est maintenant l’heure des visites.
B|Ju falemnderit, motër.|Merci, madame l’infirmière.
A|Me nder qofshi.|Je vous en prie.`),
situation(`më mirë|mieux
shpëtoj|sauver, s’en sortir
ngas veturën|conduire la voiture
ma lëshoi njëra gomë|l’un de mes pneus a crevé
lëshoj|lâcher, relâcher
gomë, -a|caoutchouc ; pneu
përplas|heurter, percuter
bri rrugës|au bord de la route
dëmtoj|endommager
qoftë e kaluar|que cela appartienne au passé (formule de réconfort)`,`A|Si po ndihesh, Agim?|Comment te sens-tu, Agim ?
B|Më mirë, falemnderit.|Mieux, merci.
C|Mirë paske shpëtuar.|Tu t’en es bien sorti, dis donc !
A|Po, po, mirë. Ka mundur të ndodhte më keq.|Oui, oui, bien. Cela aurait pu être pire.
B|Mos ishe i dehur?|Tu n’étais pas ivre ?
A|Jo, kurrë nuk pi kur duhet ta ngas veturën.|Non, je ne bois jamais quand je dois conduire.
C|Si ndodhi aksidenti atëherë?|Comment l’accident s’est-il produit alors ?
A|Ma lëshoi njëra gomë dhe e humba kontrollin. Vetura më mori në të djathtë dhe u përplasa për një dru bri rrugës. Vetura u dëmtua bukur shumë, por unë shpëtova lehtë.|L’un de mes pneus a crevé et j’ai perdu le contrôle. La voiture a dévié vers la droite et j’ai heurté un arbre au bord de la route. La voiture a été assez sérieusement endommagée, mais je m’en suis tiré avec peu de blessures.
B/C|Qoftë e kaluar!|Que tout cela soit derrière toi !
A|Ju falemnderit.|Merci.`)
],
grammar:[
tableGrammar('The Admirative Mood — endings','L’admiratif exprime la surprise ou le caractère inattendu. Il n’existe pas comme mode grammatical en français : on traduit souvent par « tiens ! », « apparemment », « à ce qu’il paraît ». Il comporte présent, imparfait, parfait et plus-que-parfait ; les deux premiers temps simples se forment avec une base participiale raccourcie et les terminaisons de kam (modifiées à l’imparfait). Le présent et le parfait sont les plus courants.', ['Personne','Present','Imperfect'],`1re sing.|-kam|-kësha
2e sing.|-ke|-këshe
3e sing.|-ka|-kësh/-kej
1re pl.|-kemi|-këshim
2e pl.|-keni|-këshit
3e pl.|-kan|-këshin`),
tableGrammar('Present Admirative — examples','Formes de citation, participes et première personne du présent admiratif.', ['Citation form','Participle','Present Admirative','Français'],`punoj|punua-r|punuakam|travailler
laj|la-rë|lakam|laver
hap|hap-ur|hapkam|ouvrir
jam|qen-ë|qenkam|être
ha|ngrën-ë|ngrënkam, hëngërkam|manger
them|thën-ë|thënkam|dire
kam|pas-ur|paskam|avoir
rri|ndenj-ur|ndenjkam|rester
shes|shit-ur|shitkam|vendre`),
grammar('Present and Imperfect Admirative — usage','Le présent marque la surprise à propos d’une action en cours au moment où l’on parle. Po peut insister sur sa durée. L’imparfait exprime une action qui se déroulait à un moment donné du passé.',`Pali i laka enët.|Tiens, Paul fait la vaisselle !
Pjetri po punuaka në kopsht.|Regarde, Pierre travaille dans le jardin !
Pali po e lakësh veturën.|Tiens, Paul lavait la voiture !`),
tableGrammar('Perfect and Pluperfect Admirative','Le parfait et le plus-que-parfait de l’admiratif se forment avec kam à l’admiratif présent et imparfait, suivi du participe.', ['Personne','Perfect','Pluperfect'],`1re sing.|paskam + participe|paskësha + participe
2e sing.|paske + participe|paskëshe + participe
3e sing.|paska + participe|paskësh (-kej) + participe
1re pl.|paskemi + participe|paskëshim + participe
2e pl.|paskeni + participe|paskëshit + participe
3e pl.|paskan + participe|paskëshin + participe`),
grammar('Perfect and Pluperfect Admirative — usage','Le parfait exprime une action passée avec une nuance de surprise. Le plus-que-parfait exprime une action antérieure à un autre moment passé, également inattendue.',`Paska ardhur Pjetri.|Tiens, Pierre est arrivé !
Atëherë e kuptoi se e paskësh humbur një rast të mirë.|C’est alors qu’il comprit qu’il avait, en fait, manqué une bonne occasion.`),
tableGrammar('Other forms — active and non-active','On rencontre aussi, plus rarement, un subjonctif admiratif, un deuxième parfait, un deuxième plus-que-parfait et même un futur du type do të lakam. Voici les différences entre les formes actives et non actives.', ['Tense / mood','Active','Non-active'],`Present|lakam|u lakam
Imperfect|lakësha|u lakësha
Perfect|paskam larë|qenkam larë
Pluperfect|paskësha larë|qenkësha larë
Subjunctive|të lakam|t’u lakam
Perfect II|paskam pasë larë|paskam qenë larë
Pluperfect II|paskësha pasë larë|paskësha qenë larë`),
tableGrammar('The Optative Mood — Present','L’optatif exprime un souhait. Il possède un présent et un parfait ; on forme la négation avec mos. Devant les terminaisons, on ajoute au radical -fsh- après une voyelle, -sh- après une consonne non nasale, -ç- après une nasale (sauf à la 3e personne du singulier). Pour les verbes avec -fsh-, la 3e personne du singulier n’ajoute que -f- devant -të.', ['Personne','Ending','rroj (vivre)'],`1re sing.|-a|rrofsha
2e sing.|—|rrofsh
3e sing.|-të|rroftë
1re pl.|-im|rrofshim
2e pl.|-i|rrofshi
3e pl.|-in|rrofshin`),
grammar('Example with rroj','L’optatif présent exprime notamment un souhait.',`Rroftë Nënë Tereza.|Vive Mère Teresa !`),
tableGrammar('Present Optative — examples','Formes de citation, participes et optatif présent à la première personne du singulier.', ['Citation form','Participle','Present Optative','Français'],`punoj|punuar|punofsha|travailler
thyej|thyer|thefsha|casser
kruaj|kruar|krofsha|gratter
shkruaj|shkruar|shkrofsha|écrire
luaj|luajtur|luajsha|jouer
hyj|hyrë|hyfsha|entrer
pres¹|prerë|prefsha|couper
pres²|pritur|pritsha|attendre
vij|ardhur|ardhsha|venir
heq|hequr|heqsha|retirer
dal|dalë|dalsha|sortir
hap|hapur|hapsha|ouvrir
mbjell|mbjellë|mbjellsha|planter
marr|marrë|marrsha|prendre
gjej|gjetur|gjetsha|trouver
them|thënë|thënça|dire
lë|lënë|lënça|laisser
zë|zënë|zënça|attraper
rri|ndenjur|ndenjça|rester
shpie|shpënë/shpurë|shpënça/shpufsha|emmener
ha|ngrënë|ngrënça/hëngërsha|manger
jap|dhënë|dhënça|donner`),
grammar('Present Optative — usage and non-active verbs','Le présent de l’optatif exprime un souhait au moment de la parole ou après. Pour les verbes non actifs, on place le clitique u devant le verbe, comme au passé simple non actif.',`Mos vdeksh kurrë.|Puisses-tu ne jamais mourir.
Qofsh i gëzuar.|Puisses-tu être heureux.
Ju këndoftë zemra.|Que votre cœur chante ! (littéral)
lafsh / u lafsh|puisses-tu laver / être lavé, te laver`),
tableGrammar('Perfect Optative','Il se forme avec l’optatif présent de kam (actif) ou jam (non actif) suivi du participe du verbe principal. Il a les mêmes emplois que le présent mais se rapporte au passé et reste d’un emploi limité.', ['Personne','Active','Non-active'],`1re sing.|paça larë|qofsha larë
2e sing.|paç larë|qofsh larë
3e sing.|pastë larë|qoftë larë
1re pl.|paçim larë|qofshim larë
2e pl.|paçi larë|qofshi larë
3e pl.|paçin larë|qofshin larë`),
grammar('Perfect Optative — examples','Deux exemples d’emploi du parfait de l’optatif.',`E pastë ngrënë djalli.|Au diable ! (litt. Que le diable l’ait mangé.)
Në paçim punuar edhe ne ashtu, s’do ta kemi punën mirë.|Si nous aussi avons agi ainsi, cela ne se passera pas bien pour nous.`),
grammar('Conditional Clauses','L’optatif présent exprime aussi une possibilité dans des propositions conditionnelles introduites par në ou edhe në (« si », « même si »).',`Në shkofsha në Angli, do të të lajmëroj.|Si je vais en Angleterre, je te préviendrai.
Edhe në fjetsha, zemrën s’ma vë kush dot në gjumë.|Même si je dors, personne ne pourra endormir mon cœur.`)
],
dialogue:{title:'NË FSHAT',frTitle:'À la campagne',lines:pairs(`|Ju kujtohet se para disa ditësh Meri, Beti e Riçardi shkuan në fshat me Meritën. Ata kaluan një vikend të bukur në fshat. Jo vetëm që u kënaqën me jetën e qetë e pa zhurmë të fshatit, por atyre gjithashtu u lanë mbresa shumë të mira gjyshi dhe gjyshja e Meritës. Sa herë që i bënin gjyshit të Meritës ndonjë shërbim të vogël, ai i uronte me fjalët më të mira. Ai u thoshte, «U rritsh, bija ime!», «U gëzofsh, djali im!». Riçardin e Betin ndonjëherë i ngucte nga pak duke u thënë, «E marrsh një nuse të mirë!» ose «E gjetsh një djalë të mirë.»|Vous vous souvenez qu’il y a quelques jours Mary, Betty et Richard sont allés à la campagne avec Merita. Ils ont passé un beau week-end à la campagne. Non seulement ils ont apprécié la vie calme et sans bruit du village, mais le grand-père et la grand-mère de Merita leur ont aussi laissé une très bonne impression. Chaque fois qu’ils rendaient un petit service au grand-père de Merita, il les bénissait avec les plus belles paroles. Il leur disait : « Puisses-tu bien grandir, ma fille ! », « Puisses-tu être heureux, mon garçon ! ». Parfois, il taquinait un peu Richard et Betty en leur disant : « Puisses-tu épouser une bonne femme ! » ou « Puisses-tu trouver un bon garçon ! »
|Fëmijëve të vegjël shpesh u thoshte nga dashuria, «Mos të çeltë drita!» apo «Të ngrëntë qeni!»|Aux petits enfants, il disait souvent, par affection : « Que le jour ne se lève pas sur toi ! » ou « Que le chien te mange ! » (formules de malédiction employées ici affectueusement).
|Gjyshi shpesh u tregonte përralla të bukura dhe ngjarje të vjetra. Zakonisht përrallat i fillonte me «Paskan qenë shtatë vëllezër…» apo «Paskan qenë tri motra…» etj., ndërsa të gjithë ulur rreth tij e dëgjonin me vëmendje.|Le grand-père leur racontait souvent de beaux contes et des histoires anciennes. Habituellement, il commençait ses contes par « Il était une fois sept frères… » ou « Il était une fois trois sœurs… », etc., tandis que tous, assis autour de lui, l’écoutaient attentivement.
|Shpesh i pyeste mysafirët anglezë për vendin e tyre dhe për jetën atje. Përgjigjet e tyre i përcillte me habi e admirim duke thënë, «Po ky qenka vend i mirë!». I pyeste kryesisht për pleqtë në Angli, për kujdesin ndaj tyre dhe u thoshte, «Pleqtë kudo sjellin vetëm kokëçarje, por mos harroni se ua keni borxh kujdesin pleqve.»|Il interrogeait souvent les invités anglais sur leur pays et la vie là-bas. Il réagissait à leurs réponses avec surprise et admiration, en disant : « Mais c’est un beau pays ! ». Il les interrogeait principalement sur les personnes âgées en Angleterre, sur les soins qu’on leur apportait, et leur disait : « Partout, les personnes âgées n’apportent que des soucis, mais n’oubliez pas que vous devez prendre soin d’elles. »
|Në fund plaku i këndshëm i detyroi mysafirët anglezë t’i premtonin se do ta vizitonin përsëri. Kur po niseshin për në Prishtinë ai u tha:|Finalement, le sympathique vieil homme fit promettre aux invités anglais de lui rendre à nouveau visite. Lorsqu’ils partaient pour Pristina, il leur dit :
|«Ju qoftë rruga e mbarë! Ejani përsëri.»|« Bonne route ! Revenez. »
|Mysafirët iu përgjigjën: «Mbarë paç dhe ju ardhshim për të mirë.»|Les invités lui répondirent : « Que tout aille bien pour toi, et puissions-nous revenir vous voir en de bonnes occasions. »`),
vocabulary:pairs(`më kujtohet|je me souviens (litt. cela m’est rappelé)
jo vetëm që|non seulement
jetë, -a|vie
i/e qetë|calme, paisible
zhurmë, -a|bruit
gjithashtu|aussi
mbresë, -a|impression
sa herë (që)|chaque fois que
shërbim, -e|service, faveur (fém. au pl.)
uroj|souhaiter, bénir, féliciter
rritem|grandir
nguc|taquiner
nuse, -|mariée
dashuri|amour
çel|ouvrir
mos të çeltë drita|que l’aube ne te trouve pas vivant (litt. que la lumière ne t’ouvre pas)
përrallë, -a|conte de fées
ngjarje, -|événement
etj.|etc.
ndërsa|tandis que
vëmendje|attention
përgjigje|réponse
përcjell|accompagner, raccompagner
habi|surprise
admirim|admiration
kryesisht|principalement
kujdes|soin
ndaj|envers
kudo|partout
kokëçarje, -|souci (litt. casse-tête)
borxh, -e|dette (fém. au pl.)
fund|fond, fin
në fund|à la fin, finalement
i këndshëm|agréable (masc.)
detyroj|obliger, forcer
premtoj|promettre
ju qoftë rruga e mbarë|bonne route
ju ardhshim për të mirë|puissions-nous venir vous voir en de bonnes occasions`)},
exercises:[
exercise('1. Answer the following questions on the reading passage',`Ku shkuan Meri, Beti e Riçardi para disa ditësh?|Para disa ditësh ata shkuan në fshat.
Me kë shkuan atje?|Me Meritën.
Çfarë është jeta në fshat?|Jeta në fshat është e qetë dhe pa zhurmë.
Kush u la mbresë mysafirëve anglezë?|Gjyshi dhe gjyshja e Meritës u lanë mbresë mysafirëve anglezë.
Çka u thoshte gjyshi kur i bënin ndonjë shërbim?|U thoshte, «U rritsh, bija ime» ose «U gëzofsh, djali im».
Si i ngucte Riçardin e Betin ndonjëherë?|U thoshte, «E marrsh një nuse të mirë» ose «E gjetsh një djalë të mirë».
Si u thoshte fëmijëve të vegjël nga dashuria?|«Të ngrëntë qeni» ose «Mos të çeltë drita».
Çka u tregonte gjyshi?|Gjyshi shpesh u tregonte përralla.
Si i fillonte përrallat zakonisht?|I fillonte me «Paskan qenë…»
A i pyeste gjyshi mysafirët për Anglinë?|Po.
Për çka i pyeste kryesisht?|I pyeste kryesisht për pleqtë në Angli.
Ç’i detyroi t’i premtonin mysafirët në fund?|I detyroi t’i premtonin se do ta vizitonin përsëri.
Çka u tha kur i përcolli?|U tha, «Ju qoftë rruga e mbarë» dhe «Ejani përsëri».
Si iu përgjigjën mysafirët?|U përgjigjën, «Mbarë paç dhe ju ardhshim për të mirë».`),
{title:'2 (a). Change the following sentences using the Admirative',example:'Po bie shi. → Po rënka shi.',rows:pairs(`Nuk kam para.|Nuk paskam para.
Nuk është film i mirë.|Nuk qenka film i mirë.
Riçardi nuk ka uri.|Riçardi nuk paska uri.
Nora nuk është e lodhur.|Nora nuk qenka e lodhur.
Ata po punojnë në kopsht.|Ata po punuakan në kopsht.
Ata po e pastrojnë dhomën.|Ata po e pastruakan dhomën.
Shpresa po këndon në koncert.|Shpresa po kënduaka në koncert.
Qeni po luan me macen.|Qeni po luaka me macen.
Drita e bën drekën gati.|Drita e bëka drekën gati.
Nora shkruan letra.|Nora shkruaka letra.
Drita flet anglisht.|Drita flitka anglisht.
Marku po shkon nesër për Angli.|Marku po shkuaka nesër për Angli.
Kjo shpellë është interesante.|Kjo shpellë qenka interesante.
Uji është i ftohtë.|Uji qenka i ftohtë.
Denisi luan futboll mirë.|Denisi luaka futboll mirë.`)},
exercise('2 (b). Change the following sentences using the Admirative',`Qeni lahet në lumë.|Qeni u laka në lumë.
Manastiri shihet nga këtu.|Manastiri u paka nga këtu.
Denisi rruhet në mbrëmje.|Denisi u rruaka në mbrëmje.
Beti takohet (rencontrer) me një djalë.|Beti u takuaka me një djalë.
Meri vishet bukur.|Meri u veshka bukur.`),
exercise('2 (c). Change the following sentences using the Admirative',`Na kanë ardhur dy mysafirë.|Na paskan ardhur dy mysafirë.
Nora e ka humbur valixhen.|Nora e paska humbur valixhen.
Riçardi është lënduar pakëz.|Riçardi qenka lënduar pakëz.
Agimi ka pasur një aksident të vogël.|Agimi paska pasur një aksident të vogël.
Marku është kthyer në Angli.|Marku qenka kthyer në Angli.
Beti është gëzuar sepse ka marrë letër nga nëna.|Beti qenka gëzuar sepse ka marrë letër nga nëna.`),
{title:'2 (d). Change the following sentences using the Admirative',rows:[
['Pjetri po lante veturën.','Pjetri po lakësh veturën.'],
['Pali po punonte në kopsht.','Pali po punuakësh në kopsht.'],
['Ata po shitnin pemë.','Ata po shitkëshin pemë.'],
['Ai po mësonte kinezisht.','Ai po mësuakësh kinezisht.'],
['Ato po luanin futboll.','Ato po luakëshin futboll.\nLe corrigé imprime « po luakësh » ; la terminaison plurielle correspond au sujet ato.']
]},
{title:'3. Put the following sentences in the Optative mood',example:'Dëshiroj t’ju vijmë për të mirë. → Ju ardhshim për të mirë.',rows:pairs(`Dëshiroj të shihemi për të mirë.|U pafshim për të mirë.
Dëshiroj të të bëjë mirë.|Të bëftë mirë.
Dëshiroj ta marrë djalli.|E marrtë djalli.
Dëshiroj ta thyesh qafën (cou).|Thefsh qafën.
Dëshiroj të jesh i gëzuar.|Qofsh i gëzuar.
Dëshiroj të gëzohesh.|U gëzofsh.
Dëshiroj të rrosh sa malet.|Rrofsh sa malet.
Dëshiroj të kalojnë mirë.|Kalofshin mirë.
Dëshiroj të udhëtoni mirë.|Udhëtofshi mirë.
Dëshiroj të kesh fat.|Paç fat.
Dëshiroj të jetosh njëqind vjet.|Jetofsh njëqind vjet.`)},
exercise('4. Translate the following sentences into Albanian using the Optative',`Puisses-tu ne jamais grandir.|Mos u rritsh kurrë.
Puisses-tu ne jamais vieillir (plakem).|Mos u plaksh kurrë.
Puissiez-vous ne jamais être heureux (pl.).|Kurrë mos u gëzofshi.
Puissiez-vous ne jamais revenir.|Kurrë mos u kthefshi.
Puissent-ils ne jamais voir une belle journée.|Kurrë mos pafshin ditë të mirë.`)
]
}))
albanianUnits09to12[3].answerPages='284–286'
