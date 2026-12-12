export const russianLessons = {
  A0: {
    1: {
      title:'Давайте познакомимся', setting:'Première rencontre à Moscou',
      dialogue:[
        {speaker:'Анна',original:'Здравствуйте!',latin:'Zdravstvuyte!',fr:'Bonjour !'},
        {speaker:'Том',original:'Здравствуйте! Меня зовут Том.',latin:'Zdravstvuyte! Menya zovut Tom.',fr:'Bonjour ! Je m’appelle Tom.'},
        {speaker:'Анна',original:'Очень приятно. А вас как зовут?',latin:'Ochen priyatno. A vas kak zovut?',fr:'Enchantée. Et vous, comment vous appelez-vous ?'},
        {speaker:'Том',original:'Меня зовут Том. А вас?',latin:'Menya zovut Tom. A vas?',fr:'Je m’appelle Tom. Et vous ?'},
        {speaker:'Анна',original:'Я Анна. Вы из Франции?',latin:'Ya Anna. Vy iz Frantsii?',fr:'Je suis Anna. Vous êtes de France ?'},
        {speaker:'Том',original:'Да, я из Франции, из Лиона.',latin:'Da, ya iz Frantsii, iz Liona.',fr:'Oui, je viens de France, de Lyon.'},
        {speaker:'Анна',original:'Вы говорите по-русски?',latin:'Vy govorite po-russki?',fr:'Parlez-vous russe ?'},
        {speaker:'Том',original:'Немного. Я только начинаю учить русский язык.',latin:'Nemnogo. Ya tolko nachinayu uchit russkiy yazyk.',fr:'Un peu. Je commence tout juste à apprendre le russe.'},
        {speaker:'Анна',original:'У вас хорошо получается!',latin:'U vas khorosho poluchaetsya!',fr:'Vous vous débrouillez bien !'},
        {speaker:'Том',original:'Спасибо! Очень приятно познакомиться.',latin:'Spasibo! Ochen priyatno poznakomitsya.',fr:'Merci ! Ravi de faire votre connaissance.'}
      ],
      grammar:[
        {title:'Se présenter avec меня зовут',example:'Меня зовут Том.',explanation:'L’expression меня зовут signifie littéralement « on m’appelle ». Le prénom se place après зовут.'},
        {title:'Le pronom я et le verbe быть',example:'Я Анна.',explanation:'Au présent, le verbe « être » est généralement omis dans une phrase nominale : Я Анна = je suis Anna.'},
        {title:'Demander l’origine avec из',example:'Вы из Франции?',explanation:'Из signifie « de / depuis » et est suivi du génitif : из Франции, из Лиона.'},
        {title:'Parler d’une langue avec по-русски',example:'Вы говорите по-русски?',explanation:'По-русски signifie « en russe ». Après говорить, on utilise souvent по- + adverbe de langue.'},
        {title:'Exprimer une petite quantité avec немного',example:'Немного.',explanation:'Немного signifie « un peu ». Il peut être utilisé seul comme réponse ou devant un nom.'}
      ],
      vocabulary:[
        {term:'здравствуйте',latin:'zdravstvuyte',meaning:'bonjour (poli)',kind:'Salutation'},
        {term:'меня зовут',latin:'menya zovut',meaning:'je m’appelle',kind:'Expression'},
        {term:'приятно',latin:'priyatno',meaning:'agréable / enchanté',kind:'Adverbe'},
        {term:'как',latin:'kak',meaning:'comment',kind:'Adverbe interrogatif'},
        {term:'вы',latin:'vy',meaning:'vous (poli ou pluriel)',kind:'Pronom'},
        {term:'из',latin:'iz',meaning:'de, originaire de',kind:'Préposition'},
        {term:'говорить',latin:'govorit',meaning:'parler',kind:'Verbe'},
        {term:'по-русски',latin:'po-russki',meaning:'en russe',kind:'Adverbe'},
        {term:'немного',latin:'nemnogo',meaning:'un peu',kind:'Adverbe'},
        {term:'спасибо',latin:'spasibo',meaning:'merci',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie меня зовут Том ?',options:['Je m’appelle Tom','Je viens de Tom','Je parle russe'],accepted:['Je m’appelle Tom'],explanation:'Меня зовут est l’expression russe pour donner son nom.'},
        {type:'text',question:'Complétez : « Je viens de France. »',prompt:'Я ___ Франции.',accepted:['из'],solution:'из',explanation:'Из indique l’origine et est suivi du génitif.'},
        {type:'text',question:'Traduisez : « merci »',prompt:'___',accepted:['спасибо'],solution:'спасибо',explanation:'Спасибо signifie merci.'},
        {type:'choice',question:'Comment dit-on « en russe » ?',options:['по-русски','из России','немного'],accepted:['по-русски'],explanation:'По-русски signifie en russe.'}
      ]
    },
    2: {
      title:'В кафе', setting:'Commander une boisson dans un café',
      dialogue:[
        {speaker:'Официант',original:'Добрый день! Что будете заказывать?',latin:'Dobryy den! Chto budete zakazyvat?',fr:'Bonjour ! Qu’allez-vous commander ?'},
        {speaker:'Клиент',original:'Здравствуйте. Мне, пожалуйста, чай.',latin:'Zdravstvuyte. Mne, pozhaluysta, chay.',fr:'Bonjour. Un thé, s’il vous plaît.'},
        {speaker:'Официант',original:'Чёрный или зелёный?',latin:'Chyornyy ili zelyonyy?',fr:'Noir ou vert ?'},
        {speaker:'Клиент',original:'Зелёный, пожалуйста.',latin:'Zelyonyy, pozhaluysta.',fr:'Vert, s’il vous plaît.'},
        {speaker:'Официант',original:'С сахаром?',latin:'S sakharom?',fr:'Avec du sucre ?'},
        {speaker:'Клиент',original:'Нет, без сахара. И один круассан.',latin:'Net, bez sakhara. I odin kruassan.',fr:'Non, sans sucre. Et un croissant.'},
        {speaker:'Официант',original:'Конечно. Здесь или с собой?',latin:'Konechno. Zdes ili s soboy?',fr:'Bien sûr. Sur place ou à emporter ?'},
        {speaker:'Клиент',original:'Здесь. Сколько это стоит?',latin:'Zdes. Skolko eto stoit?',fr:'Sur place. Combien cela coûte-t-il ?'},
        {speaker:'Официант',original:'Триста рублей.',latin:'Trista rubley.',fr:'Trois cents roubles.'},
        {speaker:'Клиент',original:'Вот, пожалуйста. Спасибо.',latin:'Vot, pozhaluysta. Spasibo.',fr:'Voilà. Merci.'}
      ],
      grammar:[
        {title:'Commander avec мне + accusatif',example:'Мне, пожалуйста, чай.',explanation:'Мне signifie « à moi / pour moi » au datif. Cette formule elliptique est courante pour commander.'},
        {title:'Proposer un choix avec или',example:'Чёрный или зелёный?',explanation:'Или signifie « ou » et relie deux possibilités.'},
        {title:'Exprimer l’absence avec без + génitif',example:'Без сахара.',explanation:'Без signifie « sans » et commande le génitif : сахар → сахара.'},
        {title:'Compter avec один',example:'Один круассан.',explanation:'Один s’accorde avec un nom masculin. Pour le féminin : одна, pour le neutre : одно.'},
        {title:'Demander le prix avec сколько стоит',example:'Сколько это стоит?',explanation:'Сколько стоит signifie « combien cela coûte ». Стоит est la troisième personne du singulier de стоить.'}
      ],
      vocabulary:[
        {term:'кафе',latin:'kafe',meaning:'le café',kind:'Nom neutre invariable'},
        {term:'заказывать',latin:'zakazyvat',meaning:'commander',kind:'Verbe imperfectif'},
        {term:'чай',latin:'chay',meaning:'le thé',kind:'Nom masculin'},
        {term:'чёрный',latin:'chyornyy',meaning:'noir',kind:'Adjectif'},
        {term:'зелёный',latin:'zelyonyy',meaning:'vert',kind:'Adjectif'},
        {term:'сахар',latin:'sakhar',meaning:'le sucre',kind:'Nom masculin'},
        {term:'без',latin:'bez',meaning:'sans',kind:'Préposition + génitif'},
        {term:'круассан',latin:'kruassan',meaning:'le croissant',kind:'Nom masculin'},
        {term:'с собой',latin:'s soboy',meaning:'à emporter',kind:'Expression'},
        {term:'стоить',latin:'stoit',meaning:'coûter',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « sans sucre » ?',options:['без сахара','с сахаром','зелёный чай'],accepted:['без сахара'],explanation:'Без + génitif signifie sans.'},
        {type:'text',question:'Complétez : « Combien cela coûte ? »',prompt:'Сколько это ___?',accepted:['стоит'],solution:'стоит',explanation:'Стоит est la forme de стоить à la troisième personne.'},
        {type:'text',question:'Traduisez : « le thé »',prompt:'___',accepted:['чай'],solution:'чай',explanation:'Чай signifie le thé.'},
        {type:'choice',question:'Que signifie с собой ?',options:['À emporter','Sur place','Avec du sucre'],accepted:['À emporter'],explanation:'С собой signifie à emporter.'}
      ]
    },
    3: {
      title:'В гостинице', setting:'Arriver dans un hôtel',
      dialogue:[
        {speaker:'Гость',original:'Здравствуйте. У меня есть бронь на одну ночь.',latin:'Zdravstvuyte. U menya est bron na odnu noch.',fr:'Bonjour. J’ai une réservation pour une nuit.'},
        {speaker:'Администратор',original:'Добрый вечер. На какую фамилию?',latin:'Dobryy vecher. Na kakuyu familiyu?',fr:'Bonsoir. À quel nom ?'},
        {speaker:'Гость',original:'На фамилию Мартен.',latin:'Na familiyu Marten.',fr:'Au nom de Martin.'},
        {speaker:'Администратор',original:'Да, я нашёл вашу бронь. Вот ваш ключ.',latin:'Da, ya nashyol vashu bron. Vot vash klyuch.',fr:'Oui, j’ai trouvé votre réservation. Voici votre clé.'},
        {speaker:'Гость',original:'На каком этаже мой номер?',latin:'Na kakom etazhe moy nomer?',fr:'À quel étage se trouve ma chambre ?'},
        {speaker:'Администратор',original:'На третьем этаже, направо от лифта.',latin:'Na tretyem etazhe, napravo ot lifta.',fr:'Au troisième étage, à droite de l’ascenseur.'},
        {speaker:'Гость',original:'Завтрак включён в стоимость?',latin:'Zavtrak vklyuchyon v stoimost?',fr:'Le petit-déjeuner est compris dans le prix ?'},
        {speaker:'Администратор',original:'Да, завтрак с семи до десяти часов.',latin:'Da, zavtrak s semi do desyati chasov.',fr:'Oui, le petit-déjeuner est de sept heures à dix heures.'},
        {speaker:'Гость',original:'Отлично. Где находится ресторан?',latin:'Otlichno. Gde nakhoditsya restoran?',fr:'Parfait. Où se trouve le restaurant ?'},
        {speaker:'Администратор',original:'На первом этаже, рядом с главным входом.',latin:'Na pervom etazhe, ryadom s glavnym vkhodom.',fr:'Au rez-de-chaussée, près de l’entrée principale.'}
      ],
      grammar:[
        {title:'Dire « j’ai » avec у меня есть',example:'У меня есть бронь.',explanation:'У + génitif + есть exprime la possession : littéralement « chez moi il y a ».'},
        {title:'Demander un nom avec на какую фамилию',example:'На какую фамилию?',explanation:'На + accusatif est utilisé dans cette formule pour demander au nom de qui la réservation a été faite.'},
        {title:'Indiquer un étage avec на + prépositionnel',example:'На третьем этаже.',explanation:'На + prépositionnel indique une position : на этаже, au niveau de l’étage.'},
        {title:'Exprimer une période avec с… до…',example:'С семи до десяти часов.',explanation:'С signifie « à partir de » et до « jusqu’à ». Les deux prépositions commandent le génitif.'},
        {title:'Situer un lieu avec находится',example:'Где находится ресторан?',explanation:'Находится signifie « se trouve ». Il sert à demander ou indiquer la localisation.'}
      ],
      vocabulary:[
        {term:'гостиница',latin:'gostinitsa',meaning:'l’hôtel',kind:'Nom féminin'},
        {term:'бронь',latin:'bron',meaning:'la réservation',kind:'Nom féminin'},
        {term:'фамилия',latin:'familiya',meaning:'le nom de famille',kind:'Nom féminin'},
        {term:'ключ',latin:'klyuch',meaning:'la clé',kind:'Nom masculin'},
        {term:'этаж',latin:'etazh',meaning:'l’étage',kind:'Nom masculin'},
        {term:'номер',latin:'nomer',meaning:'la chambre / le numéro',kind:'Nom masculin'},
        {term:'завтрак',latin:'zavtrak',meaning:'le petit-déjeuner',kind:'Nom masculin'},
        {term:'стоимость',latin:'stoimost',meaning:'le prix, le coût',kind:'Nom féminin'},
        {term:'рядом',latin:'ryadom',meaning:'à côté, près',kind:'Adverbe'},
        {term:'вход',latin:'vkhod',meaning:'l’entrée',kind:'Nom masculin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle structure exprime « j’ai » ?',options:['у меня есть','я есть','мне есть'],accepted:['у меня есть'],explanation:'У меня есть exprime la possession.'},
        {type:'text',question:'Complétez : « le petit-déjeuner »',prompt:'___',accepted:['завтрак'],solution:'завтрак',explanation:'Завтрак signifie le petit-déjeuner.'},
        {type:'text',question:'Traduisez : « près de »',prompt:'___',accepted:['рядом'],solution:'рядом',explanation:'Рядом signifie à côté ou près.'},
        {type:'choice',question:'Quelle préposition marque une position sur un étage ?',options:['на','из','без'],accepted:['на'],explanation:'На + prépositionnel indique une position.'}
      ]
    },
    4: {
      title:'Как пройти к музею?', setting:'Demander son chemin dans Saint-Pétersbourg',
      dialogue:[
        {speaker:'Турист',original:'Извините, как пройти к Эрмитажу?',latin:'Izvinite, kak proyti k Ermitazhu?',fr:'Excusez-moi, comment aller à l’Ermitage ?'},
        {speaker:'Прохожий',original:'Идите прямо до площади.',latin:'Idite pryamo do ploshchadi.',fr:'Allez tout droit jusqu’à la place.'},
        {speaker:'Турист',original:'Потом нужно повернуть налево?',latin:'Potom nuzhno povernut nalevo?',fr:'Ensuite, faut-il tourner à gauche ?'},
        {speaker:'Прохожий',original:'Нет, направо, возле большого собора.',latin:'Net, napravo, vozle bolshogo sobora.',fr:'Non, à droite, près de la grande cathédrale.'},
        {speaker:'Турист',original:'Это далеко отсюда?',latin:'Eto daleko otsyuda?',fr:'Est-ce loin d’ici ?'},
        {speaker:'Прохожий',original:'Нет, примерно десять минут пешком.',latin:'Net, primerno desyat minut peshkom.',fr:'Non, environ dix minutes à pied.'},
        {speaker:'Турист',original:'Можно дойти пешком или лучше взять автобус?',latin:'Mozhno doyti peshkom ili luchshe vzyat avtobus?',fr:'Peut-on y aller à pied ou vaut-il mieux prendre le bus ?'},
        {speaker:'Прохожий',original:'Пешком удобнее, погода сегодня хорошая.',latin:'Peshkom udobnee, pogoda segodnya khoroshaya.',fr:'À pied, c’est plus pratique ; il fait beau aujourd’hui.'},
        {speaker:'Турист',original:'Большое спасибо за помощь.',latin:'Bolshoye spasibo za pomoshch.',fr:'Merci beaucoup pour votre aide.'},
        {speaker:'Прохожий',original:'Пожалуйста. Хорошей прогулки!',latin:'Pozhaluysta. Khoroshey progulki!',fr:'Je vous en prie. Bonne promenade !'}
      ],
      grammar:[
        {title:'Demander un itinéraire avec как пройти к',example:'Как пройти к Эрмитажу?',explanation:'Как пройти к… signifie « comment aller à… ». К commande le datif pour indiquer la destination.'},
        {title:'Donner une instruction polie avec l’impératif',example:'Идите прямо.',explanation:'Идите est l’impératif poli pluriel de идти : « allez ».'},
        {title:'Exprimer une nécessité avec нужно',example:'Нужно повернуть налево.',explanation:'Нужно + infinitif signifie « il faut / il est nécessaire de ».'},
        {title:'Indiquer un repère avec возле + génitif',example:'Возле большого собора.',explanation:'Возле signifie « près de » et commande le génitif : собор → собора.'},
        {title:'Comparer avec удобнее',example:'Пешком удобнее.',explanation:'Удобнее est le comparatif de удобный : « plus pratique ».'}
      ],
      vocabulary:[
        {term:'извините',latin:'izvinite',meaning:'excusez-moi',kind:'Expression polie'},
        {term:'пройти',latin:'proyti',meaning:'aller à pied, passer',kind:'Verbe perfectif'},
        {term:'прямо',latin:'pryamo',meaning:'tout droit',kind:'Adverbe'},
        {term:'площадь',latin:'ploshchad',meaning:'la place',kind:'Nom féminin'},
        {term:'налево',latin:'nalevo',meaning:'à gauche',kind:'Adverbe'},
        {term:'направо',latin:'napravo',meaning:'à droite',kind:'Adverbe'},
        {term:'собор',latin:'sobor',meaning:'la cathédrale',kind:'Nom masculin'},
        {term:'пешком',latin:'peshkom',meaning:'à pied',kind:'Adverbe'},
        {term:'удобный',latin:'udobnyy',meaning:'pratique, commode',kind:'Adjectif'},
        {term:'прогулка',latin:'progulka',meaning:'la promenade',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie направо ?',options:['À droite','À gauche','Tout droit'],accepted:['À droite'],explanation:'Направо signifie à droite.'},
        {type:'text',question:'Complétez : « près de la cathédrale »',prompt:'возле большого ___',accepted:['собора'],solution:'собора',explanation:'Возле commande le génitif : собор devient собора.'},
        {type:'text',question:'Traduisez : « à pied »',prompt:'___',accepted:['пешком'],solution:'пешком',explanation:'Пешком signifie à pied.'},
        {type:'choice',question:'Quelle expression signifie « il faut » ?',options:['нужно','пожалуйста','извините'],accepted:['нужно'],explanation:'Нужно + infinitif exprime la nécessité.'}
      ]
    },
    5: {
      title:'В магазине', setting:'Acheter un souvenir',
      dialogue:[
        {speaker:'Покупатель',original:'Здравствуйте. Я ищу небольшой подарок.',latin:'Zdravstvuyte. Ya ishchu nebolshoy podarok.',fr:'Bonjour. Je cherche un petit cadeau.'},
        {speaker:'Продавец',original:'Конечно. Для кого подарок?',latin:'Konechno. Dlya kogo podarok?',fr:'Bien sûr. Pour qui est le cadeau ?'},
        {speaker:'Покупатель',original:'Для моей сестры. Она любит чай.',latin:'Dlya moyey sestry. Ona lyubit chay.',fr:'Pour ma sœur. Elle aime le thé.'},
        {speaker:'Продавец',original:'У нас есть красивые чашки и чайные наборы.',latin:'U nas est krasivyye chashki i chaynyye nabory.',fr:'Nous avons de jolies tasses et des services à thé.'},
        {speaker:'Покупатель',original:'Сколько стоит эта чашка?',latin:'Skolko stoit eta chashka?',fr:'Combien coûte cette tasse ?'},
        {speaker:'Продавец',original:'Пятьсот рублей.',latin:'Pyatsot rubley.',fr:'Cinq cents roubles.'},
        {speaker:'Покупатель',original:'А этот набор дороже?',latin:'A etot nabor dorozhe?',fr:'Et ce service est-il plus cher ?'},
        {speaker:'Продавец',original:'Да, но в нём три чашки и чайник.',latin:'Da, no v nyom tri chashki i chaynik.',fr:'Oui, mais il contient trois tasses et une théière.'},
        {speaker:'Покупатель',original:'Хорошо, я возьму набор. Можно заплатить картой?',latin:'Khorosho, ya vozmu nabor. Mozhno zaplatit kartoy?',fr:'Très bien, je vais prendre le service. Puis-je payer par carte ?'},
        {speaker:'Продавец',original:'Да, конечно. Пакет нужен?',latin:'Da, konechno. Paket nuzhen?',fr:'Oui, bien sûr. Vous faut-il un sac ?'}
      ],
      grammar:[
        {title:'Exprimer la destination avec для + génitif',example:'Для моей сестры.',explanation:'Для signifie « pour » et est suivi du génitif : моя сестра → моей сестры.'},
        {title:'Exprimer la possession avec у нас есть',example:'У нас есть красивые чашки.',explanation:'У нас есть signifie « nous avons ». Le possesseur est au génitif.'},
        {title:'L’adjectif démonstratif этот / эта',example:'Эта чашка · этот набор.',explanation:'Этот s’emploie au masculin, эта au féminin, это au neutre. Ils s’accordent avec le nom.'},
        {title:'Former un comparatif avec дороже',example:'Этот набор дороже.',explanation:'Дороже est le comparatif de дорогой : « plus cher ».'},
        {title:'Exprimer une possibilité avec можно',example:'Можно заплатить картой?',explanation:'Можно + infinitif demande si quelque chose est possible ou autorisé.'}
      ],
      vocabulary:[
        {term:'искать',latin:'iskat',meaning:'chercher',kind:'Verbe imperfectif'},
        {term:'подарок',latin:'podarok',meaning:'le cadeau',kind:'Nom masculin'},
        {term:'сестра',latin:'sestra',meaning:'la sœur',kind:'Nom féminin'},
        {term:'чашка',latin:'chashka',meaning:'la tasse',kind:'Nom féminin'},
        {term:'набор',latin:'nabor',meaning:'le service, l’ensemble',kind:'Nom masculin'},
        {term:'чайник',latin:'chaynik',meaning:'la théière',kind:'Nom masculin'},
        {term:'дорогой',latin:'dorogoy',meaning:'cher',kind:'Adjectif'},
        {term:'взять',latin:'vzyat',meaning:'prendre',kind:'Verbe perfectif'},
        {term:'заплатить',latin:'zaplatit',meaning:'payer',kind:'Verbe perfectif'},
        {term:'пакет',latin:'paket',meaning:'le sac',kind:'Nom masculin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle préposition signifie « pour » ?',options:['для','без','около'],accepted:['для'],explanation:'Для est suivi du génitif et signifie pour.'},
        {type:'text',question:'Complétez : « le cadeau »',prompt:'___',accepted:['подарок'],solution:'подарок',explanation:'Подарок signifie le cadeau.'},
        {type:'text',question:'Traduisez : « plus cher »',prompt:'___',accepted:['дороже'],solution:'дороже',explanation:'Дороже est le comparatif de дорогой.'},
        {type:'choice',question:'Quelle structure demande si une action est possible ?',options:['можно + infinitif','у меня есть','для + génitif'],accepted:['можно + infinitif'],explanation:'Можно + infinitif signifie « peut-on / est-il possible de ».'}
      ]
    }
  }
};
