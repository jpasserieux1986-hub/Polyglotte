export const languages = [
 {id:'darija',name:'Darija marocain',levels:['A2','B1','B2'],native:'الدارجة المغربية',flag:'🇲🇦'},
 {id:'german',name:'Allemand',levels:['A2','B1','B2'],native:'Deutsch',flag:'🇩🇪'},
 {id:'masri',name:'Arabe égyptien',levels:['A1','A2','B1','B2'],native:'العامية المصرية',flag:'🇪🇬'},
 {id:'dutch',name:'Néerlandais',levels:['A1','A2','B1','B2'],native:'Nederlands',flag:'🇳🇱'},
 {id:'hebrew',name:'Hébreu',levels:['A1','A2','B1','B2'],native:'עברית',flag:'🇮🇱'},
 {id:'greek',name:'Grec',levels:['A1','A2','B1','B2'],native:'Ελληνικά',flag:'🇬🇷'},
 {id:'japanese',name:'Japonais',levels:['A0','A1'],native:'日本語',flag:'🇯🇵'},
 {id:'russian',name:'Russe',levels:['A0','A1'],native:'Русский',flag:'🇷🇺'},
 {id:'wolof',name:'Wolof',levels:['A0','A1'],native:'Wolof',flag:'🇸🇳'},
 {id:'swahili',name:'Swahili',levels:['A0','A1'],native:'Kiswahili',flag:'🇹🇿'},
 {id:'portuguese',name:'Portugais européen',levels:['A2','B1','B2'],native:'Português',flag:'🇵🇹'},
 {id:'italian',name:'Italien',levels:['A2','B1','B2','C1'],native:'Italiano',flag:'🇮🇹'},
 {id:'pashto',name:'Pachto',levels:['A0','A1'],native:'پښتو',flag:'🌍'},
 {id:'tigrinya',name:'Tigrigna',levels:['A0','A1'],native:'ትግርኛ',flag:'🇪🇷'},
 {id:'georgian',name:'Géorgien',levels:['A0','A1'],native:'ქართული',flag:'🇬🇪'},
 {id:'albanian',name:'Albanais',levels:['A0','A1'],native:'Shqip',flag:'🇦🇱'},
 {id:'romanian',name:'Roumain',levels:['A1','A2'],native:'Română',flag:'🇷🇴'},
 {id:'armenian',name:'Arménien',levels:['A0','A1'],native:'Հայերեն',flag:'🇦🇲'}
];
export const resources = [
 {label:'Google Sheets',url:'https://docs.google.com/spreadsheets/d/1lHtY_twsBx0vIEr0q44JXYgIq4MsZYTR9d9b1tjppmI/edit?usp=drive_link'},
 {label:'I Love Languages',url:'https://ilovelanguages.org/'}
];
export const darijaResources = [
 {label:'Maroc & Moi',url:'https://www.marocemoi.com/login'},
 {label:'Learn Moroccan – Traducteur',url:'https://www.learnmoroccan.com/fr/translator'}
];

export const lessonContent = {
 darija: {
  A2: {
   1: {
    title: 'Arriver dans une maison d’hôtes',
    setting: 'À l’accueil d’une maison d’hôtes dans le Haut Atlas',
    dialogue: [
     {speaker:'Le voyageur',original:'السَّلَامُ عَلَيْكُمْ، وَاشْ عَنْدْكُمْ شِي غْرْفَة خَاوْيَة لْجُوجْ لْيَالِي؟',latin:'S-slam 3likom, wash 3andkom shi ghorfa khawya l-joj lyali?',fr:'Bonjour, avez-vous une chambre libre pour deux nuits ?'},
     {speaker:'La réceptionniste',original:'وَعَلَيْكُمُ السَّلَام، مْرَحْبَا بِيك. إِيِيه، عَنْدْنَا غْرْفَة فِيهَا جُوجْ دْيَالْ السَّرَايْر.',latin:'Wa 3likom s-slam, marhba bik. Iyyeh, 3andna ghorfa fiha joj dyal s-srayr.',fr:'Bonjour, bienvenue. Oui, nous avons une chambre avec deux lits.'},
     {speaker:'Le voyageur',original:'وَاشْ مُمْكِنْ نْشُوفْ الغْرْفَة قْبَلْ مَا نْحْجَزْ؟',latin:'Wash momkin nshuf l-ghorfa qbel ma nhjez?',fr:'Est-ce que je peux voir la chambre avant de réserver ?'},
     {speaker:'La réceptionniste',original:'طْبَعًا، تْفَضَّلْ مْعَايَا، رَاهْ فَالطَّابَقْ الفُوقَانِي.',latin:'Tbe3an, tfaddel m3aya, rah f-t-tabq l-fouqani.',fr:'Bien sûr, suivez-moi, elle est à l’étage.'},
     {speaker:'Le voyageur',original:'وَاشْ الحَمَّامْ دَاخِلْ الغْرْفَة وَلَّا مُشْتَرَكْ؟',latin:'Wash l-hम्मam dakhel l-ghorfa wlla moshtarak?',fr:'La salle de bains est-elle dans la chambre ou partagée ?'},
     {speaker:'La réceptionniste',original:'الحَمَّامْ دَاخِلْ الغْرْفَة، وَكَايْنْ حَتَّى تْرَاسْ كَيْطَلَّ عَلَى الجْبَل.',latin:'L-hम्मam dakhel l-ghorfa, w kayn hetta terras kaytल्ल 3la l-jbel.',fr:'La salle de bains est dans la chambre, et il y a aussi une terrasse qui donne sur la montagne.'},
     {speaker:'Le voyageur',original:'زْوِينْ بْزَّافْ. شْحَالْ ثْمَنْ اللِّيلَة؟',latin:'Zwin bzzaf. Shhal taman l-lila?',fr:'Très bien. Quel est le prix de la nuit ?'},
     {speaker:'La réceptionniste',original:'رْبْعْمِيَّة دْرْهَمْ لِلِّيلَة، وَالفْطُورْ دَاخِلْ فَالثَّمَنْ.',latin:'Rbe3miya derhem l-lila, w l-ftor dakhel f-t-taman.',fr:'Quatre cents dirhams par nuit, petit-déjeuner compris.'},
     {speaker:'Le voyageur',original:'مْزْيَانْ، غَادِي نْخُدْهَا لْجُوجْ لْيَالِي. وَاشْ نْقْدَرْ نْخَلَّصْ بِالبْطَاقَة؟',latin:'Mzyan, ghadi nkhodha l-joj lyali. Wash nqder nkhlles b-l-btaca?',fr:'Parfait, je vais la prendre pour deux nuits. Est-ce que je peux payer par carte ?'},
     {speaker:'La réceptionniste',original:'سْمَحْ لِي، مَا كَنْقْبْلُوشْ البْطَاقَة. غِيرْ الكَاشْ، وَتْقْدَرْ تْخَلَّصْ مْلِّي تْوْصَلْ.',latin:'Smeh li, ma kanqebloush l-btaca. Ghir l-cash, w tqder tkhelles mlli twsel.',fr:'Désolée, nous n’acceptons pas les cartes. C’est uniquement en espèces, et vous pourrez payer à votre arrivée.'}
    ],
    grammar: [
     {title:'Poser une question avec واش',example:'واش عندكم شي غرفة؟',explanation:'واش ouvre une question à laquelle on peut répondre par oui ou non. Il se place au début de la phrase, sans modifier l’ordre habituel des mots.'},
     {title:'Exprimer une quantité ou une chose non précisée avec شي',example:'شي غرفة خاوية',explanation:'Devant un nom, شي signifie « un / une », « quelque » ou « un certain ». Il donne un sens indéfini : on ne désigne pas une chambre particulière.'},
     {title:'Accorder l’adjectif au féminin',example:'غرفة خاوية',explanation:'غرفة est féminin ; l’adjectif prend donc la forme خاوية. Au masculin, on dit خاوي. Cet accord est très fréquent en darija.'},
     {title:'Relier les mots avec ديال',example:'جوج ديال السراير',explanation:'ديال exprime l’appartenance ou la relation, comme « de ». Il sert aussi après un nombre : littéralement « deux de lits », naturellement « deux lits ». On le retrouve dans ثمن ديال الليلة.'},
     {title:'Parler du futur avec غادي',example:'غادي ناخدها',explanation:'غادي placé avant un verbe à l’inaccompli exprime le futur ou une intention. Ici, غادي ناخدها signifie « je vais la prendre ». Le pronom ـها renvoie à la chambre.'}
    ],
    vocabulary: [
     {term:'غرفة',latin:'ghorfa',meaning:'chambre',kind:'Nom féminin'},
     {term:'خاوية',latin:'khawya',meaning:'libre, vacante (féminin)',kind:'Adjectif'},
     {term:'سرير',latin:'srir',meaning:'lit',kind:'Nom masculin'},
     {term:'الحمّام',latin:'l-hम्मam',meaning:'salle de bains',kind:'Nom masculin'},
     {term:'مشترك',latin:'moshtarak',meaning:'partagé, commun',kind:'Adjectif masculin'},
     {term:'تراس',latin:'terras',meaning:'terrasse',kind:'Nom masculin'},
     {term:'يطلّ',latin:'kaytल्ल',meaning:'donner sur, avoir vue sur',kind:'Verbe',forms:'Présent : كيطلّ · Passé : طلّ · Futur : غادي يطلّ'},
     {term:'الثمن',latin:'t-taman',meaning:'le prix',kind:'Nom masculin'},
     {term:'يحجز',latin:'kayhjez',meaning:'réserver',kind:'Verbe',forms:'Présent : كيحجز · Passé : حجز · Futur : غادي يحجز'},
     {term:'يخلّص',latin:'kaykhlles',meaning:'payer',kind:'Verbe',forms:'Présent : كيخلّص · Passé : خلّص · Futur : غادي يخلّص'}
    ],
    exercises: [
     {type:'choice',question:'Quel mot place-t-on au début d’une question fermée ?',options:['واش','شحال','فين'],accepted:['واش'],explanation:'واش introduit une question à réponse oui/non.'},
     {type:'text',question:'Complétez la phrase : « Je vais prendre la chambre. »',prompt:'غادي ___ الغرفة.',accepted:['ناخد'],solution:'ناخد',explanation:'Après غادي, on emploie le verbe à l’inaccompli : غادي ناخدها, « je vais la prendre ».'},
     {type:'text',question:'Traduisez en darija : « La chambre est libre. »',prompt:'Écrivez la phrase en arabe.',accepted:['الغرفة خاوية','الغرفة راه خاوية'],solution:'الغرفة خاوية',explanation:'غرفة est féminin ; on utilise donc l’adjectif خاوية.'},
     {type:'text',question:'Demandez si la salle de bains est dans la chambre ou partagée.',prompt:'Écrivez la question en darija.',accepted:['واش الحمام داخل الغرفة ولا مشترك','واش الحمام داخل الغرفة ولا مشترك؟','واش الحَمّام داخل الغرفة ولا مشترك'],solution:'واش الحمّام داخل الغرفة ولا مشترك؟',explanation:'La question commence par واش et oppose les deux possibilités avec ولا (« ou »).'}
    ]
   }
  }
 }
};
