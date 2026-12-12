export const wolofLessons = {
  A0: {
    1: {
      title:'Nanga def?', setting:'Faire connaissance à Dakar',
      dialogue:[
        {speaker:'Awa',original:'Salaam aleekum.',latin:'Salaam aleekum.',fr:'Bonjour (salutation).'},
        {speaker:'Paul',original:'Maalekum salaam.',latin:'Maalekum salaam.',fr:'Bonjour (réponse à la salutation).'},
        {speaker:'Awa',original:'Nanga def?',latin:'Nanga def?',fr:'Comment vas-tu ?'},
        {speaker:'Paul',original:'Mangi fi rekk, jërëjëf. Yow nag?',latin:'Mangi fi rekk, jërëjëf. Yow nag?',fr:'Je vais bien, merci. Et toi ?'},
        {speaker:'Awa',original:'Mangi fi. Noo tudd?',latin:'Mangi fi. Noo tudd?',fr:'Je vais bien. Comment t’appelles-tu ?'},
        {speaker:'Paul',original:'Maa ngi tudd Paul. Yow?',latin:'Maa ngi tudd Paul. Yow?',fr:'Je m’appelle Paul. Et toi ?'},
        {speaker:'Awa',original:'Maa ngi tudd Awa.',latin:'Maa ngi tudd Awa.',fr:'Je m’appelle Awa.'},
        {speaker:'Paul',original:'Féex na ci sama xol, Awa.',latin:'Féex na ci sama xol, Awa.',fr:'Enchanté de te rencontrer, Awa.'},
        {speaker:'Awa',original:'Man itam, Paul.',latin:'Man itam, Paul.',fr:'Moi aussi, Paul.'},
        {speaker:'Paul',original:'Ba beneen yoon!',latin:'Ba beneen yoon!',fr:'À une prochaine fois !'}
      ],
      grammar:[
        {title:'Saluer avec Salaam aleekum',example:'Salaam aleekum. — Maalekum salaam.',explanation:'Salutation d’origine arabe très répandue au Sénégal. La réponse reprend la formule dans l’ordre inverse.'},
        {title:'Demander comment ça va avec Nanga def ?',example:'Nanga def?',explanation:'Formule courante pour demander « comment vas-tu ? ». La réponse Mangi fi rekk signifie « je vais bien / je suis là, tranquille ».'},
        {title:'Se présenter avec maa ngi tudd',example:'Maa ngi tudd Paul.',explanation:'Maa ngi tudd signifie « je m’appelle ». Le prénom suit directement l’expression.'},
        {title:'Demander le nom avec noo tudd',example:'Noo tudd?',explanation:'Noo tudd est une question directe et courante : « comment t’appelles-tu ? ».'},
        {title:'Exprimer « moi aussi » avec man itam',example:'Man itam.',explanation:'Man signifie « moi » et itam « aussi ». Ensemble, ils forment « moi aussi ».'}
      ],
      vocabulary:[
        {term:'Salaam aleekum',latin:'salaam aleekum',meaning:'bonjour (salutation)',kind:'Expression'},
        {term:'Maalekum salaam',latin:'maalekum salaam',meaning:'bonjour (réponse)',kind:'Expression'},
        {term:'Nanga def?',latin:'nanga def',meaning:'comment vas-tu ?',kind:'Question'},
        {term:'Mangi fi rekk',latin:'mangi fi rekk',meaning:'je vais bien, tout va bien',kind:'Expression'},
        {term:'jërëjëf',latin:'jërëjëf',meaning:'merci',kind:'Expression'},
        {term:'yow',latin:'yow',meaning:'toi',kind:'Pronom'},
        {term:'noo tudd?',latin:'noo tudd',meaning:'comment t’appelles-tu ?',kind:'Question'},
        {term:'maa ngi tudd',latin:'maa ngi tudd',meaning:'je m’appelle',kind:'Expression'},
        {term:'man itam',latin:'man itam',meaning:'moi aussi',kind:'Expression'},
        {term:'ba beneen yoon',latin:'ba beneen yoon',meaning:'à une prochaine fois',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie Nanga def ?',options:['Comment vas-tu ?','Comment t’appelles-tu ?','Où vas-tu ?'],accepted:['Comment vas-tu ?'],explanation:'Nanga def est une salutation qui demande comment va la personne.'},
        {type:'text',question:'Complète : « Je m’appelle Awa. »',prompt:'Maa ngi ___ Awa.',accepted:['tudd'],solution:'tudd',explanation:'Maa ngi tudd signifie je m’appelle.'},
        {type:'text',question:'Traduis : « merci »',prompt:'___',accepted:['jërëjëf'],solution:'jërëjëf',explanation:'Jërëjëf signifie merci.'},
        {type:'choice',question:'Que signifie man itam ?',options:['Moi aussi','À bientôt','Je vais bien'],accepted:['Moi aussi'],explanation:'Man signifie moi et itam aussi.'}
      ]
    },
    2: {
      title:'Ci kër gi', setting:'Parler de sa maison et de son quartier',
      dialogue:[
        {speaker:'Moussa',original:'Fan nga dëkk?',latin:'Fan nga dëkk?',fr:'Où habites-tu ?'},
        {speaker:'Fatou',original:'Dama dëkk ci Dakar.',latin:'Dama dëkk ci Dakar.',fr:'J’habite à Dakar.'},
        {speaker:'Moussa',original:'Ci ban dëkkukaay?',latin:'Ci ban dëkkukaay?',fr:'Dans quel quartier ?'},
        {speaker:'Fatou',original:'Ci Yoff. Yow nag, fan nga dëkk?',latin:'Ci Yoff. Yow nag, fan nga dëkk?',fr:'À Yoff. Et toi, où habites-tu ?'},
        {speaker:'Moussa',original:'Dama dëkk ci Pikine.',latin:'Dama dëkk ci Pikine.',fr:'J’habite à Pikine.'},
        {speaker:'Fatou',original:'Ndax sa kër dafay sore ci biir dëkk bi?',latin:'Ndax sa kër dafay sore ci biir dëkk bi?',fr:'Ta maison est-elle loin du centre-ville ?'},
        {speaker:'Moussa',original:'Déedéet, du sore. Dafa jege marché bi.',latin:'Déedéet, du sore. Dafa jege marché bi.',fr:'Non, ce n’est pas loin. Elle est près du marché.'},
        {speaker:'Fatou',original:'Am na transport bu yomb?',latin:'Am na transport bu yomb?',fr:'Y a-t-il un transport pratique ?'},
        {speaker:'Moussa',original:'Waaw, car ak bus dañuy jaar fii.',latin:'Waaw, car ak bus dañuy jaar fii.',fr:'Oui, les cars et les bus passent ici.'},
        {speaker:'Fatou',original:'Baax na. Maa ngi bëgg dëkk fa benn bés.',latin:'Baax na. Maa ngi bëgg dëkk fa benn bés.',fr:'C’est bien. J’aimerais habiter là-bas un jour.'}
      ],
      grammar:[
        {title:'Demander un lieu avec fan',example:'Fan nga dëkk?',explanation:'Fan signifie « où ». Il se place au début de la question.'},
        {title:'Dire où l’on habite avec dëkk ci',example:'Dama dëkk ci Dakar.',explanation:'Dëkk signifie habiter. Ci introduit le lieu : « à / dans ».'},
        {title:'Parler de proximité avec jege',example:'Dafa jege marché bi.',explanation:'Jege signifie être proche de. Le nom qui suit indique le repère.'},
        {title:'Poser une question oui/non avec ndax',example:'Ndax sa kër dafay sore?',explanation:'Ndax introduit une question fermée, à laquelle on peut répondre waaw (oui) ou déedéet (non).'},
        {title:'Exprimer un souhait avec bëgg',example:'Maa ngi bëgg dëkk fa.',explanation:'Bëgg signifie vouloir ou aimer. Il est suivi directement du verbe à l’infinitif.'}
      ],
      vocabulary:[
        {term:'fan',latin:'fan',meaning:'où',kind:'Adverbe interrogatif'},
        {term:'dëkk',latin:'dëkk',meaning:'habiter / ville',kind:'Verbe / nom'},
        {term:'kër',latin:'kër',meaning:'la maison',kind:'Nom'},
        {term:'dëkkukaay',latin:'dëkkukaay',meaning:'le quartier, le lieu d’habitation',kind:'Nom'},
        {term:'sore',latin:'sore',meaning:'être loin',kind:'Adjectif / verbe'},
        {term:'jege',latin:'jege',meaning:'être proche',kind:'Adjectif / verbe'},
        {term:'marché',latin:'marché',meaning:'le marché',kind:'Nom emprunté'},
        {term:'transport',latin:'transport',meaning:'le transport',kind:'Nom emprunté'},
        {term:'yomb',latin:'yomb',meaning:'facile, pratique',kind:'Adjectif'},
        {term:'benn bés',latin:'benn bés',meaning:'un jour',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « où » ?',options:['fan','yow','bëgg'],accepted:['fan'],explanation:'Fan est le mot interrogatif pour demander un lieu.'},
        {type:'text',question:'Complète : « J’habite à Dakar. »',prompt:'Dama ___ ci Dakar.',accepted:['dëkk'],solution:'dëkk',explanation:'Dëkk signifie habiter.'},
        {type:'text',question:'Traduis : « la maison »',prompt:'___',accepted:['kër'],solution:'kër',explanation:'Kër signifie la maison.'},
        {type:'choice',question:'Que signifie waaw ?',options:['Oui','Non','Merci'],accepted:['Oui'],explanation:'Waaw signifie oui.'}
      ]
    },
    3: {
      title:'Ci restorã bi', setting:'Commander un repas',
      dialogue:[
        {speaker:'Jàmbaar',original:'Salaam aleekum. Ndax am na lekk?',latin:'Salaam aleekum. Ndax am na lekk?',fr:'Bonjour. Y a-t-il à manger ?'},
        {speaker:'Jaaykat',original:'Waaw, am na ceeb ak yàpp.',latin:'Waaw, am na ceeb ak yàpp.',fr:'Oui, il y a du riz au poisson et de la viande.'},
        {speaker:'Jàmbaar',original:'Dama bëgg ceeb.',latin:'Dama bëgg ceeb.',fr:'Je voudrais du riz.'},
        {speaker:'Jaaykat',original:'Ndax bëgg nga ceeb bu neex ak jën?',latin:'Ndax bëgg nga ceeb bu neex ak jën?',fr:'Veux-tu du riz savoureux avec du poisson ?'},
        {speaker:'Jàmbaar',original:'Waaw, jën laa bëgg.',latin:'Waaw, jën laa bëgg.',fr:'Oui, c’est du poisson que je veux.'},
        {speaker:'Jaaykat',original:'Ndax bëgg nga ndox?',latin:'Ndax bëgg nga ndox?',fr:'Veux-tu de l’eau ?'},
        {speaker:'Jàmbaar',original:'Waaw, ndox bu sedd, su la neexee.',latin:'Waaw, ndox bu sedd, su la neexee.',fr:'Oui, de l’eau fraîche, s’il vous plaît.'},
        {speaker:'Jaaykat',original:'Baax na. Lekk bi dina ñëw léegi.',latin:'Baax na. Lekk bi dina ñëw léegi.',fr:'Très bien. Le repas arrive tout de suite.'},
        {speaker:'Jàmbaar',original:'Ñaata la?',latin:'Ñaata la?',fr:'Combien cela coûte-t-il ?'},
        {speaker:'Jaaykat',original:'Juróom-ñett junni frank.',latin:'Juróom-ñett junni frank.',fr:'Trois mille cinq cents francs.'}
      ],
      grammar:[
        {title:'Demander s’il y a quelque chose avec am na',example:'Am na lekk?',explanation:'Am na signifie « il y a / il existe ». Avec ndax, la phrase devient une question.'},
        {title:'Exprimer une envie avec dama bëgg',example:'Dama bëgg ceeb.',explanation:'Dama bëgg signifie « je veux / j’aimerais ». Le nom ou le verbe souhaité suit bëgg.'},
        {title:'Relier deux éléments avec ak',example:'Ceeb ak yàpp.',explanation:'Ak signifie « et / avec ». Il relie deux noms ou indique un accompagnement.'},
        {title:'Demander le prix avec ñaata la',example:'Ñaata la?',explanation:'Ñaata signifie « combien ». Ñaata la est une question courante pour demander un prix.'},
        {title:'Exprimer le futur proche avec dina',example:'Lekk bi dina ñëw léegi.',explanation:'Dina marque le futur à la troisième personne du singulier. Léegi signifie « maintenant / tout de suite ».'}
      ],
      vocabulary:[
        {term:'lekk',latin:'lekk',meaning:'manger / le repas',kind:'Verbe / nom'},
        {term:'ceeb',latin:'ceeb',meaning:'le riz',kind:'Nom'},
        {term:'yàpp',latin:'yàpp',meaning:'la viande',kind:'Nom'},
        {term:'jën',latin:'jën',meaning:'le poisson',kind:'Nom'},
        {term:'ndox',latin:'ndox',meaning:'l’eau',kind:'Nom'},
        {term:'sedd',latin:'sedd',meaning:'frais, froid',kind:'Adjectif'},
        {term:'neex',latin:'neex',meaning:'être bon, agréable',kind:'Adjectif / verbe'},
        {term:'ñëw',latin:'ñëw',meaning:'venir',kind:'Verbe'},
        {term:'léegi',latin:'léegi',meaning:'maintenant, tout de suite',kind:'Adverbe'},
        {term:'ñaata',latin:'ñaata',meaning:'combien',kind:'Interrogatif'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie ndox ?',options:['L’eau','Le riz','Le poisson'],accepted:['L’eau'],explanation:'Ndox signifie l’eau.'},
        {type:'text',question:'Complète : « Je veux du riz. »',prompt:'Dama bëgg ___.',accepted:['ceeb'],solution:'ceeb',explanation:'Ceeb signifie le riz.'},
        {type:'text',question:'Traduis : « combien ? »',prompt:'___',accepted:['ñaata'],solution:'ñaata',explanation:'Ñaata sert à demander une quantité ou un prix.'},
        {type:'choice',question:'Quel mot marque le futur dans dina ñëw ?',options:['dina','ak','am'],accepted:['dina'],explanation:'Dina est une marque du futur.'}
      ]
    },
    4: {
      title:'Jënd ci marse bi', setting:'Acheter des fruits au marché',
      dialogue:[
        {speaker:'Jëndkat',original:'Salaam aleekum. Ñaata la kilo mangó?',latin:'Salaam aleekum. Ñaata la kilo mangó?',fr:'Bonjour. Combien coûte le kilo de mangues ?'},
        {speaker:'Jaaykat',original:'Benn junni ak juróom téeméer.',latin:'Benn junni ak juróom téeméer.',fr:'Mille cinq cents francs.'},
        {speaker:'Jëndkat',original:'Loolu dafa seer torop. Mën nga wàññi tuuti?',latin:'Loolu dafa seer torop. Mën nga wàññi tuuti?',fr:'C’est trop cher. Peux-tu baisser un peu le prix ?'},
        {speaker:'Jaaykat',original:'Mën naa la ko jox ci benn junni.',latin:'Mën naa la ko jox ci benn junni.',fr:'Je peux te le laisser à mille francs.'},
        {speaker:'Jëndkat',original:'Baax na. Jox ma ñaari kilo.',latin:'Baax na. Jox ma ñaari kilo.',fr:'D’accord. Donne-moi deux kilos.'},
        {speaker:'Jaaykat',original:'Ndax bëgg nga pom?',latin:'Ndax bëgg nga pom?',fr:'Veux-tu aussi des pommes ?'},
        {speaker:'Jëndkat',original:'Déedéet, mangó rekk.',latin:'Déedéet, mangó rekk.',fr:'Non, seulement des mangues.'},
        {speaker:'Jaaykat',original:'Lii, ñaari kilo mangó.',latin:'Lii, ñaari kilo mangó.',fr:'Voilà, deux kilos de mangues.'},
        {speaker:'Jëndkat',original:'Jërëjëf. Fan la caisse bi?',latin:'Jërëjëf. Fan la caisse bi?',fr:'Merci. Où est la caisse ?'},
        {speaker:'Jaaykat',original:'Fii la. Fayal fii, baal ma.',latin:'Fii la. Fayal fii, baal ma.',fr:'Elle est ici. Payez ici, s’il vous plaît.'}
      ],
      grammar:[
        {title:'Demander un prix avec ñaata la',example:'Ñaata la kilo mangó?',explanation:'Ñaata la demande le prix ou la quantité. Kilo précise l’unité.'},
        {title:'Exprimer l’excès avec seer torop',example:'Dafa seer torop.',explanation:'Seer signifie être cher ; torop renforce le sens : « trop cher ».'},
        {title:'Demander une réduction avec mën nga',example:'Mën nga wàññi tuuti?',explanation:'Mën nga signifie « peux-tu ». Il introduit une demande de manière directe.'},
        {title:'Compter avec ñaari',example:'Ñaari kilo.',explanation:'Ñaari signifie deux et précède le nom compté.'},
        {title:'Limiter avec rekk',example:'Mangó rekk.',explanation:'Rekk signifie « seulement / juste » et se place après l’élément limité.'}
      ],
      vocabulary:[
        {term:'marse',latin:'marse',meaning:'le marché',kind:'Nom emprunté'},
        {term:'kilo',latin:'kilo',meaning:'le kilogramme',kind:'Nom'},
        {term:'mangó',latin:'mangó',meaning:'la mangue',kind:'Nom'},
        {term:'seer',latin:'seer',meaning:'être cher',kind:'Verbe / adjectif'},
        {term:'torop',latin:'torop',meaning:'trop, beaucoup',kind:'Adverbe'},
        {term:'mën',latin:'mën',meaning:'pouvoir',kind:'Verbe'},
        {term:'wàññi',latin:'wàññi',meaning:'diminuer, baisser',kind:'Verbe'},
        {term:'tuuti',latin:'tuuti',meaning:'un peu',kind:'Adverbe'},
        {term:'ñaar',latin:'ñaar',meaning:'deux',kind:'Nombre'},
        {term:'rekk',latin:'rekk',meaning:'seulement',kind:'Particule'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « seulement » ?',options:['rekk','torop','mën'],accepted:['rekk'],explanation:'Rekk limite le sens à « seulement ».'},
        {type:'text',question:'Complète : « deux kilos »',prompt:'___ kilo',accepted:['ñaari'],solution:'ñaari',explanation:'Ñaari signifie deux devant le nom compté.'},
        {type:'text',question:'Traduis : « un peu »',prompt:'___',accepted:['tuuti'],solution:'tuuti',explanation:'Tuuti signifie un peu.'},
        {type:'choice',question:'Que signifie wàññi ?',options:['Baisser, diminuer','Acheter','Manger'],accepted:['Baisser, diminuer'],explanation:'Wàññi signifie diminuer ou baisser.'}
      ]
    },
    5: {
      title:'Jàppale ma, su la neexee', setting:'Demander de l’aide dans la rue',
      dialogue:[
        {speaker:'Turist',original:'Salaam aleekum. Mën nga ma jàppale?',latin:'Salaam aleekum. Mën nga ma jàppale?',fr:'Bonjour. Peux-tu m’aider ?'},
        {speaker:'Nit ki',original:'Waaw, lu tax?',latin:'Waaw, lu tax?',fr:'Oui, qu’y a-t-il ?'},
        {speaker:'Turist',original:'Dama bëgg dem ci musée bi.',latin:'Dama bëgg dem ci musée bi.',fr:'Je voudrais aller au musée.'},
        {speaker:'Nit ki',original:'Musée bi dafay nekk ci kanam marché bi.',latin:'Musée bi dafay nekk ci kanam marché bi.',fr:'Le musée se trouve devant le marché.'},
        {speaker:'Turist',original:'Ndax man naa dem foofu ci kow sama tànk?',latin:'Ndax man naa dem foofu ci kow sama tànk?',fr:'Puis-je y aller à pied ?'},
        {speaker:'Nit ki',original:'Waaw, yomb na. Dañuy dem ci kaw yoon wi.',latin:'Waaw, yomb na. Dañuy dem ci kaw yoon wi.',fr:'Oui, c’est facile. Il faut suivre la route.'},
        {speaker:'Turist',original:'Ñaata minit la?',latin:'Ñaata minit la?',fr:'Combien de minutes ?'},
        {speaker:'Nit ki',original:'Fukki minit rekk.',latin:'Fukki minit rekk.',fr:'Dix minutes seulement.'},
        {speaker:'Turist',original:'Jërëjëf ci sa ndimbal.',latin:'Jërëjëf ci sa ndimbal.',fr:'Merci pour ton aide.'},
        {speaker:'Nit ki',original:'Amul solo. Yendu ak jàmm!',latin:'Amul solo. Yendu ak jàmm!',fr:'Ce n’est rien. Bonne journée !'}
      ],
      grammar:[
        {title:'Demander de l’aide avec mën nga ma jàppale',example:'Mën nga ma jàppale?',explanation:'Mën nga signifie « peux-tu » ; ma signifie « me ». Jàppale signifie aider.'},
        {title:'Demander la raison avec lu tax',example:'Lu tax?',explanation:'Lu tax signifie « pourquoi / qu’est-ce qui se passe ? ».'},
        {title:'Indiquer une localisation avec ci kanam',example:'Ci kanam marché bi.',explanation:'Ci kanam signifie « devant ». Ci introduit ici le repère spatial.'},
        {title:'Parler d’une capacité avec man naa',example:'Man naa dem foofu.',explanation:'Man naa signifie « je peux ». Le verbe suit directement.'},
        {title:'Exprimer la durée avec minit',example:'Fukki minit rekk.',explanation:'Fukki signifie dix. La quantité est suivie de l’unité de temps.'}
      ],
      vocabulary:[
        {term:'jàppale',latin:'jàppale',meaning:'aider',kind:'Verbe'},
        {term:'lu tax',latin:'lu tax',meaning:'pourquoi, qu’y a-t-il',kind:'Question'},
        {term:'kanam',latin:'kanam',meaning:'devant',kind:'Nom / position'},
        {term:'foofu',latin:'foofu',meaning:'là-bas',kind:'Adverbe'},
        {term:'tànk',latin:'tànk',meaning:'le pied',kind:'Nom'},
        {term:'yomb',latin:'yomb',meaning:'facile',kind:'Adjectif'},
        {term:'yoon',latin:'yoon',meaning:'la route, le chemin',kind:'Nom'},
        {term:'fukki',latin:'fukki',meaning:'dix',kind:'Nombre'},
        {term:'ndimbal',latin:'ndimbal',meaning:'l’aide',kind:'Nom'},
        {term:'amul solo',latin:'amul solo',meaning:'ce n’est rien',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie jàppale ?',options:['Aider','Manger','Marcher'],accepted:['Aider'],explanation:'Jàppale signifie aider.'},
        {type:'text',question:'Complète : « dix minutes »',prompt:'___ minit',accepted:['fukki'],solution:'fukki',explanation:'Fukki signifie dix.'},
        {type:'text',question:'Traduis : « devant »',prompt:'ci ___',accepted:['kanam'],solution:'kanam',explanation:'Ci kanam signifie devant.'},
        {type:'choice',question:'Que signifie amul solo ?',options:['Ce n’est rien','Merci beaucoup','À bientôt'],accepted:['Ce n’est rien'],explanation:'Amul solo est une réponse pour minimiser une gêne ou un remerciement.'}
      ]
    }
  }
};
