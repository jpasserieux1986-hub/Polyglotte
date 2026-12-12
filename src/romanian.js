export const romanianLessons = {
  A1: {
    1: {
      title:'Să facem cunoștință', setting:'Faire connaissance à Bucarest',
      dialogue:[
        {speaker:'Ana',original:'Bună! Cum te cheamă?',latin:'Bouna! Koum te kyamă?',fr:'Salut ! Comment t’appelles-tu ?'},
        {speaker:'Paul',original:'Mă cheamă Paul. Pe tine?',latin:'Mă kyamă Paul. Pe tine?',fr:'Je m’appelle Paul. Et toi ?'},
        {speaker:'Ana',original:'Eu sunt Ana. Încântată!',latin:'Yeu sount Ana. Ynkîntată!',fr:'Je suis Ana. Enchantée !'},
        {speaker:'Paul',original:'Și eu. De unde ești?',latin:'Chi yeou. De ounde yeshte?',fr:'Moi aussi. D’où viens-tu ?'},
        {speaker:'Ana',original:'Sunt din România, din Cluj. Tu?',latin:'Sou nt din Romînia, din Clouj. Tou?',fr:'Je viens de Roumanie, de Cluj. Et toi ?'},
        {speaker:'Paul',original:'Sunt din Franța, dar locuiesc aici de două luni.',latin:'Sou nt din Frantsa, dar lokouyesk aitch de doua louni.',fr:'Je viens de France, mais j’habite ici depuis deux mois.'},
        {speaker:'Ana',original:'Vorbești românește?',latin:'Vorbeshte romîneshte?',fr:'Parles-tu roumain ?'},
        {speaker:'Paul',original:'Puțin. Învăț limba română la un curs.',latin:'Poutsin. Ynvaț limba romînă la oun kours.',fr:'Un peu. J’apprends le roumain dans un cours.'},
        {speaker:'Ana',original:'Foarte bine! Dacă vrei, putem exersa împreună.',latin:'Foarte bine! Dakă vrey, poutem egzersa ympreoună.',fr:'Très bien ! Si tu veux, nous pouvons pratiquer ensemble.'},
        {speaker:'Paul',original:'Cu plăcere. Mulțumesc mult!',latin:'Kou plăchere. Moultsoumesk moult!',fr:'Avec plaisir. Merci beaucoup !'}
      ],
      grammar:[
        {title:'Demander le prénom avec cum te cheamă',example:'Cum te cheamă?',explanation:'L’expression signifie « comment t’appelles-tu ? ». La forme polie est cum vă cheamă ?'},
        {title:'Se présenter avec mă cheamă',example:'Mă cheamă Paul.',explanation:'Mă cheamă signifie « je m’appelle ». Le pronom réfléchi mă accompagne le verbe a chema.'},
        {title:'Exprimer l’origine avec din',example:'Sunt din România.',explanation:'Din signifie « de / depuis » et introduit l’origine géographique.'},
        {title:'Exprimer une durée avec de + durée',example:'Locuiesc aici de două luni.',explanation:'De + durée indique depuis combien de temps une situation se poursuit au présent.'},
        {title:'Exprimer une possibilité avec putem + infinitif',example:'Putem exersa împreună.',explanation:'Putem est la première personne du pluriel de a putea (pouvoir), suivie de l’infinitif.'}
      ],
      vocabulary:[
        {term:'bună',latin:'boună',meaning:'salut, bonjour',kind:'Salutation'},
        {term:'cum',latin:'koum',meaning:'comment',kind:'Adverbe interrogatif'},
        {term:'a se chema',latin:'a se kyama',meaning:'s’appeler',kind:'Verbe pronominal'},
        {term:'încântat',latin:'ynkîntat',meaning:'ravi, enchanté',kind:'Adjectif'},
        {term:'de unde',latin:'de ounde',meaning:'d’où',kind:'Expression interrogative'},
        {term:'a locui',latin:'a lokoui',meaning:'habiter',kind:'Verbe'},
        {term:'românește',latin:'romîneshte',meaning:'en roumain',kind:'Adverbe'},
        {term:'puțin',latin:'poutsin',meaning:'un peu',kind:'Adverbe'},
        {term:'a învăța',latin:'a ynvătsa',meaning:'apprendre',kind:'Verbe'},
        {term:'împreună',latin:'ympreoună',meaning:'ensemble',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « d’où viens-tu ? » ?',options:['De unde ești?','Cum te cheamă?','Ce faci?'],accepted:['De unde ești?'],explanation:'De unde ești demande l’origine.'},
        {type:'text',question:'Complète : « Je m’appelle Paul. »',prompt:'Mă ___ Paul.',accepted:['cheamă'],solution:'cheamă',explanation:'Mă cheamă signifie je m’appelle.'},
        {type:'text',question:'Traduis : « un peu »',prompt:'___',accepted:['puțin'],solution:'puțin',explanation:'Puțin signifie un peu.'},
        {type:'choice',question:'Que signifie împreună ?',options:['Ensemble','Demain','Maintenant'],accepted:['Ensemble'],explanation:'Împreună signifie ensemble.'}
      ]
    },
    2: {
      title:'La hotel', setting:'Arriver à la réception d’un hôtel',
      dialogue:[
        {speaker:'Recepționer',original:'Bună seara! Aveți o rezervare?',latin:'Boună seara! Avets o rezervare?',fr:'Bonsoir ! Avez-vous une réservation ?'},
        {speaker:'Oaspete',original:'Da, am rezervat o cameră pentru două nopți.',latin:'Da, am rezervat o kameră pentru doua nopts.',fr:'Oui, j’ai réservé une chambre pour deux nuits.'},
        {speaker:'Recepționer',original:'Pe ce nume este rezervarea?',latin:'Pe che noume yeste rezervarea?',fr:'À quel nom est la réservation ?'},
        {speaker:'Oaspete',original:'Pe numele Martin.',latin:'Pe noumele Martin.',fr:'Au nom de Martin.'},
        {speaker:'Recepționer',original:'Perfect. Camera dumneavoastră este la etajul al treilea.',latin:'Perfekt. Kamera doumneavoastră yeste la etajoul al treilea.',fr:'Parfait. Votre chambre est au troisième étage.'},
        {speaker:'Oaspete',original:'Micul dejun este inclus?',latin:'Mikoul dejoun yeste inklous?',fr:'Le petit-déjeuner est-il inclus ?'},
        {speaker:'Recepționer',original:'Da, se servește între șapte și zece.',latin:'Da, se servechte yntre shapte shi zeche.',fr:'Oui, il est servi entre sept et dix heures.'},
        {speaker:'Oaspete',original:'Unde este liftul?',latin:'Ounde yeste liftoul?',fr:'Où est l’ascenseur ?'},
        {speaker:'Recepționer',original:'În stânga, lângă scări.',latin:'Yn stînga, lîngă skări.',fr:'À gauche, près des escaliers.'},
        {speaker:'Oaspete',original:'Vă mulțumesc. O seară bună!',latin:'Vă moultsoumesk. O seară boună!',fr:'Merci. Bonne soirée !'}
      ],
      grammar:[
        {title:'Vouvoiement avec dumneavoastră',example:'Camera dumneavoastră.',explanation:'Dumneavoastră est le pronom de politesse « vous ». Il s’emploie avec le verbe à la troisième personne.'},
        {title:'Exprimer une réservation avec a rezerva',example:'Am rezervat o cameră.',explanation:'Am + participe passé forme le passé composé : am rezervat, j’ai réservé.'},
        {title:'Indiquer une position avec la + accusatif',example:'La etajul al treilea.',explanation:'La signifie à / au et introduit ici l’étage où se trouve la chambre.'},
        {title:'Exprimer un intervalle avec între… și…',example:'Între șapte și zece.',explanation:'Între… și… signifie entre… et… et sert à indiquer un intervalle.'},
        {title:'Localiser avec lângă',example:'Lângă scări.',explanation:'Lângă signifie à côté de / près de et est suivi directement du nom.'}
      ],
      vocabulary:[
        {term:'hotel',latin:'hotel',meaning:'l’hôtel',kind:'Nom neutre'},
        {term:'rezervare',latin:'rezervare',meaning:'la réservation',kind:'Nom féminin'},
        {term:'cameră',latin:'kameră',meaning:'la chambre',kind:'Nom féminin'},
        {term:'noapte',latin:'noapte',meaning:'la nuit',kind:'Nom féminin'},
        {term:'etaj',latin:'etaj',meaning:'l’étage',kind:'Nom neutre'},
        {term:'micul dejun',latin:'mikoul dejoun',meaning:'le petit-déjeuner',kind:'Expression'},
        {term:'inclus',latin:'inklus',meaning:'inclus',kind:'Adjectif'},
        {term:'lift',latin:'lift',meaning:'l’ascenseur',kind:'Nom neutre'},
        {term:'stânga',latin:'styn-ga',meaning:'la gauche',kind:'Nom / adverbe'},
        {term:'scări',latin:'skări',meaning:'les escaliers',kind:'Nom féminin pluriel'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie micul dejun ?',options:['Le petit-déjeuner','Le dîner','La chambre'],accepted:['Le petit-déjeuner'],explanation:'Micul dejun signifie petit-déjeuner.'},
        {type:'text',question:'Complète : « la chambre »',prompt:'o ___',accepted:['cameră'],solution:'cameră',explanation:'Cameră signifie chambre.'},
        {type:'text',question:'Traduis : « à côté de »',prompt:'___',accepted:['lângă'],solution:'lângă',explanation:'Lângă signifie à côté de.'},
        {type:'choice',question:'Quelle expression indique un intervalle ?',options:['între… și…','de unde','lângă'],accepted:['între… și…'],explanation:'Între… și… signifie entre… et…'}
      ]
    },
    3: {
      title:'La cafenea', setting:'Commander une boisson et quelque chose à manger',
      dialogue:[
        {speaker:'Chelner',original:'Bună ziua! Ce doriți să comandați?',latin:'Boună zioua! Che dorits să komandats?',fr:'Bonjour ! Que souhaitez-vous commander ?'},
        {speaker:'Client',original:'Aș dori o cafea cu lapte și un sandviș.',latin:'Ash dori o kafea kou lapte shi oun sandvish.',fr:'Je voudrais un café au lait et un sandwich.'},
        {speaker:'Chelner',original:'Cafeaua să fie mare sau mică?',latin:'Kafeaua să fie mare sau mikă?',fr:'Vous préférez un grand ou un petit café ?'},
        {speaker:'Client',original:'Mare, vă rog. Aveți și lapte fără lactoză?',latin:'Mare, vă rog. Avets shi lapte fără laktoză?',fr:'Grand, s’il vous plaît. Avez-vous aussi du lait sans lactose ?'},
        {speaker:'Chelner',original:'Da, avem. Doriți zahăr?',latin:'Da, avem. Dorits zahăr?',fr:'Oui, nous en avons. Voulez-vous du sucre ?'},
        {speaker:'Client',original:'Nu, mulțumesc. Sandvișul este cu pui?',latin:'Nou, moultsoumesk. Sandvishoul yeste kou poui?',fr:'Non, merci. Le sandwich est-il au poulet ?'},
        {speaker:'Chelner',original:'Da, are pui, salată și roșii.',latin:'Da, are poui, salată shi roshii.',fr:'Oui, il contient du poulet, de la salade et des tomates.'},
        {speaker:'Client',original:'Perfect. Cât costă totul?',latin:'Perfekt. Kyt kostă totoul?',fr:'Parfait. Combien coûte le tout ?'},
        {speaker:'Chelner',original:'Treizeci și doi de lei.',latin:'Treizechi shi doi de ley.',fr:'Trente-deux lei.'},
        {speaker:'Client',original:'Poftiți. Mulțumesc frumos!',latin:'Poftits. Moultsoumesk froumos!',fr:'Tenez. Merci beaucoup !'}
      ],
      grammar:[
        {title:'Commander poliment avec aș dori',example:'Aș dori o cafea.',explanation:'Aș dori est le conditionnel de a dori et signifie « je voudrais ».'},
        {title:'Exprimer un choix avec sau',example:'Mare sau mică?',explanation:'Sau signifie « ou » et relie deux possibilités.'},
        {title:'Exprimer une composition avec are',example:'Are pui, salată și roșii.',explanation:'Are signifie « il/elle a » et peut décrire les ingrédients d’un plat.'},
        {title:'Demander un prix avec cât costă',example:'Cât costă totul?',explanation:'Cât costă signifie combien cela coûte. Cât signifie combien.'},
        {title:'Exprimer une absence avec fără',example:'Lapte fără lactoză.',explanation:'Fără signifie sans et est suivi directement du nom.'}
      ],
      vocabulary:[
        {term:'cafenea',latin:'kafenea',meaning:'le café',kind:'Nom féminin'},
        {term:'a comanda',latin:'a komanda',meaning:'commander',kind:'Verbe'},
        {term:'cafea',latin:'kafea',meaning:'le café (boisson)',kind:'Nom féminin'},
        {term:'lapte',latin:'lapte',meaning:'le lait',kind:'Nom neutre'},
        {term:'zahăr',latin:'zahăr',meaning:'le sucre',kind:'Nom neutre'},
        {term:'pui',latin:'poui',meaning:'le poulet',kind:'Nom neutre'},
        {term:'salată',latin:'salată',meaning:'la salade',kind:'Nom féminin'},
        {term:'roșii',latin:'roshii',meaning:'les tomates',kind:'Nom féminin pluriel'},
        {term:'a costa',latin:'a kosta',meaning:'coûter',kind:'Verbe'},
        {term:'poftiți',latin:'poftits',meaning:'tenez / je vous en prie',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule signifie « je voudrais » ?',options:['aș dori','am dorit','pot să'],accepted:['aș dori'],explanation:'Aș dori est une formule polie au conditionnel.'},
        {type:'text',question:'Complète : « le lait »',prompt:'___',accepted:['lapte'],solution:'lapte',explanation:'Lapte signifie lait.'},
        {type:'text',question:'Traduis : « sans »',prompt:'___',accepted:['fără'],solution:'fără',explanation:'Fără signifie sans.'},
        {type:'choice',question:'Que signifie cât costă ?',options:['Combien cela coûte ?','Où est-ce ?','Que voulez-vous ?'],accepted:['Combien cela coûte ?'],explanation:'Cât costă demande le prix.'}
      ]
    },
    4: {
      title:'La piață', setting:'Acheter des fruits et des légumes',
      dialogue:[
        {speaker:'Vânzător',original:'Bună dimineața! Cu ce vă pot ajuta?',latin:'Boună dimineatsa! Kou che vă pot ajouta?',fr:'Bonjour ! Comment puis-je vous aider ?'},
        {speaker:'Clientă',original:'Aș vrea un kilogram de mere și două kilograme de cartofi.',latin:'Ash vrea oun kilogram de mere shi doua kilograme de kartofi.',fr:'Je voudrais un kilo de pommes et deux kilos de pommes de terre.'},
        {speaker:'Vânzător',original:'Merele sunt foarte dulci astăzi.',latin:'Merele sou nt foarte dultchi astăzi.',fr:'Les pommes sont très sucrées aujourd’hui.'},
        {speaker:'Clientă',original:'Sunt din România?',latin:'Sou nt din Romînia?',fr:'Elles viennent de Roumanie ?'},
        {speaker:'Vânzător',original:'Da, sunt dintr-o livadă din apropiere.',latin:'Da, sou nt dintr-o livadă din apropiere.',fr:'Oui, elles viennent d’un verger des environs.'},
        {speaker:'Clientă',original:'Atunci, mai vreau și o legătură de pătrunjel.',latin:'Atountchi, mai vreau shi o legătură de pătrounjel.',fr:'Alors, je voudrais aussi une botte de persil.'},
        {speaker:'Vânzător',original:'Sigur. Doriți și roșii?',latin:'Sigour. Dorits shi roshii?',fr:'Bien sûr. Voulez-vous aussi des tomates ?'},
        {speaker:'Clientă',original:'Nu astăzi. Cât vă datorez?',latin:'Nou astăzi. Kyt vă datorez?',fr:'Pas aujourd’hui. Combien vous dois-je ?'},
        {speaker:'Vânzător',original:'Patruzeci de lei în total.',latin:'Patrouzech de ley yn total.',fr:'Quarante lei au total.'},
        {speaker:'Clientă',original:'Poftiți. O zi frumoasă!',latin:'Poftits. O zi froumoasă!',fr:'Tenez. Bonne journée !'}
      ],
      grammar:[
        {title:'Exprimer une quantité avec un kilogram de',example:'Un kilogram de mere.',explanation:'La quantité est suivie de de + nom. Le nom reste au pluriel lorsque la quantité est supérieure à un.'},
        {title:'L’article défini attaché au nom',example:'Merele sunt dulci.',explanation:'En roumain, l’article défini se place à la fin du nom : mere (pommes) → merele (les pommes).'},
        {title:'Exprimer une provenance avec dintr-o',example:'Dintr-o livadă.',explanation:'Din signifie de. Dintr-o est la contraction de din + o, devant un nom féminin singulier indéfini.'},
        {title:'Exprimer un ajout avec mai',example:'Mai vreau și o legătură.',explanation:'Mai signifie encore / en plus. Il se place avant le verbe.'},
        {title:'Demander le montant avec cât vă datorez',example:'Cât vă datorez?',explanation:'Datorez signifie je dois. Vă est le pronom de politesse « vous ».'}
      ],
      vocabulary:[
        {term:'piață',latin:'piatsă',meaning:'le marché',kind:'Nom féminin'},
        {term:'vânzător',latin:'vînzător',meaning:'le vendeur',kind:'Nom masculin'},
        {term:'măr / mere',latin:'măr / mere',meaning:'pomme / pommes',kind:'Nom neutre'},
        {term:'cartof',latin:'kartof',meaning:'la pomme de terre',kind:'Nom masculin'},
        {term:'dulce',latin:'doulche',meaning:'sucré',kind:'Adjectif'},
        {term:'livadă',latin:'livadă',meaning:'le verger',kind:'Nom féminin'},
        {term:'apropiere',latin:'apropiere',meaning:'les environs, la proximité',kind:'Nom féminin'},
        {term:'legătură',latin:'legătură',meaning:'la botte, le bouquet',kind:'Nom féminin'},
        {term:'pătrunjel',latin:'pătrounjel',meaning:'le persil',kind:'Nom masculin'},
        {term:'a datora',latin:'a datora',meaning:'devoir (de l’argent)',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Où se place l’article défini en roumain ?',options:['À la fin du nom','Avant le nom','Après l’adjectif uniquement'],accepted:['À la fin du nom'],explanation:'L’article défini roumain est enclitique : mere → merele.'},
        {type:'text',question:'Complète : « le marché »',prompt:'___',accepted:['piață'],solution:'piață',explanation:'Piață signifie marché.'},
        {type:'text',question:'Traduis : « le persil »',prompt:'___',accepted:['pătrunjel'],solution:'pătrunjel',explanation:'Pătrunjel signifie persil.'},
        {type:'choice',question:'Que signifie mai ?',options:['Encore / en plus','Jamais','Déjà'],accepted:['Encore / en plus'],explanation:'Mai peut signifier encore ou en plus.'}
      ]
    },
    5: {
      title:'Cum ajungem la gară?', setting:'Demander son chemin dans la ville',
      dialogue:[
        {speaker:'Turist',original:'Scuzați-mă, cum ajung la gară?',latin:'Skouzats-mă, koum ajoung la gară?',fr:'Excusez-moi, comment puis-je aller à la gare ?'},
        {speaker:'Trecător',original:'Mergeți înainte până la semafor.',latin:'Merjets ynainte pînă la semafor.',fr:'Allez tout droit jusqu’au feu.'},
        {speaker:'Turist',original:'Apoi trebuie să fac la dreapta?',latin:'Apoi treboue să fak la dreapta?',fr:'Ensuite, dois-je tourner à droite ?'},
        {speaker:'Trecător',original:'Nu, faceți la stânga după farmacie.',latin:'Nou, faceți la stînga după farmachie.',fr:'Non, tournez à gauche après la pharmacie.'},
        {speaker:'Turist',original:'Este departe de aici?',latin:'Yeste departe de aitch?',fr:'Est-ce loin d’ici ?'},
        {speaker:'Trecător',original:'Nu, cam zece minute pe jos.',latin:'Nou, kam zeche minute pe josh.',fr:'Non, environ dix minutes à pied.'},
        {speaker:'Turist',original:'Trebuie să traversez strada?',latin:'Treboue să traversez strada?',fr:'Dois-je traverser la rue ?'},
        {speaker:'Trecător',original:'Da, apoi gara este chiar în fața dumneavoastră.',latin:'Da, apoi gara yeste kyar yn fatsă doumneavoastră.',fr:'Oui, ensuite la gare est juste devant vous.'},
        {speaker:'Turist',original:'Vă mulțumesc pentru ajutor!',latin:'Vă moultsoumesk pentru ajoutor!',fr:'Merci pour votre aide !'},
        {speaker:'Trecător',original:'Cu plăcere. Drum bun!',latin:'Kou plăchere. Droum boun!',fr:'Avec plaisir. Bonne route !'}
      ],
      grammar:[
        {title:'Demander un itinéraire avec cum ajung la',example:'Cum ajung la gară?',explanation:'Cum ajung la… signifie « comment aller à… ». Ajung est la première personne du singulier de a ajunge.'},
        {title:'Donner une instruction polie avec mergeți',example:'Mergeți înainte.',explanation:'Mergeți est l’impératif de politesse ou la deuxième personne du pluriel de a merge.'},
        {title:'Exprimer une obligation avec trebuie să',example:'Trebuie să fac la dreapta?',explanation:'Trebuie să + subjonctif signifie « il faut / devoir ». Fac est la forme de subjonctif de a face à la première personne.'},
        {title:'Indiquer une direction avec la dreapta / la stânga',example:'Faceți la stânga.',explanation:'La dreapta signifie à droite et la stânga à gauche.'},
        {title:'Localiser avec în fața',example:'În fața dumneavoastră.',explanation:'În fața signifie devant. Dumneavoastră est le pronom de politesse.'}
      ],
      vocabulary:[
        {term:'gara',latin:'gara',meaning:'la gare',kind:'Nom féminin'},
        {term:'a ajunge',latin:'a ajounge',meaning:'arriver, parvenir',kind:'Verbe'},
        {term:'înainte',latin:'ynainte',meaning:'tout droit, devant',kind:'Adverbe'},
        {term:'semafor',latin:'semafor',meaning:'le feu de circulation',kind:'Nom neutre'},
        {term:'la dreapta',latin:'la dreapta',meaning:'à droite',kind:'Expression'},
        {term:'la stânga',latin:'la stînga',meaning:'à gauche',kind:'Expression'},
        {term:'farmacie',latin:'farmachie',meaning:'la pharmacie',kind:'Nom féminin'},
        {term:'pe jos',latin:'pe josh',meaning:'à pied',kind:'Expression'},
        {term:'a traversa',latin:'a traversa',meaning:'traverser',kind:'Verbe'},
        {term:'ajutor',latin:'ajoutor',meaning:'l’aide',kind:'Nom neutre'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « tout droit » ?',options:['înainte','la stânga','în fața'],accepted:['înainte'],explanation:'Înainte signifie tout droit ou devant.'},
        {type:'text',question:'Complète : « la gare »',prompt:'___',accepted:['gară'],solution:'gară',explanation:'Gară signifie gare.'},
        {type:'text',question:'Traduis : « à pied »',prompt:'___ ___',accepted:['pe jos'],solution:'pe jos',explanation:'Pe jos signifie à pied.'},
        {type:'choice',question:'Quelle structure exprime l’obligation ?',options:['trebuie să','aș dori','de unde'],accepted:['trebuie să'],explanation:'Trebuie să exprime une nécessité ou une obligation.'}
      ]
    }
  }
};
