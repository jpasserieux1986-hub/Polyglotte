export const sudaneseLessons = {
  A0: {
    1: {
      title:'نتعارف', setting:'Faire connaissance à Khartoum',
      dialogue:[
        {speaker:'مريم',original:'السَّلام عَلَيْكُم.',latin:'as-salām ʿalaykum.',fr:'Bonjour.'},
        {speaker:'بول',original:'وَعَلَيْكُم السَّلام. كَيْفَك؟',latin:'wa-ʿalaykum as-salām. kēfak?',fr:'Bonjour. Comment vas-tu ?'},
        {speaker:'مريم',original:'كُوَيِّسَة، الحَمْدُ لِلّٰهِ. إِنْتَ كَيْف؟',latin:'kuwayyisa, al-ḥamdu lillāh. inta kēf?',fr:'Je vais bien, Dieu merci. Et toi ?'},
        {speaker:'بول',original:'أَنا كُوَيِّس، شُكْراً.',latin:'ana kuwayyis, shukran.',fr:'Je vais bien, merci.'},
        {speaker:'مريم',original:'اِسْمَك مَنُو؟',latin:'ismak manū?',fr:'Comment t’appelles-tu ?'},
        {speaker:'بول',original:'اِسْمِي بُول. وَإِنْتِ؟',latin:'ismī Būl. wa-inti?',fr:'Je m’appelle Paul. Et toi ?'},
        {speaker:'مريم',original:'اِسْمِي مَرْيَم.',latin:'ismī Maryam.',fr:'Je m’appelle Mariam.'},
        {speaker:'بول',original:'إِنْتِ مِنْ وَيْن؟',latin:'inti min wēn?',fr:'D’où viens-tu ?'},
        {speaker:'مريم',original:'أَنا مِنَ السُّودان، مِنْ أُمْدُرْمان.',latin:'ana min as-Sūdān, min Umm Durmān.',fr:'Je viens du Soudan, d’Omdourman.'},
        {speaker:'بول',original:'تَشَرَّفْنا. أَنا مِنْ فَرَنْسا.',latin:'tasharrafna. ana min Faransā.',fr:'Enchanté. Je viens de France.'}
      ],
      grammar:[
        {title:'Saluer avec السلام عليكم',example:'السَّلام عَلَيْكُم.',explanation:'La formule de salutation courante est السلام عليكم. La réponse est وعليكم السلام.'},
        {title:'Demander comment ça va avec كيفك',example:'كَيْفَك؟',explanation:'كَيْفَك؟ signifie comment vas-tu ? au masculin. Au féminin, on dit كَيْفِك؟'},
        {title:'Demander le prénom avec اسمك منو',example:'اِسْمَك مَنُو؟',explanation:'مَنُو signifie qui en soudanais. La formule signifie littéralement « ton nom, c’est qui ? ».'},
        {title:'Demander l’origine avec من وين',example:'إِنْتَ مِنْ وَيْن؟',explanation:'من وين signifie d’où. إنتَ s’adresse à un homme ; إنتِ à une femme.'},
        {title:'Exprimer l’origine avec من',example:'أَنا مِنَ السُّودان.',explanation:'من signifie de / depuis et introduit l’origine.'}
      ],
      vocabulary:[
        {term:'السَّلام عَلَيْكُم',latin:'as-salām ʿalaykum',meaning:'bonjour, paix sur vous',kind:'Salutation'},
        {term:'كَيْفَك',latin:'kēfak',meaning:'comment vas-tu ? (masculin)',kind:'Expression'},
        {term:'كُوَيِّس',latin:'kuwayyis',meaning:'bien, bon (masculin)',kind:'Adjectif'},
        {term:'الحَمْدُ لِلّٰهِ',latin:'al-ḥamdu lillāh',meaning:'Dieu merci',kind:'Expression'},
        {term:'شُكْراً',latin:'shukran',meaning:'merci',kind:'Expression'},
        {term:'اِسْم',latin:'ism',meaning:'le nom',kind:'Nom'},
        {term:'مَنُو',latin:'manū',meaning:'qui',kind:'Pronom interrogatif'},
        {term:'وَيْن',latin:'wēn',meaning:'où',kind:'Adverbe interrogatif'},
        {term:'مِن',latin:'min',meaning:'de, depuis',kind:'Préposition'},
        {term:'تَشَرَّفْنا',latin:'tasharrafna',meaning:'enchanté de faire connaissance',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie كَيْفَك؟ ?',options:['Comment vas-tu ?','Comment t’appelles-tu ?','D’où viens-tu ?'],accepted:['Comment vas-tu ?'],explanation:'كَيْفَك؟ demande comment va une personne.'},
        {type:'text',question:'Complète : « Mon nom »',prompt:'اِسْمِي',accepted:['اِسْمِي'],solution:'اِسْمِي',explanation:'اِسْمِي signifie mon nom / je m’appelle.'},
        {type:'text',question:'Traduis : « où »',prompt:'___',accepted:['وَيْن'],solution:'وَيْن',explanation:'وَيْن signifie où.'},
        {type:'choice',question:'Quel mot signifie « qui » en soudanais ?',options:['مَنُو','وَيْن','مِن'],accepted:['مَنُو'],explanation:'مَنُو signifie qui.'}
      ]
    },
    2: {
      title:'في القهوة', setting:'Commander un thé dans un café soudanais',
      dialogue:[
        {speaker:'الجرسون',original:'السَّلام عَلَيْكُم. تَشْرَب شَنُو؟',latin:'as-salām ʿalaykum. tashrab shanū?',fr:'Bonjour. Qu’est-ce que tu bois ?'},
        {speaker:'الزَّبُون',original:'عايِز شاي بِاللَّبَن، لَو سَمَحْت.',latin:'ʿāyiz shāy bil-laban, law samaḥt.',fr:'Je voudrais un thé au lait, s’il te plaît.'},
        {speaker:'الجرسون',original:'بِسُكَّر وَلّا مِنْ غَيْر سُكَّر؟',latin:'bisukkar walla min ghēr sukkar?',fr:'Avec du sucre ou sans sucre ?'},
        {speaker:'الزَّبُون',original:'بِسُكَّر قَلِيل.',latin:'bisukkar qalīl.',fr:'Avec un peu de sucre.'},
        {speaker:'الجرسون',original:'تَحْتاج مَيّ كَمان؟',latin:'taḥtāj mayy kamān?',fr:'Tu veux aussi de l’eau ?'},
        {speaker:'الزَّبُون',original:'أَيُوَة، كُوب مَيّ.',latin:'aywa, kūb mayy.',fr:'Oui, un verre d’eau.'},
        {speaker:'الجرسون',original:'عايِز حَاجَة تَانِي؟',latin:'ʿāyiz ḥāja tānī?',fr:'Tu veux autre chose ?'},
        {speaker:'الزَّبُون',original:'لَا، كِدَه كِفَايَة.',latin:'lā, kida kifāya.',fr:'Non, c’est tout.'},
        {speaker:'الجرسون',original:'الحِسَاب خَمْسِين جُنَيْه.',latin:'al-ḥisāb khamsīn gunēh.',fr:'L’addition est de cinquante livres.'},
        {speaker:'الزَّبُون',original:'اِتْفَضَّل. مَشْكُور.',latin:'itfaḍḍal. mashkūr.',fr:'Tenez. Merci.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec عايز',example:'عايِز شاي.',explanation:'عايز signifie vouloir au masculin. Au féminin, on dit عايزة.'},
        {title:'Exprimer une alternative avec ولّا',example:'بِسُكَّر وَلّا مِنْ غَيْر سُكَّر؟',explanation:'ولّا signifie ou dans une question proposant un choix.'},
        {title:'Exprimer une quantité avec قليل',example:'سُكَّر قَلِيل.',explanation:'قليل signifie peu. Il suit le nom qu’il précise.'},
        {title:'Ajouter avec كمان',example:'مَيّ كَمان؟',explanation:'كمان signifie aussi / en plus et se place généralement après l’élément ajouté.'},
        {title:'Limiter avec كِدَه كِفَايَة',example:'كِدَه كِفَايَة.',explanation:'Cette expression signifie « comme ça, c’est suffisant / c’est tout ».'}
      ],
      vocabulary:[
        {term:'القَهْوَة',latin:'al-qahwa',meaning:'le café (lieu)',kind:'Nom'},
        {term:'شاي',latin:'shāy',meaning:'le thé',kind:'Nom'},
        {term:'اللَّبَن',latin:'al-laban',meaning:'le lait',kind:'Nom'},
        {term:'سُكَّر',latin:'sukkar',meaning:'le sucre',kind:'Nom'},
        {term:'مَيّ',latin:'mayy',meaning:'l’eau',kind:'Nom'},
        {term:'كُوب',latin:'kūb',meaning:'le verre',kind:'Nom'},
        {term:'عايِز',latin:'ʿāyiz',meaning:'je veux (masculin)',kind:'Expression'},
        {term:'قَلِيل',latin:'qalīl',meaning:'peu',kind:'Adjectif'},
        {term:'كِفَايَة',latin:'kifāya',meaning:'assez, suffisant',kind:'Nom'},
        {term:'الحِسَاب',latin:'al-ḥisāb',meaning:'l’addition',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « je veux » au masculin ?',options:['عايِز','كِفَايَة','كَمَان'],accepted:['عايِز'],explanation:'عايِز signifie je veux au masculin.'},
        {type:'text',question:'Complète : « l’eau »',prompt:'___',accepted:['مَيّ'],solution:'مَيّ',explanation:'مَيّ signifie eau.'},
        {type:'text',question:'Traduis : « aussi »',prompt:'___',accepted:['كَمَان'],solution:'كَمَان',explanation:'كَمَان signifie aussi.'},
        {type:'choice',question:'Que signifie كِدَه كِفَايَة ?',options:['C’est tout','Encore un peu','Sans sucre'],accepted:['C’est tout'],explanation:'L’expression signifie que cela suffit.'}
      ]
    },
    3: {
      title:'أُسْرَتِي', setting:'Présenter sa famille',
      dialogue:[
        {speaker:'سَمِيرَة',original:'أُسْرَتَك كَبِيرَة؟',latin:'usratak kabīra?',fr:'Ta famille est-elle grande ?'},
        {speaker:'مُحَمَّد',original:'لَا، نَحْن خَمْسَة أَفْرَاد.',latin:'lā, naḥna khamsa afrād.',fr:'Non, nous sommes cinq.'},
        {speaker:'سَمِيرَة',original:'عِنْدَك إِخْوَة؟',latin:'ʿindak ikhwā?',fr:'As-tu des frères et sœurs ?'},
        {speaker:'مُحَمَّد',original:'أَيُوَة، عِنْدِي أَخْت وَأَخَوَيْن.',latin:'aywa, ʿindī ukht wa-akhawēn.',fr:'Oui, j’ai une sœur et deux frères.'},
        {speaker:'سَمِيرَة',original:'أَهْلَك سَاكِنِين وَيْن؟',latin:'ahlak sākīnīn wēn?',fr:'Où habitent tes parents ?'},
        {speaker:'مُحَمَّد',original:'سَاكِنِين في أُم دُرْمَان.',latin:'sākīnīn fī Umm Durmān.',fr:'Ils habitent à Omdourman.'},
        {speaker:'سَمِيرَة',original:'بِتْزُورْهُم كَتِير؟',latin:'bitzūruhum katīr?',fr:'Leur rends-tu souvent visite ?'},
        {speaker:'مُحَمَّد',original:'أَيُوَة، كُلّ أُسْبُوع بَمْشِي لِيهُم.',latin:'aywa, kull usbūʿ bamshī līhum.',fr:'Oui, j’y vais toutes les semaines.'},
        {speaker:'سَمِيرَة',original:'حِلْو. الأُسْرَة مُهِمَّة.',latin:'ḥilw. al-usra muhimmā.',fr:'C’est bien. La famille est importante.'},
        {speaker:'مُحَمَّد',original:'صَحّ، أَنا بَحِبّ أَهْلِي كَتِير.',latin:'ṣaḥḥ, ana baḥibb ahlī katīr.',fr:'C’est vrai, j’aime beaucoup ma famille.'}
      ],
      grammar:[
        {title:'Exprimer la possession avec عندي',example:'عِنْدِي أَخْت.',explanation:'عندي signifie j’ai. Le nom suit directement.'},
        {title:'Demander une possession avec عندك',example:'عِنْدَك إِخْوَة؟',explanation:'عندك signifie as-tu ? au masculin. Au féminin, on dit عندِك.'},
        {title:'Exprimer le lieu avec ساكنين في',example:'سَاكِنِين في أُم دُرْمَان.',explanation:'ساكنين signifie habitant (pluriel masculin) et في introduit le lieu.'},
        {title:'Exprimer une fréquence avec كل أسبوع',example:'كُلّ أُسْبُوع.',explanation:'كل signifie chaque et précède le nom de la période.'},
        {title:'Exprimer un goût avec بحبّ',example:'أَنا بَحِبّ أَهْلِي.',explanation:'بحبّ signifie j’aime au masculin. Au féminin, on dit بحبّ également à l’oral soudanais.'}
      ],
      vocabulary:[
        {term:'أُسْرَة',latin:'usra',meaning:'la famille',kind:'Nom'},
        {term:'أَفْرَاد',latin:'afrād',meaning:'les personnes, les membres',kind:'Nom pluriel'},
        {term:'إِخْوَة',latin:'ikhwā',meaning:'les frères et sœurs',kind:'Nom pluriel'},
        {term:'أَخْت',latin:'ukht',meaning:'la sœur',kind:'Nom féminin'},
        {term:'أَخ',latin:'akh',meaning:'le frère',kind:'Nom masculin'},
        {term:'أَهْل',latin:'ahl',meaning:'la famille, les proches',kind:'Nom collectif'},
        {term:'سَاكِن',latin:'sākin',meaning:'habitant',kind:'Participe'},
        {term:'زَار',latin:'zār',meaning:'rendre visite',kind:'Verbe'},
        {term:'أُسْبُوع',latin:'usbūʿ',meaning:'la semaine',kind:'Nom'},
        {term:'مُهِمّ',latin:'muhimm',meaning:'important',kind:'Adjectif'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « j’ai » ?',options:['عِنْدِي','بَحِبّ','وَيْن'],accepted:['عِنْدِي'],explanation:'عِنْدِي exprime la possession.'},
        {type:'text',question:'Complète : « la sœur »',prompt:'___',accepted:['أَخْت'],solution:'أَخْت',explanation:'أَخْت signifie sœur.'},
        {type:'text',question:'Traduis : « la semaine »',prompt:'___',accepted:['أُسْبُوع'],solution:'أُسْبُوع',explanation:'أُسْبُوع signifie semaine.'},
        {type:'choice',question:'Quel mot signifie « important » ?',options:['مُهِمّ','كَتِير','حِلْو'],accepted:['مُهِمّ'],explanation:'مُهِمّ signifie important.'}
      ]
    },
    4: {
      title:'في الفُنْدُق', setting:'Demander une chambre à la réception',
      dialogue:[
        {speaker:'الضَّيْف',original:'السَّلام عَلَيْكُم. عِنْدَكُم غُرْفَة فَاضِيَة؟',latin:'as-salām ʿalaykum. ʿindakum ghurfa fāḍya?',fr:'Bonjour. Avez-vous une chambre disponible ?'},
        {speaker:'المُوَظَّف',original:'أَيُوَة، عِنْدَنا غُرْفَة لِشَخْصَيْن.',latin:'aywa, ʿindana ghurfa lishakhṣēn.',fr:'Oui, nous avons une chambre pour deux personnes.'},
        {speaker:'الضَّيْف',original:'اللَّيْلَة بِكَم؟',latin:'al-lēla bikam?',fr:'Combien coûte la nuit ?'},
        {speaker:'المُوَظَّف',original:'مِئَة جُنَيْه، مَعَ الفُطُور.',latin:'miʾa gunēh, maʿa al-fuṭūr.',fr:'Cent livres, petit-déjeuner compris.'},
        {speaker:'الضَّيْف',original:'الغُرْفَة فِيهَا حَمَّام؟',latin:'al-ghurfa fīha ḥammām?',fr:'La chambre a-t-elle une salle de bains ?'},
        {speaker:'المُوَظَّف',original:'أَيُوَة، وَفِيهَا بَلْكُون كَمَان.',latin:'aywa, wa-fīha balkon kamān.',fr:'Oui, et elle a aussi un balcon.'},
        {speaker:'الضَّيْف',original:'مُمْكِن أَدْفَع بِالكَارْت؟',latin:'mumkin adfaʿ bil-kārt?',fr:'Puis-je payer par carte ?'},
        {speaker:'المُوَظَّف',original:'طَبْعاً. وَرِّينِي جَوَازَك لَو سَمَحْت.',latin:'ṭabʿan. warrīnī jawāzak law samaḥt.',fr:'Bien sûr. Montrez-moi votre passeport, s’il vous plaît.'},
        {speaker:'الضَّيْف',original:'اِتْفَضَّل. شُكْراً.',latin:'itfaḍḍal. shukran.',fr:'Le voici. Merci.'},
        {speaker:'المُوَظَّف',original:'أَهْلاً وَسَهْلاً. إِقَامَة سَعِيدَة.',latin:'ahlan wa-sahlan. iqāma saʿīda.',fr:'Bienvenue. Bon séjour.'}
      ],
      grammar:[
        {title:'Exprimer une disponibilité avec عندكم',example:'عِنْدَكُم غُرْفَة فَاضِيَة؟',explanation:'عندكم signifie avez-vous ? au pluriel ou à la forme polie.'},
        {title:'Demander un prix avec بكَم',example:'اللَّيْلَة بِكَم؟',explanation:'بكم signifie combien coûte ? et se place avant le prix.'},
        {title:'Exprimer une caractéristique avec فيها',example:'الغُرْفَة فِيهَا حَمَّام؟',explanation:'فيها signifie « elle contient / elle a » au féminin.'},
        {title:'Demander une permission avec ممكن',example:'مُمْكِن أَدْفَع بِالكَارْت؟',explanation:'ممكن signifie est-ce possible / puis-je, suivi du verbe.'},
        {title:'Demander poliment avec ورّيني',example:'وَرِّينِي جَوَازَك.',explanation:'ورّيني signifie montre-moi. Le suffixe -ني indique le destinataire.'}
      ],
      vocabulary:[
        {term:'فُنْدُق',latin:'funduq',meaning:'l’hôtel',kind:'Nom'},
        {term:'ضَيْف',latin:'ḍayf',meaning:'le client, l’invité',kind:'Nom'},
        {term:'غُرْفَة',latin:'ghurfa',meaning:'la chambre',kind:'Nom féminin'},
        {term:'فَاضِيَة',latin:'fāḍya',meaning:'libre, disponible',kind:'Adjectif'},
        {term:'اللَّيْلَة',latin:'al-lēla',meaning:'la nuit',kind:'Nom'},
        {term:'الفُطُور',latin:'al-fuṭūr',meaning:'le petit-déjeuner',kind:'Nom'},
        {term:'حَمَّام',latin:'ḥammām',meaning:'la salle de bains',kind:'Nom'},
        {term:'بَلْكُون',latin:'balkon',meaning:'le balcon',kind:'Nom'},
        {term:'كَارْت',latin:'kārt',meaning:'la carte bancaire',kind:'Nom'},
        {term:'جَوَاز',latin:'jawāz',meaning:'le passeport',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « combien coûte ? » ?',options:['بِكَم','مُمْكِن','فِيهَا'],accepted:['بِكَم'],explanation:'بكم demande le prix.'},
        {type:'text',question:'Complète : « la chambre »',prompt:'___',accepted:['غُرْفَة'],solution:'غُرْفَة',explanation:'غُرْفَة signifie chambre.'},
        {type:'text',question:'Traduis : « le passeport »',prompt:'___',accepted:['جَوَاز'],solution:'جَوَاز',explanation:'جَوَاز signifie passeport.'},
        {type:'choice',question:'Quel mot signifie « puis-je / est-ce possible » ?',options:['مُمْكِن','عِنْدَكُم','فَاضِيَة'],accepted:['مُمْكِن'],explanation:'مُمْكِن introduit une demande de permission.'}
      ]
    },
    5: {
      title:'خُطَّة الوِيك إِنْد', setting:'Organiser une sortie le week-end',
      dialogue:[
        {speaker:'هُدَى',original:'عَايِز تَعْمَل شَنُو في الوِيك إِنْد؟',latin:'ʿāyiz taʿmal shanū fil-wīk end?',fr:'Que veux-tu faire ce week-end ?'},
        {speaker:'مُصْطَفَى',original:'عَايِز أَمْشِي مَع أَصْحَابِي البَحْر.',latin:'ʿāyiz amshī maʿ aṣḥābī al-baḥr.',fr:'Je veux aller à la mer avec mes amis.'},
        {speaker:'هُدَى',original:'حَتْمْشُوا مَتِين؟',latin:'ḥatimshū matēn?',fr:'Quand allez-vous partir ?'},
        {speaker:'مُصْطَفَى',original:'يَوْم السَّبْت الصُّبْح.',latin:'yōm as-sabt aṣ-ṣubḥ.',fr:'Samedi matin.'},
        {speaker:'هُدَى',original:'حَتَقْعُدُوا كَم يَوْم؟',latin:'ḥatiqʿudū kam yōm?',fr:'Combien de jours allez-vous rester ?'},
        {speaker:'مُصْطَفَى',original:'يَوْمَيْن. حَنَرْجِع الأَحَد.',latin:'yōmēn. ḥanirjiʿ al-aḥad.',fr:'Deux jours. Nous rentrerons dimanche.'},
        {speaker:'هُدَى',original:'الجَوّ هُنَاك كَيْف؟',latin:'al-jaww hunāk kēf?',fr:'Quel temps fait-il là-bas ?'},
        {speaker:'مُصْطَفَى',original:'حِلْو، لَكِنّ اللَّيْل بَارِد شَوَيَّة.',latin:'ḥilw, lākin al-lēl bārid shwayya.',fr:'Il fait beau, mais la nuit est un peu fraîche.'},
        {speaker:'هُدَى',original:'خُد مَعَاك جَاكِت.',latin:'khud maʿāk jākēt.',fr:'Prends une veste avec toi.'},
        {speaker:'مُصْطَفَى',original:'حَاضِر. حَنِتْصَوَّر كَتِير وَنِبْعَت لِيك الصُّوَر.',latin:'ḥāḍir. ḥanitsaṣawwar katīr wa-nibʿat līk aṣ-ṣuwar.',fr:'D’accord. Nous prendrons beaucoup de photos et nous te les enverrons.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec عايز',example:'عَايِز أَمْشِي.',explanation:'عايز signifie vouloir au masculin. Au féminin, on dit عايزة.'},
        {title:'Exprimer le futur avec حَـ',example:'حَنَرْجِع الأَحَد.',explanation:'حَـ est un marqueur courant du futur en soudanais parlé.'},
        {title:'Demander une durée avec كم يوم',example:'حَتَقْعُدُوا كَم يَوْم؟',explanation:'كم يوم signifie combien de jours.'},
        {title:'Exprimer un contraste avec لكن',example:'حِلْو، لَكِنّ اللَّيْل بَارِد.',explanation:'لكن signifie mais et introduit une opposition.'},
        {title:'Exprimer une petite quantité avec شوية',example:'بَارِد شَوَيَّة.',explanation:'شوية signifie un peu et suit l’adjectif ou le nom qu’il quantifie.'}
      ],
      vocabulary:[
        {term:'الوِيك إِنْد',latin:'al-wīk end',meaning:'le week-end',kind:'Expression'},
        {term:'البَحْر',latin:'al-baḥr',meaning:'la mer',kind:'Nom'},
        {term:'أَصْحَاب',latin:'aṣḥāb',meaning:'les amis',kind:'Nom pluriel'},
        {term:'مَتِين',latin:'matēn',meaning:'quand',kind:'Adverbe interrogatif'},
        {term:'السَّبْت',latin:'as-sabt',meaning:'samedi',kind:'Nom'},
        {term:'الأَحَد',latin:'al-aḥad',meaning:'dimanche',kind:'Nom'},
        {term:'الجَوّ',latin:'al-jaww',meaning:'le temps, la météo',kind:'Nom'},
        {term:'بَارِد',latin:'bārid',meaning:'frais, froid',kind:'Adjectif'},
        {term:'جَاكِت',latin:'jākēt',meaning:'la veste',kind:'Nom'},
        {term:'شَوَيَّة',latin:'shwayya',meaning:'un peu',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel marqueur exprime le futur en soudanais parlé ?',options:['حَـ','في','من'],accepted:['حَـ'],explanation:'حَـ marque le futur.'},
        {type:'text',question:'Complète : « la mer »',prompt:'___',accepted:['البَحْر'],solution:'البَحْر',explanation:'البَحْر signifie mer.'},
        {type:'text',question:'Traduis : « un peu »',prompt:'___',accepted:['شَوَيَّة'],solution:'شَوَيَّة',explanation:'شَوَيَّة signifie un peu.'},
        {type:'choice',question:'Quel mot signifie « mais » ?',options:['لَكِنّ','عَايِز','مَتِين'],accepted:['لَكِنّ'],explanation:'لَكِنّ introduit un contraste.'}
      ]
    }
  }
};
