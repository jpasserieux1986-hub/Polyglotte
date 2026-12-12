export const russianA1Lessons = {
  A1: {
    1: {
      title:'Покупаем билет на поезд', setting:'В кассе на вокзале',
      dialogue:[
        {speaker:'Пассажир',original:'Здравствуйте. Мне нужен билет до Казани.',latin:'Zdravstvuyte. Mne nuzhen bilet do Kazani.',fr:'Bonjour. Il me faut un billet pour Kazan.'},
        {speaker:'Кассир',original:'На сегодня или на завтра?',latin:'Na segodnya ili na zavtra?',fr:'Pour aujourd’hui ou pour demain ?'},
        {speaker:'Пассажир',original:'На завтра утром, пожалуйста.',latin:'Na zavtra utrom, pozhaluysta.',fr:'Pour demain matin, s’il vous plaît.'},
        {speaker:'Кассир',original:'Вам нужен билет в одну сторону или туда и обратно?',latin:'Vam nuzhen bilet v odnu storonu ili tuda i obratno?',fr:'Vous faut-il un aller simple ou un aller-retour ?'},
        {speaker:'Пассажир',original:'В одну сторону. Во сколько отправляется поезд?',latin:'V odnu storonu. Vo skolko otpravlyaetsya poyezd?',fr:'Un aller simple. À quelle heure part le train ?'},
        {speaker:'Кассир',original:'В девять двадцать. Прибытие в Казань в шестнадцать десять.',latin:'V devyat dvadtsat. Pribytiye v Kazan v shestnadtsat desyat.',fr:'À 9 h 20. Arrivée à Kazan à 16 h 10.'},
        {speaker:'Пассажир',original:'Есть свободное место у окна?',latin:'Yest svobodnoye mesto u okna?',fr:'Reste-t-il une place près de la fenêtre ?'},
        {speaker:'Кассир',original:'Да, есть одно место в вагоне номер четыре.',latin:'Da, yest odno mesto v vagone nomer chetyre.',fr:'Oui, il reste une place dans la voiture numéro quatre.'},
        {speaker:'Пассажир',original:'Отлично. Сколько стоит билет?',latin:'Otlichno. Skolko stoit bilet?',fr:'Parfait. Combien coûte le billet ?'},
        {speaker:'Кассир',original:'Две тысячи четыреста рублей. Оплатить можно картой.',latin:'Dve tysyachi chetyresta rubley. Oplatit mozhno kartoy.',fr:'Deux mille quatre cents roubles. Vous pouvez payer par carte.'}
      ],
      grammar:[
        {title:'Exprimer une destination avec до + génitif',example:'Билет до Казани.',explanation:'До signifie « jusqu’à » et commande le génitif : Казань devient Казани.'},
        {title:'Indiquer une date avec на',example:'На завтра утром.',explanation:'На + accusatif est utilisé dans cette réponse pour indiquer le jour prévu : pour demain.'},
        {title:'Opposer deux options avec в одну сторону / туда и обратно',example:'В одну сторону или туда и обратно?',explanation:'В одну сторону signifie aller simple ; туда и обратно signifie aller-retour.'},
        {title:'Demander l’heure avec во сколько',example:'Во сколько отправляется поезд?',explanation:'Во сколько demande à quelle heure précise un événement a lieu.'},
        {title:'Exprimer la possibilité avec можно',example:'Оплатить можно картой.',explanation:'Можно + infinitif exprime une possibilité ou une autorisation : « on peut payer ».'}
      ],
      vocabulary:[
        {term:'билет',latin:'bilet',meaning:'le billet',kind:'Nom masculin'},
        {term:'касса',latin:'kassa',meaning:'le guichet, la caisse',kind:'Nom féminin'},
        {term:'вокзал',latin:'vokzal',meaning:'la gare',kind:'Nom masculin'},
        {term:'завтра утром',latin:'zavtra utrom',meaning:'demain matin',kind:'Expression'},
        {term:'в одну сторону',latin:'v odnu storonu',meaning:'aller simple',kind:'Expression'},
        {term:'туда и обратно',latin:'tuda i obratno',meaning:'aller-retour',kind:'Expression'},
        {term:'отправляться',latin:'otpravlyatsya',meaning:'partir',kind:'Verbe'},
        {term:'прибытие',latin:'pribytiye',meaning:'l’arrivée',kind:'Nom neutre'},
        {term:'свободный',latin:'svobodnyy',meaning:'libre, disponible',kind:'Adjectif'},
        {term:'у окна',latin:'u okna',meaning:'près de la fenêtre',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « aller-retour » ?',options:['туда и обратно','в одну сторону','до завтра'],accepted:['туда и обратно'],explanation:'Туда и обратно signifie aller-retour.'},
        {type:'text',question:'Complétez : « un billet pour Kazan »',prompt:'билет до ___',accepted:['Казани'],solution:'Казани',explanation:'До commande le génitif : Казань devient Казани.'},
        {type:'text',question:'Traduisez : « la gare »',prompt:'___',accepted:['вокзал'],solution:'вокзал',explanation:'Вокзал signifie la gare.'},
        {type:'choice',question:'Quelle question signifie « à quelle heure ? » ?',options:['во сколько','сколько стоит','куда идти'],accepted:['во сколько'],explanation:'Во сколько demande l’heure.'}
      ]
    },
    2: {
      title:'Ищем квартиру', setting:'Visiter un appartement à Saint-Pétersbourg',
      dialogue:[
        {speaker:'Арендатор',original:'Здравствуйте. Я звоню по поводу квартиры, которую вы сдаёте.',latin:'Zdravstvuyte. Ya zvonyu po povodu kvartiry, kotoruyu vy sdayote.',fr:'Bonjour. J’appelle au sujet de l’appartement que vous louez.'},
        {speaker:'Хозяин',original:'Здравствуйте. Да, квартира ещё свободна.',latin:'Zdravstvuyte. Da, kvartira yeshchyo svobodna.',fr:'Bonjour. Oui, l’appartement est encore libre.'},
        {speaker:'Арендатор',original:'Сколько комнат в квартире?',latin:'Skolko komnat v kvartire?',fr:'Combien de pièces y a-t-il dans l’appartement ?'},
        {speaker:'Хозяин',original:'Две комнаты, кухня и ванная.',latin:'Dve komnaty, kukhnya i vannaya.',fr:'Deux pièces, une cuisine et une salle de bains.'},
        {speaker:'Арендатор',original:'Мебель уже есть или нужно покупать?',latin:'Mebel uzhe yest ili nuzhno pokupat?',fr:'Y a-t-il déjà des meubles ou faut-il en acheter ?'},
        {speaker:'Хозяин',original:'Квартира меблирована. Холодильник и стиральная машина тоже есть.',latin:'Kvartira meblirovana. Kholodilnik i stiralnaya mashina tozhe yest.',fr:'L’appartement est meublé. Il y a aussi un réfrigérateur et une machine à laver.'},
        {speaker:'Арендатор',original:'Сколько стоит аренда в месяц?',latin:'Skolko stoit arenda v mesyats?',fr:'Combien coûte la location par mois ?'},
        {speaker:'Хозяин',original:'Пятьдесят тысяч рублей, коммунальные услуги включены.',latin:'Pyatdesyat tysyach rubley, kommunalnyye uslugi vklyucheny.',fr:'Cinquante mille roubles, charges comprises.'},
        {speaker:'Арендатор',original:'Можно посмотреть квартиру завтра вечером?',latin:'Mozhno posmotret kvartiru zavtra vecherom?',fr:'Peut-on visiter l’appartement demain soir ?'},
        {speaker:'Хозяин',original:'Конечно. Приходите в шесть часов, я буду вас ждать.',latin:'Konechno. Prikhodite v shest chasov, ya budu vas zhdat.',fr:'Bien sûr. Venez à six heures, je vous attendrai.'}
      ],
      grammar:[
        {title:'Parler d’un sujet avec по поводу + génitif',example:'По поводу квартиры.',explanation:'По поводу signifie « au sujet de ». Il est suivi du génitif : квартира devient квартиры.'},
        {title:'La relative avec который',example:'Квартира, которую вы сдаёте.',explanation:'Который signifie « lequel / que ». Il s’accorde avec son antécédent et prend ici l’accusatif féminin которую.'},
        {title:'Exprimer la présence avec есть',example:'Мебель уже есть.',explanation:'Есть exprime l’existence ou la disponibilité d’un élément : « il y a ».'},
        {title:'Exprimer une obligation avec нужно',example:'Нужно покупать мебель.',explanation:'Нужно + infinitif signifie « il faut ». Il est impersonnel et ne varie pas.'},
        {title:'Le futur composé avec буду + infinitif',example:'Я буду вас ждать.',explanation:'Le futur imperfectif se forme avec буду, будешь… + infinitif : « je serai en train de / je vais… ».'}
      ],
      vocabulary:[
        {term:'квартира',latin:'kvartira',meaning:'l’appartement',kind:'Nom féminin'},
        {term:'сдавать',latin:'sdavat',meaning:'louer (en tant que propriétaire)',kind:'Verbe imperfectif'},
        {term:'комната',latin:'komnata',meaning:'la pièce, la chambre',kind:'Nom féminin'},
        {term:'кухня',latin:'kukhnya',meaning:'la cuisine',kind:'Nom féminin'},
        {term:'мебель',latin:'mebel',meaning:'les meubles',kind:'Nom féminin collectif'},
        {term:'холодильник',latin:'kholodilnik',meaning:'le réfrigérateur',kind:'Nom masculin'},
        {term:'стиральная машина',latin:'stiralnaya mashina',meaning:'la machine à laver',kind:'Expression'},
        {term:'аренда',latin:'arenda',meaning:'la location, le loyer',kind:'Nom féminin'},
        {term:'коммунальные услуги',latin:'kommunalnyye uslugi',meaning:'les charges',kind:'Expression'},
        {term:'посмотреть',latin:'posmotret',meaning:'visiter, regarder',kind:'Verbe perfectif'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « au sujet de » ?',options:['по поводу','вместе с','рядом с'],accepted:['по поводу'],explanation:'По поводу introduit le sujet d’un appel ou d’une conversation.'},
        {type:'text',question:'Complétez : « la cuisine »',prompt:'___',accepted:['кухня'],solution:'кухня',explanation:'Кухня signifie la cuisine.'},
        {type:'text',question:'Traduisez : « il faut acheter »',prompt:'нужно ___',accepted:['покупать'],solution:'покупать',explanation:'Нужно est suivi de l’infinitif.'},
        {type:'choice',question:'Comment former le futur imperfectif ?',options:['буду + infinitif','есть + passé','быть + participe'],accepted:['буду + infinitif'],explanation:'Le futur imperfectif se forme avec буду + infinitif.'}
      ]
    },
    3: {
      title:'Планы на выходные', setting:'Parler de ses projets pour le week-end',
      dialogue:[
        {speaker:'Ира',original:'Что ты собираешься делать в выходные?',latin:'Chto ty sobirayeshsya delat v vykhodnyye?',fr:'Qu’est-ce que tu comptes faire ce week-end ?'},
        {speaker:'Павел',original:'В субботу я хочу поехать за город.',latin:'V subbotu ya khochu poyekhat za gorod.',fr:'Samedi, je veux aller à la campagne.'},
        {speaker:'Ира',original:'Ты поедешь один или с друзьями?',latin:'Ty poyedesh odin ili s druzyami?',fr:'Tu iras seul ou avec des amis ?'},
        {speaker:'Павел',original:'С двумя друзьями. Мы хотим погулять в лесу.',latin:'S dvumya druzyami. My khotim pogulyat v lesu.',fr:'Avec deux amis. Nous voulons nous promener dans la forêt.'},
        {speaker:'Ира',original:'Звучит здорово! А если будет дождь?',latin:'Zvuchit zdorovo! A yesli budet dozhd?',fr:'Ça a l’air super ! Et s’il pleut ?'},
        {speaker:'Павел',original:'Тогда мы останемся дома и посмотрим фильм.',latin:'Togda my ostanemsya doma i posmotrim film.',fr:'Alors nous resterons à la maison et regarderons un film.'},
        {speaker:'Ира',original:'А в воскресенье ты свободен?',latin:'A v voskresenye ty svoboden?',fr:'Et dimanche, tu es libre ?'},
        {speaker:'Павел',original:'Да, пока ничего не запланировано.',latin:'Da, poka nichego ne zaplanirovano.',fr:'Oui, rien n’est encore prévu.'},
        {speaker:'Ира',original:'Может быть, сходим вместе на выставку?',latin:'Mozhet byt, skhodim vmeste na vystavku?',fr:'Peut-être pourrions-nous aller ensemble à une exposition ?'},
        {speaker:'Павел',original:'С удовольствием. Давай встретимся около двух часов.',latin:'S udovolstviyem. Davay vstretimsya okolo dvukh chasov.',fr:'Avec plaisir. Retrouvons-nous vers deux heures.'}
      ],
      grammar:[
        {title:'Exprimer un projet avec собираться + infinitif',example:'Что ты собираешься делать?',explanation:'Собираться + infinitif signifie « avoir l’intention de / compter faire ».'},
        {title:'Exprimer un souhait avec хотеть',example:'Я хочу поехать за город.',explanation:'Хотеть est suivi de l’infinitif. Il se conjugue : я хочу, ты хочешь, он хочет.'},
        {title:'La condition avec если',example:'Если будет дождь…',explanation:'Если signifie « si ». Dans une condition future, le russe utilise souvent le futur après если.'},
        {title:'Exprimer un état futur avec останемся',example:'Мы останемся дома.',explanation:'Останемся est le futur perfectif de остаться : « nous resterons ».'},
        {title:'Proposer une activité avec может быть',example:'Может быть, сходим на выставку?',explanation:'Может быть signifie « peut-être ». Le futur perfectif à la première personne du pluriel peut servir d’invitation.'}
      ],
      vocabulary:[
        {term:'выходные',latin:'vykhodnyye',meaning:'le week-end, les jours de repos',kind:'Nom pluriel'},
        {term:'собираться',latin:'sobiratsya',meaning:'avoir l’intention de',kind:'Verbe pronominal'},
        {term:'за город',latin:'za gorod',meaning:'à la campagne, hors de la ville',kind:'Expression'},
        {term:'друзья',latin:'druzya',meaning:'les amis',kind:'Nom pluriel'},
        {term:'погулять',latin:'pogulyat',meaning:'faire une promenade',kind:'Verbe perfectif'},
        {term:'лес',latin:'les',meaning:'la forêt',kind:'Nom masculin'},
        {term:'дождь',latin:'dozhd',meaning:'la pluie',kind:'Nom masculin'},
        {term:'остаться',latin:'ostatsya',meaning:'rester',kind:'Verbe perfectif'},
        {term:'выставка',latin:'vystavka',meaning:'l’exposition',kind:'Nom féminin'},
        {term:'с удовольствием',latin:'s udovolstviyem',meaning:'avec plaisir',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle structure signifie « compter faire » ?',options:['собираться + infinitif','хотеть + nom','быть + adjectif'],accepted:['собираться + infinitif'],explanation:'Собираться + infinitif exprime un projet.'},
        {type:'text',question:'Complétez : « s’il pleut »',prompt:'если будет ___',accepted:['дождь'],solution:'дождь',explanation:'Дождь signifie la pluie.'},
        {type:'text',question:'Traduisez : « avec plaisir »',prompt:'___',accepted:['с удовольствием'],solution:'с удовольствием',explanation:'С удовольствием est une formule courante pour accepter une invitation.'},
        {type:'choice',question:'Que signifie выставка ?',options:['Une exposition','Un spectacle','Une gare'],accepted:['Une exposition'],explanation:'Выставка signifie exposition.'}
      ]
    },
    4: {
      title:'В аптеке', setting:'Acheter un produit courant en pharmacie',
      dialogue:[
        {speaker:'Покупатель',original:'Здравствуйте. У вас есть что-нибудь от головной боли?',latin:'Zdravstvuyte. U vas yest chto-nibud ot golovnoy boli?',fr:'Bonjour. Avez-vous quelque chose contre le mal de tête ?'},
        {speaker:'Фармацевт',original:'Да. Боль сильная или не очень?',latin:'Da. Bol silnaya ili ne ochen?',fr:'Oui. La douleur est-elle forte ou pas trop ?'},
        {speaker:'Покупатель',original:'Не очень сильная, но она продолжается со вчерашнего дня.',latin:'Ne ochen silnaya, no ona prodolzhayetsya so vcherashnego dnya.',fr:'Pas très forte, mais elle dure depuis hier.'},
        {speaker:'Фармацевт',original:'Понятно. У вас есть аллергия на какие-нибудь лекарства?',latin:'Ponyatno. U vas yest allergiya na kakiye-nibud lekarstva?',fr:'Je comprends. Avez-vous une allergie à certains médicaments ?'},
        {speaker:'Покупатель',original:'Нет, насколько я знаю, нет.',latin:'Net, naskolko ya znayu, net.',fr:'Non, pas à ma connaissance.'},
        {speaker:'Фармацевт',original:'Вот это средство. Пожалуйста, внимательно прочитайте инструкцию.',latin:'Vot eto sredstvo. Pozhaluysta, vnimatelno prochitayte instruktsiyu.',fr:'Voici ce produit. Veuillez lire attentivement la notice.'},
        {speaker:'Покупатель',original:'Как часто его нужно принимать?',latin:'Kak chasto yego nuzhno prinimat?',fr:'À quelle fréquence faut-il le prendre ?'},
        {speaker:'Фармацевт',original:'Следуйте указаниям в инструкции. Если боль не проходит, обратитесь к врачу.',latin:'Sleduyte ukazaniyam v instruktsii. Yesli bol ne prokhodit, obratites k vrachu.',fr:'Suivez les indications de la notice. Si la douleur ne passe pas, consultez un médecin.'},
        {speaker:'Покупатель',original:'Хорошо, спасибо за объяснение.',latin:'Khorosho, spasibo za obyasneniye.',fr:'Très bien, merci pour l’explication.'},
        {speaker:'Фармацевт',original:'Пожалуйста. Желаю вам скорейшего выздоровления.',latin:'Pozhaluysta. Zhelayu vam skoreyshego vyzdorovleniya.',fr:'Je vous en prie. Je vous souhaite un prompt rétablissement.'}
      ],
      grammar:[
        {title:'Demander un produit avec что-нибудь от',example:'Что-нибудь от головной боли?',explanation:'Что-нибудь signifie « quelque chose ». От + génitif indique ce contre quoi le produit est utilisé.'},
        {title:'Exprimer une durée avec со вчерашнего дня',example:'Со вчерашнего дня.',explanation:'Со… дня signifie « depuis le jour de… ». Вчерашнего est au génitif masculin.'},
        {title:'Parler d’une allergie avec аллергия на',example:'Аллергия на лекарства.',explanation:'Аллергия на + accusatif introduit l’élément auquel on est allergique.'},
        {title:'Donner une consigne polie avec l’impératif',example:'Прочитайте инструкцию.',explanation:'Прочитайте est l’impératif poli perfectif de прочитать : « veuillez lire ».'},
        {title:'Exprimer une condition avec если',example:'Если боль не проходит…',explanation:'Если introduit une condition. Le présent peut décrire une situation qui persiste.'}
      ],
      vocabulary:[
        {term:'аптека',latin:'apteka',meaning:'la pharmacie',kind:'Nom féminin'},
        {term:'головная боль',latin:'golovnaya bol',meaning:'le mal de tête',kind:'Expression'},
        {term:'сильный',latin:'silnyy',meaning:'fort',kind:'Adjectif'},
        {term:'продолжаться',latin:'prodolzhatsya',meaning:'continuer, durer',kind:'Verbe pronominal'},
        {term:'аллергия',latin:'allergiya',meaning:'l’allergie',kind:'Nom féminin'},
        {term:'лекарство',latin:'lekarstvo',meaning:'le médicament',kind:'Nom neutre'},
        {term:'средство',latin:'sredstvo',meaning:'le produit, le remède',kind:'Nom neutre'},
        {term:'инструкция',latin:'instruktsiya',meaning:'la notice, le mode d’emploi',kind:'Nom féminin'},
        {term:'указание',latin:'ukazaniye',meaning:'l’indication, la consigne',kind:'Nom neutre'},
        {term:'выздоровление',latin:'vyzdorovleniye',meaning:'le rétablissement',kind:'Nom neutre'}
      ],
      exercises:[
        {type:'choice',question:'Quelle préposition signifie « contre » dans от головной боли ?',options:['от','для','без'],accepted:['от'],explanation:'От + génitif indique ce contre quoi on prend un produit.'},
        {type:'text',question:'Complétez : « la pharmacie »',prompt:'___',accepted:['аптека'],solution:'аптека',explanation:'Аптека signifie la pharmacie.'},
        {type:'text',question:'Traduisez : « la notice »',prompt:'___',accepted:['инструкция'],solution:'инструкция',explanation:'Инструкция signifie la notice ou le mode d’emploi.'},
        {type:'choice',question:'Que signifie если ?',options:['Si','Parce que','Quand'],accepted:['Si'],explanation:'Если introduit une condition.'}
      ]
    },
    5: {
      title:'В гостях у друзей', setting:'Passer une soirée chez des amis',
      dialogue:[
        {speaker:'Ольга',original:'Проходите, пожалуйста! Мы вас давно ждём.',latin:'Prokhodite, pozhaluysta! My vas davno zhdyom.',fr:'Entrez, je vous en prie ! Nous vous attendons depuis longtemps.'},
        {speaker:'Франсуа',original:'Спасибо за приглашение. Я принёс небольшой подарок.',latin:'Spasibo za priglasheniye. Ya prinyos nebolshoy podarok.',fr:'Merci pour l’invitation. J’ai apporté un petit cadeau.'},
        {speaker:'Ольга',original:'Как мило! Не стоило, но большое спасибо.',latin:'Kak milo! Ne stoyalo, no bolshoye spasibo.',fr:'C’est gentil ! Il ne fallait pas, mais merci beaucoup.'},
        {speaker:'Игорь',original:'Садитесь за стол. Вы хотите чай или кофе?',latin:'Sadites za stol. Vy khotite chay ili kofe?',fr:'Asseyez-vous à table. Voulez-vous du thé ou du café ?'},
        {speaker:'Франсуа',original:'Чай, пожалуйста. А чем вы занимаетесь?',latin:'Chay, pozhaluysta. A chem vy zanimayetes?',fr:'Du thé, s’il vous plaît. Et que faites-vous dans la vie ?'},
        {speaker:'Игорь',original:'Я работаю инженером, а Ольга преподаёт английский.',latin:'Ya rabotayu inzhenerom, a Olga prepodayot angliyskiy.',fr:'Je travaille comme ingénieur et Olga enseigne l’anglais.'},
        {speaker:'Франсуа',original:'Интересно! Я врач, но сейчас учу русский язык.',latin:'Interesno! Ya vrach, no seychas uchu russkiy yazyk.',fr:'Intéressant ! Je suis médecin, mais j’apprends actuellement le russe.'},
        {speaker:'Ольга',original:'Если хотите, мы можем немного поговорить по-русски.',latin:'Yesli khotite, my mozhem nemnogo pogovorit po-russki.',fr:'Si vous voulez, nous pouvons parler un peu russe.'},
        {speaker:'Франсуа',original:'С удовольствием, но говорите, пожалуйста, немного медленнее.',latin:'S udovolstviyem, no govorite, pozhaluysta, nemnogo medlenneye.',fr:'Avec plaisir, mais parlez un peu plus lentement, s’il vous plaît.'},
        {speaker:'Игорь',original:'Конечно! Не стесняйтесь задавать вопросы.',latin:'Konechno! Ne stesnyaytes zadavat voprosy.',fr:'Bien sûr ! N’hésitez pas à poser des questions.'}
      ],
      grammar:[
        {title:'Exprimer un déplacement vers l’intérieur avec проходите',example:'Проходите, пожалуйста.',explanation:'Проходите est l’impératif poli de проходить : « entrez / passez ».'},
        {title:'Parler d’un métier avec instrumental',example:'Я работаю инженером.',explanation:'Après работать, le métier est généralement à l’instrumental : инженер → инженером.'},
        {title:'Opposer deux informations avec а',example:'Я работаю инженером, а Ольга преподаёт…',explanation:'А marque une opposition ou une mise en contraste entre deux informations.'},
        {title:'Exprimer une possibilité avec можем',example:'Мы можем поговорить по-русски.',explanation:'Мочь se conjugue : я могу, ты можешь, мы можем. Il est suivi de l’infinitif.'},
        {title:'Demander une manière avec медленнее',example:'Говорите немного медленнее.',explanation:'Медленнее est le comparatif de медленно : « plus lentement ». Il peut être utilisé dans une consigne polie.'}
      ],
      vocabulary:[
        {term:'в гостях',latin:'v gostyakh',meaning:'en visite chez quelqu’un',kind:'Expression'},
        {term:'приглашение',latin:'priglasheniye',meaning:'l’invitation',kind:'Nom neutre'},
        {term:'принести',latin:'prinesti',meaning:'apporter',kind:'Verbe perfectif'},
        {term:'мило',latin:'milo',meaning:'gentil, charmant',kind:'Adverbe'},
        {term:'стол',latin:'stol',meaning:'la table',kind:'Nom masculin'},
        {term:'заниматься',latin:'zanimatsya',meaning:'s’occuper de, exercer une activité',kind:'Verbe pronominal'},
        {term:'инженер',latin:'inzhener',meaning:'l’ingénieur',kind:'Nom masculin'},
        {term:'преподавать',latin:'prepodavat',meaning:'enseigner',kind:'Verbe imperfectif'},
        {term:'медленнее',latin:'medlenneye',meaning:'plus lentement',kind:'Adverbe comparatif'},
        {term:'задавать вопросы',latin:'zadavat voprosy',meaning:'poser des questions',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel cas est utilisé pour le métier après работать ?',options:['Instrumental','Accusatif','Génitif'],accepted:['Instrumental'],explanation:'Работать est suivi du nom de métier à l’instrumental.'},
        {type:'text',question:'Complétez : « Je travaille comme ingénieur. »',prompt:'Я работаю ___.',accepted:['инженером'],solution:'инженером',explanation:'Инженер devient инженером à l’instrumental.'},
        {type:'text',question:'Traduisez : « poser des questions »',prompt:'___ ___',accepted:['задавать вопросы'],solution:'задавать вопросы',explanation:'Задавать вопросы est l’expression courante pour poser des questions.'},
        {type:'choice',question:'Que signifie медленнее ?',options:['Plus lentement','Plus rapidement','Plus fort'],accepted:['Plus lentement'],explanation:'Медленнее est le comparatif de медленно.'}
      ]
    }
  }
};
