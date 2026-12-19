// Dialogues complémentaires issus du PDF de méthode grec.
export const greekSupplementaryLessons = [
 {id:'el-les-10',sourceLessonNumber:10,level:'A1',title:"Dans l’autobus", sourceTitle:"Στο λεωφορείο",subtitle:"Arriver au port et attendre le bateau",dialogue:[
  ["","Έρχομαι με το λεωφορείο.","Érchome me to leoforío.","J’arrive en *(je-viens avec le)* bus."],
  ["","Είμαι ήδη στο λιμάνι. Κι εσείς, πού είστε;","Íme ídi sto limáni. Ki esís, pú íste?","Je suis déjà au *(dans-le)* port. Et vous, où êtes-vous ?"],
  ["","Είμαστε στην αποβάθρα.","Ímaste stin apováthra.","Nous sommes sur le *(en-le)* quai."],
  ["","Εμείς σε περιμένουμε, αλλά το πλοίο, όχι.","Emís se periménoume, allá to plío, óchi.","Nous, nous t’attendons *(te nous-attendons)*, mais le bateau, non."],
  ["","Άντε, γρήγορα!","Ánte, grígora!","Allez, [fais] vite !"]
 ],sourceNotes:[
  {number:1,text:'Comme pour στον, au, στο est la fusion de σε et de l’article neutre singulier το, à l’accusatif (cas du complément d’objet). De même au féminin, σε suivi de l’article singulier την donne στην.'},
  {number:2,text:'Nous connaissions la terminaison -ω de la 1re personne du singulier au présent de l’indicatif. Ici, nous découvrons une autre terminaison : -ομαι (έρχομαι, je viens / j’arrive). Il s’agit de la conjugaison de la voix médio-passive ; -ω correspond à la voix active.'},
  {number:3,text:'Dans la langue parlée, la conjonction και s’abrège parfois en κι devant un mot commençant par une voyelle ; elle devient même κ’ si le mot commence par ε ou ι : κι εγώ, et moi.'},
  {number:4,text:'La présence du pronom personnel avec le verbe conjugué marque l’insistance : εμείς περιμένουμε, nous, nous attendons. περιμένουμε signifie à lui seul « nous attendons ».'}
 ],exercises:[
  {direction:'el-fr',prompt:'Το πλοίο είναι στην αποβάθρα.',solution:'Le bateau est à quai.'},
  {direction:'el-fr',prompt:'Ο Νίκος είναι στο λιμάνι και τρέχει.',solution:'Nikos est au port et court.'},
  {direction:'el-fr',prompt:'Η Λίτσα και ο Κώστας είναι στην αποβάθρα.',solution:'Litsa et Kostas sont sur le quai.'},
  {direction:'el-fr',prompt:'Το πλοίο δεν περιμένει τον Νίκο.',solution:'Le bateau n’attend pas Nikos.'},
  {direction:'el-fr',prompt:'Ο Κώστας λέει «γρήγορα!» στο Νίκο στο τηλέφωνο.',solution:'Kostas dit « vite ! » à Nikos au téléphone.'},
  {direction:'fr-el',prompt:'… στο πλοίο.',translation:'Nous t’attendons sur le bateau.',solution:'Σε περιμένουμε στο πλοίο.'},
  {direction:'fr-el',prompt:'Το τηλέφωνό του … .',translation:'Son téléphone ne répond pas.',solution:'Το τηλέφωνό του δεν απαντά.'}
 ]}

,
 {id:'el-les-11',sourceLessonNumber:11,level:'A1',title:'Nikos court', sourceTitle:"Ο Νίκος τρέχει",subtitle:'Demander où se trouve quelqu’un et expliquer pourquoi',dialogue:[
  ["","Λοιπόν, πού είναι ο Νίκος;","Lipón, pú íne o Níkos?","Alors, où est Nikos ?"],
  ["","Είναι στο λιμάνι. Τρέχει.","Íne sto limáni. Tréchi.","Il est au port. Il court."],
  ["","Αχ! Ο Νίκος όλο τρέχει.","Ach! O Níkos ólo tréchi.","Ah ! Nikos est toujours en train de courir *(toujours il-court)*."],
  ["","Δεν ξέρω γιατί.","Dhen xéro yiatí.","Je ne sais pas pourquoi."],
  ["","Γιατί δεν κοιτάζει ποτέ το ρολόι του!","Yiatí dhen kitázi poté to rolói tou!","Parce qu’il ne regarde jamais sa montre !"]
 ],sourceNotes:[
  {number:1,text:'Όλο, tout le temps, est un adverbe dérivé de l’adjectif όλος, tout.'},
  {number:2,text:'Γιατί sert à la fois d’adverbe interrogatif « pourquoi ? » et de conjonction « parce que ». Précédé de l’article neutre το, το γιατί signifie « le pourquoi », la raison.'}
 ],exercises:[
  {direction:'el-fr',prompt:'Δεν ξέρω το γιατί.',solution:'Je ne connais pas la raison / Je ne sais pas pourquoi.'},
  {direction:'el-fr',prompt:'Πού είναι το τηλέφωνό σου;',solution:'Où est ton téléphone ?'},
  {direction:'el-fr',prompt:'Ξέρεις πού είναι;',solution:'Tu sais où il est ?'},
  {direction:'el-fr',prompt:'Ο Κώστας δεν απαντά στο τηλέφωνο.',solution:'Kostas ne répond pas au téléphone.'},
  {direction:'el-fr',prompt:'Καλό ταξίδι!',solution:'Bon voyage !'},
  {direction:'fr-el',prompt:'Είμαστε … .',translation:'Nous sommes sur le port.',solution:'Είμαστε στο λιμάνι.'},
  {direction:'fr-el',prompt:'… εκεί.',translation:'Vous êtes là.',solution:'Είστε εκεί.'},
  {direction:'fr-el',prompt:'… στο λιμάνι.',translation:'Je ne suis pas sur le port.',solution:'Δεν είμαι στο λιμάνι.'},
  {direction:'fr-el',prompt:'… στο πλοίο.',translation:'Nous t’attendons sur le bateau.',solution:'Σε περιμένουμε στο πλοίο.'},
  {direction:'fr-el',prompt:'Το τηλέφωνό … δεν … .',translation:'Son téléphone ne répond pas.',solution:'Το τηλέφωνό του δεν απαντά.'}
 ]},

 {
  id:'el-les-12',sourceLessonNumber:12,level:'A1',title:'Les amis',sourceTitle:'Οι φίλοι',subtitle:'Présenter des amis et indiquer où ils habitent',
  sourcePages:{dialogue:[33,34],grammar:[33,34],exercises:[33,34]},
  dialogue:[
  ["","Η Λίτσα και ο Κώστας είναι φίλοι.","I Lítsa ke o Kóstas íne fíli.","Litsa et Kostas sont amis."],
  ["","Μένουν στην Πάτρα.","Ménoun stin Pátra.","Ils habitent à *(dans-la)* Patras."],
  ["","Ο Κώστας είναι ο φίλος του Νίκου.","O Kóstas íne o fílos tou Níkou.","Kostas est l’ami de Nikos."],
  ["","Ο Νίκος μένει στην Αθήνα.","O Níkos méni stin Athína.","Nikos habite à *(dans-la)* Athènes."],
  ["","Σήμερα οι τρεις φίλοι είναι στο πλοίο για την Καλόνησο.","Símera i tris fíli íne sto plío ya tin Kalóniso.","Aujourd’hui les trois amis sont sur le bateau pour *(la)* Kalonissos."]
 ],
  sourceNotes:[
   {number:1,text:'Η Πάτρα (« Patras ») est un nom féminin : η Πάτρα au nominatif, την Πάτρα à l’accusatif et της Πάτρας au génitif.'},
   {number:2,text:'Ο φίλος signifie « l’ami ». Le masculin singulier se reconnaît à l’article ο et à la terminaison -ος. Au nominatif pluriel, l’article devient οι et les noms masculins en -ος prennent généralement la terminaison -οι : οι φίλοι (« les amis »).'},
   {number:3,text:'Του est ici l’article masculin singulier au génitif : ο φίλος (« l’ami »), του φίλου (« de l’ami »). Il ne faut pas le confondre avec le pronom personnel του (« de lui, à lui »), également employé pour exprimer la possession : ο φίλος του (« son ami »).'},
   {number:4,text:'Η Καλόνησος est un nom de lieu féminin malgré sa terminaison -ος. En grec, les noms de villes et d’îles sont généralement cités avec leur article défini : η Πάτρα (« Patras »), η Αθήνα (« Athènes »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Γιατί όλο κοιτάζει το ρολόι του;',solution:'Pourquoi est-ce qu’il regarde sans cesse sa montre ?'},
   {direction:'el-fr',prompt:'Οι φίλοι μας είναι στην Καλόνησο.',solution:'Nos amis sont à Kalonissos.'},
   {direction:'el-fr',prompt:'Πού μένει ο φίλος σας;',solution:'Où habite votre ami ?'},
   {direction:'el-fr',prompt:'Δεν είναι εδώ, είναι στην Πάτρα.',solution:'Il n’est pas ici, il est à Patras.'},
   {direction:'el-fr',prompt:'Δεν είναι το πρώτο μάθημα.',solution:'Ce n’est pas la première leçon.'},
   {direction:'fr-el',prompt:'Οι τρεις … μένουν … Αθήνα.',translation:'Les trois amis habitent à Athènes.',solution:'Οι τρεις φίλοι μένουν στην Αθήνα.'},
   {direction:'fr-el',prompt:'… πλοίο … την Καλόνησο … .',translation:'Le bateau pour Kalonissos part.',solution:'Το πλοίο για την Καλόνησο φεύγει.'},
   {direction:'fr-el',prompt:'… τρέχω.',translation:'Je cours sans cesse.',solution:'Όλο τρέχω.'},
   {direction:'fr-el',prompt:'Ο φίλος του φίλου μου δεν έχει … .',translation:'L’ami de mon ami n’a pas de portable (téléphone).',solution:'Ο φίλος του φίλου μου δεν έχει κινητό.'},
   {direction:'fr-el',prompt:'Είμαστε … εδώ.',translation:'Nous sommes déjà là.',solution:'Είμαστε ήδη εδώ.'}
  ]
 },
 {id:'el-les-13',sourceLessonNumber:13,level:'A1',title:'La mer',sourceTitle:'Η θάλασσα',subtitle:'Voyager en bateau et parler des passagers',
  sourcePages:{dialogue:[35,36,37,38],grammar:[35,36,37,38],exercises:[37,38]},
  dialogue:[
  ["","Τώρα το πλοίο δεν είναι πια στο λιμάνι, πλέει προς το Αιγαίο!","Tóra to plío dhen íne piá sto limáni, pléi pros to Aigaío!","Maintenant, le bateau n’est plus dans le port, il vogue vers [la mer] *(l’)*Égée."],
  ["","Οι φίλοι βρίσκονται στο κατάστρωμα.","I fíli vrískonde sto katástroma.","Les amis se trouvent sur le pont."],
  ["","Ταξιδεύουν μαζί με άλλους επιβάτες σε οικονομική θέση.","Taxidhévoun mazí me állous epivátes se ikonomikí thési.","Ils voyagent *(ensemble)* avec d’autres passagers en classe *(place)* économique,"],
  ["","γιατί τα εισιτήρια είναι πιο φθηνά.","Yiatí ta isitíria íne pio fthiná.","car *(parce que)* les billets sont meilleur marché *(plus bon-marché)*."],
  ["","Το ταξίδι όμως διαρκεί δώδεκα ώρες περίπου.","To taxídhi ómos dhiarkí dódheka óres perípou.","Le voyage cependant dure environ douze heures *(douze heures environ)*."]
 ],
  sourceNotes:[
   {number:1,text:'Le grec possède plusieurs mots pour désigner la mer : η θάλασσα désigne la mer en général ; το πέλαγος désigne plutôt la haute mer ou une étendue maritime ; το Αιγαίο πέλαγος est la mer Égée. Le nom πέλαγος est neutre.'},
   {number:2,text:'Το κατάστρωμα signifie « le pont » d’un bateau. C’est un nom neutre en -μα ; son pluriel est τα καταστρώματα.'},
   {number:3,text:'Οι επιβάτες signifie « les passagers ». Le singulier est ο επιβάτης ; au nominatif pluriel, les noms masculins en -ης prennent généralement -ες.'},
   {number:4,text:'Ταξιδεύω signifie « voyager ». À la troisième personne du pluriel, le présent se termine ici par -ουν : ταξιδεύουν (« ils voyagent »).'},
   {number:5,text:'Το εισιτήριο (« le billet ») est un nom neutre ; son pluriel est τα εισιτήρια. L’adjectif φθηνός (« bon marché ») s’accorde avec le nom : φθηνά εισιτήρια (« des billets bon marché »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Οι δώδεκα επιβάτες βρίσκονται στο κατάστρωμα.',solution:'Douze passagers se trouvent sur le pont.'},
   {direction:'el-fr',prompt:'Οι τρεις φίλοι ταξιδεύουν με φθηνά εισιτήρια.',solution:'Les trois amis voyagent avec des billets bon marché.'},
   {direction:'el-fr',prompt:'Το ταξίδι δεν είναι φθηνό.',solution:'Le voyage n’est pas bon marché.'},
   {direction:'el-fr',prompt:'Οι φίλοι μου μένουν στην Καλόνησο.',solution:'Mes amis habitent à Kalonissos.'},
   {direction:'el-fr',prompt:'Δεν ταξιδεύω πια στο κατάστρωμα.',solution:'Je ne voyage plus sur le pont.'},
   {direction:'fr-el',prompt:'Οι … είναι ήδη εδώ.',translation:'Les passagers sont déjà ici.',solution:'Οι επιβάτες είναι ήδη εδώ.'},
   {direction:'fr-el',prompt:'Πού είναι το πλοίο … την Πάτρα;',translation:'Où est le bateau pour Patras ?',solution:'Πού είναι το πλοίο για την Πάτρα;'},
   {direction:'fr-el',prompt:'… μαζί στο λιμάνι.',translation:'Nous attendons ensemble au port.',solution:'Περιμένουμε μαζί στο λιμάνι.'},
   {direction:'fr-el',prompt:'Ο Νίκος … στην αποβάθρα.',translation:'Nikos court sur le quai.',solution:'Ο Νίκος τρέχει στην αποβάθρα.'}
  ]
 }

,
 {
  id:'el-les-14-revision',sourceLessonNumber:14,level:'A1',title:'Révision',sourceTitle:'Επανάληψη',subtitle:'Prononciation, déclinaisons, pronoms, adjectifs et verbes',
  sourcePages:{grammar:[39,40,41,42]},dialogue:[],
  sourceNotes:[
   {number:1,text:'L’accent tonique est essentiel en grec : il faut identifier la syllabe accentuée. Certaines combinaisons de voyelles se prononcent comme une seule unité, tandis que d’autres se prononcent séparément ; le tréma signale notamment que deux voyelles voisines ne forment pas une diphtongue.'},
   {number:2,text:'Les noms grecs ont trois genres : masculin, féminin et neutre. Ils se déclinent selon trois cas principaux présentés ici : le nominatif (sujet ou attribut), l’accusatif (complément d’objet direct ou après certaines prépositions) et le génitif (complément du nom et certains compléments indirects). Le vocatif sert à interpeller.'},
   {number:3,text:'L’article défini se décline avec le nom. Au singulier : ο (masculin nominatif), τον (masculin accusatif), του (masculin génitif) ; η, την, της au féminin ; το, το, του au neutre. Au pluriel : οι, τους, των au masculin ; οι, τις, των au féminin ; τα, τα, των au neutre.'},
   {number:4,text:'Dans les déclinaisons présentées, le nominatif et l’accusatif ont souvent la même forme pour certains noms, notamment au neutre. Le génitif pluriel est identique pour les trois genres : των. Il faut donc s’appuyer sur l’article et la fonction dans la phrase pour reconnaître le cas.'},
   {number:5,text:'Le ν final de τον, την et δεν se maintient notamment devant une voyelle et devant certaines consonnes qui permettent la liaison, par exemple κ, π, τ, ξ, ψ. Il tombe souvent devant d’autres consonnes dans la langue parlée, mais l’usage n’est pas absolument uniforme.'},
   {number:6,text:'Πέρα exprime généralement l’idée d’« au-delà », dans l’espace comme dans le temps. Avec un repère, on trouve εκεί πέρα (« là-bas »), εδώ πέρα (« par ici ») et πιο πέρα (« plus loin », par rapport au locuteur).'},
   {number:7,text:'On distingue le pronom sujet (εγώ, εσύ, αυτός…), le pronom complément d’objet (με, σε…) et les formes faibles qui expriment la possession ou le complément d’attribution. Ainsi, μου, σου, του, της, μας, σας et τους peuvent signifier « mon/ma », « ton/ta », « son/sa », « notre », « votre », « leur », mais aussi « à moi », « à toi », « à lui », etc. Le contexte permet de distinguer le sens possessif (« mon livre ») du complément indirect (« il me donne… »).'},
   {number:8,text:'Les adjectifs qualificatifs s’accordent avec le nom en genre, en nombre et en cas. Il faut apprendre ensemble les formes masculine, féminine et neutre, ainsi que leurs formes plurielles ; certains adjectifs ont des terminaisons différentes selon le genre.'},
   {number:9,text:'La méthode distingue deux grands types de conjugaison au présent actif. Le type 1 a généralement une première personne du singulier en -ω (par exemple έχω, « j’ai ») ; le type 2 a une première personne en -ώ (par exemple αγαπώ, « j’aime »). Les terminaisons des autres personnes varient selon le type.'},
   {number:10,text:'À la voix active, le sujet accomplit l’action. La voix médio-passive peut exprimer une action subie, une action faite pour soi-même ou un état ; elle correspond parfois à un verbe pronominal français, mais pas systématiquement. Exemple : βρίσκομαι signifie « je me trouve ».'},
   {number:11,text:'Au présent, le type 1 de la voix médio-passive se caractérise notamment par les terminaisons -ομαι, -εσαι, -εται, -όμαστε, -εστε, -ονται. Certains verbes s’emploient essentiellement ou uniquement à cette voix, comme έρχομαι (« je viens »).'},
   {number:12,text:'Le verbe είμαι (« être ») est irrégulier. Au présent : είμαι (« je suis »), είσαι (« tu es »), είναι (« il/elle est »), είμαστε (« nous sommes »), είστε (« vous êtes »), είναι (« ils/elles sont »).'}
  ],
  exercises:[]
 },
 {
  id:'el-les-15-revision-dialogue',sourceLessonNumber:15,level:'A1',title:'Dialogue de révision',sourceTitle:'Διάλογος επανάληψης',subtitle:'Retrouver un ami au port avant le départ du bateau',
  sourcePages:{dialogue:[43,44]},dialogue:[
  ["","Γεια σου Λίτσα! Τι κάνεις;","Yia sou Lítsa! Ti kánis?","Salut Litsa ! Comment vas-tu ?"],
  ["","Καλά, εσύ;","Kalá, esí?","Bien [et] toi ?"],
  ["","Καλά! Ευχαριστώ.","Kalá! Efcharistó.","Bien, merci."],
  ["","Τι κάνεις εδώ;","Ti kánis edhó?","Que fais-tu ici ?"],
  ["","Περιμένω τον Νίκο μισή ώρα ήδη.","Periméno ton Níko misí óra ídhi.","J’attends Nikos [depuis] déjà une demi-heure."],
  ["","Και πού είναι;","Ke pú íne?","Et où est-il ?"],
  ["","Δεν ξέρω και δεν απαντά στο τηλέφωνο.","Dhen xéro ke dhen apandá sto tiléfono.","Je ne sais pas et il ne répond pas au téléphone."],
  ["","Φεύγουμε ταξίδι μαζί στην Καλόνησο.","Févghoume taxídhi mazí stin Kalóniso.","Nous partons ensemble en voyage à Kalonissos."],
  ["","Τι ώρα είναι τώρα;","Ti óra íne tóra?","Quelle heure est-il maintenant ?"],
  ["","Είναι πέντε και μισή.","Íne pénte ke misí.","Il est cinq heures et demie."],
  ["","Να ο Νίκος! Έρχεται!","Na o Níkos! Érchete!","Voilà Nikos ! Il arrive *(vient)* !"],
  ["","Άντε, γρήγορα!","Ánde, grígora!","Allez ! Dépêche-toi *(vite)* !"],
  ["","Σε περιμένω αλλά το πλοίο μας δεν περιμένει.","Se periméno allá to plío mas dhen periméni.","Je t’attends mais notre bateau n’attend pas."],
  ["","Άντε, γεια σου Λίτσα, καλό ταξίδι!","Ánde, ya sou Lítsa, kaló taxídhi!","Allez, salut Litsa, bon voyage !"]
 ],
  sourceNotes:[],exercises:[]
 },
 {
  id:'el-les-15',sourceLessonNumber:15,level:'A1',title:'Le golfe Saronique',sourceTitle:'Ο Σαρωνικός κόλπος',subtitle:'Observer les îles depuis le pont du bateau',
  sourcePages:{dialogue:[43,44,45,46],grammar:[45,46],exercises:[47,48]},
  dialogue:[
  ["","Από το κατάστρωμα βλέπουμε τα νησιά του Σαρωνικού κόλπου.","Apó to katástroma vlépoume ta nisiá tou Saronikoú kólpou.","Du pont nous voyons les îles du golfe Saronique."],
  ["","Ξέρεις ποια είναι αυτά τα νησιά;","Xéris pia íne aftá ta nisiá?","Sais-tu quelles sont ces *(ces les)* îles ?"],
  ["","Λοιπόν, βλέπω καλά τη Σαλαμίνα και την Αίγινα.","Lipón, vlépo kalá ti Salamína ke tin Égina.","Bon *(alors)*, je vois bien *(la)* Salamine et *(la)* Égine."],
  ["","Ναι, είναι μεγάλα νησιά.","Ne, íne megála nisiá.","Oui, ce sont de grandes îles."],
  ["","Αλλά την Ύδρα δεν τη βλέπουμε. Γιατί;","Allá tin Ídhra dhen ti vlépoume. Yiatí?","Mais on ne voit pas Hydra *(la Hydra ne-pas la voyons)*. Pourquoi ?"],
  ["","Γιατί είναι πίσω από τα βουνά εκεί πέρα.","Yiatí íne píso apó ta vouná ekí péra.","Parce qu’elle est derrière les montagnes par là-bas *(là loin)*."]
 ],
  sourceNotes:[
   {number:1,text:'Ποιος, ποια, ποιο est le pronom ou adjectif interrogatif « qui ? », « quel ? », « lequel ? ». Il s’accorde avec le nom en genre, en nombre et en cas : ποιος (masculin), ποια (féminin), ποιο (neutre). Devant un nom, il sert à demander lequel ou quel type : ποια νησιά (« quelles îles ? »), ποιο εισιτήριο (« quel billet ? »).'},
   {number:2,text:'Αυτά est la forme neutre plurielle du pronom démonstratif αυτός, αυτή, αυτό (« celui-ci, celle-ci, ceci »). Placé devant l’article défini, il fonctionne comme adjectif démonstratif : αυτά τα νησιά (« ces îles »). Il s’accorde avec le nom ; il peut aussi s’employer seul comme pronom.'},
   {number:3,text:'Καλά signifie ici « bien ». C’est la forme neutre plurielle de l’adjectif καλός, καλή, καλό (« bon, beau »), employée adverbialement. Le grec moderne forme souvent des adverbes à partir du neutre pluriel de l’adjectif ; on trouve aussi γρήγορα (« vite »), issu de γρήγορος.'},
   {number:4,text:'Le grec ne possède pas de pronom impersonnel correspondant directement à « on ». Pour rendre une phrase impersonnelle, on peut employer la voix passive, par exemple δε(ν) βλέπονται (« on ne les voit pas / ils ne sont pas vus »), ou la première personne du pluriel : δεν βλέπουμε (« on ne voit pas »). Dans cette leçon, βλέπουμε signifie littéralement « nous voyons », mais peut se traduire naturellement par « on voit ».'},
   {number:5,text:'Πίσω από signifie « derrière ». Plusieurs adverbes de position ou de direction sont suivis d’une préposition qui introduit leur complément : από (« de, depuis »), με (« avec »), σε (« à, dans »). Exemples : μαζί με (« avec »), πέρα από (« au-delà de »).'},
   {number:6,text:'Πέρα exprime généralement l’idée d’« au-delà », dans l’espace comme dans le temps. Avec un repère, on trouve εκεί πέρα (« là-bas »), εδώ πέρα (« par ici ») et πιο πέρα (« plus loin », par rapport au locuteur).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Ο φίλος μας μένει σε βουνό.',solution:'Notre ami habite à la montagne.'},
   {direction:'el-fr',prompt:'Ποια βουνά είναι;',solution:'Quelles sont ces montagnes ?'},
   {direction:'el-fr',prompt:'Δεν βλέπουμε όλα τα νησιά του Σαρωνικού.',solution:'Nous ne voyons pas toutes les îles du golfe Saronique.'},
   {direction:'el-fr',prompt:'Τι έχει πέρα από αυτά τα βουνά;',solution:'Qu’y a-t-il au-delà de ces montagnes ?'},
   {direction:'el-fr',prompt:'Οι επιβάτες έχουν εισιτήρια για την Πάτρα.',solution:'Les passagers ont des billets pour Patras.'},
   {direction:'fr-el',prompt:'Το τηλέφωνο δεν είναι … .',translation:'Le téléphone n’est pas bon marché.',solution:'Το τηλέφωνο δεν είναι φθηνό.'},
   {direction:'fr-el',prompt:'Ο Νίκος … στα … με … φίλους.',translation:'Nikos voyage dans les îles avec des amis.',solution:'Ο Νίκος ταξιδεύει στα νησιά με φίλους.'},
   {direction:'fr-el',prompt:'Το ταξίδι … τρεις … .',translation:'Le voyage dure trois heures.',solution:'Το ταξίδι διαρκεί τρεις ώρες.'}
  ]
 }

,
 {
  id:'el-les-16',sourceLessonNumber:16,level:'A1',title:'Qui veut un café ?',sourceTitle:'Ποιος θέλει έναν καφέ;',subtitle:'Aller boire quelque chose au bar et trouver une place',
  sourcePages:{dialogue:[49,50],grammar:[49,50],exercises:[51,52]},
  dialogue:[
  ["","Παιδιά, πάμε να πιούμε κάτι στο μπαρ!","Pedhiá, páme na píoume káti sto bar!","Les garçons *(enfants)*, allons boire *(que nous-buvions)* quelque chose au bar !"],
  ["","Θέλω να πιω έναν καφέ, εσείς;","Thélo na pio énan kafé, esís?","Je voudrais boire *(je-veux que je boive)* un café, [et] vous ?"],
  ["","Κι εγώ. Άντε, πάμε!","Ki egó. Ánde, páme!","Moi aussi *(et moi)*. Bon, allons[-y] !"],
  ["","Ο Κώστας και οι φίλοι του φθάνουν στο μπαρ.","O Kóstas ke i fíli tou fthánoun sto bar.","Kostas et ses amis arrivent au bar."],
  ["","Πού καθόμαστε;","Pú kathómaste?","Où s’assied-on *(nous-nous-asseyons)* ?"],
  ["","Εκεί, κοντά στο παράθυρο έχει ένα τραπεζάκι ελεύθερο.","Ekí, kondá sto paráthyro échi éna trapezáki eléfthero.","Là, près de la fenêtre, il [y] a une table *(petite-table)* libre."]
 ],
  sourceNotes:[
   {number:1,text:'Παιδιά est le vocatif pluriel de παιδί (« enfant »). Il sert à interpeller familièrement un groupe. En français, on peut le rendre selon le contexte par « les amis », « les enfants » ou « les gars » ; il n’est pas toujours nécessaire de le traduire.'},
   {number:2,text:'Le grec moderne n’a pas d’infinitif. Après θέλω (« vouloir »), on emploie να suivi d’un verbe au subjonctif : θέλω να πιω (« je veux boire »). Le radical πι- est celui du verbe πίνω (« boire »).'},
   {number:3,text:'Καθόμαστε est une forme du verbe médio-passif κάθομαι, qui signifie « s’asseoir » et « être assis ». Ce verbe peut aussi signifier « habiter », comme μένω : κάθεται στο Παρίσι (« il/elle habite à Paris »).'},
   {number:4,text:'Το τραπεζάκι (« la petite table ») est le diminutif de το τραπέζι (« la table »). Le suffixe -άκι est très fréquent pour former des diminutifs ; le nom devient alors neutre. Selon le contexte, on peut traduire τραπεζάκι par « petite table » ou simplement « table ».'},
   {number:5,text:'À l’oral, le ν final de l’article masculin à l’accusatif singulier έναν est facultatif. S’il est prononcé, il se lie à la consonne du mot suivant : έναν καφέ se prononce avec la liaison entre ν et κ.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Κάθεται και περιμένει.',solution:'Il est assis et il attend.'},
   {direction:'el-fr',prompt:'Θέλεις να πιεις κάτι;',solution:'Veux-tu boire quelque chose ?'},
   {direction:'el-fr',prompt:'Ναι, πάμε να πιούμε.',solution:'Oui, allons boire.'},
   {direction:'el-fr',prompt:'Είσαι ελεύθερος σήμερα;',solution:'Es-tu libre aujourd’hui ?'},
   {direction:'el-fr',prompt:'Όχι, βρε παιδί μου.',solution:'Non, mon cher.'},
   {direction:'fr-el',prompt:'Πού …;',translation:'Où sont-ils assis ?',solution:'Πού κάθονται;'},
   {direction:'fr-el',prompt:'Δεν … ένα τραπεζάκι … .',translation:'Il n’y a pas de petite table libre.',solution:'Δεν έχει ένα τραπεζάκι ελεύθερο.'},
   {direction:'fr-el',prompt:'Τα πλοία … τώρα στο λιμάνι.',translation:'Les bateaux arrivent maintenant au port.',solution:'Τα πλοία φθάνουν τώρα στο λιμάνι.'},
   {direction:'fr-el',prompt:'Είμαι … στο … .',translation:'Je suis près de la fenêtre.',solution:'Είμαι κοντά στο παράθυρο.'},
   {direction:'fr-el',prompt:'Δεν ξέρω … … .',translation:'Je ne sais pas où tu habites.',solution:'Δεν ξέρω πού μένεις.'}
  ]
 },
 {
  id:'el-les-17',sourceLessonNumber:17,level:'A1',title:'La commande',sourceTitle:'Η παραγγελία',subtitle:'Commander un café et remercier le serveur',
  sourcePages:{dialogue:[51,52,53,54,55,56],grammar:[51,52,53,54],exercises:[55,56]},
  dialogue:[
  ["","Έρχεται ο σερβιτόρος.","Érchete o servitóros.","Le garçon *(serveur)* arrive."],
  ["","Τι θα πιείτε;","Ti tha píite?","Que voulez-vous boire *(que boirez-vous)* ?"],
  ["","Λοιπόν, έναν ελληνικό καφέ γλυκό, φραπέ και μια πορτοκαλάδα, παρακαλώ.","Lipón, énan ellinikó kafé glikó, frappé ke mia portokaládha, parakaló.","Alors : un café grec sucré, un [café] frappé et un jus d’orange *(orangeade)*, s’il vous plaît."],
  ["","Μετά από λίγη ώρα, ο σερβιτόρος φέρνει την παραγγελία και ένα ποτήρι νερό και λέει:","Metá apó líghi óra, o servitóros férni tin paraggelía ke éna potíri neró ke léi:","Peu de temps après *(suite à un-peu-de temps)*, le garçon leur apporte les boissons *(la commande)* et un verre d’eau, et dit :"],
  ["","Ορίστε!","Oríste!","Voici *(déterminez)*."],
  ["","Ο Κώστας πληρώνει και λέει:","O Kóstas pliróni ke léi:","Kostas paie et dit :"],
  ["","Ευχαριστούμε.","Efcharistoúme.","Merci *(nous-remercions)*."]
 ],
  sourceNotes:[
   {number:1,text:'Ο σερβιτόρος (« le serveur ») est masculin ; la forme féminine est η σερβιτόρα (« la serveuse »). Le mot est un emprunt à l’italien servitore. Le grec possède aussi το γκαρσόνι, emprunté au français « garçon ».'},
   {number:2,text:'Τι θα πιείτε; signifie « Que voulez-vous boire ? ». Θα marque ici une action envisagée ou souhaitée ; le verbe qui suit est au subjonctif, introduit par να lorsqu’il est exprimé.'},
   {number:3,text:'Καφές (« café ») est masculin. À l’accusatif singulier, il devient καφέ : έναν καφέ (« un café »). Le grec distingue le café grec, ελληνικός καφές, et le frappé, φραπέ.'},
   {number:4,text:'Λίγη ώρα signifie « un peu de temps ». Λίγος, λίγη, λίγο s’accorde avec le nom ; λίγο peut aussi fonctionner comme adverbe.'},
   {number:5,text:'Ορίστε est une formule très courante : « voilà », « tenez », « je vous en prie ». Elle s’emploie notamment lorsqu’on apporte quelque chose ou qu’on présente un objet.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Θέλετε να πιείτε κάτι;',solution:'Voulez-vous boire quelque chose ?'},
   {direction:'el-fr',prompt:'Τι τους φέρνει ο σερβιτόρος;',solution:'Que leur apporte le garçon ?'},
   {direction:'el-fr',prompt:'Ο σερβιτόρος τους φέρνει τον ελληνικό καφέ, ένα ποτήρι νερό και μια πορτοκαλάδα.',solution:'Le garçon leur apporte le café grec, un verre d’eau et un jus d’orange.'},
   {direction:'el-fr',prompt:'Τι λέει ο Κώστας στον σερβιτόρο;',solution:'Que dit Kostas au garçon ?'},
   {direction:'el-fr',prompt:'Σ’ ευχαριστώ.',solution:'Je te remercie.'},
   {direction:'fr-el',prompt:'… καφέ θέλετε να πιείτε;',translation:'Quel café voulez-vous boire ?',solution:'Τι καφέ θέλετε να πιείτε;'},
   {direction:'fr-el',prompt:'… … ελληνικό καφέ.',translation:'Je boirai un café grec.',solution:'Θα πιω ελληνικό καφέ.'},
   {direction:'fr-el',prompt:'Ερχόμαστε … … … ώρα.',translation:'Nous arrivons peu de temps après.',solution:'Ερχόμαστε μετά από λίγη ώρα.'}
  ]
 },
 {
  id:'el-les-18',sourceLessonNumber:18,level:'A1',title:'Les langues étrangères',sourceTitle:'Οι ξένες γλώσσες',subtitle:'Parler des langues que l’on comprend et que l’on parle',
  sourcePages:{dialogue:[57,58,59,60],grammar:[57,58,59,60],exercises:[59,60]},
  dialogue:[
  ["","Στο μπαρ κάθονται Έλληνες και μερικοί ξένοι τουρίστες.","Sto bar káthonde Éllines ke merikí xéni tourístes.","Au bar il y a *(sont assis)* [des] Grecs et quelques touristes étrangers."],
  ["","Ακούμε πολλές ξένες γλώσσες εδώ.","Akoúme pollés xénes glósses edhó.","On entend *(nous entendons)* beaucoup de langues étrangères ici."],
  ["","Δεν μου λες, πόσες γλώσσες μιλάς;","Dhen mou les, p óses glósses milás?","Dis-moi *(ne-pas me tu-dis)*, combien de langues parles-tu ?"],
  ["","Τέσσερις: ελληνικά, γαλλικά, αγγλικά και ιταλικά.","Tésseris: elliniká, galliká, angliká ke italiká.","Quatre : le grec, le français, l’anglais et l’italien."],
  ["","Αλήθεια, οι δύο ωραίες κοπέλες πλάι μας είναι Ιταλίδες, μιλάνε ιταλικά.","Alíthia, i dhío orées kop éles plái mas íne Italídhes, miláne italiká.","D’ailleurs *(vérité)*, les deux jolies jeunes filles à côté de nous sont Italiennes, elles parlent italien."],
  ["","Α! Τώρα καταλαβαίνω γιατί σ’ αρέσουν οι ξένες γλώσσες…","A! Tóra katalavéno yiatí s’ arésoun i xénes glósses…","Ah ! Maintenant je comprends pourquoi tu aimes *(te plaisent)* les langues étrangères…"]
 ],
  sourceNotes:[
   {number:1,text:'Έλληνας (« un Grec ») a pour pluriel Έλληνες. Les noms de nationalité prennent une majuscule en grec. L’adjectif ελληνικός signifie « grec » : ελληνικά désigne aussi la langue grecque.'},
   {number:2,text:'Δεν μου λες est une expression familière qui signifie littéralement « ne me dis-tu pas ? », mais s’emploie comme « dis-moi ».'},
   {number:3,text:'Μιλάω (« parler ») se conjugue au présent : μιλάω, μιλάς, μιλάει, μιλάμε, μιλάτε, μιλάνε. On rencontre aussi la forme contractée μιλώ.'},
   {number:4,text:'Les nombres s’accordent avec le genre : ένας (masculin), μία (féminin), ένα (neutre) ; τρεις pour le masculin et le féminin, τρία pour le neutre ; τέσσερις pour le masculin et le féminin, τέσσερα pour le neutre.'},
   {number:5,text:'Les noms des langues sont souvent employés au neutre pluriel : ελληνικά, γαλλικά, αγγλικά, ιταλικά. Ils peuvent être employés comme noms ou comme adverbes de langue.'},
   {number:6,text:'Σ’ αρέσουν signifie « tu aimes » lorsque le sujet est pluriel : αρέσω (« plaire ») se construit avec la personne qui éprouve le goût au datif et la chose aimée comme sujet : Μου αρέσουν οι γλώσσες (« J’aime les langues »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Ο Έλληνας τουρίστας κάθεται στο μπαρ.',solution:'Le touriste grec est assis au bar.'},
   {direction:'el-fr',prompt:'Ο ξένος τουρίστας μιλάει ελληνικά.',solution:'Le touriste étranger parle grec.'},
   {direction:'el-fr',prompt:'Ποια μιλάει τρεις γλώσσες;',solution:'Qui parle trois langues ?'},
   {direction:'el-fr',prompt:'Αυτή η κοπέλα είναι Ιταλίδα.',solution:'Cette jeune fille est italienne.'},
   {direction:'el-fr',prompt:'Καταλαβαίνω ελληνικά αλλά δεν τα μιλάω καλά.',solution:'Je comprends le grec, mais je ne le parle pas bien.'},
   {direction:'fr-el',prompt:'… αγγλικά;',translation:'Comprends-tu l’anglais ?',solution:'Καταλαβαίνεις αγγλικά;'},
   {direction:'fr-el',prompt:'… μαζί με … τουρίστες.',translation:'Je voyage avec des touristes grecs.',solution:'Ταξιδεύω μαζί με Έλληνες τουρίστες.'},
   {direction:'fr-el',prompt:'… στο μπαρ … καφέ;',translation:'On va au bar pour un café ?',solution:'Πάμε στο μπαρ για έναν καφέ;'},
   {direction:'fr-el',prompt:'… , βρε;',translation:'Qu’est-ce que tu racontes, mon vieux ?',solution:'Τι λες, βρε;'},
   {direction:'fr-el',prompt:'Γιατί … δεν …;',translation:'Pourquoi ça ne te plaît pas ?',solution:'Γιατί δεν σ’ αρέσει;'}
  ]
 }

,
 {
  id:'el-les-19',sourceLessonNumber:19,level:'A1',title:'Petites îles',sourceTitle:'Μικρά νησιά',subtitle:'Parler de petites îles et de leurs habitants',
  sourcePages:{dialogue:[61,62],grammar:[61,62,63,64],exercises:[63,64]},
  dialogue:[
  ["","Οι νέοι γυρίζουν στο κατάστρωμα.","I néi yirízoun sto katástroma.","Les jeunes retournent sur le pont :"],
  ["","Για πες μου, ποια είναι εκείνα τα μικρά νησιά;","Yia pes mou, pia íne ekína ta mikrá nisiá?","Dis-moi voir, quelles sont ces petites îles-là ?"],
  ["","Δεν ξέρω πώς τα λένε.","Dhen xéro pós ta léne.","Je ne connais pas leurs noms *(les ils-appellent)* ?"],
  ["","Είναι πολύ μικρά νησιά όπου δεν υπάρχουν σπίτια.","Íne polí mikrá nisiá ópou dhen ipárchoun spítia.","Ce sont de très petites îles où il n’y a pas d’habitation *(là-où ne-pas existent maisons)*."],
  ["","Δηλαδή δεν υπάρχει κανείς;","Dhiladhí dhen ipárchi kanís?","C’est-à-dire [qu’]il n’y a personne ?"],
  ["","Ε, όχι! Αφού δεν έχουν νερό…","E, óchi! Afoú dhen échoun neró…","Ben non ! Puisqu’il n’y a pas *(elles n’ont pas)* d’eau…"]
 ],
  sourceNotes:[
   {number:1,text:'Ο νέος (« le jeune homme ») est masculin ; η νέα est féminin. Le pluriel οι νέοι peut désigner les jeunes gens.'},
   {number:2,text:'Για πες μου est une tournure familière qui sert à encourager quelqu’un à répondre : « allez, dis-moi ». Για peut fonctionner comme particule exhortative.'},
   {number:3,text:'Εκείνος, εκείνη, εκείνο signifie « celui-là, celle-là, cela ». Il s’accorde avec le nom et marque souvent une certaine distance : εκείνα τα μικρά νησιά (« ces petites îles-là »).'},
   {number:4,text:'Υπάρχω signifie « exister ». Il s’emploie souvent dans la tournure impersonnelle υπάρχει (« il y a », singulier) et υπάρχουν (« il y a », pluriel).'},
   {number:5,text:'Κανείς signifie « quelqu’un » dans une phrase affirmative et « personne » dans une phrase négative : δεν υπάρχει κανείς (« il n’y a personne »).'},
   {number:6,text:'Αφού peut signifier « puisque, étant donné que » et introduit une explication ou une cause : Αφού δεν έχουν νερό… (« Puisqu’elles n’ont pas d’eau… »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Γιατί μου φέρνεις τον καφέ σε μικρό ποτήρι;',solution:'Pourquoi m’apportes-tu le café dans un petit verre ?'},
   {direction:'el-fr',prompt:'Κάθομαι σ’ ένα ελεύθερο τραπέζι.',solution:'Je m’assieds à une table libre.'},
   {direction:'el-fr',prompt:'Ο φίλος μας γυρίζει στο νησί του.',solution:'Notre ami retourne dans son île.'},
   {direction:'el-fr',prompt:'Ποια γλώσσα μιλάνε αυτοί οι τουρίστες;',solution:'Quelle langue parlent ces touristes ?'},
   {direction:'el-fr',prompt:'Ξέρεις εκείνο το νησί;',solution:'Connais-tu cette île-là ?'},
   {direction:'fr-el',prompt:'Σε ποιο … μένει ο φίλος σου;',translation:'Dans quelle île habite ton ami ?',solution:'Σε ποιο νησί μένει ο φίλος σου;'},
   {direction:'fr-el',prompt:'Μένει … … .',translation:'Il habite à Égine.',solution:'Μένει στην Αίγινα.'},
   {direction:'fr-el',prompt:'… τα παιδιά!',translation:'Voilà les enfants !',solution:'Να τα παιδιά!'},
  ]
 },
 {
  id:'el-les-20',sourceLessonNumber:20,level:'A1',title:'Le voyage vers Kalonissos',sourceTitle:'Το ταξίδι στην Καλόνησο',subtitle:'Faire escale et réserver une cabine sur le bateau',
  sourcePages:{dialogue:[63,64,65,66],grammar:[63,64,65,66],exercises:[65,66,67,68]},
  dialogue:[
  ["","Από τον Πειραιά τα πλοία δεν πηγαίνουν κατευθείαν στην Καλόνησο.","Apó ton Pireá ta plía dhen piyénoun katefthían stin Kalóniso.","Du Pirée, les bateaux ne vont pas directement à Kalonissos."],
  ["","Κάνουν στάσεις σε άλλα νησιά όπως στη Χίο.","Kánoun stáseis se áll a nisiá ópos sti Chío.","Ils font escale *(arrêt)* dans d’autres îles comme Chios."],
  ["","Μετά από δέκα ή δώδεκα ώρες φθάνουν στο λιμάνι της Καλόνησου.","Metá apó dhéka í dódheka óres fthánoun sto limáni tis Kalónisou.","Après *(suite à)* dix ou douze heures ils arrivent au port de Kalonissos."],
  ["","Κάποιοι επιβάτες κλείνουν μια καμπίνα.","Kápioi epivátes klínoun mia kabína.","Certains passagers réservent une cabine."],
  ["","Οι καμπίνες όμως είναι πιο ακριβές από τις θέσεις στο κατάστρωμα.","I kabínes ómos íne pio akrivés apó tis thésis sto katástroma.","Les cabines sont cependant plus chères que les places sur le pont."]
 ],
  sourceNotes:[
   {number:1,text:'Από signifie « de, depuis » et indique l’origine ou le point de départ. Από τον Πειραιά (« depuis le Pirée ») est suivi de l’accusatif.'},
   {number:2,text:'Πηγαίνω signifie « aller ». Κατευθείαν signifie « directement ». Στάση signifie « arrêt, escale » ; son pluriel est στάσεις.'},
   {number:3,text:'Κάποιος, κάποια, κάποιο signifie « quelqu’un, un certain, quelques ». Il s’accorde en genre et en nombre avec le nom : κάποιοι επιβάτες (« certains passagers »).'},
   {number:4,text:'Κλείνω signifie « fermer », mais aussi « réserver » une place ou une cabine : κλείνω μια καμπίνα (« je réserve une cabine »).'},
   {number:5,text:'Le comparatif de supériorité se forme avec πιο suivi de l’adjectif et από (« que ») : πιο ακριβές από (« plus cher que »). L’adjectif s’accorde avec le nom : οι καμπίνες είναι πιο ακριβές.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Ποια θέση θέλεις; Σε καμπίνα ή στο κατάστρωμα;',solution:'Quelle place veux-tu ? Dans une cabine ou sur le pont ?'},
   {direction:'el-fr',prompt:'Μια θέση σε καμπίνα είναι πολύ ακριβή.',solution:'Une place dans une cabine est très chère.'},
   {direction:'el-fr',prompt:'Τι να κάνω;',solution:'Que faire ?'},
   {direction:'el-fr',prompt:'Αυτό το πλοίο κάνει στάση στη(ν) Χίο και σε άλλα νησιά.',solution:'Ce bateau fait escale à Chios et dans d’autres îles.'},
   {direction:'el-fr',prompt:'Σε λίγο φθάνουμε στο λιμάνι της Χίου.',solution:'Dans peu de temps, nous arrivons au port de Chios.'},
   {direction:'fr-el',prompt:'… ή …;',translation:'Vous partez ou vous arrivez ?',solution:'Φεύγετε ή φθάνετε;'},
   {direction:'fr-el',prompt:'Είναι η ώρα … … .',translation:'C’est l’heure de vérité.',solution:'Είναι η ώρα της αλήθειας.'},
   {direction:'fr-el',prompt:'Θα πάμε στο …!',translation:'Nous irons sur le pont !',solution:'Θα πάμε στο κατάστρωμα!'},
   {direction:'fr-el',prompt:'Είμαστε …, αλλά δεν έχουμε … .',translation:'Nous sommes des passagers, mais nous n’avons pas de places.',solution:'Είμαστε επιβάτες, αλλά δεν έχουμε θέσεις.'},
   {direction:'fr-el',prompt:'Θα κάνουμε μια … στην Πάτρα.',translation:'Nous ferons une escale à Patras.',solution:'Θα κάνουμε μια στάση στην Πάτρα.'}
  ]
 }

,
 {
  id:'el-les-21-revision',sourceLessonNumber:21,level:'A1',title:'Révision',sourceTitle:'Επανάληψη',subtitle:'Déclinaisons, adjectifs, pronoms et aspects verbaux',
  sourcePages:{grammar:[67,68,69,70,71,72]},dialogue:[],
  sourceNotes:[
   {number:1,text:'Les noms masculins en -ος suivent souvent le modèle φίλος (« ami ») : nominatif ο φίλος, accusatif τον φίλο, génitif του φίλου ; au pluriel, οι φίλοι, τους φίλους, των φίλων. L’article aide à reconnaître le cas.'},
   {number:2,text:'Les noms neutres en -ο suivent le modèle πλοίο (« bateau ») : nominatif et accusatif το πλοίο, génitif του πλοίου ; au pluriel, τα πλοία, των πλοίων. Au nominatif et à l’accusatif, la forme est identique.'},
   {number:3,text:'Les noms féminins en -η ou -α suivent notamment les modèles φίλη (« amie ») et μέρα (« jour ») : η φίλη, τη φίλη, της φίλης ; η μέρα, τη μέρα, της μέρας. Au pluriel : οι φίλες / οι μέρες, τις φίλες / τις μέρες, των φίλων / των ημερών.'},
   {number:4,text:'Certains neutres présentent une alternance du radical au génitif ou au pluriel : το νερό (« eau »), τα νερά ; ο αριθμός (« nombre »), τους αριθμούς. Il faut mémoriser le radical et l’accent avec les formes fléchies.'},
   {number:5,text:'Les adjectifs s’accordent avec le nom en genre, en nombre et en cas. Le modèle ξένος, ξένη, ξένο (« étranger ») donne ξένοι φίλοι (masculin), ξένες φίλες (féminin) et ξένα νησιά (neutre).'},
   {number:6,text:'Les interrogatifs ποιος, ποια, ποιο (« qui ? quel ? ») et πόσος, πόση, πόσο (« combien de ? ») s’accordent avec le nom. Exemples : ποια μέρα (« quel jour ? »), πόσες μέρες (« combien de jours ? »).'},
   {number:7,text:'Les indéfinis κάποιος, κάποια, κάποιο (« quelqu’un, un certain ») et κανείς, καμία, κανένα (« quelqu’un/personne, aucun ») se déclinent. Dans une phrase négative, κανείς prend le sens de « personne » : δεν βλέπω κανέναν (« je ne vois personne »).'},
   {number:8,text:'Le grec moderne distingue deux thèmes verbaux : le thème du présent, qui exprime notamment une action continue ou répétée, et le thème de l’aoriste, qui présente l’action comme globale ou ponctuelle. Cette opposition est une opposition d’aspect, pas simplement de temps.'},
   {number:9,text:'L’opposition des thèmes apparaît au futur, au subjonctif et à l’impératif : θα λέω / θα πω (« je dirai » selon l’aspect), να λέω / να πω, λέγε / πες. Au présent de l’indicatif, on emploie le thème du présent : λέω, jamais le thème aoriste πω.'},
   {number:10,text:'De nombreux verbes ont des thèmes de présent et d’aoriste différents : ακούω / ακούσω (« écouter »), βλέπω / δω (« voir »), βρίσκω / βρω (« trouver »), γυρίζω / γυρίσω (« retourner »), έρχομαι / έρθω (« venir »), πίνω / πιω (« boire »), φεύγω / φύγω (« partir »).'},
   {number:11,text:'Certains verbes auxiliaires conservent un seul thème dans les formes présentées : έχω (« avoir »), είμαι (« être ») et θέλω (« vouloir »). Le manuel invite à ne pas apprendre toute la liste par cœur, mais à reconnaître l’alternance aspectuelle.'},
   {number:12,text:'Le verbe πηγαίνω (« aller ») est particulier : son thème aoriste πάω s’emploie aussi au présent pour un déplacement ponctuel dans une seule direction. Πηγαίνω peut décrire un trajet habituel ou répété ; πάω, un déplacement concret : πάω στη θάλασσα (« je vais à la mer »).'}
  ],
  exercises:[]
 },
 {
  id:'el-les-21-revision-dialogue',sourceLessonNumber:21,level:'A1',title:'Dialogue de révision',sourceTitle:'Διάλογος επανάληψης',subtitle:'Prendre le bus pour le Pirée et parler des langues',
  sourcePages:{dialogue:[71,72]},dialogue:[
  ["","Ποιο λεωφορείο πάει προς Πειραιά;","Pio leoforío pái pros Pireá?","Quel bus va au Pirée ?"],
  ["","Εκείνο το λεωφορείο. Αλλά γρήγορα, φεύγει!","Ekíno to leoforío. Allá grígora, févgi!","Ce bus-là. Mais [faites] vite il part bientôt *(dans peu)*."],
  ["","Ευχαριστούμε.","Efcharistoúme.","Merci ! *(nous remercions)*."],
  ["","Γεια σας, δύο εισιτήρια για τον Πειραιά, παρακαλώ.","Yia sas, dhío isitíria ya ton Pireá, parakaló.","Bonjour ! Deux billets pour le Pirée, s’il vous plaît."],
  ["","Ορίστε.","Oríste.","Je vous en prie."],
  ["","Έχει θέσεις κοντά στο παράθυρο.","Échi thésis kondá sto paráthyro.","Viens ! Il y a des places près de la fenêtre."],
  ["","Κανείς δεν κάθεται στις πίσω θέσεις, πάντα…","Kanís dhen káth ete stis píso thésis, pánda…","Personne ne s’assied sur les sièges arrière *(sur les arrière sièges)*, allons[-y] !"],
  ["","Τι γλώσσα μιλάνε αυτοί οι επιβάτες;","Ti glóssa miláne aftí i epivátes?","Quelle langue parlent ces passagers ?"],
  ["","Ιταλικά.","Italiká.","Italien."],
  ["","Μιλάς και ιταλικά;","Milás ke italiká?","Tu parles aussi italien ?"],
  ["","Αφού η κοπέλα μου είναι Ιταλίδα…","Afoú i kopéla mou íne Italídha…","Puisque ma petite amie est Italienne…"]
 ],
  sourceNotes:[],exercises:[]
 },
 {
  id:'el-les-22',sourceLessonNumber:22,level:'A1',title:'Les îles de la mer Égée',sourceTitle:'Τα νησιά του Αιγαίου',subtitle:'Décrire un itinéraire maritime entre les îles',
  sourcePages:{dialogue:[73,74,75,76],grammar:[73,74,75,76],exercises:[75,76]},
  dialogue:[
  ["","Η Καλόνησος βρίσκεται κοντά στην τουρκική ακτή.","I Kalónisos vrískete kondá stin tourkikí aktí.","Kalonissos se trouve près de la côte turque."],
  ["","Το φέρι μποτ περνά πρώτα μπροστά από το Σούνιο.","To féribót pern á próta brostá apó to Soúnio.","Le ferry passe d’abord devant le [cap] Sounion."],
  ["","Έπειτα περνά ανάμεσα από την Εύβοια και την Άνδρο","Épeta pern á anámesa apó tin Évia ke tin Ándro","Ensuite, il passe entre l’Eubée et Andros"],
  ["","και συνεχίζει προς τη Χίο.","ke sinechízi pros ti Chío.","et poursuit *(continue)* vers Chios."],
  ["","Μετά από τη στάση στη Χίο, το φέρι πηγαίνει στην Καλόνησο.","Metá apó ti stá si sti Chío, to féri piyéni stin Kalóniso.","Après *(suite à)* l’escale à Chios, le ferry va à Kalonissos."],
  ["","Η πρωτεύουσα της Καλόνησου ονομάζεται Λιμένας.","I protévousa tis Kalónisou onom ázete Liménas.","La capitale de Kalonissos s’appelle Liménas."]
 ],
  sourceNotes:[
   {number:1,text:'Βρίσκεται (« se trouve, est situé ») est une forme de βρίσκομαι, verbe à la voix médio-passive.'},
   {number:2,text:'Το φέρι μποτ est un emprunt à l’anglais ferry-boat. Il désigne un bateau qui transporte des passagers et des véhicules.'},
   {number:3,text:'Πρώτα signifie « d’abord » ; έπειτα (« ensuite ») et μετά (« après ») organisent la chronologie d’un itinéraire.'},
   {number:4,text:'Μπροστά από signifie « devant » ; ανάμεσα από (« entre ») ; προς (« vers »). Ces expressions indiquent la position ou la direction.'},
   {number:5,text:'Συνεχίζω signifie « continuer ». Au présent, la troisième personne du singulier est συνεχίζει.'},
   {number:6,text:'Ονομάζεται signifie « s’appelle » ; il s’agit d’une forme médio-passive de ονομάζω (« nommer »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Ο Λιμένας είναι η πρωτεύουσα της Καλόνησου.',solution:'Liménas est la capitale de Kalonissos.'},
   {direction:'el-fr',prompt:'Πώς ονομάζεται αυτό το νησί;',solution:'Comment s’appelle cette île ?'},
   {direction:'el-fr',prompt:'Ταξιδεύουν με το πλοίο από την Άνδρο στη Χίο.',solution:'Ils voyagent en bateau d’Andros à Chios.'},
   {direction:'el-fr',prompt:'Από το κατάστρωμα βλέπουμε την τουρκική ακτή.',solution:'Du pont, nous voyons la côte turque.'},
   {direction:'el-fr',prompt:'Το πλοίο μας περνά μπροστά από τις τουρκικές ακτές.',solution:'Notre bateau passe devant les côtes turques.'},
   {direction:'fr-el',prompt:'Το πλοίο … … προς τη Χίο.',translation:'Le bateau va continuer vers Chios.',solution:'Το πλοίο θα συνεχίσει προς τη Χίο.'},
   {direction:'fr-el',prompt:'… να κλείσεις … θέσεις;',translation:'Tu veux réserver des places ?',solution:'Θέλεις να κλείσεις τις θέσεις;'},
   {direction:'fr-el',prompt:'Όχι, δεν … να … … τώρα.',translation:'Non, je ne veux pas réserver de places maintenant.',solution:'Όχι, δεν θέλω να κλείσω θέσεις τώρα.'},
   {direction:'fr-el',prompt:'Δεν … … κανείς.',translation:'Personne ne viendra.',solution:'Δεν θα έρθει κανείς.'},
   {direction:'fr-el',prompt:'… … περιμένει στο μπαρ.',translation:'Quelqu’un attend au bar.',solution:'Κάποιος σε περιμένει στο μπαρ.'}
  ]
 }

,
 {
  id:'el-les-23',sourceLessonNumber:23,level:'A1',title:'Le bateau et l’autocar',sourceTitle:'Το πλοίο και το λεωφορείο',subtitle:'Voyager jusqu’au village en bateau puis en bus',
  sourcePages:{dialogue:[77,78],grammar:[77,78],exercises:[77,78,79]},
  dialogue:[
  ["","Ο Νίκος πηγαίνει στο χωριό κάθε εποχή,","O Níkos piyéni sto chorió káthe epოხí,","Nikos va au village à chaque saison,"],
  ["","δηλαδή κάθε τρεις μήνες.","diladhí káthe tris mínes.","c’est-à-dire tous les *(chaque)* trois mois."],
  ["","Παίρνει το πλοίο από τον Πειραιά,","Pérni to plío apó ton Pireá,","Il prend le bateau du Pirée."],
  ["","συνήθως ταξιδεύει με ένα εισιτήριο οικονομικής θέσης.","Siníthos taxidhévi me éna isitírio ikonomikís thésis.","Habituellement, il voyage avec un billet économique *(une place économique)*."],
  ["","Δεν έχει αυτοκίνητο και όταν φθάνει στο λιμάνι της Καλόνησου, παίρνει το λεωφορείο","Dhen échi aftokínito ke ótan ftháni sto limáni tis Kalónisou, pérni to leoforío","Il n’a pas de voiture et lorsqu’il arrive au port de Kalonissos, il prend l’autocar"],
  ["","και φτάνει στο χωριό, μετά από μισή ώρα περίπου.","ke ftáni sto chorió, metá apó misí óra perípou.","et arrive au village environ une heure plus tard *(après une heure environ)*."]
 ],
  sourceNotes:[
   {number:1,text:'Τρεις (« trois ») s’emploie avec les noms masculins et féminins ; τρία avec les noms neutres : τρεις μήνες (« trois mois »), τρία παιδιά (« trois enfants »).'},
   {number:2,text:'Παίρνω signifie « prendre », mais peut aussi vouloir dire « prendre un moyen de transport » : παίρνω το πλοίο (« je prends le bateau »), παίρνω το λεωφορείο (« je prends le bus »).'},
   {number:3,text:'Συνήθως signifie « habituellement, généralement ». C’est un adverbe qui exprime la fréquence.'},
   {number:4,text:'Φθάνω signifie « arriver ». Au présent : φθάνω, φθάνεις, φθάνει, φθάνουμε, φθάνετε, φθάνουν. On rencontre aussi la variante φτάνω.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Θα πηγαίνεις στο χωριό κάθε μήνα;',solution:'Tu iras au village chaque mois ?'},
   {direction:'el-fr',prompt:'Όχι, θα πηγαίνω κάθε δύο μήνες.',solution:'Non, j’irai tous les deux mois.'},
   {direction:'el-fr',prompt:'Τον παίρνεις τηλέφωνο τώρα;',solution:'Tu lui téléphones maintenant ?'},
   {direction:'el-fr',prompt:'Μ’ αρέσουν πολύ Οι Τέσσερις Εποχές του Βιβάλντι.',solution:'J’aime beaucoup Les Quatre Saisons de Vivaldi.'},
   {direction:'el-fr',prompt:'Δεν παίρνω το ταξί εδώ, είναι πολύ ακριβό.',solution:'Je ne prends pas le taxi ici, c’est très cher.'},
   {direction:'fr-el',prompt:'Τα πλοία … στα … κάθε … .',translation:'Les bateaux vont dans les îles chaque jour.',solution:'Τα πλοία πηγαίνουν στα νησιά κάθε μέρα.'},
   {direction:'fr-el',prompt:'… το λεωφορείο … … είναι πολύ … .',translation:'Je prends l’autocar parce qu’il est très bon marché.',solution:'Παίρνω το λεωφορείο γιατί είναι πολύ φθηνό.'},
   {direction:'fr-el',prompt:'… κάνει …;',translation:'Combien cela coûte-t-il à peu près ?',solution:'Πόσο κάνει περίπου;'},
   {direction:'fr-el',prompt:'… … πω κάτι.',translation:'Je vais te dire quelque chose.',solution:'Θα σου πω κάτι.'},
   {direction:'fr-el',prompt:'Τι ώρα … στο λιμάνι;',translation:'À quelle heure arrivons-nous au port ?',solution:'Τι ώρα φθάνουμε στο λιμάνι;'}
  ]
 },
 {
  id:'el-les-24',sourceLessonNumber:24,level:'A1',title:'Le soir',sourceTitle:'Το βράδυ',subtitle:'Décrire la nuit et les lumières sur la mer',
  sourcePages:{dialogue:[79,80,81,82],grammar:[79,80,81,82],exercises:[81,82,83,84]},
  dialogue:[
  ["","Το βράδυ κάνει δροσιά.","To vrádhi káni dhrosiá.","Le soir apporte *(il-fait)* [la] fraîcheur."],
  ["","Τα άστρα λάμπουν στον ουρανό.","Ta ástra láboun ston ouranó.","Les étoiles brillent dans le ciel."],
  ["","Νυχτώνει κι οι παραλίες δεν φαίνονται πια από μακριά.","Nichtóni ki i paralíes dhen fénonde pia apó makriá.","Il fait nuit *(fait-nuit)* et les côtes ne se voient *(ne paraissent)* plus de loin."],
  ["","Μόνο στο σκοτάδι αστράφτουν τα φώτα των κοντινών πόλεων και χωριών","Móno sto skotádi astráftoun ta fóta ton kondhinón póleon ke chorión","Seules *(seulement)* dans l’obscurité scintillent les lumières des villes et villages proches"],
  ["","και τα φώτα των άλλων πλοίων.","ke ta fóta ton állon plíon.","et les lumières des autres bateaux."],
  ["","Οι νέοι κοιτάζουν προς τα κάτω τη μαύρη θάλασσα και τις άσπρες κορυφές των κυμάτων.","I néi kitázoun pros ta káto ti mávri thálassa ke tis ás pres korifés ton kimáton.","Les jeunes regardent en bas *(vers le)* la mer noire et le sommet blanc *(les blancs sommets)* des vagues."],
  ["","Αύριο θα είναι στην Καλόνησο.","Ávrio tha íne stin Kalóniso.","Demain ils seront à Kalonissos."]
 ],
  sourceNotes:[
   {number:1,text:'Το βράδυ signifie « le soir ». Βράδυ est un nom neutre ; la forme nominative et la forme accusative sont identiques. Dans το βράδυ (« le soir »), il s’agit de l’accusatif de temps, qui indique le moment où se déroule l’action.'},
   {number:2,text:'Νυχτώνει signifie « la nuit tombe » ou « il fait nuit ». Le verbe νυχτώνω peut aussi s’employer à la voix médio-passive νυχτώνομαι, avec le sens d’« être surpris par la nuit ». Son radical aoriste est νυχτώσω.'},
   {number:3,text:'Les noms neutres en -ος, comme το φως (« la lumière »), ont un génitif singulier en -ος : του φωτός. Leur radical peut prendre une syllabe supplémentaire ; au pluriel, on dit τα φώτα. Le même type de variation apparaît dans το μάθημα, του μαθήματος, τα μαθήματα.'},
   {number:4,text:'Η πόλη (« la ville ») a un pluriel particulier : οι πόλεις. Au génitif pluriel, le radical change : των πόλεων (« des villes »).'},
   {number:5,text:'Κοιτάζω signifie « regarder ». Son radical au présent est κοιταζ- ; son radical aoriste est κοιτάξ- : θα κοιτάξω (« je regarderai »).'},
   {number:6,text:'Le grec possède notamment deux adjectifs pour « blanc » : άσπρος, -η, -ο et λευκός, -ή, -ό. Άσπρος est très courant dans la langue quotidienne ; λευκός est également employé, notamment dans des expressions lexicalisées.'},
   {number:7,text:'Το κύμα (« la vague ») est un nom neutre en -μα. Son génitif singulier est του κύματος et son pluriel τα κύματα.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Ποια είναι η πιο κοντινή πόλη;',solution:'Quelle est la ville la plus proche ?'},
   {direction:'el-fr',prompt:'Πώς περνάς τις ώρες σου;',solution:'Comment passes-tu tes soirées ?'},
   {direction:'el-fr',prompt:'Έλα το βράδυ να πάμε να πιούμε κάτι!',solution:'Viens ce soir, nous irons boire quelque chose !'},
   {direction:'el-fr',prompt:'Τώρα τα χωριά δεν φαίνονται πια.',solution:'Maintenant, les villages ne se voient plus.'},
   {direction:'el-fr',prompt:'Θα πάω στην πόλη σήμερα.',solution:'J’irai en ville aujourd’hui.'},
   {direction:'fr-el',prompt:'Τα … των σπιτιών … στη … .',translation:'Les lumières des maisons brillent dans la nuit.',solution:'Τα φώτα των σπιτιών λάμπουν στη νύχτα.'},
   {direction:'fr-el',prompt:'… είναι το πιο … νησί;',translation:'Quelle est l’île la plus proche ?',solution:'Ποιο είναι το πιο κοντινό νησί;'},
   {direction:'fr-el',prompt:'Τι … … είναι αυτό!',translation:'Quel beau village que celui-ci !',solution:'Τι ωραίο χωριό είναι αυτό!'},
   {direction:'fr-el',prompt:'… η θέση είναι … ή …;',translation:'Cette place est-elle chère ou bon marché ?',solution:'Αυτή η θέση είναι ακριβή ή φθηνή;'},
   {direction:'fr-el',prompt:'Οι … … γρήγορα.',translation:'Les heures passent vite.',solution:'Οι ώρες περνούν γρήγορα.'}
  ]
 }

,
 {
  id:'el-les-25',sourceLessonNumber:25,level:'A1',title:'Le dîner sur le bateau',sourceTitle:'Το δείπνο στο πλοίο',subtitle:'Décrire le restaurant et le service à bord',
  sourcePages:{dialogue:[83,84],grammar:[83,84,85,86],exercises:[85,86]},dialogue:[
  ["","Το πλοίο διαθέτει εστιατόριο και σερβίς.","To plío dhiathéti estiatório ke servís.","Le bateau dispose [d’un] restaurant et [d’un] self-service."],
  ["","Σερβίρει πιάτα ελληνικής, αλλά και διεθνούς κουζίνας.","Servíri piáta ellinikís, allá ke dhiethnoús kouzínas.","On y sert *(il-sert)* [des] plats [de la cuisine] grecque, mais aussi internationale *(mais et de-la internationale cuisine)*."],
  ["","Στην τραπεζαρία υπάρχουν πολλά τραπέζια","Stin trapezaría ipárchoun pollá trapézia","Dans la salle *(à manger)* se trouvent *(existent)* beaucoup de tables"],
  ["","που έχουν τέσσερις ή οκτώ καρέκλες.","pou échoun tésseris í októ karékles.","qui ont quatre ou huit chaises."],
  ["","Σε κάθε τραπέζι βρίσκουμε μια καράφα νερό, αλάτι, πιπέρι, λάδι και ξίδι.","Se káthe trapézi vrískoume mia kárafa neró, aláti, pipéri, ládhi ke xídhi.","À chaque table on trouve *(nous-trouvons)* une carafe *(avec)* [d’]eau, [du] sel, [du] poivre, de l’huile et du vinaigre."]
 ],
  sourceNotes:[
   {number:1,text:'Διαθέτω signifie « disposer de, avoir à sa disposition ». Il se construit avec un complément d’objet direct : Το πλοίο διαθέτει εστιατόριο (« Le bateau dispose d’un restaurant »).'},
   {number:2,text:'Σερβίς est un emprunt au français « service » et désigne ici le self-service.'},
   {number:3,text:'Η τραπεζαρία signifie « la salle à manger ». Le nom est dérivé de το τραπέζι (« la table »).'},
   {number:4,text:'Που est un pronom relatif invariable (« qui, que »). Il ne faut pas le confondre avec πού, adverbe interrogatif (« où ? »), qui porte un accent.'},
   {number:5,text:'Καρέκλα signifie « chaise » ; καράφα « carafe » ; αλάτι « sel » ; πιπέρι « poivre » ; λάδι « huile » ; ξίδι « vinaigre ». Ces mots sont utiles pour décrire ce que l’on trouve sur une table.'},
   {number:6,text:'Οκτώ et οχτώ signifient tous deux « huit ». La forme οχτώ illustre une simplification fréquente de groupes de consonnes dans la prononciation grecque.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Αυτό το φέρι μποτ διαθέτει καλές καμπίνες.',solution:'Ce ferry dispose de belles cabines.'},
   {direction:'el-fr',prompt:'Σ’ αρέσει η ελληνική κουζίνα;',solution:'Aimes-tu la cuisine grecque ?'},
   {direction:'el-fr',prompt:'Ναι, αλλά η ιταλική μου αρέσει πιο πολύ.',solution:'Oui, mais j’aime davantage la cuisine italienne.'},
   {direction:'el-fr',prompt:'Ξέρετε πού βρίσκεται η τραπεζαρία;',solution:'Savez-vous où se trouve la salle à manger ?'},
   {direction:'el-fr',prompt:'Ποια εποχή θέλεις να πας στο χωριό;',solution:'À quelle saison veux-tu aller au village ?'},
   {direction:'fr-el',prompt:'… βράδυ … … στο … .',translation:'Ce soir, nous irons au restaurant.',solution:'Το βράδυ θα πάμε στο εστιατόριο.'},
   {direction:'fr-el',prompt:'… εστιατόριο … … σε λίγο.',translation:'Le restaurant va fermer bientôt.',solution:'Το εστιατόριο θα κλείσει σε λίγο.'},
   {direction:'fr-el',prompt:'… … πληρώσει … …;',translation:'Qui paiera le dîner ?',solution:'Ποιος θα πληρώσει το δείπνο;'},
   {direction:'fr-el',prompt:'… … φάμε …;',translation:'Que mangerons-nous aujourd’hui ?',solution:'Τι θα φάμε σήμερα;'},
   {direction:'fr-el',prompt:'Το βουνό … από … .',translation:'La montagne se voit de loin.',solution:'Το βουνό φαίνεται από μακριά.'}
  ]
 },
 {
  id:'el-les-26',sourceLessonNumber:26,level:'A1',title:'Quand ferme-t-il ?',sourceTitle:'Πότε κλείνει;',subtitle:'Entrer au self-service et prendre un plateau',
  sourcePages:{dialogue:[87,88],grammar:[87,88],exercises:[89,90]},dialogue:[
  ["","Το σελφ σέρβις είναι ανοιχτό ή κλειστό;","To self-sérvis íne anichtó í klistó?","Le self-service est ouvert ou fermé ?"],
  ["","Είναι αργά και κλείνει σε λίγο.","Íne argá ke klíni se lígo.","Il est tard et il ferme bientôt *(dans peu)*."],
  ["","Οι νέοι μπαίνουν στην τραπεζαρία σελφ σέρβις.","I néi bé nun stin trapezaría self-sérvis.","Les jeunes entrent dans la salle [du] libre-service."],
  ["","Παίρνουν στα γρήγορα ένα δίσκο","Pérnoun sta grígora éna dhísko","Ils prennent hâtivement *(vite)* un *(en-plastique)* plateau"],
  ["","και βάζουν επάνω ένα μαχαίρι, ένα πιρούνι και ένα κουτάλι.","ke vázoun epáno éna machéri, éna piroúni ke éna koutáli.","et [y] posent *(dessus)* un couteau, une fourchette et une cuillère."],
  ["","Τα πιάτα με σαλάτες και τυριά είναι έτοιμα.","Ta piáta me salátes ke tiriá íne étima.","Les assiettes avec les salades et le fromage sont déjà prêtes."],
  ["","Τα ποτήρια και οι χαρτοπετσέτες βρίσκονται κοντά στο ταμείο.","Ta potíria ke i chartopetsétes vrískonde kondá sto tamío.","Les verres et les serviettes en papier se trouvent près de la caisse."]
 ],
  sourceNotes:[
   {number:1,text:'Ανοιχτός, ανοιχτή, ανοιχτό signifie « ouvert » ; κλειστός, κλειστή, κλειστό « fermé ». Ces adjectifs s’accordent avec le nom.'},
   {number:2,text:'Αργά est un adverbe qui signifie « tard, lentement » selon le contexte. Αργός est l’adjectif (« lent »). Σε λίγο signifie « bientôt, dans peu de temps ».'},
   {number:3,text:'Μπαίνω (« entrer ») et βάζω (« mettre, poser ») sont irréguliers à l’aoriste : μπαίνω → μπήκα ; βάζω → έβαλα.'},
   {number:4,text:'Το πιάτο signifie « l’assiette » et peut aussi désigner le plat que l’on sert. Le pluriel est τα πιάτα.'},
   {number:5,text:'Η χαρτοπετσέτα signifie « la serviette en papier » ; το ταμείο signifie « la caisse ».'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Οι τουρίστες μπαίνουν στο εστιατόριο.',solution:'Les touristes entrent dans le restaurant.'},
   {direction:'el-fr',prompt:'Όπως φαίνεται, το εστιατόριο είναι κλειστό.',solution:'Comme on le voit, le restaurant est fermé.'},
   {direction:'el-fr',prompt:'Αφού δεν είστε έτοιμοι, φεύγω τώρα!',solution:'Puisque vous n’êtes pas prêts, je pars maintenant !'},
   {direction:'el-fr',prompt:'Αργά ή γρήγορα θα γυρίσει.',solution:'Tôt ou tard, il reviendra.'},
   {direction:'el-fr',prompt:'Το τραπέζι είναι ήδη έτοιμο. Πότε θα φάμε;',solution:'La table est déjà prête. Quand mangerons-nous ?'},
   {direction:'fr-el',prompt:'Το … είναι … .',translation:'La caisse est fermée.',solution:'Το ταμείο είναι κλειστό.'},
   {direction:'fr-el',prompt:'Η … δεν είναι … .',translation:'La salle à manger n’est pas ouverte.',solution:'Η τραπεζαρία δεν είναι ανοιχτή.'},
   {direction:'fr-el',prompt:'… είναι … .',translation:'La salade est prête.',solution:'Η σαλάτα είναι έτοιμη.'}
  ]
 }

,
 {
  id:'el-les-27',sourceLessonNumber:27,level:'A1',title:'Bon appétit !',sourceTitle:'Καλή όρεξη!',subtitle:'Choisir un plat au restaurant',
  sourcePages:{dialogue:[89,90],grammar:[89,90,91,92],exercises:[91,92]},
  dialogue:[
  ["","Έχει χωριάτικη σαλάτα;","Échi choriátiki saláta?","Il y a de la salade grecque *(paysanne)* ?"],
  ["","Ναι, κοίτα! Υπάρχει και μουσακάς.","Ne, kíta! Ip árchi ke mousakás.","Oui, regarde. Il y a aussi [de la] moussaka si tu veux."],
  ["","Θέλω να πάρω κρέας με πατάτες τηγανητές.","Thélo na páro kréas me patátes tighanités.","Je veux prendre [de la] viande avec des *(patates)* frites."],
  ["","Εγώ, αυτή τη φορά, θέλω μόνο ντοματόσουπα.","Egó, aftí ti forá, thélo móno domatósoupa.","Moi, cette fois-ci, je veux uniquement de la soupe à la tomate *(tomate-soupe)*."],
  ["","Μπα! Καλοκαιριάτικα θέλεις να φας σούπα;","Ba! Kalokairiátika thé lis na fas soúpa?","Allons donc ? En été tu veux prendre *(manger)* une soupe ?"],
  ["","Εσύ δεν ξέρεις τίποτα, είναι καλοκαιρινή σούπα που σερβίρεται κρύα.","Esí dhen xéris típota, íne kalokeriní soúpa pou servírete kría.","Toi, tu ne connais *(sais)* rien, c’est une soupe d’été que l’on sert glacée *(froide)*."]
 ],
  sourceNotes:[
   {number:1,text:'Χωριάτικος, χωριάτικη, χωριάτικο signifie « rustique, campagnard ». Χωριάτικη σαλάτα est la salade grecque traditionnelle.'},
   {number:2,text:'Κοίτα! est l’impératif de κοιτάζω (« regarder ») : « Regarde ! ».'},
   {number:3,text:'Παίρνω signifie « prendre ». Après να, le verbe peut prendre le thème de l’aoriste : να πάρω (« que je prenne »). Ne confondez pas le thème du présent et celui de l’aoriste.'},
   {number:4,text:'Το κρέας (« la viande ») est un nom neutre dont le génitif est κρέατος et le pluriel τα κρέατα. Ο μουσακάς (« la moussaka ») est masculin.'},
   {number:5,text:'Καλοκαιριάτικα est un adverbe qui signifie « en plein été, pendant l’été ». Il est dérivé de l’adjectif καλοκαιριάτικος.'},
   {number:6,text:'Σερβίρεται (« est servi ») est une forme de la voix médio-passive du verbe σερβίρω (« servir »). Κρύα est le féminin de κρύος (« froid ») et s’accorde avec σούπα.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Θα έρθεις μαζί μας σήμερα;',solution:'Tu viens avec nous aujourd’hui ?'},
   {direction:'el-fr',prompt:'Όχι, ευχαριστώ. Μια άλλη φορά.',solution:'Non, je te remercie. Une autre fois.'},
   {direction:'el-fr',prompt:'Πάμε σπίτι τώρα, μας περιμένουν για δείπνο.',solution:'Rentrons à la maison maintenant, on nous attend pour le dîner.'},
   {direction:'el-fr',prompt:'Δεν θα πάρεις τίποτα να φας για το ταξίδι;',solution:'Tu ne prendras rien à manger pour le voyage ?'},
   {direction:'el-fr',prompt:'Όχι, δεν παίρνω τίποτα.',solution:'Non, je n’emporte rien.'},
   {direction:'fr-el',prompt:'Κάποιες φορές … το λεωφορείο.',translation:'Quelquefois nous prenons l’autobus.',solution:'Κάποιες φορές παίρνουμε το λεωφορείο.'},
   {direction:'fr-el',prompt:'… να το … εσύ;',translation:'Tu veux le prendre, toi ?',solution:'Θέλεις να το πάρεις εσύ;'},
   {direction:'fr-el',prompt:'Αυτή τη φορά … … .',translation:'Cette fois-ci, c’est moi qui paie.',solution:'Αυτή τη φορά πληρώνω εγώ.'},
   {direction:'fr-el',prompt:'… τα πιάτα και … στο τραπέζι.',translation:'Je prends les assiettes et les pose sur la table.',solution:'Παίρνω τα πιάτα και τα βάζω στο τραπέζι.'},
   {direction:'fr-el',prompt:'Συνήθως, παίρνω το … … .',translation:'D’habitude, je prends le plat du jour.',solution:'Συνήθως, παίρνω το πιάτο ημέρας.'}
  ]
 }

,
 {
  id:'el-les-28-revision',sourceLessonNumber:28,level:'A1',title:'Révision',sourceTitle:'Επανάληψη',subtitle:'Noms, pronoms, nombres, adverbes et aspects verbaux',
  sourcePages:{grammar:[93,94,95,96],exercises:[99,100]},dialogue:[],
  sourceNotes:[
   {number:1,text:'Certains noms neutres ont un radical qui s’allonge au génitif singulier : το μάθημα (« la leçon ») → του μαθήματος ; το φως (« la lumière ») → του φωτός ; το κρέας (« la viande ») → του κρέατος. Au pluriel, on trouve τα μαθήματα, τα φώτα et τα κρέατα.'},
   {number:2,text:'Au génitif pluriel, ces noms prennent les formes των μαθημάτων, των φώτων et των κρεάτων. Observez aussi le déplacement de l’accent entre le singulier et le pluriel : il faut apprendre les formes fléchies avec leur accent.'},
   {number:3,text:'Η πόλη (« la ville ») suit une déclinaison particulière héritée du grec ancien : nominatif et accusatif pluriel οι/τις πόλεις ; génitif pluriel των πόλεων. Le radical se modifie au génitif.'},
   {number:4,text:'L’accusatif ne sert pas uniquement au complément d’objet direct : il peut exprimer le temps. Exemples : την ημέρα (« pendant la journée »), το βράδυ (« le soir »), αυτή τη φορά (« cette fois-ci »).'},
   {number:5,text:'Les indéfinis κανένας, καμία, κανένα (« personne, aucun ») et κάποιος, κάποια, κάποιο (« quelqu’un, quelque ») se déclinent. Au masculin, le génitif singulier est κανενός ou κάποιου ; au féminin, καμίας ou κάποιας.'},
   {number:6,text:'Les numéraux de 1 à 10 sont ένας/μία/ένα, δύο, τρία, τέσσερα, πέντε, έξι, επτά, οκτώ, εννέα, δέκα. Le numéral « un » s’accorde en genre ; trois et quatre ont une forme commune au masculin et au féminin et une forme spécifique au neutre : τρεις/τρία, τέσσερις/τέσσερα.'},
   {number:7,text:'Πώς (« comment ? ») porte un accent et se distingue de πως (« que », conjonction). Exemple : Πώς σε λένε; (« Comment t’appelles-tu ? ») / Ξέρω πως δεν σ’ αρέσει (« Je sais que cela ne te plaît pas »).'},
   {number:8,text:'De nombreux adverbes se terminent en -α et sont formés à partir du neutre d’un adjectif : αργά (« tard, lentement »), γρήγορα (« vite »), καλά (« bien »), λίγο (« un peu »), μόνο (« seulement »), όλο (« tout le temps »), πολλά (« beaucoup »).'},
   {number:9,text:'Les verbes ont souvent un thème de présent et un thème d’aoriste. La révision donne notamment : ακούω → ακούσω (« écouter »), κλείνω → κλείσω (« fermer »), φθάνω → φθάσω (« arriver »), συνεχίζω → συνεχίσω (« continuer »), γυρίζω → γυρίσω (« retourner »), ταξιδεύω → ταξιδέψω (« voyager »), κοιτάζω → κοιτάξω (« regarder »), τρέχω → τρέξω (« courir »).'},
   {number:10,text:'Certains verbes présentent une modification plus importante du radical à l’aoriste : βάζω → βάλω (« mettre »), βλέπω → δω (« voir »), τρώω → φάω (« manger »), πηγαίνω → πάω (« aller »), έρχομαι → έρθω (« venir »), μπαίνω → μπω (« entrer »), πίνω → πιω (« boire »), μένω → μείνω (« rester »), φεύγω → φύγω (« partir »), βρίσκω → βρω (« trouver »). Ces thèmes s’emploient notamment après να et θα.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Μικρά νησιά, μεγάλα νησιά.',solution:'De petites îles, de grandes îles.'},
   {direction:'el-fr',prompt:'Μικρά βουνά, μεγάλα βουνά.',solution:'De petites montagnes, de grandes montagnes.'},
   {direction:'el-fr',prompt:'Θέλω να πιω, θέλουμε να πιούμε.',solution:'Je veux boire, nous voulons boire.'},
   {direction:'el-fr',prompt:'Μπροστά στο βουνό, πίσω από τα βουνά.',solution:'Devant la montagne, derrière les montagnes.'},
   {direction:'el-fr',prompt:'Πηγαίνω, πηγαίνεις, πηγαίνει, πηγαίνουμε, πηγαίνετε, πηγαίνουν.',solution:'Je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont.'},
   {direction:'el-fr',prompt:'Πάω, πας, πάει, πάμε, πάτε, πάνε / παν.',solution:'Je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont.'}
  ]
 },
 {
  id:'el-les-28-revision-dialogue',sourceLessonNumber:28,level:'A1',title:'Dialogue de révision',sourceTitle:'Διάλογος επανάληψης',subtitle:'Organiser une sortie à la mer et proposer de venir chercher un ami',
  sourcePages:{dialogue:[97,98]},dialogue:[
  ["","Γεια σου Ελένη!","Yia sou Eléni!","Salut, Hélène !"],
  ["","Γεια σου Κώστα!","Yia sou Kósta!","Salut Kostas !"],
  ["","Θα μείνετε στο σπίτι σήμερα;","Tha mín ete sto spíti símera?","Vous resterez à la maison aujourd’hui ?"],
  ["","Όχι, λέμε να πάμε στη θάλασσα.","Óchi, léme na páme sti thálassa.","Non, nous pensons *(nous disons)* aller à la mer. Viens avec nous !"],
  ["","Ωραία! Θέλω πολύ να πάω στη θάλασσα.","Oréa! Thélo polí na páo sti thálassa.","Très bien *(bien)*. J’aimerais *(je veux)* beaucoup aller à la mer."],
  ["","Αλλά αφού δεν έχω αυτοκίνητο, πώς να πάω μόνος μου;","Allá afoú dhen écho aftokínito, pós na páo mónos mou?","Mais comme je n’ai pas de voiture, comment y aller tout seul ?"],
  ["","Καλά, έχουμε ελεύθερες θέσεις.","Kalá, échoume eléftheres thésis.","Eh bien, nous avons des places libres."],
  ["","Τι ώρα θα πάτε;","Ti óra tha páte?","À quelle heure [y] allez-vous ?"],
  ["","Στις τέσσερις ή στις πέντε.","Stis tésseris í stis pénte.","À quatre heures ou à cinq heures."],
  ["","Δεν σου φαίνεται πως είναι λίγο αργά;","Dhen sou fé nete pos íne lígo argá?","Ça ne te semble pas un peu tard ?"],
  ["","Πότε θέλεις να πας, στις τρεις;","Póte thélis na pas, stis tris?","Quand veux-tu [y] aller, à trois heures ?"],
  ["","Να! Θα περάσετε από εδώ;","Na! Tha perásete apó edhó?","Oui ! Vous passerez par ici ?"],
  ["","Καλά, θα έρθουμε να σε πάρουμε στις τρεις.","Kalá, tha érthoume na se pár oume stis tris.","OK, nous viendrons te prendre à trois heures."],
  ["","Ευχαριστώ, γεια σου!","Efcharistó, yia sou!","Merci, salut !"],
  ["","Τα λέμε. Γεια!","Ta léme. Yia!","À tout à l’heure, salut !"]
 ],
  sourceNotes:[],exercises:[]
 },
 {
  id:'el-les-29',sourceLessonNumber:29,level:'A1',title:'Quelle atmosphère !',sourceTitle:'Τι ατμόσφαιρα!',subtitle:'Parler d’un repas et de l’ambiance au restaurant',
  sourcePages:{dialogue:[99,100,101,102],grammar:[99,100,101,102],exercises:[101,102]},
  dialogue:[
  ["","Χωριάτικη σαλάτα και ντοματόσουπα… μήπως είστε χορτοφάγοι;","Choriátiki saláta ke domatósoupa… mípos íste chortofághi?","[Une] salade grecque et [une] soupe à la tomate… peut-être êtes-vous végétariens ?"],
  ["","Μη με κοροϊδεύεις άλλο, σε παρακαλώ.","Mi me koridhévis állo, se parakaló.","Arrête de te moquer de moi *(ne-pas me moquer plus)*, s’il te plaît !"],
  ["","Τα παιδιά πληρώνουν στο ταμείο, κάθονται και τρώνε.","Ta pedhiá plirónoun sto tamío, káth onde ke tróne.","Les jeunes paient à la caisse, s’asseyent et mangent."],
  ["","Είμαστε σχεδόν μόνοι μας.","Ímaste schedhón móni mas.","Nous sommes presque seuls *(seuls nous)* !"],
  ["","Έχετε ακούσει για το καινούριο εστιατόριο στη σελήνη;","Échete akoúsei ya to kenúrio estiatório sti selíni?","Vous avez entendu [parler] du *(pour)* nouveau restaurant sur la lune ?"],
  ["","Όχι, τι μας λες τώρα;","Óchi, ti mas les tóra?","Non, qu’est-ce que tu nous racontes là *(tu-dis maintenant)* ?"],
  ["","Το φαγητό είναι καταπληκτικό αλλά δεν έχει καθόλου ατμόσφαιρα… όπως εδώ!","To fagitó íne katapliktikó allá dhen échi kathólou atmósfera… ópos edhó!","Le repas est super *(magnifique)*, mais il n’y a pas du tout d’atmosphère… comme ici !"],
  ["","Γελούν όλοι με την καρδιά τους.","Yeloún óli me tin kardiá tous.","Ils rient tous de [bon] cœur."]
 ],
  sourceNotes:[
   {number:1,text:'Χωριάτικος, χωριάτικη, χωριάτικο signifie « rustique, campagnard ». Χωριάτικη σαλάτα désigne la salade grecque traditionnelle.'},
   {number:2,text:'Άλλο peut signifier « encore, davantage » ou « plus » dans une phrase négative : Μη με κοροϊδεύεις άλλο (« Ne te moque plus de moi »).'},
   {number:3,text:'Μόνοι μας signifie « seuls, par nous-mêmes ». Le pronom possessif ou réfléchi μας renforce l’idée que l’on est seul avec soi-même.'},
   {number:4,text:'Ακούω signifie « entendre, écouter ». Έχετε ακούσει est le parfait (« avez-vous entendu ? »), formé avec l’auxiliaire έχω et le participe.'},
   {number:5,text:'Καινούριος, καινούρια, καινούριο signifie « nouveau ». Σελήνη signifie « lune ».'},
   {number:6,text:'Γελώ (« rire ») se conjugue γελώ, γελάς, γελά… ; son radical d’aoriste est γελάσ- : να/θα γελάσω. Μιλώ (« parler ») donne μιλήσω ; πληρώνω (« payer ») donne πληρώσω ; κάθομαι (« être assis ») donne καθίσω. Με την καρδιά τους signifie « de bon cœur ».'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Ποια καλοκαιρινά φαγητά σ’ αρέσουν πιο πολύ;',solution:'Quels plats d’été aimes-tu le plus ?'},
   {direction:'el-fr',prompt:'Τρώμε σαλάτα κάθε μέρα.',solution:'Nous mangeons de la salade tous les jours.'},
   {direction:'el-fr',prompt:'Πώς σου φαίνεται το καινούριο εστιατόριο;',solution:'Que penses-tu du nouveau restaurant ?'},
   {direction:'el-fr',prompt:'Το φαγητό εκεί είναι καταπληκτικό.',solution:'La nourriture là-bas est incroyable.'},
   {direction:'el-fr',prompt:'Ποιος κάθεται κοντά στο παράθυρο;',solution:'Qui est assis près de la fenêtre ?'},
   {direction:'fr-el',prompt:'… …;',translation:'Pourquoi ris-tu ?',solution:'Γιατί γελάς;'},
   {direction:'fr-el',prompt:'Πόσες φορές την … … τηλέφωνο στην κοπέλα …;',translation:'Combien de fois par jour téléphones-tu à ta copine ?',solution:'Πόσες φορές την ημέρα παίρνεις τηλέφωνο στην κοπέλα σου;'},
   {direction:'fr-el',prompt:'Όλο … να πληρώσει … .',translation:'Il veut tout le temps payer lui-même.',solution:'Όλο θέλει να πληρώσει αυτός.'},
   {direction:'fr-el',prompt:'Το … είναι … .',translation:'Le repas est prêt.',solution:'Το φαγητό είναι έτοιμο.'},
   {direction:'fr-el',prompt:'Δεν … … .',translation:'Je n’ai pas d’appétit.',solution:'Δεν έχω όρεξη.'}
  ]
 }

,
 {
  id:'el-les-30',sourceLessonNumber:30,level:'A1',title:'Tôt le matin',sourceTitle:'Νωρίς το πρωί',subtitle:'Se réveiller tôt et prendre le petit-déjeuner avant l’arrivée',
  sourcePages:{dialogue:[103,104],grammar:[103,104],exercises:[105,106]},
  dialogue:[
  ["","Την άλλη μέρα, ο Νίκος ξυπνάει στα ξημερώματα.","Tin álli méra, o Níkos xipnái sta ximerómata.","Le lendemain *(l’autre jour)*, Nikos [se] réveille à l’aube."],
  ["","Έξι και μισή και η Λίτσα κοιμάται ακόμα.","Éxi ke misí ke i Lítsa kimáte akóma.","[Il est] six heures et demie et Litsa dort encore."],
  ["","Άντε, παιδιά, σηκωθείτε!","Ánde, pedhiá, sikothéite!","Allez, *(les-enfants)* levez-vous !"],
  ["","Πεινάω και θέλω να φάω.","Pin áo ke thélo na fáo.","J’ai faim et je veux manger *(que je-mange)*."],
  ["","Ε, και; λέει ο Κώστας που ξυπνάει.","E, ke? léi o Kóstas pou xipnái.","Et [alors] ? dit Kostas qui se réveille."],
  ["","Και σε λίγο φθάνει το πλοίο στο Λιμένα.","Ke se lígo ftháni to plío sto Liména.","Et [alors] d’ici peu *(dans peu)* le bateau arrive à Liménas."],
  ["","Πρέπει να πάρουμε πρωινό πριν φθάσουμε.","Prépi na pár oume proinó prin fthásoume.","Il faut prendre *(que nous-prenions)* le petit-déjeuner avant d’arriver *(avant nous-arrivions)*."],
  ["","Να, βρε παιδί, καλά. Μην ανησυχείς, δύο λεπτά κι’ ερχόμαστε.","Na, vre pedhí, kalá. Min anisichís, dhío leptá ki erchóm aste.","Ça va *(mon vieux)*. Ne t’inquiète pas, deux minutes et on arrive *(nous-arrivons)*."],
  ["","Εντάξει, σας περιμένω κάτω.","Endáxi, sas periméno káto.","OK *(d’accord)*, je vous attends en bas."]
 ],
  sourceNotes:[
   {number:1,text:'Ξυπνάω et ξυπνώ sont deux formes du même verbe (« se réveiller »). Κοιμάμαι (« dormir ») est un verbe à la voix médio-passive : η Λίτσα κοιμάται (« Litsa dort »).'},
   {number:2,text:'Τα ξημερώματα signifie « à l’aube, au petit matin ». C’est un nom neutre pluriel qui désigne les premières heures du jour.'},
   {number:3,text:'Les verbes en -ώ, -άς, -ά appartiennent à une conjugaison fréquente : ξυπνάω/ξυπνώ, ξυπνάς, ξυπνάει/ξυπνά ; πεινάω, πεινάς, πεινάει.'},
   {number:4,text:'Πρέπει (« il faut, devoir ») est impersonnel et s’emploie à la troisième personne du singulier. Il est suivi de να et du subjonctif : Πρέπει να πάρουμε πρωινό (« Il faut que nous prenions le petit-déjeuner »).'},
   {number:5,text:'Μην est la négation employée avec le subjonctif et l’impératif : Μην ανησυχείς! (« Ne t’inquiète pas ! »). Elle se distingue de δεν, employé avec l’indicatif.'},
   {number:6,text:'Κάτω signifie « en bas, dessous » ; avec από, il peut signifier « sous » : κάτω από το τραπέζι (« sous la table »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Η ώρα είναι έξι και είκοσι λεπτά.',solution:'Il est six heures vingt.'},
   {direction:'el-fr',prompt:'Τα παιδιά κοιμούνται ακόμα.',solution:'Les enfants dorment encore.'},
   {direction:'el-fr',prompt:'Ναι, σε δέκα λεπτά θα ξυπνήσω.',solution:'Oui, dans dix minutes, je vais me réveiller.'},
   {direction:'el-fr',prompt:'Πώς να ξυπνάω κάθε μέρα νωρίς το πρωί;',solution:'Comment vais-je me réveiller tous les jours tôt le matin ?'},
   {direction:'el-fr',prompt:'Πρέπει να του μιλήσετε ανοιχτά.',solution:'Vous devez lui parler ouvertement.'},
   {direction:'fr-el',prompt:'Σηκωθείτε, … …!',translation:'Levez-vous, il est tard !',solution:'Σηκωθείτε, αργά είναι!'},
   {direction:'fr-el',prompt:'Πρέπει … … στις έξι.',translation:'Je dois partir à six heures.',solution:'Πρέπει να φύγω στις έξι.'},
   {direction:'fr-el',prompt:'Τι ώρα να σας φέρω … …;',translation:'À quelle heure dois-je vous apporter le petit-déjeuner ?',solution:'Τι ώρα να σας φέρω το πρωινό;'},
   {direction:'fr-el',prompt:'Το πλοίο που φεύγει τώρα, πότε …;',translation:'Le bateau qui part maintenant, quand arrive-t-il ?',solution:'Το πλοίο που φεύγει τώρα, πότε φθάνει;'},
   {direction:'fr-el',prompt:'Φθάνει … … … .',translation:'Il arrive le lendemain matin.',solution:'Φθάνει την άλλη μέρα το πρωί.'}
  ]
 },
 {
  id:'el-les-31',sourceLessonNumber:31,level:'A1',title:'Le petit-déjeuner',sourceTitle:'Το πρωινό',subtitle:'Commander un petit-déjeuner au bar',
  sourcePages:{dialogue:[105,106],grammar:[105,106,107,108],exercises:[107,108]},
  dialogue:[
  ["","Ο Νίκος μπαίνει στο μπαρ και κάθεται σ’ ένα τραπέζι.","O Níkos béni sto bar ke kátheta i se éna trapézi.","Nikos entre au bar et s’assied à une table."],
  ["","Ο σερβιτόρος λέει:","O servitóros léi:","Le serveur lui dit :"],
  ["","Σας ακούω.","Sas akoúo.","Je vous écoute."],
  ["","Έναν καφέ με γάλα και έναν χυμό πορτοκάλι, παρακαλώ.","Énan kafé me gála ke énan chimó portokáli, parakaló.","Un café avec [du] lait et un jus d’oranges *(de-orange)*, s’il vous plaît."],
  ["","Θέλετε να φάτε κάτι;","Thélete na fáte káti?","Vous souhaitez manger *(vous-voulez que vous mangiez)* quelque-chose ?"],
  ["","Ναι, τι έχετε;","Ne, ti échete?","Oui, qu’est-ce que vous avez ?"],
  ["","Έχουμε κρουασάν, ψωμί, βούτυρο και μαρμελάδα ή μέλι.","Échoume krouasán, psomí, voútiro ke marmeládha í méli.","Il y a *(nous avons)* [des] croissants, [du] pain, [du] beurre et [de la] confiture ou [du] miel."],
  ["","Έχουμε και αυγά τηγανητά με μπέικον και φρυγανιές.","Échoume ke avgá tighanitá me béikon ke fryganiés.","Il y a aussi *(et)* des œufs au bacon *(œufs frits avec bacon)* avec [des] biscottes."],
  ["","Γιαούρτι δεν έχετε;","Yaoúrti dhen échete?","Il n’y a pas de yaourt *(yaourt ne-pas vous-avez)* ?"],
  ["","Μάλιστα, γιαούρτι με καρύδια και μέλι.","Málista, yaoúrti me karídhia ke méli.","Si, [du] yaourt avec [des] noix et [du] miel."],
  ["","Εντάξει, φέρτε μου και γιαούρτι.","Endáxi, férte mou ke yaoúrti.","Parfait, apportez-moi aussi [du] yaourt."]
 ],
  sourceNotes:[
   {number:1,text:'Χυμό πορτοκάλι (« jus d’orange ») s’emploie souvent sans από. On peut aussi dire χυμό από πορτοκάλι.'},
   {number:2,text:'Μάλιστα est une réponse polie et affirmative, proche de « oui, certainement, bien sûr ». Elle peut être plus formelle que ναι.'},
   {number:3,text:'Φέρνω signifie « apporter ». Le radical du présent est φέρν- ; le thème de l’aoriste est φερ- : έφερα. L’impératif pluriel est φέρτε (« apportez »).'},
   {number:4,text:'Μαρμελάδα signifie « confiture », βούτυρο « beurre », μέλι « miel », καρύδια « noix », γιαούρτι « yaourt », φρυγανιά « biscotte ».'},
   {number:5,text:'Les mots κρουασάν et μπέικον sont des emprunts. Le mot κρουασάν reste invariable ; μπέικον désigne le bacon.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Ο Νίκος τρώει ένα γιαούρτι και πίνει τον καφέ του.',solution:'Nikos mange un yaourt et boit son café.'},
   {direction:'el-fr',prompt:'Τρώω ψωμί με βούτυρο και μαρμελάδα κάθε μέρα.',solution:'Je mange du pain avec du beurre et de la confiture chaque jour.'},
   {direction:'el-fr',prompt:'Φέρτε μου έναν καφέ με λίγο γάλα.',solution:'Apportez-moi un café avec un peu de lait.'},
   {direction:'el-fr',prompt:'Έχετε χυμό πορτοκάλι; — Βεβαίως, εδώ είναι.',solution:'Avez-vous du jus d’orange ? — Bien sûr, le voici.'},
   {direction:'el-fr',prompt:'Σήμερα το πρωί φεύγω νωρίς.',solution:'Ce matin, je pars tôt.'},
   {direction:'fr-el',prompt:'Ποια … σ’ αρέσει πιο πολύ;',translation:'Quelle confiture préfères-tu ?',solution:'Ποια μαρμελάδα σ’ αρέσει πιο πολύ;'},
   {direction:'fr-el',prompt:'Δεν υπάρχει … στη … .',translation:'Il n’y a pas d’atmosphère sur la lune.',solution:'Δεν υπάρχει ατμόσφαιρα στη σελήνη.'},
   {direction:'fr-el',prompt:'Μήπως θέλεις … φρυγανιά με …;',translation:'Peut-être veux-tu une biscotte avec du beurre ?',solution:'Μήπως θέλεις καμιά φρυγανιά με βούτυρο;'},
   {direction:'fr-el',prompt:'Κάθε πρωί … αργά.',translation:'Chaque matin, je me réveille tard.',solution:'Κάθε πρωί ξυπνάω αργά.'},
   {direction:'fr-el',prompt:'Το πρωί … το … μου στα … .',translation:'Le matin, je prends mon petit-déjeuner à la hâte.',solution:'Το πρωί τρώω το πρωινό μου στα γρήγορα.'}
  ]
 }

,
 {
  id:'el-les-32',sourceLessonNumber:32,level:'A1',title:'Arrivée dans l’île',sourceTitle:'Άφιξη στο νησί',subtitle:'Débarquer et rejoindre la gare routière',
  sourcePages:{dialogue:[109,110],grammar:[109,110,111,112],exercises:[111,112]},
  dialogue:[
  ["","Μετά από ένα ταξίδι δώδεκα ωρών, οι επιβάτες ετοιμάζονται να αποβιβαστούν.","Metá apó éna taxídhi dódheka orón, i epivátes etimázonde na apovivastoún.","Après un voyage de douze heures, les passagers se préparent à débarquer."],
  ["","Το πλοίο κάνει μανούβρα για να προσεγγίσει το λιμάνι.","To plío káni manoúvra ya na prosegh ísi to limáni.","Le bateau fait [une] manœuvre pour s’approcher du port."],
  ["","Μετά από λίγο τα παιδιά βγαίνουν σ’ ένα δρόμο γεμάτο από κόσμο και διασχίζουν την πλατεία.","Metá apó lígo ta pedhiá vghénoun s’ éna drómo yemáto apó kósmo ke dhi aschízoun tin platía.","Au bout d’un petit moment *(après peu)*, les jeunes sortent dans une rue pleine de monde et traversent la place."],
  ["","Ο πρωινός ήλιος είναι ήδη ζεστός.","O proinós ílios íne ídhi zestós.","Le soleil matinal est déjà chaud."],
  ["","Τα παιδιά, κουβαλώντας ένα σακίδιο, μια τσάντα","Ta pedhiá, kouvalóntas éna sakídhio, mia tsánta","Les jeunes, portant un sac à dos *(de-dos)*, un sac"],
  ["","ή τραβώντας τη βαλίτσα-τρόλεϊ πάνε στον σταθμό λεωφορείων των ΚΤΕΛ.","í travóntas ti valítsa-trólei páne ston stathmó leoforíon ton KTEL.","ou tirant la valise à roulettes, vont à la gare routière *(de-la KTEL)*."],
  ["","Εκεί αγοράζουν εισιτήρια για το χωριό.","Ekí aghorázoun isitíria ya to chorió.","Là, ils achètent [des] billets pour le village :"],
  ["","Θέλουμε εισιτήρια με επιστροφή για Ακροχώρι, παρακαλώ.","Théloume isitíria me epistrofí ya Akrochóri, parakaló.","Nous voudrions *(voulons)* des billets *(avec)* [aller]-retour pour Akrokhori, s’il vous plaît."],
  ["","Πόσα άτομα είστε;","Pósa átoma íste?","Combien [de] personnes êtes-vous ?"],
  ["","Τρία άτομα.","Tría átoma.","Trois personnes."],
  ["","Ο υπάλληλος τους δίνει τα εισιτήρια.","O ipállilos tous dhíni ta isitíria.","L’employé leur donne les billets."]
 ],
  sourceNotes:[
   {number:1,text:'Les formes en -ούνται dans ετοιμάζονται (« ils se préparent ») et αποβιβάζονται (« ils débarquent ») correspondent au subjonctif aoriste médio-passif après να : να ετοιμαστούν, να αποβιβαστούν.'},
   {number:2,text:'Κουβαλώντας (« en portant ») est le participe présent de κουβαλάω ; τραβώντας (« en tirant ») est celui de τραβάω. Les verbes en -ώ forment ici le participe en -ώντας ; il reste invariable.'},
   {number:3,text:'ΚΤΕΛ signifie Κοινά Ταμεία Εισπράξεων Λεωφορείων et désigne le réseau coopératif de lignes d’autocars interurbains en Grèce.'},
   {number:4,text:'Les radicaux d’aoriste des verbes nouveaux sont notamment : αγοράζω → αγοράσω, προσεγγίζω → προσεγγίσω, διασχίζω → διασχίσω. D’autres verbes changent davantage : βγαίνω → βγω, δίνω → δώσω, τραβάω → τραβήξω, φοράω → φορέσω.'},
   {number:5,text:'Εισιτήριο με επιστροφή signifie « billet aller-retour ». Άτομο signifie « personne » ; son pluriel neutre est άτομα.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Τα πλοία διασχίζουν τη θάλασσα.',solution:'Les navires traversent la mer.'},
   {direction:'el-fr',prompt:'Δεν ξέρω την ώρα άφιξης.',solution:'Je ne connais pas l’heure d’arrivée.'},
   {direction:'el-fr',prompt:'Όταν το πλοίο φθάνει στο λιμάνι, οι επιβάτες αποβιβάζονται τραβώντας τις βαλίτσες τους.',solution:'Lorsque le navire arrive au port, les passagers débarquent en tirant leurs valises.'},
   {direction:'el-fr',prompt:'Η θάλασσα αστράφτει κάτω από τον ήλιο.',solution:'La mer scintille sous le soleil.'},
   {direction:'el-fr',prompt:'Περιμένω τη βαλίτσα μου, είναι μαύρη.',solution:'J’attends ma valise, elle est noire.'}
  ]
 },
 {
  id:'el-les-33',sourceLessonNumber:33,level:'A1',title:'Les transports dans l’île',sourceTitle:'Οι συγκοινωνίες στο νησί',subtitle:'Se déplacer en bus et rejoindre une maison de campagne',
  sourcePages:{dialogue:[113,114,115,116],grammar:[113,114,115,116],exercises:[115,116]},
  dialogue:[
  ["","Ο παππούς κάλεσε το Νίκο και τους φίλους του.","O papoús kálese to Níko ke tous fí lous tou.","Le grand-père a invité Nikos et ses amis."],
  ["","Θα περάσουν μερικές μέρες στην Καλόνησο.","Tha per ásoun merikés méres stin Kalóniso.","Ils vont passer quelques jours dans sa maison à Kalonissos."],
  ["","Η οικογένεια του Νίκου μένει σε ένα εξοχικό σπίτι στο βουνό.","I ikoyénia tou Ní kou méni se éna exochikó spíti sto vounó.","La famille de Nikos habite dans une vieille maison de campagne dans la montagne."],
  ["","Υπάρχουν καλές συγκοινωνίες, είναι πολύ εύκολο και βολικό.","Ip árchoun kalés sigkinoníes, íne polí éfkolo ke volikó.","Il y a *(il-existe)* de bons transports. C’est extrêmement facile et pratique."],
  ["","Το λεωφορείο κυκλοφορεί σχεδόν παντού στο νησί.","To leoforío kikloforí schedhón pandoú sto nisí.","L’autobus circule presque partout à l’intérieur de l’île."],
  ["","Ο οδηγός περιμένει τους επιβάτες στη στάση, διαβάζοντας την εφημερίδα.","O odhighós periméni tous epivátes sti stá si, dhiavázondas tin efimerídha.","Le chauffeur attend les passagers à l’arrêt d’autocar en lisant le journal."],
  ["","Τα παιδιά κάθονται πλάι πλάι, κοιτάζουν έξω από το παράθυρο και περιμένουν την ώρα αναχώρησης.","Ta pedhiá káthonde plái plái, kitázoun éxo apó to paráthyro ke periménoun tin óra anachórisis.","Les jeunes sont assis côte à côte, au fond, et attendent le départ *(l’heure du départ)*."]
 ],
  sourceNotes:[
   {number:1,text:'Η συγκοινωνία désigne les transports et les communications (terrestres, aériens ou maritimes). Le mot est souvent employé au pluriel : οι συγκοινωνίες.'},
   {number:2,text:'Κάλεσε est l’aoriste de καλώ (« appeler, inviter »). Il présente l’action comme un fait accompli.'},
   {number:3,text:'Το εξοχικό est une maison de campagne ou une résidence secondaire. Le mot vient de εξοχή (« campagne, région à l’extérieur de la ville »).'},
   {number:4,text:'Παντού signifie « partout ». C’est un adverbe de lieu.'},
   {number:5,text:'Πλάι πλάι signifie « côte à côte ». Αναχώρηση signifie « départ » et est dérivé du verbe αναχωρώ (« partir »).'},
   {number:6,text:'Μέσα est un adverbe de lieu qui signifie « dedans, à l’intérieur ». Selon le contexte, on peut le traduire par « dans », « parmi », « en » ou par une locution comme « à l’intérieur de ».'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Καλώ αυτόν τον αριθμό τηλεφώνου αλλά κανείς δεν απαντά.',solution:'J’appelle ce numéro de téléphone, mais personne ne répond.'},
   {direction:'el-fr',prompt:'Θα περάσουμε τρεις μέρες στο εξοχικό στην Αίγινα.',solution:'Nous allons passer trois jours dans notre maison de campagne à Égine.'},
   {direction:'el-fr',prompt:'Είναι κανείς μέσα;',solution:'Y a-t-il quelqu’un à l’intérieur ?'},
   {direction:'el-fr',prompt:'Όλα αυτά του φαίνονται πολύ εύκολα.',solution:'Tout cela lui paraît très facile.'},
   {direction:'el-fr',prompt:'Δεν θα τους καλέσω πια.',solution:'Je ne les inviterai plus !'}
  ]
 },
 {
  id:'el-les-34',sourceLessonNumber:34,level:'A1',title:'Trajet vers le village',sourceTitle:'Διαδρομή προς το χωριό',subtitle:'Décrire une route de montagne et les transports',
  sourcePages:{dialogue:[117,118],grammar:[117,118,119,120],exercises:[119,120]},
  dialogue:[
  ["","Μετά από το αυτοκίνητο, το λεωφορείο είναι το πιο σημαντικό μέσο μεταφοράς στην Ελλάδα.","Metá apó to aftokínito, to leoforío íne to pio simantikó més o metafor ás stin Elládha.","Après la voiture, l’autobus est le moyen de transport le plus important *(le plus-important de-transport moyen)* en Grèce."],
  ["","Το λεωφορείο ξεκινάει και αρχίζει να ανεβαίνει σιγά σιγά το βουνό","To leoforío xekinái ke archízi na anevéni sigá sigá to vounó","L’autobus démarre et commence à gravir *(qu’il-monte)* peu à peu *(lentement lentement)* la montagne"],
  ["","από έναν στενό δρόμο που έχει πολλές στροφές.","apó énan stenó dh rómo pou échi pollés strofés.","par *(en)* une route étroite avec *(qui a)* beaucoup de virages."],
  ["","Αυτός ο ανηφορικός δρόμος οδηγεί στο κέντρο του νησιού.","Aftós o aniforikós dh rómos odhighí sto kéndro tou nisiού.","Cette route qui monte conduit vers le centre de l’île."],
  ["","Ο οδηγός σταματά σ’ ένα σταυροδρόμι","O odhighós stamatá s’ éna stavrodh rómi","Le chauffeur [s’]arrête à un *(en un)* carrefour"],
  ["","που απέχει ένα χιλιόμετρο από το Ακροχώρι.","pou apéchi éna chiliómetro apó to Akrochóri.","qui est à *(distant [d’])* un kilomètre d’Akrokhori."]
 ],
  sourceNotes:[
   {number:1,text:'Le superlatif relatif se forme avec l’article, πιο et l’adjectif : το πιο σημαντικό (« le plus important »). L’adjectif s’accorde avec le nom.'},
   {number:2,text:'Ξεκινάω signifie « commencer, démarrer » ; αρχίζω signifie également « commencer ». Ανεβαίνω signifie « monter, gravir ». Σιγά σιγά signifie « lentement, peu à peu ».'},
   {number:3,text:'Στενός signifie « étroit » ; στροφή signifie « virage ». Ανήφορος ou ανηφορικός désigne une montée ; ανηφορικός δρόμος (« route en montée »).'},
   {number:4,text:'Σταματάω signifie « s’arrêter ». Au présent, la troisième personne du singulier est σταματά ; l’aoriste est σταμάτησε.'},
   {number:5,text:'Απέχει signifie « se trouver à une certaine distance de ». Le verbe απέχω s’emploie notamment avec une distance : Το χωριό απέχει ένα χιλιόμετρο (« Le village est à un kilomètre »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Όλοι οι δρόμοι οδηγούν στη Ρώμη.',solution:'Tous les chemins mènent à Rome.'},
   {direction:'el-fr',prompt:'Η διαδρομή μας προς την Καλόνησο είναι εύκολη.',solution:'Notre trajet vers Kalonissos est facile.'},
   {direction:'el-fr',prompt:'Το παιδί είναι μικρό αλλά αρχίζει να μιλάει.',solution:'L’enfant est petit, mais il commence à parler.'},
   {direction:'el-fr',prompt:'Στην Ελλάδα οι τουρίστες έρχονται από παντού.',solution:'En Grèce, les touristes viennent de partout.'},
   {direction:'el-fr',prompt:'Η Ύδρα απέχει περίπου μια ώρα από τον Πειραιά.',solution:'Hydra est à environ une heure du Pirée.'},
   {direction:'fr-el',prompt:'Ποια είναι η διαδρομή του λεωφορείου;',translation:'Quel est l’itinéraire du bus ?',solution:'Ποια είναι η διαδρομή του λεωφορείου;'},
   {direction:'fr-el',prompt:'Πρέπει να …!',translation:'Il faut que vous veniez !',solution:'Πρέπει να έρθετε!'},
   {direction:'fr-el',prompt:'Δεν πρέπει να …!',translation:'Il ne faut pas partir !',solution:'Δεν πρέπει να φύγετε!'},
   {direction:'fr-el',prompt:'Ο δρόμος … εδώ.',translation:'La route s’arrête ici.',solution:'Ο δρόμος σταματάει εδώ.'},
   {direction:'fr-el',prompt:'Δεν υπάρχει στάση … .',translation:'Il n’y a pas d’arrêt près d’ici.',solution:'Δεν υπάρχει στάση εδώ κοντά.'}
  ]
 }

,
 {
  id:'el-les-35-revision',sourceLessonNumber:35,level:'A1',title:'Révision',sourceTitle:'Επανάληψη',subtitle:'Pronoms personnels et conjugaisons des verbes',
  sourcePages:{grammar:[121,122,123,124]},dialogue:[],
  sourceNotes:[
   {number:1,text:'Les pronoms personnels de troisième personne sont αυτός (masculin), αυτή (féminin) et αυτό (neutre). Ils se déclinent selon le genre, le nombre et le cas : αυτός, αυτή, αυτό au nominatif ; αυτόν, αυτή(ν), αυτό à l’accusatif ; αυτού, αυτής, αυτού au génitif.'},
   {number:2,text:'Les formes faibles des pronoms personnels, comme τον, την, το, του, της, τους, se placent généralement avant le verbe. Elles peuvent représenter un complément d’objet direct ou indirect selon la forme.'},
   {number:3,text:'La première conjugaison regroupe les verbes dont la première personne du singulier se termine en -ω : ρωτάω/ρωτώ (« demander »), οδηγώ (« conduire »). La deuxième conjugaison regroupe notamment des verbes en -ώ, avec des formes accentuées sur la terminaison.'},
   {number:4,text:'À la voix médio-passive, les verbes de deuxième conjugaison présentent des terminaisons particulières et l’accent peut se déplacer sur le radical. Il faut distinguer les groupes en -άμαι et en -ιέμαι.'},
   {number:5,text:'Πάω/πηγαίνω (« aller ») est un verbe irrégulier. Au présent, on trouve notamment πάω, πας, πάει, πάμε, πάτε, πάνε ; son aoriste est πήγα.'},
   {number:6,text:'Τρώω (« manger ») est également irrégulier : τρώω, τρως, τρώει, τρώμε, τρώτε, τρώνε ; son aoriste est έφαγα.'}
  ],
  exercises:[]
 },
 {
  id:'el-les-35-revision-dialogue',sourceLessonNumber:35,level:'A1',title:'Dialogue de révision',sourceTitle:'Διάλογος επανάληψης',subtitle:'Préparer un voyage et choisir des sacs',
  sourcePages:{dialogue:[125,126],exercises:[125,126]},dialogue:[
  ["","Καλημέρα σας!","Kaliméra sas!","Bonjour !"],
  ["","Καλημέρα σας! Ορίστε!","Kaliméra sas! Oríste!","Bonjour ! Vous désirez ? *(Commandez !)*"],
  ["","Φεύγουμε σε τρεις μέρες στην Ιταλία, ετοιμαζόμαστε για ταξίδι.","Févghoume se tris méres stin Italía, etimazóm aste ya taxídhi.","Nous partons dans trois jours en Italie et nous nous préparons pour le voyage."],
  ["","Τα παιδιά μας όλο ταξιδεύουν με σακίδιο, εμείς όμως παίρνουμε βαλίτσες.","Ta pedhiá mas ólo taxidhévoun me sakídhio, emís ómos párnoume valítses.","Nos enfants voyagent toujours avec un sac à dos, cependant nous [autres], nous prenons [des] valises."],
  ["","Λέμε να πάρουμε κι εμείς σακίδια.","Léme na pár oume ki emis sakídhia.","On s’est dit qu’on pourrait prendre *(nous disons que nous prenions)* nous aussi des sacs à dos…"],
  ["","Πόσες μέρες θα μείνετε;","Pó ses méres tha mín ete?","Combien de jours resterez-vous ?"],
  ["","Λίγες μέρες, πέντε περίπου.","Líghes méres, pénte perípou.","Peu de jours, cinq environ."],
  ["","Πάμε στο εξοχικό σπίτι ενός φίλου, στο βουνό.","Páme sto exochikó spíti enós fílu, sto vounó.","Nous allons à la maison de campagne d’un ami, dans la montagne."],
  ["","Εντάξει, καλά θα κάνετε να πάρετε κι εσείς σακίδια.","Endáxi, kalá tha kánete na párete ki esís sakídhia.","D’accord, *(bien)* vous feriez bien de prendre vous aussi des sacs à dos."],
  ["","Αυτά εδώ είναι καταπληκτικά για αυτούς που πηγαίνουν στην κορυφή βουνού.","Aftá edhó íne katapliktiká ya aftoús pou piyénoun stin korifí vounoú.","Ceux-ci *(ces-là)* sont parfaits pour ceux qui vont au sommet de la montagne."],
  ["","Μπα, μήπως έχετε κάτι πιο φθηνό;","Ba, mípos éch ete káti pio fthinó?","Mais vous avez peut-être quelque chose de meilleur marché."],
  ["","Μάλιστα, από ’κει παρακαλώ.","Málista, apó ’ki parakaló.","Bien sûr, par ici je vous prie."],
  ["","Αυτά είναι πιο φθηνά και αρέσουν πάρα πολύ σε όλους.","Aftá íne pio fthiná ke arésoun pará polí se ólous.","Ceux-là sont meilleur marché et plaisent énormément *(beaucoup à tous)*."],
  ["","Καλά, λοιπόν ας τα πάρουμε.","Kalá, lipón as ta pár oume.","Bien, alors nous les prenons *(prendrons)*."],
  ["","Ευχαριστώ και καλό ταξίδι!","Efcharistó ke kaló taxídhi!","Merci beaucoup et bon voyage !"],
  ["","Ευχαριστούμε, γεια σας!","Efcharistoúme, yia sas!","Merci, au revoir !"]
 ],
  sourceNotes:[],exercises:[
   {direction:'el-fr',prompt:'Τα μαθήματα, των μαθημάτων, τα φώτα, των φώτων.',solution:'Les leçons, des leçons, les lumières, des lumières.'},
   {direction:'el-fr',prompt:'Το παιδί μου, τα παιδιά μας.',solution:'Mon enfant, nos enfants.'},
   {direction:'el-fr',prompt:'Το παιδί σου, τα παιδιά σου.',solution:'Ton enfant, tes enfants.'},
   {direction:'el-fr',prompt:'Τα παιδιά σας, το παιδί σας.',solution:'Vos enfants, votre enfant.'},
   {direction:'el-fr',prompt:'Βγαίνω, θα βγω, θα βγεις, θα βγει, θα βγούμε, θα βγείτε, θα βγουν.',solution:'Je sors, je sortirai, tu sortiras, il/elle sortira, nous sortirons, vous sortirez, ils/elles sortiront.'},
   {direction:'el-fr',prompt:'Μπαίνω, θα μπω, θα μπεις, θα μπει, θα μπούμε, θα μπείτε, θα μπουν.',solution:'J’entre, j’entrerai, tu entreras, il/elle entrera, nous entrerons, vous entrerez, ils/elles entreront.'}
  ]
 },
 {
  id:'el-les-36',sourceLessonNumber:36,level:'A1',title:'Le sentier',sourceTitle:'Το μονοπάτι',subtitle:'Suivre un chemin de montagne et parler d’entraînement',
  sourcePages:{dialogue:[127,128],grammar:[127,128],exercises:[129,130]},
  dialogue:[
  ["","Οι νέοι κατεβαίνουν από το λεωφορείο και παίρνουν τις βαλίτσες και τους σάκους τους.","I néi katevénoun apó to leoforío ke pérnoun tis valítses ke tous sákous tous.","Les jeunes descendent du bus, *(et)* prennent leurs valises et leurs sacs [à dos]."],
  ["","Από εδώ και πέρα, συνεχίζουν με τα πόδια","Apó edhó ke péra, sinechízoun me ta podhia","À partir de là *(de ici et au-delà)*, ils poursuivent à *(avec les)* pied"],
  ["","ακολουθώντας ένα ανηφορικό μονοπάτι ανάμεσα στον ελαιώνα.","akolouthóntas éna aniforikó monopáti anámesa ston eleóna.","en suivant un sentier qui monte au milieu *(un ascendant sentier parmi en)* des oliviers *(l’oliveraie)*."],
  ["","Πού μας πηγαίνεις, βρε Νίκο;","Pú mas piyénis, vre Níko?","Où est-ce que tu nous emmènes *(nous tu-conduis mon-vieux)* Nikos ?"],
  ["","Είναι ένας ωραίος περίπατος, δεν είναι;","Íne énas oréos perípatos, dhen íne?","C’est une belle balade *(promenade)*, n’est-ce pas *(ainsi n’est pas)* ?"],
  ["","Καλή προπόνηση θες να πεις;","Kalí proponísi thes na pis?","Bel entraînement tu veux dire !"],
  ["","Σωστά! Εδώ στα βουνά θα ’χεις ευκαιρία να κάνεις προπόνηση.","Sostá! Edhó sta vouná tha ’chis efkería na kánis proponísi.","Exactement, ici, dans les montagnes tu auras l’occasion de faire de l’entraînement."]
 ],
  sourceNotes:[
   {number:1,text:'À la troisième personne du pluriel, la terminaison -ν peut apparaître ou être omise dans la langue orale : κατεβαίνουν / κατεβαίνε, ils descendent. Cette alternance se retrouve aussi dans certaines formes pronominales.'},
   {number:2,text:'Ανάμεσα σε signifie « parmi, au milieu de, entre ». Dans ανάμεσα στον ελαιώνα, l’article masculin accusatif se contracte après σε : στον.'},
   {number:3,text:'Ο ελαιώνας signifie « l’oliveraie ». Le mot désigne un terrain planté d’oliviers. On trouve aussi το ελαιόδεντρο (« l’olivier »), composé de ελιά (« olive ») et δέντρο (« arbre »).'},
   {number:4,text:'Πηγαίνω (« aller ») peut aussi être transitif et signifier « emmener, conduire, accompagner » : Πού θα τον πηγαίνεις στο σπίτι του; (« Qui va le conduire chez lui ? »).'},
   {number:5,text:'Θέλω (« vouloir ») possède des formes réduites à l’oral : θες pour θέλεις, θέμε pour θέλουμε, θέτε pour θέλετε et θένε pour θέλουν. La forme θες est particulièrement fréquente.'},
   {number:6,text:'Θα, marqueur du futur, vient historiquement de θέλω να (« vouloir que »). Il conserve une nuance de volonté dans certaines expressions, par exemple Τι θα πει; (« Qu’est-ce que cela veut dire ? »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Δεν μπορώ να κουβαλήσω όλες αυτές τις βαλίτσες.',solution:'Je ne peux pas transporter toutes ces valises.'},
   {direction:'el-fr',prompt:'Είναι μέσα στους δέκα πρώτους γιατί κάνει προπόνηση κάθε μέρα.',solution:'Il est dans les dix premiers parce qu’il s’entraîne tous les jours.'},
   {direction:'el-fr',prompt:'Δεν πεινάω άλλο.',solution:'Je n’ai plus faim.'},
   {direction:'el-fr',prompt:'Στο σελφ σέρβις το αλάτι και το πιπέρι βρίσκονται στο τραπέζι.',solution:'Au self-service, le sel et le poivre sont sur la table.'},
   {direction:'el-fr',prompt:'Με την πρώτη ευκαιρία, θα έρθει να μας δει.',solution:'À la première occasion, il viendra nous voir.'},
   {direction:'fr-el',prompt:'Την … μέρα, η προπόνηση … .',translation:'Le lendemain, son entraînement continue.',solution:'Την επόμενη μέρα, η προπόνηση συνεχίζεται.'},
   {direction:'fr-el',prompt:'Θα γυρίσω με τα … .',translation:'Je rentrerai à pied.',solution:'Θα γυρίσω με τα πόδια.'},
   {direction:'fr-el',prompt:'Το μονοπάτι … … στο βουνό.',translation:'Le sentier nous conduit sur la montagne.',solution:'Το μονοπάτι μας οδηγεί στο βουνό.'},
   {direction:'fr-el',prompt:'Το πλοίο … και … από το λιμάνι.',translation:'Le bateau se met en route et sort du port.',solution:'Το πλοίο ξεκινάει και βγαίνει από το λιμάνι.'},
   {direction:'fr-el',prompt:'Κάθε μέρα … … .',translation:'Chaque jour, il va se promener.',solution:'Κάθε μέρα πάει περίπατο.'}
  ]
 }

,
 {
  id:'el-les-37',sourceLessonNumber:37,level:'A1',title:'L’olivier et la vigne',sourceTitle:'Ελαιώνας και αμπελώνας',subtitle:'Suivre le sentier jusqu’aux vignes et à la source',
  sourcePages:{dialogue:[129,130],grammar:[129,130,131,132,133,134],exercises:[131,132,133,134]},
  dialogue:[
  ["","Κάποια στιγμή το μονοπάτι βγάζει σ’ έναν αμπελώνα","Kápia stighmí to monopáti vgházi s’ énan ambelóna","À un certain moment le sentier s’ouvre *(débouche)* sur la vigne *(un vignoble)*,"],
  ["","και από ’κει μπορεί κανείς να δει τη γαλάζια θάλασσα.","ke apó ’ki borí kanís na dhi ti galázia thálassa.","et de là on peut *(peut quelqu’un qu’il voie)* voir la mer bleue."],
  ["","Να ωραίο μέρος για να μείνεις!","Na oréo méros ya na mínis!","Voilà [un] bel endroit où habiter *(que nous habitions)* !"],
  ["","Το μονοπάτι συνεχίζει ανάμεσα στον ελαιώνα.","To monopáti sinechízi anámesa ston eleóna.","Le sentier [se] poursuit au milieu des oliviers."],
  ["","Μετά από είκοσι λεπτά ο ανηφορικός δρόμος τελειώνει.","Metá apó íkosi leptá o aniforikós dh rómos telióni.","Vingt minutes plus tard *(suite à vingt minutes)*, le chemin *(ascendant)* aboutit *(se termine)*."],
  ["","Τελικά φαίνονται πλέον τα σπίτια","Teliká fé n onde pléon ta spítia","Enfin *(finalement)* les maisonnettes apparaissent *(désormais)*"],
  ["","και μπορεί να ακούσει κανείς την πηγή της Ζωοδόχου κάτω από τα δέντρα.","ke borí na akoúsei kanís tin pigí tis Zoodóchou káto apó ta dhéndra.","et l’on peut entendre *(peut qu’il-entende quelqu’un)* la petite source *(de)* Zoodokhos sous les arbres."]
 ],
  sourceNotes:[
   {number:1,text:'Ο αμπελώνας signifie « la vigne, le vignoble » ; το αμπέλι désigne la vigne comme plante. Ο ελαιώνας est une oliveraie.'},
   {number:2,text:'Βγάζω signifie « faire sortir », mais dans le contexte d’un chemin, το μονοπάτι βγάζει σε… signifie « le sentier débouche sur… ».'},
   {number:3,text:'Μπορεί κανείς signifie « on peut, quelqu’un peut ». Κανείς est ici un pronom indéfini général.'},
   {number:4,text:'Συνεχίζω signifie « continuer ». Συνεχίζεται est la forme médio-passive : Το μονοπάτι συνεχίζεται (« Le sentier se poursuit »).'},
   {number:5,text:'Πλέον signifie « désormais, maintenant, à présent ». Τελικά signifie « finalement, enfin ».'},
   {number:6,text:'Η πηγή signifie « la source » (d’eau). Ζωοδόχος est ici un nom propre ; κάτω από signifie « sous, en dessous de ».'},
   {number:7,text:'Το μέρος (« la partie, l’endroit ») est un nom neutre en -ος : génitif του μέρους, pluriel τα μέρη et génitif pluriel των μερών.'},
   {number:8,text:'Ακούω (« entendre, écouter ») est régulier à la voix médio-passive, mais irrégulier à la voix active : ακούω, ακούς, ακούει, ακούμε, ακούτε, ακούνε. Son thème d’aoriste est ακουσ- : να/θα ακούσω.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Είναι αργά πια!',solution:'Il est tard maintenant !'},
   {direction:'el-fr',prompt:'Κοίτα το μπλε χρώμα της θάλασσας!',solution:'Regarde la couleur bleue de la mer !'},
   {direction:'el-fr',prompt:'Είναι ένα ωραίο μέρος για να μείνεις.',solution:'C’est un bel endroit où séjourner.'},
   {direction:'el-fr',prompt:'Πού είναι η πηγή;',solution:'Où est la source ?'},
   {direction:'el-fr',prompt:'Ο πιο απλός τρόπος να πας στο χωριό είναι με λεωφορείο.',solution:'Le moyen le plus simple d’aller au village est le bus.'},
   {direction:'fr-el',prompt:'Η στάση … δύο χιλιόμετρα από εδώ.',translation:'L’arrêt se trouve à deux kilomètres d’ici.',solution:'Η στάση απέχει δύο χιλιόμετρα από εδώ.'},
   {direction:'fr-el',prompt:'… πάει στην Αθήνα μαζί σου;',translation:'Qui va à Athènes avec toi ?',solution:'Ποιος πάει στην Αθήνα μαζί σου;'},
   {direction:'fr-el',prompt:'Το μονοπάτι … από … .',translation:'Le sentier continue par là.',solution:'Το μονοπάτι συνεχίζεται από εκεί.'}
  ]
 },
 {
  id:'el-les-38',sourceLessonNumber:38,level:'A1',title:'Les animaux du village',sourceTitle:'Τα ζώα του χωριού',subtitle:'Observer les animaux autour des maisons',
  sourcePages:{dialogue:[133,134],grammar:[133,134,135,136],exercises:[135,136]},
  dialogue:[
  ["","Ήρθαμε!","Írthame!","Nous sommes arrivés !"],
  ["","Κότες και κατσίκες περνάνε ανάμεσα στα σπιτάκια και τα καλυβάκια.","Kótes ke katsíkes pernáne anámesa sta spitákia ke ta kalivákia.","[Des] poules et [des] chèvres passent entre les maisonnettes et les cabanons."],
  ["","Πάνω σ’ ένα σκαλοπάτι τρεις γάτες τρώνε κομμάτια ψαριού.","Páno s’ éna skalopáti tris gátes tróne kommátia psarioú.","Sur une marche trois chats sont en train de manger *(mangent)* [des] morceaux [de] poisson."],
  ["","Ελάτε να δείτε, ένα γαϊδουράκι!","Eláte na dhíte, éna yaidhouráki!","Venez voir *(venez que vous-voyiez)*, un petit âne !"],
  ["","Είναι του παππού σου;","Íne tou papoú sou?","Il est à ton grand-père ?"],
  ["","Ναι, Ψαρός τον λένε.","Ne, Psarós ton léne.","Oui, il s’appelle Psaro *(le ils-disent)*."],
  ["","Πω πω, κοίτα τι ωραίος!","Po po, kíta ti oréos!","Oh là là !, regarde comme il est mignon !"]
 ],
  sourceNotes:[
   {number:1,text:'Ήρθαμε (« nous sommes arrivés ») est l’aoriste de έρχομαι (« venir »), verbe irrégulier. Le présent et l’aoriste ont des radicaux différents.'},
   {number:2,text:'Η κότα signifie « la poule » ; η κατσίκα « la chèvre ». Το σπιτάκι est le diminutif de σπίτι (« maison ») et το καλυβάκι celui de καλύβα (« cabane »). Le suffixe -άκι forme souvent des diminutifs neutres.'},
   {number:3,text:'Το σκαλοπάτι signifie « la marche, la marche d’escalier ». Η γάτα (« le chat ») a pour pluriel οι γάτες. Το ψάρι (« le poisson ») a pour génitif ψαριού.'},
   {number:4,text:'Το γαϊδουράκι (« le petit âne ») est le diminutif de ο γάιδαρος. Le suffixe -άκι donne un nom neutre.'},
   {number:5,text:'Ψαρός est le nom de l’âne. Il est construit sur une racine liée à ψάρι (« poisson ») ; la note culturelle du manuel explique son origine.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Πού θα πάμε το καλοκαίρι;',solution:'Où irons-nous en été ?'},
   {direction:'el-fr',prompt:'Θα πάμε στο εξοχικό μας και θα μείνουμε μερικές μέρες.',solution:'Nous irons dans notre maison de campagne et nous y resterons quelques jours.'},
   {direction:'el-fr',prompt:'Το σπιτάκι βρίσκεται πλάι στο κύμα.',solution:'La petite maison se trouve au bord des vagues.'},
   {direction:'el-fr',prompt:'Πότε ξεκινάμε;',solution:'Quand partons-nous ?'},
   {direction:'el-fr',prompt:'Ξεκινάμε αύριο νωρίς το πρωί.',solution:'Nous partons demain tôt le matin.'},
   {direction:'fr-el',prompt:'Είμαι από … .',translation:'Je suis d’ici.',solution:'Είμαι από εδώ.'},
   {direction:'fr-el',prompt:'Τρώω ένα κομμάτι … .',translation:'Je mange un morceau de pain.',solution:'Τρώω ένα κομμάτι ψωμί.'},
   {direction:'fr-el',prompt:'Το καλυβάκι είναι στην … του βουνού.',translation:'La cabane est au sommet de la montagne.',solution:'Το καλυβάκι είναι στην κορυφή του βουνού.'},
   {direction:'fr-el',prompt:'Δύο … κοιμούνται στα … .',translation:'Deux petits chats dorment sur les marches.',solution:'Δύο γατάκια κοιμούνται στα σκαλοπάτια.'},
   {direction:'fr-el',prompt:'Κοίτα το … τι … είναι!',translation:'Regarde comme le poisson est gros !',solution:'Κοίτα το ψάρι τι μεγάλο είναι!'}
  ]
 }

,
 {
  id:'el-les-39',sourceLessonNumber:39,level:'A1',title:'Nous sommes fatigués',sourceTitle:'Κουραστήκαμε!',subtitle:'Arriver au village et être accueilli par le grand-père',
  sourcePages:{dialogue:[137,138,139],grammar:[137,138,139,140],exercises:[139,140,141]},
  dialogue:[
  ["","Η σκυλίτσα του μπάρμπα-Στέφανου, Γαία, άκουσε τις φωνές των παιδιών και άρχισε να γαυγίζει.","I skilítsa tou bárba-Stéfanou, Yaía, ákouse tis fonés ton pedhión ke árchise na ghavg hízi.","La chienne du père Stéphanos, Gaïa, a entendu la *(les)* voix des jeunes *(enfants)* et s’est mise à aboyer."],
  ["","Ο παππούς και το σκυλάκι το πήραν για να τα συναντήσουν κάτω στο δρομάκι.","O papoús ke to skiláki to píran ya na ta sinantísoun káto sto dhr omáki.","Le grand-père et son chien sont venus à la rencontre des jeunes *(pour qu’il les rencontre)*, en bas sur le petit chemin :"],
  ["","Γεια σας παιδιά, καλώς ήρθατε!","Yia sas pedhiá, kalós írthate!","Bonjour les enfants, soyez les bienvenus *(bien vous-êtes-venus)* !"],
  ["","Γεια σου παππού! Πώς τα πας;","Yia sou papoú! Pós ta pas?","Bonjour, grand-père ! Comment vas-tu *(tu les [fais] aller)* ?"],
  ["","Καλά είμαι, κι εσείς;","Kalá íme, ki esís?","Je vais bien, et vous ?"],
  ["","Καλώς σας βρήκαμε! απαντάνε η Λίτσα κι ο Κώστας.","Kalós sas vríkame! apandáne i Lítsa ki o Kóstas.","Nous sommes heureux de vous voir *(bien vous nous-avons-trouvé)*, répondent Litsa et Kostas."],
  ["","Είμαστε κουρασμένοι!","Ímaste kourasméni!","Nous sommes épuisés *(sommes fatigués)* !"],
  ["","Ελάτε μέσα να πιείτε, να φάτε και να ξεκουραστείτε!","Eláte mésa na píite, na fáte ke na xekourastíte!","Venez *(venez à-l’intérieur)* boire et manger [quelque-chose] et vous reposer !"]
 ],
  sourceNotes:[
   {number:1,text:'Κουράζομαι signifie « se fatiguer ». Κουράστηκα est l’aoriste (« je me suis fatigué »). La voix médio-passive peut exprimer un changement d’état.'},
   {number:2,text:'Η σκυλίτσα signifie « la petite chienne » ; σκύλος est « le chien ». Le suffixe -ίτσα forme ici un diminutif féminin.'},
   {number:3,text:'Γαυγίζω signifie « aboyer ». Άρχισε να γαυγίζει signifie « elle a commencé à aboyer » ; άρχισε est l’aoriste de αρχίζω.'},
   {number:4,text:'Καλώς ήρθατε est une formule d’accueil (« soyez les bienvenus »). Au singulier familier, on dit καλώς ήρθες.'},
   {number:5,text:'Μπάρμπα-Στέφανε est un vocatif familier de μπάρμπα-Στέφανος (« l’oncle Stéphanos »). Le vocatif sert à interpeller une personne.'},
   {number:6,text:'Πώς τα πας; est une expression idiomatique qui signifie « comment vas-tu ? », littéralement « comment vont les choses pour toi ? ».'},
   {number:7,text:'Βρήκαμε est l’aoriste de βρίσκω (« trouver »). Le radical d’aoriste est βρηκ- : βρήκα, βρήκες, βρήκε, βρήκαμε, βρήκατε, βρήκαν.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Ο παππούς τους δεν ακούει καλά.',solution:'Le grand-père n’entend pas bien.'},
   {direction:'el-fr',prompt:'Μετά τη στροφή, υπάρχει ένα μονοπάτι που συνεχίζει προς τα κάτω.',solution:'Après le virage, il y a un sentier qui continue vers le bas.'},
   {direction:'el-fr',prompt:'Πολλά λέγονται και πολλά ακούγονται.',solution:'Beaucoup de choses se disent et beaucoup s’entendent.'},
   {direction:'el-fr',prompt:'Η Λίτσα με τη Σοφία συναντιούνται στην πλατεία του χωριού κάθε βράδυ και τα λένε.',solution:'Litsa et Sofia se rencontrent tous les soirs sur la place du village et discutent.'},
   {direction:'el-fr',prompt:'Βρήκαμε τον μπάρμπα-Στέφανο στο δρόμο με το γαϊδουράκι του.',solution:'Nous avons trouvé l’oncle Stéphanos sur la route avec son âne.'},
   {direction:'fr-el',prompt:'Πόσο κοστίζει το …;',translation:'Combien coûte le morceau ?',solution:'Πόσο κοστίζει το κομμάτι;'},
   {direction:'fr-el',prompt:'… μέσα!',translation:'Entrez !',solution:'Ελάτε μέσα!'},
   {direction:'fr-el',prompt:'… τι σου λέω;',translation:'Tu entends ce que je te dis ?',solution:'Ακούς τι σου λέω;'}
  ]
 }

,
 {
  id:'el-les-40',sourceLessonNumber:40,level:'A1',title:'À l’intérieur de la petite maison',sourceTitle:'Μέσα στο σπιτάκι',subtitle:'Décrire l’intérieur d’une maison de campagne',
  sourcePages:{dialogue:[141,142,143,144],grammar:[141,142,143,144],exercises:[143,144,145]},
  dialogue:[
  ["","Τα παιδιά ακολουθούν τον παππού και μπαίνουν στο σπίτι.","Ta pedhiá akolouthoún ton papoú ke bénoun sto spíti.","Les jeunes suivent le grand-père et entrent dans la maison."],
  ["","Επειδή έξω έχει πολύ φως, μέσα φαίνεται σκοτεινά.","Epidhí éxo échi polí fos, mésa fé nete skotiná.","À cause de la lumière extérieure *(Puisque dehors il-y-a beaucoup lumière)*, l’intérieur paraît sombre."],
  ["","Για να πούμε την αλήθεια, τα παράθυρα είναι πολύ μικρά και πολύ λίγα.","Ya na poúme tin alíthia, ta paráthyra íne polí mikrá ke polí líga.","À vrai dire *(Pour que nous-disions la vérité)*, les fenêtres sont petites et peu nombreuses *(très rares)*."],
  ["","Μυρίζει όμορφα: είναι η μυρωδιά ξύλου στο τζάκι, του μελιού από το πεύκο και του κεριού.","Mirízi ómorfa: íne i myro dhiá xílou sto tzáki, tou melioú apó to péfko ke tou kérioú.","Cela sent bon : c’est l’odeur du bois de cheminée, du miel de pin et de la cire."],
  ["","Βεβαίως δεν ανάβουν φωτιά το καλοκαίρι,","Veveos dhen an ávoun fotiá to kalokéri,","Bien sûr, ils n’allument pas de feu en été"],
  ["","αλλά η μυρωδιά έμεινε από τους μήνες τους κρύους.","allá i myro dhiá émine apó tous mínes tous kríous.","mais l’odeur est restée depuis les mois froids."],
  ["","Μια εικόνα, κεντήματα, παλιές φωτογραφίες και μερικά βιβλία προσφέρουν μια γλυκιά θαλπωρή στην κάμαρα.","Mia ikóna, kendímata, paliés fotografías ke meriká vivlía prosfér oun mia ghlikiá thalporí stin kámara.","Une petite icône, [des] broderies, [de] vieilles photos et quelques livres apportent à un doux *(sucré)* charme à la pièce."]
 ],
  sourceNotes:[
   {number:1,text:'Επειδή signifie « parce que ». Για να πούμε την αλήθεια est une expression qui signifie « à vrai dire, pour dire la vérité ».'},
   {number:2,text:'Μυρίζω signifie « sentir, dégager une odeur ». Il peut être transitif (« sentir quelque chose ») ou intransitif : Μυρίζει όμορφα (« Ça sent bon »).'},
   {number:3,text:'Το τζάκι signifie « la cheminée ». Το κερί signifie « la cire » mais aussi « la bougie » ; ανάβω ένα κερί signifie « allumer une bougie ».'},
   {number:4,text:'Μένω signifie « rester, demeurer ». Son présent est μένω et son aoriste έμεινα : η μυρωδιά έμεινε (« l’odeur est restée »).'},
   {number:5,text:'Η εικόνα signifie « l’image » ou « l’icône ». Le diminutif est εικονίτσα. Κέντημα signifie « broderie » ; φωτογραφία « photographie ».'},
   {number:6,text:'Προσφέρω signifie « offrir, apporter, proposer ». À la voix médio-passive, προσφέρομαι signifie « se proposer ».'},
   {number:7,text:'Γλυκός, γλυκιά, γλυκό signifie « doux » ou « sucré ». Au féminin, l’adjectif prend la terminaison -ιά : γλυκιά θαλπωρή (« une douce chaleur »).'},
   {number:8,text:'Η καμάρα est un emprunt à l’italien et peut désigner une chambre ou une pièce ; ici, le texte emploie le mot au sens d’une pièce de la maison.'},
   {number:9,text:'Και signifie « et », mais peut aussi se traduire par « aussi » ou « également ». La répétition και… και… correspond à « à la fois… et… ».'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Οι φωνές των παιδιών ακούγονται από μακριά.',solution:'Les voix des enfants s’entendent de loin.'},
   {direction:'el-fr',prompt:'Το γαϊδουράκι ακολουθεί τον μπάρμπα-Στέφανο.',solution:'Le petit âne suit l’oncle Stéphanos.'},
   {direction:'el-fr',prompt:'Το καλοκαίρι νυχτώνει αργά.',solution:'En été, la nuit tombe tard.'},
   {direction:'el-fr',prompt:'Κάνει κρύο τώρα, δεν θέλεις να ανάψεις φωτιά;',solution:'Il fait froid maintenant, tu ne veux pas allumer un feu ?'},
   {direction:'el-fr',prompt:'Ανάβουμε το φως όταν σκοτεινιάζει.',solution:'Nous allumons la lumière quand il fait sombre.'},
   {direction:'fr-el',prompt:'Είναι … στο σπίτι.',translation:'Il/elle est à l’intérieur de la maison.',solution:'Είναι μέσα στο σπίτι.'},
   {direction:'fr-el',prompt:'Ο παππούς … να … το … .',translation:'Le grand-père veut allumer la cheminée.',solution:'Ο παππούς θέλει να ανάψει το τζάκι.'},
   {direction:'fr-el',prompt:'Αλλά το τζάκι … … .',translation:'Mais la cheminée ne s’allume pas facilement.',solution:'Αλλά το τζάκι δεν ανάβει εύκολα.'}
  ]
 }

,
 {
  id:'el-les-41',sourceLessonNumber:41,level:'A1',title:'L’heure de l’ouzo',sourceTitle:'Ώρα για ουζάκι',subtitle:'Proposer une boisson et s’asseoir sous la tonnelle',
  sourcePages:{dialogue:[145,146,147],grammar:[145,146,147,148],exercises:[147,148]},
  dialogue:[
  ["","Πού είναι η γιαγιά;","Pú íne i yayiá?","Où est *(la)* grand-mère ?"],
  ["","Κάθε πρωί πηγαίνει στο βουνό και μαζεύει χόρτα για τα κουνέλια.","Káthe proí piyéni sto vounó ke mazévi chórta ya ta kounélia.","Chaque matin elle monte *(va)* dans la montagne et ramasse de l’herbe pour les lapins."],
  ["","Σε λίγο έρχεται. Τι θα πιείτε; Ένα ουζάκι;","Se lígo érchete. Ti tha píite? Éna ouzáki?","Elle va arriver *(dans peu elle-arrive)*. Qu’est-ce que vous prendrez *(vous boirez)*, un ouzo ?"],
  ["","Νεράκι για μένα, σας παρακαλώ.","Neráki ya ména, sas parakaló.","De l’eau *(petite-eau)* pour moi, s’il vous plaît."],
  ["","Εγώ, ουζάκι, ευχαριστώ.","Egó, ouzáki, efcharistó.","[Pour] moi, un ouzo, merci."],
  ["","Και για μένα.","Ke ya ména.","Et pour moi [aussi]."],
  ["","Ας καθίσουμε έξω κάτω απ’ την κληματαριά!","As kathísoume éxo káto ap’ tin klimatariá!","Asseyons-nous dehors sous la tonnelle !"]
 ],
  sourceNotes:[
   {number:1,text:'Μαζεύω signifie « ramasser, cueillir ». Son aoriste est μάζεψα : μαζεύω, μάζεψα.'},
   {number:2,text:'Τα χόρτα désigne les herbes, les plantes vertes ou l’herbe. Le mot est généralement employé au pluriel dans ce sens.'},
   {number:3,text:'Ουζάκι est le diminutif de το ούζο (« l’ouzo »). Le suffixe -άκι forme un diminutif neutre.'},
   {number:4,text:'Νεράκι est le diminutif de το νερό (« l’eau ») et signifie ici « un petit verre d’eau » ou simplement « de l’eau » dans un registre familier.'},
   {number:5,text:'Η κληματαριά désigne une tonnelle ou une pergola couverte de vigne. Κάτω από signifie « sous, en dessous de ».'},
   {number:6,text:'Ας suivi du subjonctif sert à proposer une action commune : Ας καθίσουμε! (« Asseyons-nous ! »).'},
   {number:7,text:'Για μένα est la forme pleine du pronom personnel à la première personne du singulier après une préposition : « pour moi ». De même, από μένα signifie « de ma part ».'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Τελειώνω το βιβλίο μου και σου το δίνω.',solution:'Je termine mon livre et je te le donne.'},
   {direction:'el-fr',prompt:'Αυτή η κάμαρα έχει μικρά παράθυρα.',solution:'Cette pièce a de petites fenêtres.'},
   {direction:'el-fr',prompt:'Θέλω να πάω κανένα ταξιδάκι.',solution:'Je veux faire un petit voyage.'},
   {direction:'el-fr',prompt:'Στην κορυφή του ανηφορικού δρόμου βλέπουμε τη θάλασσα.',solution:'Au sommet de la route en montée, nous voyons la mer.'},
   {direction:'el-fr',prompt:'Ας πηγαίνουμε!',solution:'Allons-y !'},
   {direction:'fr-el',prompt:'Θα μείνω μερικές μέρες.',translation:'Je resterai quelques jours.',solution:'Θα μείνω μερικές μέρες.'},
   {direction:'fr-el',prompt:'Φέρτε μας δύο …!',translation:'Apportez-nous deux ouzos !',solution:'Φέρτε μας δύο ουζάκια!'},
   {direction:'fr-el',prompt:'Θα της προσφέρω ένα καινούριο βιβλίο.',translation:'Je lui offrirai un nouveau livre.',solution:'Θα της προσφέρω ένα καινούριο βιβλίο.'}
  ]
 }

,
 {
  id:'el-les-42-revision',sourceLessonNumber:42,level:'A1',title:'Révision',sourceTitle:'Επανάληψη',subtitle:'Déclinaisons, comparatifs, verbes et expressions courantes',
  sourcePages:{grammar:[149,150,151,152,153,154]},dialogue:[],
  sourceNotes:[
   {number:1,text:'Certains masculins ont un nominatif singulier en -ούς ou -ές et un pluriel en -ούδες ou -έδες. Modèles : ο παππούς, τον παππού, του παππού ; οι παππούδες, τους παππούδες, των παππούδων. De même : ο καφές, τον καφέ, του καφέ ; οι καφέδες, τους καφέδες, των καφέδων.'},
   {number:2,text:'Les noms composés avec μπάρμπα- (« oncle, vieux monsieur ») gardent ce premier élément invariable, tandis que le prénom qui suit se décline : ο μπάρμπα-Στέφανος, τον μπάρμπα-Στέφανο, του μπάρμπα-Στέφανου.'},
   {number:3,text:'Certains neutres en -ος ont un pluriel en -η : το μέρος, του μέρους, τα μέρη, των μερών ; το βάθος, του βάθους, τα βάθη, των βαθών. Au génitif pluriel, l’accent se place généralement sur la finale.'},
   {number:4,text:'Un adjectif substantivé au neutre pluriel peut exprimer une notion abstraite : τα καλά (« le bien »), τα σκοτεινά (« l’obscurité »).'},
   {number:5,text:'Les pronoms personnels de première et deuxième personnes possèdent des formes pleines et des formes réduites : εγώ / εμένα / με / μου (« moi, me, mon »), εσύ / εσένα / σε / σου (« toi, te, ton »), εμείς / εμάς / μας (« nous »), εσείς / εσάς / σας (« vous »).'},
   {number:6,text:'La forme pleine s’emploie pour insister sur la personne ou après la plupart des prépositions : για μένα (« pour moi »), από εσένα (« de toi »). La forme réduite se place généralement avant le verbe ou après un impératif : με βλέπεις (« tu me vois »), πες μου (« dis-moi »), φέρτε μας (« apportez-nous »).'},
   {number:7,text:'Les formes réduites au génitif placées après un nom expriment la possession : η βαλίτσα μου (« ma valise »), οι βαλίτσες τους (« leurs valises »). Si le pronom est placé entre le nom et le verbe, il porte un accent écrit pour éviter une confusion : ο φίλος μου λέει (« mon ami dit ») / ο φίλος μού λέει (« mon ami me dit »).'},
   {number:8,text:'Le comparatif de supériorité se forme avec πιο + adjectif + από (« plus… que ») ou avec un suffixe comparatif : πιο μεγάλος από τον Νίκο / μεγαλύτερος από τον Νίκο (« plus grand que Nikos »).'},
   {number:9,text:'L’égalité se forme avec τόσο… όσο (και) (« aussi… que ») : είναι τόσο μεγάλος όσο ο Νίκος (« il est aussi grand que Nikos »). L’infériorité se forme avec λιγότερο… από ou πιο λίγο… από (« moins… que »).'},
   {number:10,text:'Le superlatif relatif se forme avec l’article défini et l’adjectif au comparatif : ο μεγαλύτερος (« le plus grand »). Le superlatif absolu se forme avec le suffixe -ότατος, -ότατη, -ότατο ou avec πολύ + adjectif : πολύ μεγάλος (« très grand »).'},
   {number:11,text:'À l’aoriste actif de la conjugaison de type 2, le radical se forme souvent avec le sigma (σ) : ρωτάω → ρωτήσω, φορώ → φορέσω, περνάω → περάσω. Selon la consonne finale du radical, le sigma peut se combiner et produire notamment ψ ou ξ.'},
   {number:12,text:'À l’aoriste médio-passif, certains verbes de type 2 prennent le suffixe -ηθώ : οδηγούμαι → οδηγηθώ, avec les formes οδηγηθείς, οδηγηθεί, οδηγηθούμε, οδηγηθείτε, οδηγηθούν. D’autres conservent le sigma : αγοράζομαι → αγοραστώ, αγοραστείς, αγοραστεί, αγοραστούμε, αγοραστείτε, αγοραστούν.'}
  ],
  exercises:[
   {direction:'fr-el',prompt:'Ένα μάθημα για έναν ξένο, μαθήματα για ξένους.',translation:'Un cours pour un étranger, des cours pour des étrangers.',solution:'Ένα μάθημα για έναν ξένο, μαθήματα για ξένους.'},
   {direction:'fr-el',prompt:'Φέρτε μου, φέρτε μας, φέρτε του, φέρτε τους.',translation:'Apportez-moi, apportez-nous, apportez-lui, apportez-leur.',solution:'Φέρτε μου, φέρτε μας, φέρτε του, φέρτε τους.'},
   {direction:'fr-el',prompt:'Ο ελληνικός καφές, τον ελληνικό καφέ, του ελληνικού καφέ.',translation:'Le café grec, le café grec (accusatif), du café grec.',solution:'Ο ελληνικός καφές, τον ελληνικό καφέ, του ελληνικού καφέ.'}
  ]
 },
 {
  id:'el-les-42-revision-dialogue',sourceLessonNumber:42,level:'A1',title:'Dialogue de révision',sourceTitle:'Διάλογος επανάληψης',subtitle:'Organiser des vacances en Chalcidique',
  sourcePages:{dialogue:[155,156],exercises:[155,156]},dialogue:[
  ["","Για πες μου λοιπόν, τι θες να κάνουμε το καλοκαίρι;","Ya pes mou lipón, ti thes na kánoume to kalokéri?","Dis-moi un peu, que veux-tu qu’on fasse cet été ?"],
  ["","Λέω να πάμε στη Χαλκιδική.","Léo na páme sti Chalkidhikí.","J’ai l’intention d’aller *(je dis que nous allions)* en Chalcidique."],
  ["","Ξέρεις πως ο παππούς μου έχει ένα σπιτάκι πλάι στη θάλασσα;","Xéris pos o papoús mou échi éna spitáki plái sti thálassa?","Tu sais que mon grand-père a une petite maison au bord de la mer."],
  ["","Γιατί όχι;","Yiatí óchi?","Pourquoi pas ?"],
  ["","Ξέρεις, εκεί η θάλασσα είναι πολύ ωραία.","Xéris, ekí i thálassa íne polí oréa.","Tu sais, là-bas la mer est très agréable *(bonne)*."],
  ["","Ναι, το ξέρω…","Ne, to xéro…","Oui, je sais…"],
  ["","Και θα έχουμε το αυτοκίνητο του παππού μου.","Ke tha échoume to aftokínito tou papoú mou.","Et nous aurons la voiture de mon grand-père."],
  ["","Καλά…","Kalá…","C’est bien…"],
  ["","Σ’ αρέσει πιο πολύ ο περίπατος στα βουνά;","S’ arési pio polí o perípatos sta vouná?","Tu préfères la promenade en montagne *(dans les montagnes)* ?"],
  ["","Ε, όχι και τόσο…","E, óchi ke tóso…","Eh bien, pas tant [que ça]…"],
  ["","Τι έχεις; Μυρίζομαι πως δεν σ’ αρέσει πολύ.","Ti échis? Myrízome pos dhen s’ arési polí.","Qu’y a-t-il ? Je sens que ça ne te plaît pas beaucoup."],
  ["","Όχι, καλά, μ’ αρέσει…","Óchi, kalá, m’ arési…","Non, ça va, ça me plaît…"],
  ["","Άντε, γιατί δεν μου λες την αλήθεια, ε;","Ánde, yiatí dhen mou les tin alíthia, e?","Allez, pourquoi ne me dis-tu pas la vérité, hein ?"],
  ["","Μάλιστα ο παππούς σου και η γιαγιά σου θα έρθουν κι αυτοί, αλλά δεν τους ξέρω εγώ, και μήπως…","Málista o papoús sou ke i yayiá sou tha érthoun ki aftí, allá dhen tous xéro egó, ke mípos…","Oui, ton grand-père et [ta] grand-mère sont gentils *(bons)*, mais je ne les connais pas, et peut-être…"],
  ["","Μπα, μην ανησυχείς! Δεν θα ’ρθουν, θα είμαστε μόνοι μας.","Ba, min anisichís! Dhen tha ’rthoun, tha ímaste móni mas.","Mais, ne t’inquiète pas ! Ils ne viendront pas, nous serons seuls."],
  ["","Α, καλά! Πότε θα πάμε;","A, kalá! Póte tha páme?","Ah d’accord *(bien)* ! Quand partons-nous ?"]
 ],
  sourceNotes:[],exercises:[
   {direction:'el-fr',prompt:'Ένα μάθημα για ξένο, μαθήματα για ξένους.',solution:'Un cours pour un étranger, des cours pour des étrangers.'},
   {direction:'el-fr',prompt:'Φέρτε μου, φέρτε μας, φέρτε του, φέρτε τους.',solution:'Apportez-moi, apportez-nous, apportez-lui, apportez-leur.'},
   {direction:'el-fr',prompt:'Ο ελληνικός καφές, τον ελληνικό καφέ, του ελληνικού καφέ.',solution:'Le café grec, le café grec à l’accusatif, du café grec au génitif.'},
   {direction:'el-fr',prompt:'Οι ελληνικοί καφέδες, τους ελληνικούς καφέδες, των ελληνικών καφέδων.',solution:'Les cafés grecs, les cafés grecs à l’accusatif, des cafés grecs au génitif.'},
   {direction:'el-fr',prompt:'Θα κοιμηθώ, θα κοιμηθείς, θα κοιμηθεί, θα κοιμηθούμε, θα κοιμηθείτε, θα κοιμηθούν.',solution:'Je dormirai, tu dormiras, il/elle dormira, nous dormirons, vous dormirez, ils/elles dormiront.'},
   {direction:'el-fr',prompt:'Γιατί δεν έρχεσαι; Επειδή δεν θέλω.',solution:'Pourquoi ne viens-tu pas ? Parce que je ne veux pas.'}
  ]
 },
 {
  id:'el-les-43',sourceLessonNumber:43,level:'A1',title:'Un très bel endroit',sourceTitle:'Ένα πανέμορφο σημείο',subtitle:'Profiter de la fraîcheur du soir et trinquer avec le grand-père',
  sourcePages:{dialogue:[157,158],grammar:[157,158,159,160],exercises:[159,160]},
  dialogue:[
  ["","Το σπιτάκι και η κληματαριά κρατούν ακόμη τη δροσιά που έφερε η νύχτα.","To spitáki ke i klimatariá kratoún akóma ti drosóula pou éfere i níchta.","La maison et la tonnelle gardent encore la fraîcheur apportée par la nuit *(qu’a apporté la nuit)*."],
  ["","Ωστόσο με τη ζέστη τα τζιτζίκια έχουν αρχίσει το αδιάκοπο τραγούδι τους.","Ostóso me ti zésti ta tzitzíkia échoun archísei to adhiákopo tragoudhi tous.","Cependant *(pourtant)* avec *(dans)* la chaleur, les cigales ont commencé leur chant ininterrompu."],
  ["","Ο παππούς φέρνει στα παιδιά που κάθονται έξω στην αυλή, ούζο και κρύο νερό.","O papoús férni sta pedhiá pou káthonde éxo stin avlí, oúzo ke krío neró.","Le grand-père apporte aux jeunes, qui sont assis à l’extérieur sur la terrasse *(cour)*, de l’ouzo et de l’eau fraîche *(froide)*."],
  ["","Επίσης φέρνει ελιές, φέτα, αγγούρια και ντομάτες σε μικρά κομμάτια.","Epísis férni eliés, féta, anghoúria ke domátes se mikrá kommátia.","*(Également)* Il apporte aussi *(et)* des olives, de la féta, des concombres et des tomates [coupées] en petits morceaux :"],
  ["","Στην υγειά σας, παιδιά!","Stin iyá sas, pedhiá!","À *(Dans)* votre santé, les enfants !"],
  ["","Στην υγειά σου παππού!","Stin iyá sou, papoú!","À *(Dans)* la tienne *(ta santé)*, grand-père !"],
  ["","Στην υγειά μας!","Stin iyá mas!","À *(Dans)* la nôtre *(notre santé)* !"]
 ],
  sourceNotes:[
   {number:1,text:'Το σημείο signifie « le point, l’endroit », mais aussi « le signe, la marque ». Dans το σημείο συνάντησης, il désigne le lieu de rendez-vous.'},
   {number:2,text:'Ακόμα et ακόμη signifient « encore ». Les deux graphies sont possibles.'},
   {number:3,text:'Φέρνω (« apporter ») a pour aoriste έφερα. Comme pour plusieurs verbes, l’augment ε- apparaît au passé et l’accent remonte sur le radical.'},
   {number:4,text:'Έχουν αρχίσει est le parfait du verbe αρχίζω (« commencer »). Il correspond au passé composé français et peut aussi se traduire par un présent selon le contexte : « ils ont commencé ».'},
   {number:5,text:'Η φέτα est un fromage grec traditionnel, généralement préparé à partir de lait de brebis. Le mot est emprunté à l’italien fetta (« tranche »).'},
   {number:6,text:'Υγειά est une forme populaire de υγεία (« santé »), employée dans les toasts : στην υγειά σου (« à ta santé »), στην υγειά σας (« à votre santé »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Κάθομαι και διαβάζω το βιβλίο σου.',solution:'Je suis assis et je lis ton livre.'},
   {direction:'el-fr',prompt:'Ο σερβιτόρος μας έφερε λίγη φέτα και ελιές μαζί με το ούζο.',solution:'Le garçon nous a apporté un peu de feta et des olives avec l’ouzo.'},
   {direction:'el-fr',prompt:'Πώς μπορείς να διαβάζεις στο σκοτάδι;',solution:'Comment peux-tu lire dans l’obscurité ?'},
   {direction:'el-fr',prompt:'Τον Νίκο τον συνάντησα για πρώτη φορά στο σπίτι της Λίτσας.',solution:'Nikos, je l’ai rencontré pour la première fois chez Litsa.'},
   {direction:'el-fr',prompt:'Γεια σου! Τα λέμε αύριο!',solution:'Au revoir ! À demain !'},
   {direction:'fr-el',prompt:'Η γιαγιά … τις ελιές.',translation:'La grand-mère récolte les olives.',solution:'Η γιαγιά μαζεύει τις ελιές.'},
   {direction:'fr-el',prompt:'Θα … έξω;',translation:'Vous allez manger dehors ?',solution:'Θα φάτε έξω;'},
   {direction:'fr-el',prompt:'Δεν μπορώ να …, περιμένω να … .',translation:'Je ne peux pas dormir, j’attends qu’ils arrivent.',solution:'Δεν μπορώ να κοιμηθώ, περιμένω να φθάσουν.'},
   {direction:'fr-el',prompt:'… από δω!',translation:'Partez d’ici !',solution:'Φύγετε από δω!'},
   {direction:'fr-el',prompt:'Τι θέλετε να σας …;',translation:'Que voulez-vous que je vous apporte ?',solution:'Τι θέλετε να σας φέρω;'}
  ]
 },
 {
  id:'el-les-44',sourceLessonNumber:44,level:'A1',title:'La chère grand-mère',sourceTitle:'Η αγαπημένη γιαγιά',subtitle:'Accueillir sa grand-mère et présenter ses amis',
  sourcePages:{dialogue:[159,160,161,162],grammar:[159,160,161,162],exercises:[163,164]},
  dialogue:[
  ["","Να η γιαγιά! Έρχεται.","Na i yayiá! Érchete.","Voilà grand-mère [qui] arrive !"],
  ["","Γεια σου γιαγιά! Τι κάνεις;","Yia sou yayiá! Ti kánis?","Bonjour grand-mère ! Comment vas-tu ?"],
  ["","Καλώς τον! Έλα να σε φιλήσω!","Kalós ton! Éla na se filíso!","Sois le bienvenu ! Viens que je t’embrasse !"],
  ["","Τι κάνεις; Από πότε έχεις να μας γράψεις;","Ti kánis? Apó póte échis na mas grápsis?","Comment ça va ? Ça fait combien de temps *(depuis quand)* que tu ne nous as pas écrit ?"],
  ["","Ούτε μας πήρες τηλέφωνο! λέει ο παππούς.","Oúte mas píres tiléfono! léi o papoús.","… tu ne nous as même pas *(pas-même nous a pris)* téléphoné ! dit le grand-père."],
  ["","Οι σπουδές και οι εξετάσεις μας απασχολούν πολύ τον Ιούνιο.","I spoudhés ke i exetásis mas apaschol oún polí ton Ioúnio.","Les études et les examens nous accaparent *(occupent)* beaucoup en juin."],
  ["","Εντάξει χρυσό μου, το ξέρουμε… χάρη στους γονείς σου.","Endáxi chrysó mou, to xéroume… chári stous gonís sou.","Ne t’en fais pas *(d’accord)*, mon trésor *(mon or)*, nous le savons [bien]… grâce à tes parents."],
  ["","Να σου συστήσω τους φίλους μου: η Λίτσα και ο Κώστας.","Na sou sistíso tous fí lous mou: i Lítsa ke o Kóstas.","Que je te présente mes amis : Litsa et Kostas."],
  ["","Αγόρι μου, έχεις αφήσει την κοπέλα σου στην Αθήνα;","Agóri mou, échis afísi tin kopéla sou stin Athína?","Mon petit *(mon garçon)*, tu as laissé ta petite amie *(jeune-fille)* à Athènes ?"],
  ["","Ναι, η Βάσω είναι καινούρια στη δουλειά και πρέπει να δουλεύει πολύ, καημένη.","Ne, i Vásso íne kenúria sti dhoul iá ke prépi na dhoul évi polí, kaiméni.","Oui, Vasso est nouvelle dans [son] travail et elle doit bosser *(travailler)* beaucoup, [la] pauvre !"],
  ["","Αλλά θα έχει άδεια και το Σαββατοκύριακο θα έρθει.","Allá tha échi ádhia ke to Savvatokíriako tha érthi.","Mais elle va avoir des congés *(permission)* et elle viendra ce week-end."]
 ],
  sourceNotes:[
   {number:1,text:'Καλώς est un adverbe qui signifie « bien ». Dans les formules d’accueil, on dit καλώς ήρθες (familier singulier) ou καλώς ήρθατε (pluriel ou politesse).'},
   {number:2,text:'Από πότε έχεις να μας γράψεις; est une construction qui demande depuis combien de temps une action n’a pas été faite. Έχω να + verbe signifie ici « cela fait combien de temps que tu ne nous as pas écrit ? ».'},
   {number:3,text:'Παίρνω τηλέφωνο signifie « téléphoner ». Πήρες est l’aoriste de παίρνω : πήρα, πήρες, πήρε, πήραμε, πήρατε, πήραν.'},
   {number:4,text:'Απασχολώ signifie « occuper, prendre du temps ». Οι σπουδές (« les études ») et οι εξετάσεις (« les examens ») sont des noms féminins au pluriel.'},
   {number:5,text:'Χάρη σε signifie « grâce à » et se construit avec l’accusatif : χάρη στους γονείς σου (« grâce à tes parents »).'},
   {number:6,text:'Συστήνω signifie « présenter quelqu’un ». Να σου συστήσω… (« Permets-moi de te présenter… ») est une formule courante.'},
   {number:7,text:'Αφήνω signifie « laisser ». Έχεις αφήσει est le parfait : « tu as laissé ». La forme de participe est αφήσει.'},
   {number:8,text:'Άδεια signifie « congé » ou « permission ». Σαββατοκύριακο (« week-end ») est un nom neutre composé de Σάββατο (« samedi ») et Κυριακή (« dimanche »).'},
   {number:9,text:'Οι γονείς signifie « les parents » (le père et la mère). Au singulier, ο γονιός peut désigner le père ou la mère ; le grec distingue aussi ο πατέρας (« le père ») et η μητέρα (« la mère »).'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Παιδιά, να σας συστήσω την κοπέλα μου.',solution:'Les amis, je vous présente ma copine.'},
   {direction:'el-fr',prompt:'Πρέπει ο καινούργιος υπάλληλος να συστηθεί στους άλλους.',solution:'Il faut que le nouvel employé se présente aux autres.'},
   {direction:'el-fr',prompt:'Συναντώ την κοπέλα κάθε μέρα στη στάση του λεωφορείου.',solution:'Je rencontre la jeune fille tous les jours à l’arrêt d’autobus.'},
   {direction:'el-fr',prompt:'Για πες μου τα νέα!',solution:'Raconte-moi les nouvelles !'},
   {direction:'el-fr',prompt:'Είναι ώρα να πάμε να κοιμηθούμε.',solution:'Il est temps d’aller se coucher.'},
   {direction:'fr-el',prompt:'Πού … τη βαλίτσα σου;',translation:'Où as-tu laissé ta valise ?',solution:'Πού άφησες τη βαλίτσα σου;'},
   {direction:'fr-el',prompt:'Δεν … τι ώρα είναι;',translation:'Tu ne vois pas l’heure qu’il est ?',solution:'Δεν βλέπεις τι ώρα είναι;'},
   {direction:'fr-el',prompt:'… … εδώ;',translation:'Tu es nouvelle ici ?',solution:'Είσαι νέα εδώ;'},
   {direction:'fr-el',prompt:'… … ελληνικά;',translation:'Tu comprends le grec ?',solution:'Καταλαβαίνεις ελληνικά;'},
   {direction:'fr-el',prompt:'Μπορώ να … … … …;',translation:'Je peux te confier les enfants pour un moment ?',solution:'Μπορώ να σου αφήσω τα παιδιά για λίγο;'}
  ]
 }

,
 {
  id:'el-les-45',sourceLessonNumber:45,level:'A1',title:'Les études',sourceTitle:'Οι σπουδές',subtitle:'Parler de ses études, de ses examens et de son logement',
  sourcePages:{dialogue:[165,166,167,168],grammar:[165,166,167,168],exercises:[167,168]},
  dialogue:[
  ["","Είστε φοιτητές κι εσείς;","Íste fitités ki esís?","Vous êtes étudiants vous aussi ?"],
  ["","Ναι, στο ίδιο πανεπιστήμιο, αλλά σε διαφορετικές σχολές.","Ne, sto ídhio panepistímio, allá se dhi aforetikés scholés.","Oui, dans la même université, mais dans des facultés différentes."],
  ["","Εγώ σπουδάζω βιολογία στο Πανεπιστήμιο Πατρών","Egó spoudházo viología sto Panepistímio Patrón","Moi, j’étudie la biologie à l’Université de Patras"],
  ["","και η Λίτσα σπουδάζει διαχείριση πολιτισμικού περιβάλλοντος.","ke i Lítsa spoudházi dhi achírisi politismikoú perivállontos.","et Litsa étudie la gestion du patrimoine culturel *(culturel milieu)*."],
  ["","Μπράβο σας! Και πήρατε καλούς βαθμούς στις εξετάσεις;","Brávo sas! Ke pírate kaloús vathmoús stis exetásis?","Bravo *(à vous)* ! Et vous avez eu *(avez pris)* de bonnes notes aux examens ?"],
  ["","Ναι, ευτυχώς, η Λίτσα πήρε υποτροφία για να σπουδάσει ιστορία και αρχαιολογία στην Αθήνα.","Ne, eftichós, i Lítsa píre ipotrofía ya na spoudhásei istoría ke archaiología stin Athína.","Oui, heureusement. Litsa a reçu *(a pris)* une bourse pour étudier [l’]histoire et [l’]archéologie à Athènes."],
  ["","Ετοιμάζω τώρα τη διδακτορική μου διατριβή.","Etimázo tóra ti dhidhaktorikí mou dhiatriví.","Je prépare maintenant ma thèse de doctorat *(la doctorale ma thèse)*."],
  ["","Συγχαρητήρια! Δηλαδή, είστε και οι δύο από την Πάτρα αλλά εσύ θα μείνεις στην Αθήνα.","Sincharitíria! Dhiladhí, íste ke i dhío apó tin Pátra allá esí tha mínis stin Athína.","Félicitations ! Donc *(c’est-à-dire)* vous êtes tous les deux de Patras, mais toi tu vas résider *(tu-habiteras)* à Athènes."],
  ["","Μήπως θα μείνεις σε φοιτητική εστία;","Mípos tha mínis se fititikí estía?","Tu habiteras peut-être en cité universitaire *(étudiante foyer)* ?"],
  ["","Όχι, θα μείνω στη θεία μου για κάποιο χρονικό διάστημα.","Óchi, tha míno sti thía mou ya ká pio chronikó dhiástima.","Non, j’habiterai chez ma tante un certain temps *(pour certain temporel intervalle)*."],
  ["","Καλή επιτυχία!","Kalí epitichía!","Bonne chance *(succès)* !"]
 ],
  sourceNotes:[
   {number:1,text:'Ο φοιτητής signifie « l’étudiant » ; η φοιτήτρια est la forme féminine. Φοιτώ signifie « suivre des études » et peut se construire avec le nom d’un établissement.'},
   {number:2,text:'Η σχολή désigne une faculté ou une école supérieure ; το σχολείο désigne une école primaire ou secondaire.'},
   {number:3,text:'Πανεπιστήμιο Πατρών signifie « Université de Patras ». Πατρών est le génitif pluriel de Πάτρα, employé dans le nom officiel de l’université.'},
   {number:4,text:'Διαχείριση signifie « gestion ». Το περιβάλλον signifie « l’environnement » ; πολιτισμικός, πολιτισμική, πολιτισμικό signifie « culturel ».'},
   {number:5,text:'Ο βαθμός signifie « la note, le résultat ». Υποτροφία signifie « bourse d’études » ; πήρε est l’aoriste de παίρνω (« recevoir, prendre »).'},
   {number:6,text:'Για να suivi du subjonctif exprime le but : για να σπουδάσει (« afin d’étudier »).'},
   {number:7,text:'Η διατριβή signifie « la thèse ». Διδακτορική διατριβή signifie « thèse de doctorat ». Ετοιμάζω signifie « préparer ».'},
   {number:8,text:'Η φοιτητική εστία signifie « résidence universitaire ». Χρονικό διάστημα signifie « période, laps de temps ». Καλή επιτυχία est une formule pour souhaiter bonne chance.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Για πες μου, τι σπουδάζεις;',solution:'Dis-moi, qu’est-ce que tu étudies ?'},
   {direction:'el-fr',prompt:'Σπουδάζω αρχαιολογία στο Πανεπιστήμιο Αθηνών.',solution:'J’étudie l’archéologie à l’Université d’Athènes.'},
   {direction:'el-fr',prompt:'Ξέρω κάποιον που δουλεύει στο τμήμα αρχαιολογίας.',solution:'Je connais quelqu’un qui travaille au département d’archéologie.'},
   {direction:'el-fr',prompt:'Εγώ μένω τώρα στην Αθήνα.',solution:'Moi, j’habite maintenant à Athènes.'},
   {direction:'el-fr',prompt:'Πρέπει να πάρω καλούς βαθμούς.',solution:'Je dois obtenir de bonnes notes.'},
   {direction:'fr-el',prompt:'Πρέπει να … και … είναι δύσκολα.',translation:'Je dois étudier, c’est difficile.',solution:'Πρέπει να σπουδάσω και είναι δύσκολα.'},
   {direction:'fr-el',prompt:'Πότε … τη διατριβή σου;',translation:'Quand vas-tu terminer ta thèse ?',solution:'Πότε θα τελειώσεις τη διατριβή σου;'},
   {direction:'fr-el',prompt:'Καλά που … καλούς βαθμούς στις εξετάσεις.',translation:'C’est bien que tu aies eu de bonnes notes aux examens.',solution:'Καλά που πήρες καλούς βαθμούς στις εξετάσεις.'},
   {direction:'fr-el',prompt:'Οι γονείς μου … σ’ αυτό το τμήμα.',translation:'Mes parents travaillent dans le département.',solution:'Οι γονείς μου δουλεύουν σ’ αυτό το τμήμα.'},
   {direction:'fr-el',prompt:'Ο παππούς … σ’ ένα παλιό σπίτι.',translation:'Le grand-père habite dans une ancienne maison.',solution:'Ο παππούς μένει σ’ ένα παλιό σπίτι.'}
  ]
 },
 {
  id:'el-les-46',sourceLessonNumber:46,level:'A1',title:'Les étudiants et les réseaux sociaux',sourceTitle:'Οι φοιτητές και τα κοινωνικά δίκτυα',subtitle:'Parler des études à l’étranger et de la colocation',
  sourcePages:{dialogue:[169,170,171,172],grammar:[169,170,171,172],exercises:[171,172,173]},
  dialogue:[
  ["","Ο Νίκος σπουδάζει Νομικά στην Αθήνα αλλά του χρόνου θα σπουδάσει στο εξωτερικό.","O Níkos spoudházi Nomiká stin Athína allá tou chrónou tha spoudhásei sto exoterikó.","Nikos étudie le droit à Athènes, mais l’année prochaine il étudiera à l’étranger."],
  ["","Συμμετέχει στο πρόγραμμα ανταλλαγής φοιτητών Εράσμους και θα πάει στη Λυών.","Simmetéchi sto prógramma andallaghís fititón Érasmous ke tha pái sti Lión.","Il participe au programme d’échange *(d’étudiants)* Erasmus et ira à Lyon."],
  ["","Εκεί θα συγκατοικήσει με τον ξάδελφό του, που σπουδάζει ήδη στη Λυών εδώ και δύο χρόνια.","Ekí tha singatik ísi me ton xádhel fó tou, pou spoudházi ídhi sti Lión edhó ke dhío chrónia.","Là, il habitera *(il-cohabitera)* avec son cousin qui étudie déjà à Lyon depuis deux ans."],
  ["","Αφού δεν έχουν πολλά λεφτά, μερικοί φοιτητές μοιράζονται ένα διαμέρισμα κατά τη διάρκεια των σπουδών τους.","Afoú dhen échoun pollá leftá, merikí fitités mirázonde éna dhiamérisma katá ti dhiárkia ton spoudhón tous.","Puisqu’ils n’ont pas beaucoup d’argent, certains étudiants vivent en colocation *(partagent un appartement)* pendant la durée de leurs études."],
  ["","Έτσι λοιπόν, ο καθένας έχει το δικό του δωμάτιο, αλλά η κουζίνα και το μπάνιο είναι κοινά.","Étsi lipón, o kathénas échi to dhikó tou dhomátio, allá i kouzína ke to bánio íne kiná.","Ainsi *(donc alors)*, chacun a sa propre chambre, mais la cuisine et la salle de bains sont communes."],
  ["","Ευτυχώς ο ξάδελφος έχει πρόσβαση στο διαδίκτυο...","Eftichós o xádhelfos échi prós vasi sto dhiadh íktio...","Heureusement le cousin a accès au réseau [Internet]…"],
  ["","και δημοσιεύει στο Facebook φωτογραφίες από το διαμέρισμα, από τους φίλους του και από τη φοιτητική του ζωή.","ke dhimosiévi sto Facebook fotografías apó to dhiamérisma, apó tous fí lous tou ke apó ti fititikí tou zoí.","et publie sur Facebook des photos de l’appartement, de [ses] amis et de sa vie d’étudiant."],
  ["","Πώς θα μπορούσαν άραγε να ζήσουν οι σημερινοί φοιτητές χωρίς Ίντερνετ;","Pós tha boroúsan árage na zísoun i simerini fitités chorís Ínternet?","Comment les étudiants d’aujourd’hui feraient-ils *(ils-pourraient qu’ils-vivent les actuels étudiants)* sans Internet ?"]
 ],
  sourceNotes:[
   {number:1,text:'Τα Νομικά désigne les études de droit. Το νομικό προέρχεται de l’adjectif νομικός, lui-même dérivé de το νόμος (« la loi »).'},
   {number:2,text:'Ο χρόνος signifie à la fois « le temps » et « l’année ». Au sens d’année, le pluriel courant est τα χρόνια ; le masculin pluriel οι χρόνοι s’emploie surtout dans des contextes plus formels.'},
   {number:3,text:'Συγκατοικώ signifie « habiter avec quelqu’un, vivre en colocation ». Le mot est composé de συν- (« avec ») et κατοικώ (« habiter ») ; le ν s’assimile à la consonne qui suit.'},
   {number:4,text:'Κατά τη διάρκεια signifie « pendant, au cours de ». Διάρκεια signifie « durée ».'},
   {number:5,text:'Ο καθένας signifie « chacun ». Το δικό του (« le sien, son propre ») est un adjectif possessif renforcé ; δικός, δική, δικό s’accorde avec le nom possédé.'},
   {number:6,text:'Το διαδίκτυο signifie « Internet ». Le mot est formé de διά- (« à travers ») et δίκτυο (« réseau ») ; il s’agit d’un calque grec de l’anglais inter-net.'},
   {number:7,text:'Θα μπορούσαν est une forme de θα + imparfait de μπορώ, utilisée ici pour exprimer une possibilité hypothétique (« pourraient »).'},
   {number:8,text:'Σημερινοί, σημερινές, σημερινά signifie « d’aujourd’hui, actuels ». Χωρίς signifie « sans » et est suivi de l’accusatif.'},
   {number:9,text:'Le manuel rappelle l’histoire de la diglossie grecque : la katharévousa (langue savante et archaïsante) a coexisté avec la dimotikí (langue populaire et vivante). Le grec moderne standard s’est développé à partir de la langue démotique.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Μοιράζονται ένα δωμάτιο στη φοιτητική εστία.',solution:'Ils partagent une chambre dans la résidence universitaire.'},
   {direction:'el-fr',prompt:'Ένας χρόνος διαρκεί δώδεκα μήνες.',solution:'Une année dure douze mois.'},
   {direction:'el-fr',prompt:'Παρακαλώ, να μας απαντήσετε μέσα σε δύο μέρες.',solution:'S’il vous plaît, veuillez nous répondre dans les deux jours.'},
   {direction:'el-fr',prompt:'Σήμερα το βράδυ η νύχτα είναι σκοτεινή, χωρίς άστρα.',solution:'Ce soir, la nuit est sombre, sans étoiles.'},
   {direction:'el-fr',prompt:'Κάθε χρόνο δημοσιεύει μερικά βιβλία.',solution:'Chaque année, il publie quelques livres.'},
   {direction:'fr-el',prompt:'Πέρασε … … .',translation:'Un an est déjà passé.',solution:'Πέρασε ένας χρόνος.'},
   {direction:'fr-el',prompt:'Μοιραζόμαστε … … … .',translation:'Nous partageons le même appartement.',solution:'Μοιραζόμαστε το ίδιο διαμέρισμα.'},
   {direction:'fr-el',prompt:'Δηλαδή, … …;',translation:'C’est-à-dire, vous habitez ensemble ?',solution:'Δηλαδή, μένετε μαζί;'}
  ]
 },
 {
  id:'el-les-47',sourceLessonNumber:47,level:'A1',title:'Les nouvelles',sourceTitle:'Τα νέα',subtitle:'Parler de ses études, de ses projets et de la situation économique',
  sourcePages:{dialogue:[173,174,175,176],grammar:[173,174,175,176],exercises:[175,176]},
  dialogue:[
  ["","Για πες μου για σένα! Τα νέα σου;","Ya pes mou ya séna! Ta néa sou?","Parle-moi donc de toi ! [Quelles sont] les *(tes)* nouvelles ?"],
  ["","Ο μπαμπάς μας είπε ότι θα πας στη Λυών.","O babás mas ípe óti tha pas sti Lión.","Ton *(le)* papa nous a dit que tu vas aller à Lyon."],
  ["","Σωστά, ήμουν υποψήφιος και με πήραν με εξετάσεις.","Sostá, ímoun ipopsífios ke me píran me exetásis.","Tout à fait, j’étais candidat et j’ai été pris *(ils m’ont pris avec)* après un examen."],
  ["","Πράγματι, με τη δύσκολη οικονομική κατάσταση στη χώρα μας,","Prágmati, me ti dhískoli ikonomikí katástasi sti chóra mas,","C’est vrai, avec *(en-fait)* la situation économique difficile dans notre pays,"],
  ["","αναγνωρίζω ότι είμαι τυχερός που μπορώ να συνεχίσω τις σπουδές μου.","anagh norízo óti íme ticherós pou boró na sinechíso tis spoudhés mou.","je reconnais que j’ai de la chance *(je suis chanceux)* de pouvoir *(que je-puisse)* continuer mes études."],
  ["","Και τι λέει η Βάσω;","Ke ti léi i Vásso?","Et que dit Vasso ?"],
  ["","Ευχαριστήθηκε και θα κάνει, λέει, υπομονή. Τι να σου πω;","Eftichist íke ke tha káni, léi, ipomoní. Ti na sou po?","Elle est contente et elle dit qu’elle sera patiente *(elle fera elle-dit patience)*. Que veux-tu que je te dise ?"],
  ["","Ένας χρόνος περνάει τόσο γρήγορα.","Énas chrónos pern ái tóso grígora.","Un an passe si vite."],
  ["","Αμέ! Το ξέρουμε και το παραξέρουμε, παιδί μου.","Amé! To xéroume ke to paraxéroume, pedhí mou.","Et comment ! [Nous ne] le savons [que] trop bien *(nous-savons et savons-beaucoup)*, mon petit *(enfant)*."],
  ["","Και γελάνε όλοι με την καρδιά τους.","Ke yeláne óli me tin kardiá tous.","Et tous rient de bon *(leur)* cœur."]
 ],
  sourceNotes:[
   {number:1,text:'Τα νέα signifie « les nouvelles ». Για πες μου est une formule familière qui signifie « allez, raconte-moi ».'},
   {number:2,text:'Ήμουν est l’imparfait de είμαι (« être »). Il sert à décrire un état ou une situation dans le passé : ήμουν υποψήφιος (« j’étais candidat »).'},
   {number:3,text:'Με πήραν (« ils m’ont pris, ils m’ont accepté ») est l’aoriste de παίρνω. Dans ce contexte, il signifie « j’ai été admis ».'},
   {number:4,text:'Οικονομική κατάσταση signifie « situation économique ». Δύσκολος, δύσκολη, δύσκολο signifie « difficile ».'},
   {number:5,text:'Αναγνωρίζω signifie « reconnaître, admettre ». Τυχερός, τυχερή, τυχερό signifie « chanceux ».'},
   {number:6,text:'Ευχαριστιέμαι signifie « être content, se réjouir ». Ευχαριστήθηκε est l’aoriste de la voix médio-passive : « elle s’est réjouie, elle a été contente ».'},
   {number:7,text:'Κάνω υπομονή signifie « être patient, prendre son mal en patience ». Υπομονή est le nom « patience ».'},
   {number:8,text:'Παραξέρω signifie « savoir très bien, connaître parfaitement ». Le préfixe παρα- renforce ici le sens du verbe.'},
   {number:9,text:'Γελάνε est une variante orale de γελούν (« ils rient »). Με την καρδιά τους est une expression qui signifie « de tout cœur, de bon cœur ».'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Είναι καλή κοπέλα, ευχαριστιέμαι όταν την βλέπω.',solution:'C’est une gentille fille, je suis toujours content quand je la vois.'},
   {direction:'el-fr',prompt:'Λένε ότι η οικονομική κατάσταση είναι δύσκολη εκεί.',solution:'On dit que la situation économique est difficile là-bas.'},
   {direction:'el-fr',prompt:'Ο ελαιώνας του παππού είναι παλιός αλλά δίνει καλές ελιές κάθε χρόνο.',solution:'L’oliveraie du grand-père est vieille, mais elle donne de bonnes olives chaque année.'},
   {direction:'el-fr',prompt:'Τι κάνεις στον ελεύθερο χρόνο σου;',solution:'Que fais-tu pendant ton temps libre ?'},
   {direction:'el-fr',prompt:'Πρέπει να κάνεις υπομονή!',solution:'Tu dois faire preuve de patience !'},
   {direction:'fr-el',prompt:'Γιατί είσαι …;',translation:'Pourquoi es-tu candidat ?',solution:'Γιατί είσαι υποψήφιος;'},
   {direction:'fr-el',prompt:'Δεν βγήκε ο … … μου.',translation:'Mon chiffre porte-bonheur n’est pas sorti.',solution:'Δεν βγήκε ο τυχερός αριθμός μου.'},
   {direction:'fr-el',prompt:'… το ταξίδι.',translation:'J’ai pris plaisir à faire ce voyage.',solution:'Ευχαριστήθηκα το ταξίδι.'},
   {direction:'fr-el',prompt:'Στην Ελλάδα οι ελιές δίνουν … … .',translation:'En Grèce, les oliviers donnent une bonne huile.',solution:'Στην Ελλάδα οι ελιές δίνουν καλό λάδι.'},
   {direction:'fr-el',prompt:'Πρέπει να έχεις … με τα παιδιά.',translation:'Tu dois avoir de la patience avec les enfants.',solution:'Πρέπει να έχεις υπομονή με τα παιδιά.'}
  ]
 }

,
 {
  id:'el-les-48',sourceLessonNumber:48,level:'A1',title:'Le père Jean, le potier (chanson)',sourceTitle:'Ο μπάρμπα-Γιάννης ο Κανατάς',subtitle:'Chanson traditionnelle autour du potier et de ses cruches',
  sourcePages:{dialogue:[177,178,179,180]},dialogue:[
  ["","Μπάρμπα-Γιάννη με τις στάμνες","Bárba-Yánni me tis stámnes","Père Jean avec tes *(les)* cruches *(ter)*"]
 ],
  sourceNotes:[
   {number:1,text:'Cette leçon présente une chanson traditionnelle consacrée à Barba-Giannis, un potier ambulant reconnaissable à ses cruches et à ses pots. Le texte complet de la chanson n’est pas reproduit ici ; le court extrait conserve le titre et le thème de la leçon.'},
   {number:2,text:'Η στάμνα désigne une cruche en terre cuite ; το σταμνάκι est son diminutif. Ο κανατάς est le potier ou le marchand de cruches.'},
   {number:3,text:'Να χαρείς est une forme de subjonctif aoriste de χαίρομαι (« se réjouir »). Χαίρε! est une formule de salutation (« salut ! »).'},
   {number:4,text:'Φορείς est une forme de φορώ (« porter, avoir sur soi »). Le verbe suit généralement le modèle de la deuxième conjugaison.'},
   {number:5,text:'Τρώω (« manger ») a pour thème d’aoriste φάω. Le verbe peut avoir des sens propres ou figurés liés à l’idée de consommer, dévorer ou engloutir ; dans la chanson, le contexte joue sur cette image.'},
   {number:6,text:'Μερακλής, μερακλού, μερακλίδικο désigne une personne passionnée, soigneuse et exigeante dans ce qu’elle fait, un connaisseur ou un perfectionniste. Le mot dérive de μεράκι, qui évoque l’entrain, l’énergie et le plaisir mis dans une activité.'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Αυτός ο υπάλληλος είναι μερακλής στη δουλειά.',solution:'Cet employé est perfectionniste dans son travail.'},
   {direction:'el-fr',prompt:'Χαίρομαι πολύ που σας συναντώ.',solution:'Je suis très heureux de vous rencontrer.'},
   {direction:'el-fr',prompt:'Κυρίες και κύριοι, καλώς ήρθατε!',solution:'Mesdames et messieurs, bonjour !'},
   {direction:'el-fr',prompt:'Έχουμε ωραίο ελληνικό λάδι για τον μερακλή.',solution:'Nous avons de la bonne huile grecque pour le connaisseur.'},
   {direction:'el-fr',prompt:'Έχω πολύ δουλειά αυτή τη στιγμή και, το πρωί, φεύγω νωρίτερα από το σπίτι.',solution:'J’ai beaucoup de travail en ce moment et, le matin, je quitte la maison plus tôt.'},
   {direction:'fr-el',prompt:'Κάποιος σε περιμένει … .',translation:'Quelqu’un t’attend dehors.',solution:'Κάποιος σε περιμένει έξω.'},
   {direction:'fr-el',prompt:'… ακούς τι σου λένε!',translation:'N’écoute pas ce qu’ils te disent !',solution:'Μην ακούς τι σου λένε!'},
   {direction:'fr-el',prompt:'Πρόσεχε, … μου!',translation:'Attention, ma petite dame !',solution:'Πρόσεχε, κυρά μου!'}
  ]
 },
 {
  id:'el-les-49-revision',sourceLessonNumber:49,level:'A1',title:'Révision',sourceTitle:'Επανάληψη',subtitle:'Déclinaisons et conjugaison des verbes au passé',
  sourcePages:{grammar:[181,182,183,184,185,186,187,188]},dialogue:[],
  sourceNotes:[
   {number:1,text:'Lors des déclinaisons, certains noms conservent le même nombre de syllabes, tandis que d’autres en ajoutent une au génitif ou au pluriel. L’accent tonique peut alors se déplacer ; il faut apprendre ensemble les formes fléchies et leur accent.'},
   {number:2,text:'Certains masculins ont un nominatif singulier en -ούς ou -ές et un pluriel en -ούδες ou -έδες : ο παππούς, του παππού, οι παππούδες, των παππούδων ; ο καφές, του καφέ, οι καφέδες, των καφέδων.'},
   {number:3,text:'Certains neutres en -ος ont un pluriel en -η : το μέρος, του μέρους, τα μέρη, των μερών ; το βάθος, του βάθους, τα βάθη, των βαθών. Au génitif pluriel, l’accent se place généralement sur la finale.'},
   {number:4,text:'Un adjectif substantivé au neutre pluriel peut exprimer une notion abstraite : τα καλά (« le bien »), τα σκοτεινά (« l’obscurité »).'},
   {number:5,text:'Les pronoms personnels ont des formes pleines et réduites : εγώ / εμένα / με / μου ; εσύ / εσένα / σε / σου ; εμείς / εμάς / μας ; εσείς / εσάς / σας. Les formes pleines servent notamment à insister ou suivent une préposition ; les formes réduites se placent généralement avant le verbe ou après un impératif.'},
   {number:6,text:'Les formes faibles au génitif placées après le nom expriment la possession : η βαλίτσα μου (« ma valise »), οι βαλίτσες τους (« leurs valises »). Si le pronom est placé entre le nom et le verbe, il prend un accent écrit pour éviter une confusion : ο φίλος μου λέει (« mon ami dit ») / ο φίλος μού λέει (« mon ami me dit »).'},
   {number:7,text:'Le comparatif se forme avec πιο + adjectif + από (« plus… que ») ou avec un suffixe comme -ότερος, -ύτερος. L’égalité se forme avec τόσο… όσο ; l’infériorité avec λιγότερο… από ou πιο λίγο… από. Le superlatif relatif associe l’article défini à la forme comparative ; le superlatif absolu utilise un suffixe ou πολύ.'},
   {number:8,text:'L’imparfait décrit une action passée continue, habituelle ou en cours ; l’aoriste présente l’action comme un fait ponctuel ou global. Le premier se construit sur le thème du présent, le second sur le thème d’aoriste. L’augment ε- ou η- apparaît généralement au passé, avec des règles particulières selon la longueur et la voyelle initiale du verbe.'},
   {number:9,text:'Les verbes de type 1 forment l’imparfait avec l’augment et les terminaisons de l’imparfait ; l’aoriste ajoute souvent -σα au radical. Exemple : τρέχω → έτρεχα (imparfait), έτρεξα (aoriste). La présence de -ε à la troisième personne du pluriel peut entraîner un déplacement de l’accent.'},
   {number:10,text:'À l’imparfait actif des verbes de type 2 en -ώ, les terminaisons sont notamment -ούσα, -ούσες, -ούσε, -ούσαμε, -ούσατε, -ούσαν(ε) : ρωτάω → ρωτούσα, φορώ → φορούσα, περνώ → περνούσα.'},
   {number:11,text:'À l’aoriste actif de type 2, le suffixe sigmatique donne : ρωτάω → ρώτησα, φορώ → φόρεσα, περνώ → πέρασα. À la troisième personne du pluriel, la terminaison -αν(ε) peut faire reculer l’accent d’une syllabe : ρωτήσανε, φορέσανε, περάσανε.'},
   {number:12,text:'Les auxiliaires είμαι (« être ») et έχω (« avoir ») n’ont à l’indicatif passé que l’imparfait : ήμουν, ήσουν, ήταν, ήμαστε/ήμασταν, ήσαστε/ήσασταν, ήταν ; είχα, είχες, είχε, είχαμε, είχατε, είχαν(ε).'},
   {number:13,text:'L’aoriste sigmatique combine parfois le σ avec la consonne précédente : β, φ, π + σ donnent ψ (γράφω → έγραψα, ανάβω → άναψα, ταξιδεύω → ταξίδεψα) ; γ, κ, χ + σ donnent ξ (προσέχω → πρόσεξα, τρέχω → έτρεξα, υπάρχω → υπήρξα, avec l’augment après le préfixe). D’autres verbes ont un aoriste irrégulier : έρχομαι → ήρθα, λέω → είπα, βλέπω → είδα, τρώω → έφαγα, καταλαβαίνω → κατάλαβα, πηγαίνω/πάω → πήγα, δίνω → έδωσα, διαθέτω → διέθεσα, φεύγω → έφυγα, φθάνω → έφθασα, βρίσκω → βρήκα, μπαίνω → μπήκα, βγαίνω → βγήκα, χαίρω → χάρηκα, βάζω → έβαλα, αφήνω → άφησα, κλείνω → έκλεισα, τελειώνω → τελείωσα, παίρνω → πήρα, πίνω → ήπια, κάνω → έκανα.'}
  ],
  exercises:[]
 },
 {
  id:'el-les-49-revision-dialogue',sourceLessonNumber:49,level:'A1',title:'Dialogue de révision',sourceTitle:'Διάλογος επανάληψης',subtitle:'Retrouver des amis sur la place pour prendre un ouzo',
  sourcePages:{dialogue:[187,188]},dialogue:[
  ["","Είναι ώρα για ουζάκι, έτσι δεν είναι;","Íne óra ya ouzáki, étsi dhen íne?","C’est l’heure de l’ouzo, n’est-ce pas ?"],
  ["","Ναι. Άντε, πάμε κάτω στην πλατεία!","Ne. Ánde, páme káto stin platía!","Oui. Allez, descendons sur la place !"],
  ["","Ναι, καλά. Πάρε λοιπόν τον Γιάννη και τον Νίκο τηλέφωνο και πες τους ότι τους περιμένουμε κάτω στην πλατεία.","Ne, kalá. P áre lipón ton Yánni ke ton Níko tiléfono ke pes tous óti tous periménoume káto stin platía.","Oui, [très] bien. Appelle donc Yannis et Nikos et dis-leur qu’on les attend en bas sur la place."],
  ["","Πω πω. Κοίτα την αυλή!","Po po. Kíta tin avlí!","Oh là là, regarde la terrasse !"],
  ["","Είναι ήδη γεμάτη κόσμο!","Íne ídhi yemáti kósmo!","Elle est déjà bondée *(pleine de monde)* !"],
  ["","Εκεί έχει μήπως κάποιο τραπεζάκι…","Ekí échi mípos ká pio trapezáki…","Là il y a peut-être une table [de libre]…"],
  ["","Είναι ελεύθερο το τραπεζάκι;","Íne eléfthero to trapezáki?","La table est-elle libre ?"],
  ["","Ναι. Ορίστε, τι θα πάρετε;","Ne. Oríste, ti tha párete?","Oui. Je vous en prie. Que prendrez-vous ?"],
  ["","Εγώ θα ήθελα καραφάκι.","Egó tha íthela karafáki.","Je voudrais [un verre de] vin *(du vin)*."],
  ["","Κι εγώ, ουζάκι, παρακαλώ.","Ki egó, ouzáki, parakaló.","Et moi, [de] l’ouzo, s’il vous plaît."],
  ["","Θα φάτε κάτι;","Tha fáte káti?","Est-ce que vous mangerez quelque chose ?"],
  ["","Όχι τώρα, περιμένουμε φίλους.","Óchi tóra, periménoume fí lous.","Pas maintenant, nous attendons des amis."],
  ["","Αλλά βάλε μας ελιές και λίγη φέτα πριν αρχίσουμε, παρακαλώ.","Allá vále mas eliés ke líghi féta prin archísoume, parakaló.","Mais apporte-nous *(mets-nous)* des olives et de la féta avant que nous commencions, s’il te plaît."],
  ["","Εντάξει.","Endáxi.","Entendu."]
 ],
  sourceNotes:[],exercises:[
   {direction:'fr-el',prompt:'Φεύγω, θα φύγω, θα φύγεις, θα φύγει, θα φύγουμε, θα φύγετε, θα φύγουν.',translation:'Je pars, je partirai, tu partiras, il/elle partira, nous partirons, vous partirez, ils/elles partiront.',solution:'Φεύγω, θα φύγω, θα φύγεις, θα φύγει, θα φύγουμε, θα φύγετε, θα φύγουν.'},
   {direction:'fr-el',prompt:'Κάποιος περνάει, κάποιος περνούσε, κάποιος πέρασε.',translation:'Quelqu’un passe, quelqu’un passait, quelqu’un est passé.',solution:'Κάποιος περνάει, κάποιος περνούσε, κάποιος πέρασε.'},
   {direction:'fr-el',prompt:'Παίρνω κάτι, έπαιρνα κάτι, πήρα κάτι.',translation:'Je prends quelque chose, je prenais quelque chose, j’ai pris quelque chose.',solution:'Παίρνω κάτι, έπαιρνα κάτι, πήρα κάτι.'},
   {direction:'fr-el',prompt:'Βρίσκω κάτι, βρίσκουμε κάτι.',translation:'Je trouve quelque chose, nous trouvons quelque chose.',solution:'Βρίσκω κάτι, βρίσκουμε κάτι.'},
   {direction:'fr-el',prompt:'Βρίσκω κάτι, βρήκαμε κάτι.',translation:'Je trouve quelque chose, nous avons trouvé quelque chose.',solution:'Βρίσκω κάτι, βρήκαμε κάτι.'},
   {direction:'fr-el',prompt:'Βρίσκομαι εκεί, βρίσκεται εκεί, βρίσκονται εκεί.',translation:'Je me trouve là, il/elle se trouve là, ils/elles se trouvent là.',solution:'Βρίσκομαι εκεί, βρίσκεται εκεί, βρίσκονται εκεί.'},
   {direction:'fr-el',prompt:'Βρίσκομαι εδώ, βρισκόταν εδώ.',translation:'Je me trouve ici, il/elle se trouvait ici.',solution:'Βρίσκομαι εδώ, βρισκόταν εδώ.'}
  ]
 },
 {
  id:'el-les-50',sourceLessonNumber:50,level:'A1',title:'Le savoureux repas de la grand-mère',sourceTitle:'Το νόστιμο φαγητό της γιαγιάς',subtitle:'Préparer la table et servir un repas traditionnel',
  sourcePages:{dialogue:[189,190,191,192],grammar:[189,190,191,192],exercises:[191,192]},
  dialogue:[
  ["","Δεν πεινάτε παιδιά;","Dhen pináte pedhiá?","Vous n’avez pas faim, les enfants ?"],
  ["","Ναι, πεινάμε.","Ne, pináme.","Si *(oui)*, nous avons faim."],
  ["","Από τη στιγμή που έμαθα ότι θα έρθετε, σκέφτηκα να ετοιμάσω μια σπανακόπιτα.","Apó ti stighmí pou ématha óti tha érthete, skéftika na etimáso mia spanakópita.","Dès que *(Du moment que)* j’ai su que tu venais, j’ai pensé préparer *(j’ai-pensé que je-prépare)* une tourte aux épinards."],
  ["","Καλά έκανες γιαγιά, αφού μ’ αρέσει πολύ.","Kalá ékanes yayiá, afoú m’ arési polí.","Tu as bien fait, mamie, vu que j’aime tellement ça. *(me plaît tellement beaucoup)* !"],
  ["","Άντε, στρώστε το τραπέζι!","Ánde, str óste to trapézi!","Allez, mettez la table !"],
  ["","Τα παιδιά σηκώνονται.","Ta pedhiá sikónonde.","Les jeunes se lèvent."],
  ["","Πάνε στην κουζίνα να φέρουν τα πιάτα, μαχαιροπίρουνα και τα ποτήρια.","Páne stin kouzína na fér oun ta piáta, macheropírouna ke ta potíria.","Ils vont dans la cuisine pour chercher les assiettes, les couverts et les verres."],
  ["","Η γιαγιά πάει και φέρνει πετσέτες από την ντουλάπα.","I yayiá pái ke férni petsétes apó tin ndoulápa.","La grand-mère va chercher *(va et porte)* des serviettes dans *(de)* l’armoire"],
  ["","Κι ο παππούς φέρνει το σταμνί με το νερό κι ένα μπουκάλι κρασί.","Ki o papoús férni to stamn í me to neró ki éna boukáli krasí.","et le grand-père apporte la cruche d’eau *(avec l’eau)* et une bouteille de vin."],
  ["","Η ρετσίνα που συνοδεύει συνήθως το φαγητό είναι ένα παραδοσιακό ελληνικό άσπρο κρασί.","I retsína pou sinodhévi siníthos to fagitó íne éna paradhosiakó ellinikó áspro krasí.","Le résiné qui accompagne d’habitude le repas est un vin blanc grec traditionnel."]
 ],
  sourceNotes:[
   {number:1,text:'Έμαθα est l’aoriste de μαθαίνω (« apprendre, découvrir »). Σκέφτηκα est l’aoriste de σκέφτομαι (« penser »).'},
   {number:2,text:'Η σπανακόπιτα est une tourte grecque aux épinards. Le mot est composé de σπανάκι (« épinards ») et πίτα (« tourte, tarte »).'},
   {number:3,text:'Στρώνω το τραπέζι signifie « mettre la table ». L’impératif pluriel est στρώστε : Άντε, στρώστε το τραπέζι!'},
   {number:4,text:'Σηκώνομαι signifie « se lever ». Σηκώνονται est la troisième personne du pluriel au présent de la voix médio-passive.'},
   {number:5,text:'Τα μαχαιροπίρουνα désigne les couverts (couteaux et fourchettes). Le mot est composé de μαχαίρι (« couteau ») et πιρούνι (« fourchette »).'},
   {number:6,text:'Φέρνω signifie « apporter ». Le grand-père apporte la cruche d’eau : φέρνει το σταμνί με το νερό.'},
   {number:7,text:'Το σταμνί est une cruche ou un grand récipient en terre cuite. Η ρετσίνα est un vin grec traditionnel aromatisé à la résine.'},
   {number:8,text:'Συνήθως signifie « habituellement ». Παραδοσιακός, παραδοσιακή, παραδοσιακό signifie « traditionnel ».'}
  ],
  exercises:[
   {direction:'el-fr',prompt:'Τι λες; Θα γυρίσουμε με τα πόδια;',solution:'Qu’en penses-tu ? Nous rentrerons à pied ?'},
   {direction:'el-fr',prompt:'Μπορείς σε παρακαλώ να στρώσεις το τραπέζι;',solution:'Peux-tu s’il te plaît mettre la table ?'},
   {direction:'el-fr',prompt:'Πήρα ταξί για να με πάει στο σταθμό.',solution:'J’ai pris un taxi pour qu’il me conduise à la gare.'},
   {direction:'el-fr',prompt:'Ποιος σε συνοδεύει όταν βγαίνεις αργά το βράδυ;',solution:'Qui t’accompagne quand tu sors tard le soir ?'},
   {direction:'el-fr',prompt:'Το καλοκαίρι συνήθως δεν ανάβουν φωτιά, μόνο κατά τους κρύους μήνες του χρόνου.',solution:'En été, ils ne font généralement pas de feu, seulement pendant les mois froids de l’année.'},
   {direction:'fr-el',prompt:'Ποιους καφέδες … πιο πολύ;',translation:'Quels cafés préfères-tu ?',solution:'Ποιους καφέδες προτιμάς πιο πολύ;'},
   {direction:'fr-el',prompt:'… … στο σπιτάκι.',translation:'Je suis entré dans la maisonnette.',solution:'Μπήκα μέσα στο σπιτάκι.'},
   {direction:'fr-el',prompt:'Πώς μπορεί να κοιμάται … τόσο λίγο;',translation:'Comment peut-il dormir si peu ?',solution:'Πώς μπορεί να κοιμάται τόσο λίγο;'}
  ]
 }
];

greekSupplementaryLessons.find(x=>x.id==='el-les-32').exercises.push(...[
 {
  "direction": "fr-el",
  "prompt": "… με … κάθε πρωί.",
  "solution": "Το φως του ήλιου με ξυπνά κάθε πρωί.",
  "translation": "La lumière du soleil me réveille tous les *(chaque)* matins."
 },
 {
  "direction": "fr-el",
  "prompt": "Το βράδυ … ένα ….",
  "solution": "Το βράδυ πίνω ένα ποτήρι γάλα.",
  "translation": "Le soir, je bois un verre de lait."
 },
 {
  "direction": "fr-el",
  "prompt": "Το παιδί … το(ν) ….",
  "solution": "Το παιδί διασχίζει το(ν) δρόμο.",
  "translation": "L’enfant traverse la rue."
 },
 {
  "direction": "fr-el",
  "prompt": "Ποιος … το(ν) … της …;",
  "solution": "Ποιος ξέρει το(ν) δρόμο της επιστροφής;",
  "translation": "Qui connaît le chemin *(route)* du retour ?"
 },
 {
  "direction": "fr-el",
  "prompt": "… εισιτήριο με ….",
  "solution": "Θα αγοράσω εισιτήριο με επιστροφή.",
  "translation": "Je vais acheter un billet aller-retour."
 }
])

greekSupplementaryLessons.find(x=>x.id==='el-les-33').exercises.push(...[
 {
  "direction": "fr-el",
  "prompt": "… σε δείπνο.",
  "solution": "Μας κάλεσε σε δείπνο.",
  "translation": "Il nous a invités à dîner."
 },
 {
  "direction": "fr-el",
  "prompt": "… μένεις … μόνη σου …;",
  "solution": "Γιατί μένεις μέσα μόνη σου το βράδυ;",
  "translation": "Pourquoi restes-tu *(dedans)* seule le soir ?"
 },
 {
  "direction": "fr-el",
  "prompt": "Να η …!",
  "solution": "Να η οικογένειά μου!",
  "translation": "Voici ma famille !"
 },
 {
  "direction": "fr-el",
  "prompt": "Κάτι … κοντά σου.",
  "solution": "Κάτι με τραβά κοντά σου.",
  "translation": "Quelque chose m’attire près de toi."
 },
 {
  "direction": "fr-el",
  "prompt": "… που μένουν … σε μπαρ … πιο ….",
  "solution": "Αυτοί που μένουν πλάι σε μπαρ πίνουν πιο πολύ.",
  "translation": "Ceux qui habitent à côté d’[un] bar boivent davantage *(plus beaucoup)*."
 }
])

greekSupplementaryLessons.find(x=>x.id==='el-les-34').exercises.splice(5,5,...[
 {
  "direction": "fr-el",
  "prompt": "… είναι η … του …;",
  "solution": "Ποια είναι η διαδρομή του λεωφορείου;",
  "translation": "Quel est l’itinéraire *(trajet)* du bus ?"
 },
 {
  "direction": "fr-el",
  "prompt": "… ’ρθείτε!",
  "solution": "Πρέπει να ’ρθείτε!",
  "translation": "Il faut que vous veniez !"
 },
 {
  "direction": "fr-el",
  "prompt": "… πρέπει …!",
  "solution": "Δεν πρέπει να φύγετε!",
  "translation": "Il ne faut pas partir *(que vous partiez)* !"
 },
 {
  "direction": "fr-el",
  "prompt": "Ο … εδώ.",
  "solution": "Ο δρόμος σταματά εδώ.",
  "translation": "La route s’arrête ici."
 },
 {
  "direction": "fr-el",
  "prompt": "Δεν … στάση ….",
  "solution": "Δεν υπάρχει στάση εδώ κοντά.",
  "translation": "Il n’y a pas d’arrêt près d’ici *(ici près)*."
 }
])

greekSupplementaryLessons.find(x=>x.id==='el-les-41').exercises.splice(5,5,...[
 {
  "direction": "fr-el",
  "prompt": "… κάποιες ….",
  "solution": "Θα μείνω κάποιες ημέρες.",
  "translation": "Je resterai quelques jours."
 },
 {
  "direction": "fr-el",
  "prompt": "… μας δυο …!",
  "solution": "Φέρτε μας δυο ουζάκια!",
  "translation": "Apportez-nous deux ouzo !"
 },
 {
  "direction": "fr-el",
  "prompt": "… της … ένα … βιβλίο.",
  "solution": "Θα της προσφέρω ένα καινούργιο βιβλίο.",
  "translation": "Je lui offrirai un nouveau livre."
 },
 {
  "direction": "fr-el",
  "prompt": "… εδώ!",
  "solution": "Έλα από εδώ!",
  "translation": "Viens par ici !"
 },
 {
  "direction": "fr-el",
  "prompt": "… πολύ … σ’ αυτούς … δρόμους.",
  "solution": "Οδηγεί πολύ καλά σ’ αυτούς τους δρόμους.",
  "translation": "Il/elle conduit très bien sur ces routes."
 }
])
