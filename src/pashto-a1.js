export const pashtoA1Lessons = {
  A1: {
    1: {
      title:'په ښار کې سفر', setting:'د کابل په ښار کې د بس موندل',
      dialogue:[
        {speaker:'مسافر',original:'بښنه غواړم، د ښار مرکز ته کوم بس ځي؟',latin:'Bakhshana ghwaram, da khar markaz ta kum bas dzi?',fr:'Excusez-moi, quel bus va au centre-ville ?'},
        {speaker:'لاروی',original:'دوه ویشتم نمبر بس واخلئ.',latin:'Dwa wishtam number bas wakhlay.',fr:'Prenez le bus numéro vingt-deux.'},
        {speaker:'مسافر',original:'تمځای چېرته دی؟',latin:'Tamdzay cherta de?',fr:'Où est l’arrêt ?'},
        {speaker:'لاروی',original:'د بانک مخې ته دی.',latin:'Da bank makhe ta de.',fr:'Il est devant la banque.'},
        {speaker:'مسافر',original:'تر مرکزه څو دقیقې وخت نیسي؟',latin:'Tar markaza tso daqiqe wakht nisi?',fr:'Combien de temps faut-il pour arriver au centre ?'},
        {speaker:'لاروی',original:'که ګڼه ګوڼه نه وي، شل دقیقې.',latin:'Ka gana gona na wi, shal daqiqe.',fr:'S’il n’y a pas d’embouteillages, vingt minutes.'},
        {speaker:'مسافر',original:'کرایه څومره ده؟',latin:'Karaya tsomra da?',fr:'Combien coûte le trajet ?'},
        {speaker:'لاروی',original:'شل افغانۍ.',latin:'Shal afghani.',fr:'Vingt afghanis.'},
        {speaker:'مسافر',original:'ډېره مننه. په کوم تمځای کې ښکته شم؟',latin:'Dera manana. Pa kum tamdzay ke kkhata sham?',fr:'Merci beaucoup. À quel arrêt dois-je descendre ?'},
        {speaker:'لاروی',original:'په وروستي تمځای کې ښکته شئ.',latin:'Pa wroستي tamdzay ke kkhata shay.',fr:'Descendez au dernier arrêt.'}
      ],
      grammar:[
        {title:'Demander un moyen de transport avec کوم بس',example:'کوم بس ځي؟',explanation:'کوم signifie quel. Il précède le nom : کوم بس, quel bus.'},
        {title:'Donner une instruction polie avec واخلئ',example:'بس واخلئ.',explanation:'واخلئ est l’impératif poli de اخیستل, prendre.'},
        {title:'Localiser avec مخې ته',example:'د بانک مخې ته.',explanation:'مخې ته signifie devant. Le nom est introduit par د.'},
        {title:'Demander une durée avec څو دقیقې وخت نیسي',example:'څو دقیقې وخت نیسي؟',explanation:'Cette expression signifie combien de minutes cela prend.'},
        {title:'Exprimer une condition avec که',example:'که ګڼه ګوڼه نه وي…',explanation:'که signifie si et introduit une condition.'}
      ],
      vocabulary:[
        {term:'مسافر',latin:'musafir',meaning:'le voyageur, le passager',kind:'Nom'},
        {term:'ښار',latin:'khar',meaning:'la ville',kind:'Nom masculin'},
        {term:'مرکز',latin:'markaz',meaning:'le centre',kind:'Nom masculin'},
        {term:'تمځای',latin:'tamdzay',meaning:'l’arrêt',kind:'Nom masculin'},
        {term:'مخې ته',latin:'makhe ta',meaning:'devant',kind:'Expression'},
        {term:'دقیقې',latin:'daqiqe',meaning:'les minutes',kind:'Nom féminin pluriel'},
        {term:'وخت',latin:'wakht',meaning:'le temps',kind:'Nom masculin'},
        {term:'کرایه',latin:'karaya',meaning:'le tarif, le prix du trajet',kind:'Nom féminin'},
        {term:'ښکته کېدل',latin:'kkhata kedal',meaning:'descendre',kind:'Verbe'},
        {term:'وروستی',latin:'wroستی',meaning:'dernier',kind:'Adjectif'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « l’arrêt de bus » ?',options:['تمځای','کرایه','مرکز'],accepted:['تمځای'],explanation:'تمځای signifie arrêt.'},
        {type:'text',question:'Complète : « le centre »',prompt:'___',accepted:['مرکز'],solution:'مرکز',explanation:'مرکز signifie centre.'},
        {type:'text',question:'Traduis : « le tarif »',prompt:'___',accepted:['کرایه'],solution:'کرایه',explanation:'کرایه signifie tarif.'},
        {type:'choice',question:'Quel mot introduit une condition ?',options:['که','خو','او'],accepted:['که'],explanation:'که signifie si.'}
      ]
    },
    2: {
      title:'زما ورځنی کار', setting:'Parler de sa journée de travail',
      dialogue:[
        {speaker:'فریده',original:'ته هره ورځ څه وخت کار ته ځې؟',latin:'Ta hara wraz tsa wakht kar ta dzay?',fr:'À quelle heure vas-tu au travail chaque jour ?'},
        {speaker:'نعیم',original:'زه د سهار په اتو بجو له کوره وځم.',latin:'Za da sahar pa ato bajo la kora wozam.',fr:'Je pars de la maison à huit heures du matin.'},
        {speaker:'فریده',original:'کار دې چېرته دی؟',latin:'Kar de cherta de?',fr:'Où se trouve ton travail ?'},
        {speaker:'نعیم',original:'زما دفتر د پوهنتون ترڅنګ دی.',latin:'Zma daftar da pohantun tarzang de.',fr:'Mon bureau est à côté de l’université.'},
        {speaker:'فریده',original:'د غرمې ډوډۍ چېرته خورې؟',latin:'Da gharmay dodai cherta khore?',fr:'Où déjeunes-tu ?'},
        {speaker:'نعیم',original:'له خپلو همکارانو سره په یوه کوچني رستورانت کې.',latin:'La khpalo hamkarano sara pa yawa kochnay restorant ke.',fr:'Dans un petit restaurant avec mes collègues.'},
        {speaker:'فریده',original:'له کار وروسته څه کوې؟',latin:'La kar wrusta tsa kawe?',fr:'Que fais-tu après le travail ?'},
        {speaker:'نعیم',original:'کله کتاب لولم او کله ورزش کوم.',latin:'Kala kitab lowlam aw kala warzish kawom.',fr:'Parfois je lis un livre et parfois je fais du sport.'},
        {speaker:'فریده',original:'ته ډېر بوخت یې!',latin:'Ta der bokht ye!',fr:'Tu es très occupé !'},
        {speaker:'نعیم',original:'هو، خو هڅه کوم د کورنۍ لپاره هم وخت پیدا کړم.',latin:'Ho, kho hatsه kawom da koranay lapara ham wakht peda kram.',fr:'Oui, mais j’essaie aussi de trouver du temps pour ma famille.'}
      ],
      grammar:[
        {title:'Exprimer une fréquence avec هره ورځ',example:'هره ورځ کار ته ځې؟',explanation:'هره ورځ signifie chaque jour. هره s’accorde avec ورځ, féminin.'},
        {title:'Indiquer une heure avec په… بجو',example:'په اتو بجو.',explanation:'په… بجو signifie à… heures. Le nombre précède بجو.'},
        {title:'Exprimer la proximité avec ترڅنګ',example:'د پوهنتون ترڅنګ.',explanation:'ترڅنګ signifie à côté de.'},
        {title:'Exprimer une succession avec وروسته',example:'له کار وروسته.',explanation:'وروسته signifie après et est précédé de له pour marquer le point de départ.'},
        {title:'Exprimer une tentative avec هڅه کول',example:'هڅه کوم وخت پیدا کړم.',explanation:'هڅه کول signifie essayer. هڅه کوم que… exprime « j’essaie de ».'}
      ],
      vocabulary:[
        {term:'ورځنی',latin:'wradzani',meaning:'quotidien',kind:'Adjectif'},
        {term:'سهار',latin:'sahar',meaning:'le matin',kind:'Nom masculin'},
        {term:'بجې',latin:'baje',meaning:'heures (horloge)',kind:'Nom'},
        {term:'دفتر',latin:'daftar',meaning:'le bureau',kind:'Nom masculin'},
        {term:'پوهنتون',latin:'pohantun',meaning:'l’université',kind:'Nom masculin'},
        {term:'ترڅنګ',latin:'tarzang',meaning:'à côté de',kind:'Préposition'},
        {term:'غرمه',latin:'gharma',meaning:'midi',kind:'Nom féminin'},
        {term:'همکار',latin:'hamkar',meaning:'le collègue',kind:'Nom masculin'},
        {term:'ورزش',latin:'warzish',meaning:'le sport',kind:'Nom masculin'},
        {term:'هڅه کول',latin:'hatsa kawal',meaning:'essayer',kind:'Expression verbale'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « chaque jour » ?',options:['هره ورځ','له کار وروسته','په اتو بجو'],accepted:['هره ورځ'],explanation:'هره ورځ signifie chaque jour.'},
        {type:'text',question:'Complète : « l’université »',prompt:'___',accepted:['پوهنتون'],solution:'پوهنتون',explanation:'پوهنتون signifie université.'},
        {type:'text',question:'Traduis : « le collègue »',prompt:'___',accepted:['همکار'],solution:'همکار',explanation:'همکار signifie collègue.'},
        {type:'choice',question:'Que signifie وروسته ?',options:['Après','Avant','Pendant'],accepted:['Après'],explanation:'وروسته signifie après.'}
      ]
    },
    3: {
      title:'په رستورانت کې', setting:'Commander un repas traditionnel',
      dialogue:[
        {speaker:'مېلمه',original:'مهرباني وکړئ، د خوړو مېنو راکړئ.',latin:'Mehrabani wakray, da khwaro menu rakray.',fr:'S’il vous plaît, donnez-moi le menu.'},
        {speaker:'ګارسون',original:'دا دی. نن زموږ ځانګړی خوراک قابلي پلو دی.',latin:'Da de. Nan zmung zangaray khorak qabuli palaw de.',fr:'Le voici. Aujourd’hui, notre plat spécial est le qabili palaw.'},
        {speaker:'مېلمه',original:'دا له غوښې سره جوړېږي؟',latin:'Da la ghwakhay sara joregi?',fr:'Est-ce préparé avec de la viande ?'},
        {speaker:'ګارسون',original:'هو، له وریجو، غوښې او ممیزو سره.',latin:'Ho, la wridzo, ghwakhay aw mamezo sara.',fr:'Oui, avec du riz, de la viande et des raisins secs.'},
        {speaker:'مېلمه',original:'ښه ښکاري. یوه برخه غواړم.',latin:'Kha shkari. Yawa barkha ghwaram.',fr:'Cela a l’air bon. Je voudrais une portion.'},
        {speaker:'ګارسون',original:'څه څښل غواړئ؟',latin:'Tsa tsakhal ghwaray?',fr:'Que souhaitez-vous boire ?'},
        {speaker:'مېلمه',original:'یوه اوبه او شین چای.',latin:'Yawa oba aw shin chay.',fr:'Une eau et un thé vert.'},
        {speaker:'ګارسون',original:'سمه ده. خواړه به ژر تیار شي.',latin:'Sama da. Khwara ba zhar tayar shi.',fr:'Très bien. Le repas sera prêt rapidement.'},
        {speaker:'مېلمه',original:'مننه. حساب به وروسته وغواړم.',latin:'Manana. Hisab ba wrusta wghwaram.',fr:'Merci. Je demanderai l’addition plus tard.'},
        {speaker:'ګارسون',original:'په خوښۍ. ښه اشتها!',latin:'Pa khwashay. Kha ishtaha!',fr:'Avec plaisir. Bon appétit !'}
      ],
      grammar:[
        {title:'Demander un objet avec راکړئ',example:'مېنو راکړئ.',explanation:'راکړئ signifie « donnez-moi » à la forme polie.'},
        {title:'Exprimer une composition avec له… سره',example:'له وریجو او غوښې سره.',explanation:'له… سره signifie avec et encadre les ingrédients ou les personnes.'},
        {title:'Exprimer un souhait avec غواړم',example:'یوه برخه غواړم.',explanation:'غواړم signifie je veux / je voudrais.'},
        {title:'Exprimer le futur avec به',example:'خواړه به تیار شي.',explanation:'به est le marqueur du futur ou d’une action à venir.'},
        {title:'Exprimer une succession avec وروسته',example:'حساب به وروسته وغواړم.',explanation:'وروسته signifie plus tard / après.'}
      ],
      vocabulary:[
        {term:'مېنو',latin:'menu',meaning:'le menu',kind:'Nom'},
        {term:'ځانګړی',latin:'zangaray',meaning:'spécial',kind:'Adjectif'},
        {term:'خوراک',latin:'khorak',meaning:'le plat, la nourriture',kind:'Nom masculin'},
        {term:'قابلي پلو',latin:'qabili palaw',meaning:'plat afghan de riz',kind:'Expression'},
        {term:'غوښه',latin:'ghwakha',meaning:'la viande',kind:'Nom féminin'},
        {term:'وریجې',latin:'wrize',meaning:'le riz',kind:'Nom féminin pluriel'},
        {term:'ممیز',latin:'mamez',meaning:'les raisins secs',kind:'Nom masculin'},
        {term:'برخه',latin:'barkha',meaning:'la portion, la part',kind:'Nom féminin'},
        {term:'حساب',latin:'hisab',meaning:'l’addition, le compte',kind:'Nom masculin'},
        {term:'اشتها',latin:'ishtaha',meaning:'l’appétit',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « la viande » ?',options:['غوښه','وریجې','ممیز'],accepted:['غوښه'],explanation:'غوښه signifie viande.'},
        {type:'text',question:'Complète : « le menu »',prompt:'___',accepted:['مېنو'],solution:'مېنو',explanation:'مېنو signifie menu.'},
        {type:'text',question:'Traduis : « l’addition »',prompt:'___',accepted:['حساب'],solution:'حساب',explanation:'حساب signifie addition.'},
        {type:'choice',question:'Quel marqueur exprime le futur ?',options:['به','له','سره'],accepted:['به'],explanation:'به marque le futur.'}
      ]
    },
    4: {
      title:'په درملتون کې', setting:'Demander un produit courant à la pharmacie',
      dialogue:[
        {speaker:'پېرودونکی',original:'سلام، د سر درد لپاره څه لرئ؟',latin:'Salam, da sar dard lapara tsa laray?',fr:'Bonjour, avez-vous quelque chose contre le mal de tête ?'},
        {speaker:'درمل پلورونکی',original:'له کله راهیسې درد لرئ؟',latin:'La kala raheese dard laray?',fr:'Depuis quand avez-vous mal ?'},
        {speaker:'پېرودونکی',original:'له پرون ماښام راهیسې.',latin:'La parun makham raheese.',fr:'Depuis hier soir.'},
        {speaker:'درمل پلورونکی',original:'تبه هم لرئ؟',latin:'Taba ham laray?',fr:'Avez-vous aussi de la fièvre ?'},
        {speaker:'پېرودونکی',original:'نه، یوازې سر مې درد کوي.',latin:'Na, yawaze sar me dard kawi.',fr:'Non, j’ai seulement mal à la tête.'},
        {speaker:'درمل پلورونکی',original:'دا درمل واخلئ او لارښوونې ولولئ.',latin:'Da darmal wakhlay aw larshowne walolay.',fr:'Prenez ce médicament et lisez les instructions.'},
        {speaker:'پېرودونکی',original:'څو ځله یې واخلم؟',latin:'Tso zala ye wakhlam?',fr:'Combien de fois dois-je le prendre ?'},
        {speaker:'درمل پلورونکی',original:'د بستې لارښوونې تعقیب کړئ.',latin:'Da bastay larshowne taqib kray.',fr:'Suivez les instructions de la boîte.'},
        {speaker:'پېرودونکی',original:'که درد دوام وکړي، ډاکټر ته لاړ شم؟',latin:'Ka dard dawam wakri, daktar ta lar sham?',fr:'Si la douleur persiste, dois-je aller chez le médecin ?'},
        {speaker:'درمل پلورونکی',original:'هو، که ښه نه شوئ، له ډاکټر سره مشوره وکړئ.',latin:'Ho, ka kha na shway, la daktar sara mashwara wakray.',fr:'Oui, si vous n’allez pas mieux, consultez un médecin.'}
      ],
      grammar:[
        {title:'Exprimer un besoin avec د… لپاره',example:'د سر درد لپاره.',explanation:'لپاره signifie pour / contre et indique le but ou l’usage.'},
        {title:'Exprimer une durée avec له… راهیسې',example:'له پرون ماښام راهیسې.',explanation:'له… راهیسې signifie depuis et encadre le point de départ temporel.'},
        {title:'Exprimer un symptôme avec درد کوي',example:'سر مې درد کوي.',explanation:'Littéralement « ma tête fait mal ». Le pronom مې indique le possesseur.'},
        {title:'Donner une consigne polie avec واخلئ',example:'دا درمل واخلئ.',explanation:'واخلئ est l’impératif poli de prendre.'},
        {title:'Exprimer une condition avec که',example:'که درد دوام وکړي…',explanation:'که signifie si et introduit une condition.'}
      ],
      vocabulary:[
        {term:'درملتون',latin:'darmalton',meaning:'la pharmacie',kind:'Nom masculin'},
        {term:'سر درد',latin:'sar dard',meaning:'le mal de tête',kind:'Expression'},
        {term:'درد',latin:'dard',meaning:'la douleur',kind:'Nom masculin'},
        {term:'تبه',latin:'taba',meaning:'la fièvre',kind:'Nom féminin'},
        {term:'درمل',latin:'darmal',meaning:'le médicament',kind:'Nom masculin'},
        {term:'لارښوونه',latin:'larshowna',meaning:'l’instruction',kind:'Nom féminin'},
        {term:'بسته',latin:'basta',meaning:'la boîte, le paquet',kind:'Nom féminin'},
        {term:'تعقیبول',latin:'taqibawol',meaning:'suivre',kind:'Verbe'},
        {term:'دوام کول',latin:'dawam kawol',meaning:'continuer, persister',kind:'Expression verbale'},
        {term:'مشوره',latin:'mashwara',meaning:'le conseil',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « depuis hier soir » ?',options:['له پرون ماښام راهیسې','د سر درد لپاره','له ډاکټر سره'],accepted:['له پرون ماښام راهیسې'],explanation:'له… راهیسې exprime depuis.'},
        {type:'text',question:'Complète : « la pharmacie »',prompt:'___',accepted:['درملتون'],solution:'درملتون',explanation:'درملتون signifie pharmacie.'},
        {type:'text',question:'Traduis : « la fièvre »',prompt:'___',accepted:['تبه'],solution:'تبه',explanation:'تبه signifie fièvre.'},
        {type:'choice',question:'Quel mot signifie « si » ?',options:['که','خو','او'],accepted:['که'],explanation:'که introduit une condition.'}
      ]
    },
    5: {
      title:'د اونۍ پای سفر', setting:'Préparer une excursion à la montagne',
      dialogue:[
        {speaker:'سارا',original:'د اونۍ په پای کې چیرته ځې؟',latin:'Da onay pa pay ke cherta dzay?',fr:'Où vas-tu ce week-end ?'},
        {speaker:'حامد',original:'له کورنۍ سره پنجشېر ته ځم.',latin:'La koranay sara Panjshir ta dzam.',fr:'Je vais au Panchir avec ma famille.'},
        {speaker:'سارا',original:'هلته څو ورځې پاتې کېږئ؟',latin:'Halta tso wradze pate kegay?',fr:'Combien de jours restez-vous là-bas ?'},
        {speaker:'حامد',original:'درې ورځې. غواړو غرونه او سیند وګورو.',latin:'Dre wradze. Ghwaru gharuna aw sind wogورو.',fr:'Trois jours. Nous voulons voir les montagnes et la rivière.'},
        {speaker:'سارا',original:'هلته هوا څنګه وي؟',latin:'Halta hawa tsanga wi?',fr:'Quel temps fait-il là-bas ?'},
        {speaker:'حامد',original:'د ورځې ګرمه وي، خو د شپې سړه وي.',latin:'Da wrazay garma wi, kho da shpay sra wi.',fr:'Il fait chaud le jour, mais froid la nuit.'},
        {speaker:'سارا',original:'نو ګرمې جامې هم درسره یوسئ.',latin:'No garme jame ham darsara yosay.',fr:'Alors emportez aussi des vêtements chauds.'},
        {speaker:'حامد',original:'هو، او د تګ لپاره ښه بوټان هم اخلو.',latin:'Ho, aw da tag lapara kha botan ham akhlo.',fr:'Oui, et nous prenons aussi de bonnes chaussures pour marcher.'},
        {speaker:'سارا',original:'ښه سفر ولرئ! ډېر عکسونه واخلئ.',latin:'Kha safar walray! Der aksuna wakhlay.',fr:'Bon voyage ! Prenez beaucoup de photos.'},
        {speaker:'حامد',original:'مننه، بېرته چې راشو، عکسونه به دروښیو.',latin:'Manana, berta che rashu, aksuna ba darwakhyu.',fr:'Merci, à notre retour nous te montrerons les photos.'}
      ],
      grammar:[
        {title:'Exprimer une destination avec ته',example:'پنجشېر ته ځم.',explanation:'ته marque la destination : vers le Panchir.'},
        {title:'Exprimer une durée avec څو ورځې',example:'څو ورځې پاتې کېږئ؟',explanation:'څو ورځې signifie combien de jours.'},
        {title:'Exprimer un souhait collectif avec غواړو',example:'غواړو غرونه وګورو.',explanation:'غواړو signifie nous voulons et est suivi du verbe.'},
        {title:'Opposer deux situations avec خو',example:'د ورځې ګرمه وي، خو د شپې سړه وي.',explanation:'خو signifie mais et introduit un contraste.'},
        {title:'Exprimer une action future avec به',example:'عکسونه به دروښیو.',explanation:'به marque le futur. دروښیو signifie nous te montrerons.'}
      ],
      vocabulary:[
        {term:'اونۍ',latin:'onay',meaning:'la semaine',kind:'Nom féminin'},
        {term:'پنجشېر',latin:'Panjshir',meaning:'le Panchir',kind:'Nom propre'},
        {term:'پاتې کېدل',latin:'pate kedal',meaning:'rester',kind:'Verbe'},
        {term:'غرونه',latin:'gharuna',meaning:'les montagnes',kind:'Nom pluriel'},
        {term:'سیند',latin:'sind',meaning:'la rivière',kind:'Nom masculin'},
        {term:'ورځ',latin:'wradz',meaning:'le jour',kind:'Nom féminin'},
        {term:'شپه',latin:'shpa',meaning:'la nuit',kind:'Nom féminin'},
        {term:'جامې',latin:'jame',meaning:'les vêtements',kind:'Nom pluriel'},
        {term:'بوټان',latin:'botan',meaning:'les chaussures',kind:'Nom pluriel'},
        {term:'عکس',latin:'aks',meaning:'la photo',kind:'Nom masculin'}
      ],
      exercises:[
        {type:'choice',question:'Quel suffixe indique la destination ?',options:['ته','کې','سره'],accepted:['ته'],explanation:'ته marque la direction ou la destination.'},
        {type:'text',question:'Complète : « la rivière »',prompt:'___',accepted:['سیند'],solution:'سیند',explanation:'سیند signifie rivière.'},
        {type:'text',question:'Traduis : « les chaussures »',prompt:'___',accepted:['بوټان'],solution:'بوټان',explanation:'بوټان signifie chaussures.'},
        {type:'choice',question:'Quel marqueur exprime le futur ?',options:['به','خو','کې'],accepted:['به'],explanation:'به marque le futur.'}
      ]
    }
  }
};
