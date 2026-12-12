export const pashtoLessons = {
  A0: {
    1: {
      title:'راځئ چې سره بلد شو', setting:'Faire connaissance à Kaboul',
      dialogue:[
        {speaker:'مریم',original:'سلام!',latin:'Salam!',fr:'Bonjour !'},
        {speaker:'پاول',original:'سلام! څنګه یې؟',latin:'Tsanga ye?',fr:'Bonjour ! Comment vas-tu ?'},
        {speaker:'مریم',original:'ښه یم، مننه. ته څنګه یې؟',latin:'Kha yam, manana. Ta tsanga ye?',fr:'Je vais bien, merci. Et toi ?'},
        {speaker:'پاول',original:'زه هم ښه یم.',latin:'Za ham kha yam.',fr:'Moi aussi, je vais bien.'},
        {speaker:'مریم',original:'ستا نوم څه دی؟',latin:'Sta num tsa de?',fr:'Comment t’appelles-tu ?'},
        {speaker:'پاول',original:'زما نوم پاول دی. ستا نوم څه دی؟',latin:'Zma num Paul de. Sta num tsa de?',fr:'Je m’appelle Paul. Et toi ?'},
        {speaker:'مریم',original:'زما نوم مریم دی.',latin:'Zma num Maryam de.',fr:'Je m’appelle Maryam.'},
        {speaker:'پاول',original:'ته د کوم ځای یې؟',latin:'Ta da kum zay ye?',fr:'D’où viens-tu ?'},
        {speaker:'مریم',original:'زه د افغانستان یم، د کابل.',latin:'Za da Afghanistan yam, da Kabul.',fr:'Je viens d’Afghanistan, de Kaboul.'},
        {speaker:'پاول',original:'له تا سره په پېژندلو خوښ شوم.',latin:'La ta sara pa pezhandalo khosh shum.',fr:'Enchanté de faire ta connaissance.'}
      ],
      grammar:[
        {title:'Saluer avec سلام',example:'سلام!',explanation:'سلام est la salutation courante « bonjour / salut ».'},
        {title:'Demander comment ça va avec څنګه یې',example:'څنګه یې؟',explanation:'څنګه یې signifie « comment vas-tu ? ». La forme polie est څنګه یاست؟'},
        {title:'Demander le prénom avec ستا نوم څه دی',example:'ستا نوم څه دی؟',explanation:'Littéralement « ton nom quoi est ? ». ستا signifie ton, نوم le nom, څه quoi.'},
        {title:'Exprimer l’origine avec د… یم',example:'زه د افغانستان یم.',explanation:'زه signifie je. د indique l’origine ou l’appartenance.'},
        {title:'Exprimer une réaction avec خوښ شوم',example:'خوښ شوم.',explanation:'خوښ شوم signifie « je suis ravi / enchanté ».'}
      ],
      vocabulary:[
        {term:'سلام',latin:'salam',meaning:'bonjour, salut',kind:'Salutation'},
        {term:'څنګه',latin:'tsanga',meaning:'comment',kind:'Adverbe interrogatif'},
        {term:'ښه',latin:'kha',meaning:'bien, bon',kind:'Adjectif'},
        {term:'مننه',latin:'manana',meaning:'merci',kind:'Expression'},
        {term:'زه',latin:'za',meaning:'je, moi',kind:'Pronom'},
        {term:'ته',latin:'ta',meaning:'tu, toi',kind:'Pronom'},
        {term:'نوم',latin:'num',meaning:'le nom',kind:'Nom masculin'},
        {term:'څه',latin:'tsa',meaning:'quoi',kind:'Pronom interrogatif'},
        {term:'ځای',latin:'zay',meaning:'le lieu, l’endroit',kind:'Nom masculin'},
        {term:'خوښ',latin:'khosh',meaning:'content, heureux',kind:'Adjectif'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie سلام ?',options:['Bonjour','Merci','Au revoir'],accepted:['Bonjour'],explanation:'سلام est la salutation courante.'},
        {type:'text',question:'Complète : « ton nom »',prompt:'ستا ___',accepted:['نوم'],solution:'نوم',explanation:'نوم signifie nom.'},
        {type:'text',question:'Traduis : « merci »',prompt:'___',accepted:['مننه'],solution:'مننه',explanation:'مننه signifie merci.'},
        {type:'choice',question:'Quel mot signifie « comment » ?',options:['څنګه','څه','ځای'],accepted:['څنګه'],explanation:'څنګه demande comment.'}
      ]
    },
    2: {
      title:'په کافې کې', setting:'Commander un thé dans un café',
      dialogue:[
        {speaker:'ګارسون',original:'سلام! څه غواړئ؟',latin:'Salam! Tsa ghwaray?',fr:'Bonjour ! Que désirez-vous ?'},
        {speaker:'پېرودونکی',original:'یو چای، مهرباني وکړئ.',latin:'Yaw chay, mehrabani wakray.',fr:'Un thé, s’il vous plaît.'},
        {speaker:'ګارسون',original:'له بورې سره که بې بورې؟',latin:'La bore sara ka be bore?',fr:'Avec du sucre ou sans sucre ?'},
        {speaker:'پېرودونکی',original:'بې بورې، مننه.',latin:'Be bore, manana.',fr:'Sans sucre, merci.'},
        {speaker:'ګارسون',original:'شیدې هم غواړئ؟',latin:'Shide ham ghwaray?',fr:'Voulez-vous aussi du lait ?'},
        {speaker:'پېرودونکی',original:'نه، یوازې چای.',latin:'Na, yawaze chay.',fr:'Non, seulement du thé.'},
        {speaker:'ګارسون',original:'بل څه غواړئ؟',latin:'Bal tsa ghwaray?',fr:'Désirez-vous autre chose ?'},
        {speaker:'پېرودونکی',original:'نه، همدا بس دی.',latin:'Na, hamda bas de.',fr:'Non, c’est tout.'},
        {speaker:'ګارسون',original:'پنځوس افغانۍ کېږي.',latin:'Pinzos afghani kegi.',fr:'Cela fait cinquante afghanis.'},
        {speaker:'پېرودونکی',original:'دا واخلئ. ډېره مننه.',latin:'Da wakhlay. Dera manana.',fr:'Tenez. Merci beaucoup.'}
      ],
      grammar:[
        {title:'Commander avec یو + nom',example:'یو چای.',explanation:'یو signifie un/une et précède le nom.'},
        {title:'Exprimer « avec » et « sans » avec له… سره / بې',example:'له بورې سره · بې بورې.',explanation:'له… سره signifie avec ; بې signifie sans.'},
        {title:'Demander poliment avec غواړئ',example:'څه غواړئ؟',explanation:'غواړئ est une forme polie ou plurielle de « vouloir ».'},
        {title:'Limiter avec یوازې',example:'یوازې چای.',explanation:'یوازې signifie seulement et se place avant l’élément concerné.'},
        {title:'Exprimer un prix avec کېږي',example:'پنځوس افغانۍ کېږي.',explanation:'کېږي signifie « cela fait / cela coûte » dans une transaction.'}
      ],
      vocabulary:[
        {term:'کافې',latin:'kafe',meaning:'le café',kind:'Nom'},
        {term:'ګارسون',latin:'garson',meaning:'le serveur',kind:'Nom'},
        {term:'چای',latin:'chay',meaning:'le thé',kind:'Nom'},
        {term:'بوره',latin:'bora',meaning:'le sucre',kind:'Nom'},
        {term:'بې',latin:'be',meaning:'sans',kind:'Préposition'},
        {term:'شیدې',latin:'shede',meaning:'le lait',kind:'Nom'},
        {term:'یوازې',latin:'yawaze',meaning:'seulement',kind:'Adverbe'},
        {term:'بس',latin:'bas',meaning:'assez, c’est tout',kind:'Adverbe'},
        {term:'افغانۍ',latin:'afghani',meaning:'afghani (monnaie)',kind:'Nom'},
        {term:'مهرباني وکړئ',latin:'mehrabani wakray',meaning:'s’il vous plaît',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « sans » ?',options:['بې','سره','یوازې'],accepted:['بې'],explanation:'بې signifie sans.'},
        {type:'text',question:'Complète : « le thé »',prompt:'___',accepted:['چای'],solution:'چای',explanation:'چای signifie thé.'},
        {type:'text',question:'Traduis : « seulement »',prompt:'___',accepted:['یوازې'],solution:'یوازې',explanation:'یوازې signifie seulement.'},
        {type:'choice',question:'Que signifie مهرباني وکړئ ?',options:['S’il vous plaît','Merci','Bonjour'],accepted:['S’il vous plaît'],explanation:'مهرباني وکړئ est la formule de politesse.'}
      ]
    },
    3: {
      title:'زما کورنۍ', setting:'Présenter sa famille',
      dialogue:[
        {speaker:'احمد',original:'ستا کورنۍ لویه ده؟',latin:'Sta koranay loya da?',fr:'Ta famille est-elle grande ?'},
        {speaker:'لیلا',original:'نه، موږ پنځه کسان یو.',latin:'Na, mung pinza kasan yu.',fr:'Non, nous sommes cinq.'},
        {speaker:'احمد',original:'څو وروڼه او خویندې لرې؟',latin:'Tso wruna aw khwende lari?',fr:'Combien as-tu de frères et sœurs ?'},
        {speaker:'لیلا',original:'زه دوه وروڼه او یوه خور لرم.',latin:'Za dwa wruna aw yawa khor laram.',fr:'J’ai deux frères et une sœur.'},
        {speaker:'احمد',original:'ستا مور او پلار چېرته اوسېږي؟',latin:'Sta mor aw plar cherta osegi?',fr:'Où vivent tes parents ?'},
        {speaker:'لیلا',original:'هغوی په هرات کې اوسېږي.',latin:'Haghoy pa Herat ke osegi.',fr:'Ils vivent à Hérat.'},
        {speaker:'احمد',original:'ته څو ځله هغوی وینې؟',latin:'Ta tso zala haghoy wine?',fr:'À quelle fréquence les vois-tu ?'},
        {speaker:'لیلا',original:'زه هره میاشت ورسره ګورم.',latin:'Za hara meyasht warsara goram.',fr:'Je les vois chaque mois.'},
        {speaker:'احمد',original:'ښه ده. کورنۍ ډېره مهمه ده.',latin:'Kha da. Koranay dera mohema da.',fr:'C’est bien. La famille est très importante.'},
        {speaker:'لیلا',original:'هو، زه له خپلې کورنۍ سره ډېره مینه لرم.',latin:'Ho, za la khpale koranay sara dera mena laram.',fr:'Oui, j’aime beaucoup ma famille.'}
      ],
      grammar:[
        {title:'Exprimer la possession avec لرل',example:'زه دوه وروڼه لرم.',explanation:'لرم signifie j’ai. Le verbe لرل se conjugue selon la personne.'},
        {title:'Compter avec څو',example:'څو وروڼه لرې؟',explanation:'څو signifie combien et précède le nom.'},
        {title:'Exprimer un lieu avec په… کې',example:'په هرات کې.',explanation:'په… کې signifie dans / à et encadre le nom de lieu.'},
        {title:'Exprimer une fréquence avec هره میاشت',example:'هره میاشت.',explanation:'هره signifie chaque au féminin ; میاشت signifie mois.'},
        {title:'Exprimer un sentiment avec مینه لرل',example:'له خپلې کورنۍ سره مینه لرم.',explanation:'مینه لرل signifie aimer. له… سره encadre la personne ou la chose aimée.'}
      ],
      vocabulary:[
        {term:'کورنۍ',latin:'koranay',meaning:'la famille',kind:'Nom'},
        {term:'لوی',latin:'loy',meaning:'grand',kind:'Adjectif'},
        {term:'کسان',latin:'kasan',meaning:'les personnes',kind:'Nom pluriel'},
        {term:'ورور',latin:'wror',meaning:'le frère',kind:'Nom masculin'},
        {term:'خور',latin:'khor',meaning:'la sœur',kind:'Nom féminin'},
        {term:'مور',latin:'mor',meaning:'la mère',kind:'Nom féminin'},
        {term:'پلار',latin:'plar',meaning:'le père',kind:'Nom masculin'},
        {term:'اوسېدل',latin:'osedal',meaning:'habiter',kind:'Verbe'},
        {term:'میاشت',latin:'meyasht',meaning:'le mois',kind:'Nom féminin'},
        {term:'مینه',latin:'mena',meaning:'l’amour',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie خور ?',options:['La sœur','Le frère','La mère'],accepted:['La sœur'],explanation:'خور signifie sœur.'},
        {type:'text',question:'Complète : « la famille »',prompt:'___',accepted:['کورنۍ'],solution:'کورنۍ',explanation:'کورنۍ signifie famille.'},
        {type:'text',question:'Traduis : « le père »',prompt:'___',accepted:['پلار'],solution:'پلار',explanation:'پلار signifie père.'},
        {type:'choice',question:'Quelle structure signifie « dans / à » ?',options:['په… کې','له… سره','هره'],accepted:['په… کې'],explanation:'په… کې encadre le lieu.'}
      ]
    },
    4: {
      title:'په هوټل کې', setting:'Demander une chambre à la réception',
      dialogue:[
        {speaker:'مېلمه',original:'سلام، یوه خالي کوټه لرئ؟',latin:'Salam, yawa khali kota laray?',fr:'Bonjour, avez-vous une chambre libre ?'},
        {speaker:'کارکوونکی',original:'هو، د دوو کسانو لپاره یوه کوټه لرو.',latin:'Ho, da dwo kasano lapara yawa kota laru.',fr:'Oui, nous avons une chambre pour deux personnes.'},
        {speaker:'مېلمه',original:'د یوې شپې بیه څومره ده؟',latin:'Da yowe shpe beya tsomra da?',fr:'Combien coûte une nuit ?'},
        {speaker:'کارکوونکی',original:'درې زره افغانۍ، له سهارنۍ سره.',latin:'Dre zra afghani, la saharnay sara.',fr:'Trois mille afghanis, petit-déjeuner compris.'},
        {speaker:'مېلمه',original:'په کوټه کې تشناب شته؟',latin:'Pa kota ke tashnab shte?',fr:'Y a-t-il une salle de bains dans la chambre ?'},
        {speaker:'کارکوونکی',original:'هو، او یو کوچنی بالکون هم لري.',latin:'Ho, aw yaw kochnay balkun ham lari.',fr:'Oui, et elle a aussi un petit balcon.'},
        {speaker:'مېلمه',original:'زه په کارت پیسې ورکولی شم؟',latin:'Za pa kart pese warkawalay sham?',fr:'Puis-je payer par carte ?'},
        {speaker:'کارکوونکی',original:'هو، مهرباني وکړئ خپل پاسپورټ راکړئ.',latin:'Ho, mehrabani wakray khpal passport rakray.',fr:'Oui, veuillez me donner votre passeport.'},
        {speaker:'مېلمه',original:'دا دی. ډېره مننه.',latin:'Da de. Dera manana.',fr:'Le voici. Merci beaucoup.'},
        {speaker:'کارکوونکی',original:'ښه راغلاست. ښه شپه ولرئ.',latin:'Kha raghlast. Kha shpa walray.',fr:'Bienvenue. Bonne nuit.'}
      ],
      grammar:[
        {title:'Demander une disponibilité avec لرئ',example:'یوه خالي کوټه لرئ؟',explanation:'لرئ signifie avez-vous à la forme polie ou plurielle.'},
        {title:'Exprimer un prix avec بیه څومره ده',example:'بیه څومره ده؟',explanation:'څومره signifie combien ; بیه signifie prix.'},
        {title:'Exprimer l’existence avec شته',example:'تشناب شته؟',explanation:'شته signifie « il y a / existe ».'},
        {title:'Exprimer un moyen avec په…',example:'په کارت پیسې ورکولی شم؟',explanation:'په signifie avec / au moyen de et introduit l’instrument.'},
        {title:'Demander poliment avec راکړئ',example:'پاسپورټ راکړئ.',explanation:'راکړئ signifie « donnez-moi » à la forme polie.'}
      ],
      vocabulary:[
        {term:'هوټل',latin:'hotel',meaning:'l’hôtel',kind:'Nom'},
        {term:'مېلمه',latin:'melma',meaning:'le client, l’invité',kind:'Nom'},
        {term:'خالي',latin:'khali',meaning:'libre, disponible',kind:'Adjectif'},
        {term:'کوټه',latin:'kota',meaning:'la chambre',kind:'Nom féminin'},
        {term:'شپه',latin:'shpa',meaning:'la nuit',kind:'Nom féminin'},
        {term:'بیه',latin:'beya',meaning:'le prix',kind:'Nom féminin'},
        {term:'سهارنۍ',latin:'saharnay',meaning:'le petit-déjeuner',kind:'Nom féminin'},
        {term:'تشناب',latin:'tashnab',meaning:'la salle de bains',kind:'Nom masculin'},
        {term:'پاسپورټ',latin:'passport',meaning:'le passeport',kind:'Nom masculin'},
        {term:'ښه راغلاست',latin:'kha raghlast',meaning:'bienvenue',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie خالي ?',options:['Libre','Grand','Cher'],accepted:['Libre'],explanation:'خالي signifie libre ou disponible.'},
        {type:'text',question:'Complète : « la chambre »',prompt:'___',accepted:['کوټه'],solution:'کوټه',explanation:'کوټه signifie chambre.'},
        {type:'text',question:'Traduis : « le passeport »',prompt:'___',accepted:['پاسپورټ'],solution:'پاسپورټ',explanation:'پاسپورټ signifie passeport.'},
        {type:'choice',question:'Quel mot signifie « il y a / existe » ?',options:['شته','لرئ','څومره'],accepted:['شته'],explanation:'شته exprime l’existence.'}
      ]
    },
    5: {
      title:'د اونۍ پای پلانونه', setting:'Organiser une sortie le week-end',
      dialogue:[
        {speaker:'فرید',original:'د اونۍ په پای کې څه کوې؟',latin:'Da onay pa pay ke tsa kawey?',fr:'Que fais-tu ce week-end ?'},
        {speaker:'لیلا',original:'غواړم له ملګرو سره غرونو ته لاړه شم.',latin:'Ghwāram la malgaro sara gharuno ta larha sham.',fr:'Je voudrais aller à la montagne avec des amis.'},
        {speaker:'فرید',original:'کله ځئ؟',latin:'Kala dzay?',fr:'Quand partez-vous ?'},
        {speaker:'لیلا',original:'د شنبې په سهار.',latin:'Da shambe pa sahar.',fr:'Samedi matin.'},
        {speaker:'فرید',original:'څومره وخت به هلته پاتې شئ؟',latin:'Tsomra wakht ba halta pate shay?',fr:'Combien de temps resterez-vous là-bas ?'},
        {speaker:'لیلا',original:'تر یکشنبې پورې. موږ یو کوچنی هوټل نیولی دی.',latin:'Tar yakshanbe pore. Mung yaw kochnay hotel newalay de.',fr:'Jusqu’à dimanche. Nous avons réservé un petit hôtel.'},
        {speaker:'فرید',original:'هلته هوا سړه وي؟',latin:'Halta hawa sra wi?',fr:'Fait-il froid là-bas ?'},
        {speaker:'لیلا',original:'هو، نو ګرمې جامې به یوسم.',latin:'Ho, no garme jame ba yosam.',fr:'Oui, donc j’emporterai des vêtements chauds.'},
        {speaker:'فرید',original:'ښه سفر ولرئ!',latin:'Kha safar walray!',fr:'Bon voyage !'},
        {speaker:'لیلا',original:'مننه. بېرته چې راشم، درته به ووایم.',latin:'Manana. Berta che rasham, darta ba wayam.',fr:'Merci. Quand je serai de retour, je te raconterai.'}
      ],
      grammar:[
        {title:'Exprimer une intention avec غواړم',example:'غواړم غرونو ته لاړه شم.',explanation:'غواړم signifie je veux. Il est suivi d’une proposition au subjonctif.'},
        {title:'Exprimer un lieu de destination avec ته',example:'غرونو ته.',explanation:'ته marque la direction ou la destination : vers la montagne.'},
        {title:'Exprimer une durée future avec به',example:'څومره وخت به پاتې شئ؟',explanation:'به est un marqueur du futur ou de l’hypothèse.'},
        {title:'Exprimer une limite avec تر… پورې',example:'تر یکشنبې پورې.',explanation:'تر… پورې signifie jusqu’à… et encadre la limite temporelle.'},
        {title:'Exprimer une conséquence avec نو',example:'هو، نو ګرمې جامې به یوسم.',explanation:'نو signifie alors / donc et introduit une conséquence.'}
      ],
      vocabulary:[
        {term:'اونۍ',latin:'onay',meaning:'la semaine',kind:'Nom féminin'},
        {term:'پای',latin:'pay',meaning:'la fin',kind:'Nom masculin'},
        {term:'ملګری',latin:'malgary',meaning:'l’ami',kind:'Nom masculin'},
        {term:'غرونه',latin:'gharuna',meaning:'les montagnes',kind:'Nom pluriel'},
        {term:'شنبه',latin:'shamba',meaning:'samedi',kind:'Nom'},
        {term:'یکشنبه',latin:'yakshanba',meaning:'dimanche',kind:'Nom'},
        {term:'پاتې کېدل',latin:'pate kedal',meaning:'rester',kind:'Verbe'},
        {term:'هوا',latin:'hawa',meaning:'le temps, l’air',kind:'Nom féminin'},
        {term:'سړه',latin:'sra',meaning:'froide',kind:'Adjectif'},
        {term:'جامې',latin:'jame',meaning:'les vêtements',kind:'Nom pluriel'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « donc / alors » ?',options:['نو','تر','کله'],accepted:['نو'],explanation:'نو introduit une conséquence.'},
        {type:'text',question:'Complète : « la semaine »',prompt:'___',accepted:['اونۍ'],solution:'اونۍ',explanation:'اونۍ signifie semaine.'},
        {type:'text',question:'Traduis : « les vêtements »',prompt:'___',accepted:['جامې'],solution:'جامې',explanation:'جامې signifie vêtements.'},
        {type:'choice',question:'Quelle expression signifie « jusqu’à dimanche » ?',options:['تر یکشنبې پورې','د اونۍ په پای کې','له ملګرو سره'],accepted:['تر یکشنبې پورې'],explanation:'تر… پورې signifie jusqu’à.'}
      ]
    }
  }
};
