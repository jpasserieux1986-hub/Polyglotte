export const sudaneseA1Lessons = {
  A1: {
    1: {
      title:'في السُّوق', setting:'Acheter des fruits et des légumes au marché',
      dialogue:[
        {speaker:'البَايِع',original:'السَّلام عَلَيْكُم. داير شَنُو؟',latin:'as-salām ʿalaykum. dāyir shanū?',fr:'Bonjour. Qu’est-ce que tu veux ?'},
        {speaker:'الزَّبُون',original:'عايِز كِيلُو طَمَاطِم وَنُصّ كِيلُو بَطَاطِس.',latin:'ʿāyiz kīlū ṭamāṭim wa-nuṣṣ kīlū baṭāṭis.',fr:'Je voudrais un kilo de tomates et un demi-kilo de pommes de terre.'},
        {speaker:'البَايِع',original:'حَاضِر. عَايِز خِيَار كَمَان؟',latin:'ḥāḍir. ʿāyiz khiyār kamān?',fr:'Bien sûr. Tu veux aussi des concombres ?'},
        {speaker:'الزَّبُون',original:'أَيُوَة، أَدِّينِي تَلَاتَة.',latin:'aywa, addīnī talāta.',fr:'Oui, donne-m’en trois.'},
        {speaker:'البَايِع',original:'عِنْدِي مَانْجُو حِلْوَة اليَوْم.',latin:'ʿindī mānjū ḥilwa al-yōm.',fr:'J’ai de bonnes mangues aujourd’hui.'},
        {speaker:'الزَّبُون',original:'بِكَم الوَاحْدَة؟',latin:'bikam al-wāḥda?',fr:'Combien coûte la pièce ?'},
        {speaker:'البَايِع',original:'الوَاحْدَة بِعَشَرَة جُنَيْه.',latin:'al-wāḥda bi-ʿashara gunēh.',fr:'Dix livres la pièce.'},
        {speaker:'الزَّبُون',original:'خُد لِي وَاحْدَتَيْن.',latin:'khud lī wāḥdatēn.',fr:'Donne-m’en deux.'},
        {speaker:'البَايِع',original:'كُلّ الحَاجَات بِتِكَلِّف تَمَانِين جُنَيْه.',latin:'kull al-ḥājāt bitikallif tamānīn gunēh.',fr:'Tout coûte quatre-vingts livres.'},
        {speaker:'الزَّبُون',original:'اِتْفَضَّل. شُكْراً كَتِير.',latin:'itfaḍḍal. shukran katīr.',fr:'Tenez. Merci beaucoup.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec عايز',example:'عايِز كِيلُو طَمَاطِم.',explanation:'عايز signifie vouloir au masculin. Au féminin, on dit عايزة.'},
        {title:'Exprimer une quantité avec نصّ كيلو',example:'نُصّ كِيلُو بَطَاطِس.',explanation:'نصّ signifie la moitié. نصّ كيلو signifie un demi-kilo.'},
        {title:'Ajouter avec كمان',example:'خِيَار كَمَان؟',explanation:'كمان signifie aussi / en plus.'},
        {title:'Demander un prix avec بكَم',example:'بِكَم الوَاحْدَة؟',explanation:'بكم signifie combien coûte ? et se place avant l’objet.'},
        {title:'Exprimer un prix unitaire avec بـ',example:'بِعَشَرَة جُنَيْه.',explanation:'La préposition بـ indique le prix : à dix livres.'}
      ],
      vocabulary:[
        {term:'السُّوق',latin:'as-sūq',meaning:'le marché',kind:'Nom'},
        {term:'البَايِع',latin:'al-bāyiʿ',meaning:'le vendeur',kind:'Nom'},
        {term:'طَمَاطِم',latin:'ṭamāṭim',meaning:'les tomates',kind:'Nom pluriel'},
        {term:'بَطَاطِس',latin:'baṭāṭis',meaning:'les pommes de terre',kind:'Nom pluriel'},
        {term:'خِيَار',latin:'khiyār',meaning:'le concombre',kind:'Nom'},
        {term:'مَانْجُو',latin:'mānjū',meaning:'la mangue',kind:'Nom'},
        {term:'الوَاحْدَة',latin:'al-wāḥda',meaning:'la pièce (féminin)',kind:'Nom'},
        {term:'نُصّ',latin:'nuṣṣ',meaning:'la moitié',kind:'Nom'},
        {term:'بِكَم',latin:'bikam',meaning:'combien',kind:'Expression'},
        {term:'الحَاجَات',latin:'al-ḥājāt',meaning:'les choses, les achats',kind:'Nom pluriel'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie نُصّ كِيلُو ?',options:['Un demi-kilo','Un kilo entier','Deux kilos'],accepted:['Un demi-kilo'],explanation:'نُصّ signifie moitié.'},
        {type:'text',question:'Complète : « le marché »',prompt:'___',accepted:['السُّوق'],solution:'السُّوق',explanation:'السُّوق signifie marché.'},
        {type:'text',question:'Traduis : « le concombre »',prompt:'___',accepted:['خِيَار'],solution:'خِيَار',explanation:'خِيَار signifie concombre.'},
        {type:'choice',question:'Quelle expression demande le prix ?',options:['بِكَم','كَمَان','حَاضِر'],accepted:['بِكَم'],explanation:'بِكَم signifie combien coûte.'}
      ]
    },
    2: {
      title:'المَوَاصَلَات في الخُرْطُوم', setting:'Prendre un taxi en ville',
      dialogue:[
        {speaker:'الرَّاكِب',original:'مُمْكِن تَوَدِّينِي السُّوق العَرَبِي؟',latin:'mumkin tawaddīnī as-sūq al-ʿarabī?',fr:'Pouvez-vous m’emmener au marché arabe ?'},
        {speaker:'السَّايِق',original:'حَاضِر. تَمْشِي مِنْ أَيّ طَرِيق؟',latin:'ḥāḍir. timshī min ayy ṭarīq?',fr:'Bien sûr. Tu veux passer par quelle route ?'},
        {speaker:'الرَّاكِب',original:'أَسْرَع طَرِيق، لَو سَمَحْت.',latin:'asraʿ ṭarīq, law samaḥt.',fr:'La route la plus rapide, s’il vous plaît.'},
        {speaker:'السَّايِق',original:'اليَوْم في زِحَام شَدِيد في الوِسْط.',latin:'al-yōm fī ziḥām shadīd fil-wisṭ.',fr:'Aujourd’hui, il y a beaucoup d’embouteillages au centre.'},
        {speaker:'الرَّاكِب',original:'طَيِّب، مُمْكِن نَمْشِي مِنْ شَارِع تَانِي.',latin:'ṭayyib, mumkin nimshī min shāriʿ tānī.',fr:'D’accord, nous pouvons passer par une autre rue.'},
        {speaker:'السَّايِق',original:'مَا في مُشْكِلَة. حَنَصِل بَعْد نُصّ سَاعَة تَقْرِيباً.',latin:'mā fī mushkila. ḥanasil baʿd nuṣṣ sāʿa taqrīban.',fr:'Pas de problème. Nous arriverons dans environ une demi-heure.'},
        {speaker:'الرَّاكِب',original:'الكَلَفَة كَم؟',latin:'al-kalafa kam?',fr:'Combien cela coûte ?'},
        {speaker:'السَّايِق',original:'حَوَالَي خَمْسَة آلَاف جُنَيْه.',latin:'ḥawālī khamsa ālāf gunēh.',fr:'Environ cinq mille livres.'},
        {speaker:'الرَّاكِب',original:'مُمْكِن تَوَقِّف هُنَا؟',latin:'mumkin twaqqif hunā?',fr:'Pouvez-vous vous arrêter ici ?'},
        {speaker:'السَّايِق',original:'أَيُوَة، نَحْن وَصَلْنَا. رِحْلَة سَعِيدَة!',latin:'aywa, naḥna wiṣilna. riḥla saʿīda!',fr:'Oui, nous sommes arrivés. Bonne continuation !'}
      ],
      grammar:[
        {title:'Demander une possibilité avec ممكن',example:'مُمْكِن تَوَدِّينِي؟',explanation:'ممكن signifie est-ce possible / pouvez-vous et est suivi du verbe.'},
        {title:'Exprimer un trajet avec من…',example:'مِنْ أَيّ طَرِيق؟',explanation:'من signifie par / depuis et introduit l’itinéraire.'},
        {title:'Exprimer une comparaison avec أسرع',example:'أَسْرَع طَرِيق.',explanation:'أسرع est le comparatif de سريع : plus rapide.'},
        {title:'Exprimer le futur avec حَـ',example:'حَنَصِل بَعْد نُصّ سَاعَة.',explanation:'حَـ est un marqueur courant du futur en soudanais parlé.'},
        {title:'Demander un prix avec الكلفة كم',example:'الكَلَفَة كَم؟',explanation:'الكلفة كم signifie combien coûte le trajet ?'}
      ],
      vocabulary:[
        {term:'المَوَاصَلَات',latin:'al-mawāṣalāt',meaning:'les transports',kind:'Nom pluriel'},
        {term:'الرَّاكِب',latin:'ar-rākib',meaning:'le passager',kind:'Nom'},
        {term:'السَّايِق',latin:'as-sāyiq',meaning:'le chauffeur',kind:'Nom'},
        {term:'تَوَدِّي',latin:'tawaddī',meaning:'emmener',kind:'Verbe'},
        {term:'طَرِيق',latin:'ṭarīq',meaning:'la route',kind:'Nom'},
        {term:'زِحَام',latin:'ziḥām',meaning:'les embouteillages',kind:'Nom'},
        {term:'الوِسْط',latin:'al-wisṭ',meaning:'le centre',kind:'Nom'},
        {term:'شَارِع',latin:'shāriʿ',meaning:'la rue',kind:'Nom'},
        {term:'تَقْرِيباً',latin:'taqrīban',meaning:'environ',kind:'Adverbe'},
        {term:'وَصَلْنَا',latin:'wiṣilna',meaning:'nous sommes arrivés',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « pouvez-vous / est-ce possible » ?',options:['مُمْكِن','حَاضِر','تَقْرِيباً'],accepted:['مُمْكِن'],explanation:'مُمْكِن introduit une demande de possibilité.'},
        {type:'text',question:'Complète : « la route »',prompt:'___',accepted:['طَرِيق'],solution:'طَرِيق',explanation:'طَرِيق signifie route.'},
        {type:'text',question:'Traduis : « environ »',prompt:'___',accepted:['تَقْرِيباً'],solution:'تَقْرِيباً',explanation:'تَقْرِيباً signifie environ.'},
        {type:'choice',question:'Quel marqueur exprime le futur ?',options:['حَـ','من','في'],accepted:['حَـ'],explanation:'حَـ marque le futur.'}
      ]
    },
    3: {
      title:'في الشُّغُل', setting:'Parler de son travail',
      dialogue:[
        {speaker:'مُنَى',original:'إِنْتَ شَغَّال وَيْن؟',latin:'inta shaghghāl wēn?',fr:'Où travailles-tu ?'},
        {speaker:'عُمَر',original:'شَغَّال في مُسْتَشْفَى في الخُرْطُوم.',latin:'shaghghāl fī mustashfā fil-Khurṭūm.',fr:'Je travaille dans un hôpital à Khartoum.'},
        {speaker:'مُنَى',original:'شُغْلَك شَنُو؟',latin:'shughlak shanū?',fr:'Quel est ton métier ?'},
        {speaker:'عُمَر',original:'أَنا مُهَنْدِس، بَشْتَغِل في قِسْم الصِّيَانَة.',latin:'ana muhandis, bashtagil fī qism aṣ-ṣiyāna.',fr:'Je suis ingénieur, je travaille au service de maintenance.'},
        {speaker:'مُنَى',original:'الشُّغُل عَاجِبَك؟',latin:'ash-shughl ʿājibak?',fr:'Ton travail te plaît ?'},
        {speaker:'عُمَر',original:'أَيُوَة، لَكِنّ أَحْيَاناً بَكُون مَشْغُول كَتِير.',latin:'aywa, lākin aḥyānan bakūn mashghūl katīr.',fr:'Oui, mais parfois je suis très occupé.'},
        {speaker:'مُنَى',original:'بِتَبْدَأ الشُّغُل السَّاعَة كَم؟',latin:'bitibda ash-shughl as-sāʿa kam?',fr:'À quelle heure commences-tu le travail ?'},
        {speaker:'عُمَر',original:'السَّاعَة تَمَانِيَة الصُّبْح.',latin:'as-sāʿa tamāniya aṣ-ṣubḥ.',fr:'À huit heures du matin.'},
        {speaker:'مُنَى',original:'بَعْد الشُّغُل بِتَعْمَل شَنُو؟',latin:'baʿd ash-shughl bitaʿmal shanū?',fr:'Que fais-tu après le travail ?'},
        {speaker:'عُمَر',original:'بَرْجَع البَيْت وَبَرْتَاح شَوَيَّة.',latin:'barjiʿ al-bēt wa-bartāḥ shwayya.',fr:'Je rentre à la maison et je me repose un peu.'}
      ],
      grammar:[
        {title:'Exprimer une action habituelle avec بـ + verbe',example:'بِتَبْدَأ الشُّغُل؟',explanation:'Le préfixe بـ est fréquent dans les formes de présent habituel en soudanais parlé.'},
        {title:'Exprimer un métier avec أنا + nom',example:'أَنا مُهَنْدِس.',explanation:'Le verbe être est souvent omis au présent : أنا مهندس, je suis ingénieur.'},
        {title:'Exprimer un goût avec عَاجِبَك',example:'الشُّغُل عَاجِبَك؟',explanation:'عاجبك signifie « cela te plaît ». Le suffixe -ك renvoie à la personne.'},
        {title:'Exprimer une fréquence avec أحياناً',example:'أَحْيَاناً بَكُون مَشْغُول.',explanation:'أحياناً signifie parfois et se place avant le verbe.'},
        {title:'Exprimer une succession avec بعد',example:'بَعْد الشُّغُل.',explanation:'بعد signifie après et introduit le moment qui suit.'}
      ],
      vocabulary:[
        {term:'الشُّغُل',latin:'ash-shughl',meaning:'le travail',kind:'Nom'},
        {term:'مُسْتَشْفَى',latin:'mustashfā',meaning:'l’hôpital',kind:'Nom'},
        {term:'مُهَنْدِس',latin:'muhandis',meaning:'l’ingénieur',kind:'Nom'},
        {term:'قِسْم',latin:'qism',meaning:'le service, le département',kind:'Nom'},
        {term:'الصِّيَانَة',latin:'aṣ-ṣiyāna',meaning:'la maintenance',kind:'Nom'},
        {term:'عَاجِب',latin:'ʿājib',meaning:'plaire',kind:'Verbe / expression'},
        {term:'أَحْيَاناً',latin:'aḥyānan',meaning:'parfois',kind:'Adverbe'},
        {term:'مَشْغُول',latin:'mashghūl',meaning:'occupé',kind:'Adjectif'},
        {term:'الصُّبْح',latin:'aṣ-ṣubḥ',meaning:'le matin',kind:'Nom'},
        {term:'بَرْتَاح',latin:'bartāḥ',meaning:'je me repose',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « parfois » ?',options:['أَحْيَاناً','شَوَيَّة','بَعْد'],accepted:['أَحْيَاناً'],explanation:'أحياناً signifie parfois.'},
        {type:'text',question:'Complète : « l’hôpital »',prompt:'___',accepted:['مُسْتَشْفَى'],solution:'مُسْتَشْفَى',explanation:'مستشفى signifie hôpital.'},
        {type:'text',question:'Traduis : « occupé »',prompt:'___',accepted:['مَشْغُول'],solution:'مَشْغُول',explanation:'مَشْغُول signifie occupé.'},
        {type:'choice',question:'Quel mot signifie « après » ?',options:['بَعْد','قَبْل','مِن'],accepted:['بَعْد'],explanation:'بَعْد signifie après.'}
      ]
    },
    4: {
      title:'في الصَّيْدَلِيَّة', setting:'Demander un produit courant à la pharmacie',
      dialogue:[
        {speaker:'الزَّبُون',original:'السَّلام عَلَيْكُم. عِنْدَكُم حَاجَة لِوَجَع الرَّاس؟',latin:'as-salām ʿalaykum. ʿindakum ḥāja li-wajaʿ ar-rās?',fr:'Bonjour. Avez-vous quelque chose contre le mal de tête ?'},
        {speaker:'الصَّيْدَلِي',original:'الوَجَع بَدَأ مَتِين؟',latin:'al-wajaʿ bada matēn?',fr:'Quand la douleur a-t-elle commencé ?'},
        {speaker:'الزَّبُون',original:'مِنْ مُبَارِح بِاللَّيْل.',latin:'min mubāriḥ bil-lēl.',fr:'Depuis hier soir.'},
        {speaker:'الصَّيْدَلِي',original:'عِنْدَك حُمَّى كَمَان؟',latin:'ʿindak ḥummā kamān?',fr:'As-tu aussi de la fièvre ?'},
        {speaker:'الزَّبُون',original:'لَا، عِنْدِي وَجَع رَاس بَسّ.',latin:'lā, ʿindī wajaʿ rās bass.',fr:'Non, j’ai seulement mal à la tête.'},
        {speaker:'الصَّيْدَلِي',original:'مُمْكِن تَاخُد الدَّوَا دا، وَاقْرَا التَّعْلِيمَات.',latin:'mumkin tākhud ad-dawā dā, wa-iqra at-taʿlīmāt.',fr:'Tu peux prendre ce médicament et lire les instructions.'},
        {speaker:'الزَّبُون',original:'آخُدُه كَم مَرَّة في اليَوْم؟',latin:'ākhuduh kam marra fil-yōm?',fr:'Combien de fois par jour dois-je le prendre ?'},
        {speaker:'الصَّيْدَلِي',original:'اِتَّبِع الجُرْعَة المَكْتُوبَة في العُلْبَة.',latin:'ittabiʿ al-jurʿa al-maktūba fil-ʿulba.',fr:'Suivez la dose indiquée sur la boîte.'},
        {speaker:'الزَّبُون',original:'لَو الوَجَع اِسْتَمَرّ، أَمْشِي الدُّكْتُور؟',latin:'law al-wajaʿ istamarr, amshī ad-duktūr?',fr:'Si la douleur persiste, dois-je aller chez le médecin ?'},
        {speaker:'الصَّيْدَلِي',original:'أَيُوَة، لَو مَا اِتْحَسَّنْت، رَاجِع الدُّكْتُور.',latin:'aywa, law mā itḥassant, rājiʿ ad-duktūr.',fr:'Oui, si tu ne vas pas mieux, consulte un médecin.'}
      ],
      grammar:[
        {title:'Demander une disponibilité avec عندكم',example:'عِنْدَكُم حَاجَة لِوَجَع الرَّاس؟',explanation:'عندكم signifie avez-vous ? et introduit une demande.'},
        {title:'Demander un moment avec متين',example:'الوَجَع بَدَأ مَتِين؟',explanation:'مَتِين signifie quand en soudanais.'},
        {title:'Exprimer une durée avec من مبارح',example:'مِنْ مُبَارِح بِاللَّيْل.',explanation:'مبارح signifie hier ; من مبارح signifie depuis hier.'},
        {title:'Exprimer une quantité avec كم مرة',example:'كَم مَرَّة في اليَوْم؟',explanation:'كم مرة signifie combien de fois.'},
        {title:'Exprimer une condition avec لو',example:'لَو الوَجَع اِسْتَمَرّ…',explanation:'لو signifie si et introduit une condition.'}
      ],
      vocabulary:[
        {term:'الصَّيْدَلِيَّة',latin:'aṣ-ṣaydaliyya',meaning:'la pharmacie',kind:'Nom'},
        {term:'وَجَع الرَّاس',latin:'wajaʿ ar-rās',meaning:'le mal de tête',kind:'Expression'},
        {term:'مُبَارِح',latin:'mubāriḥ',meaning:'hier',kind:'Adverbe'},
        {term:'حُمَّى',latin:'ḥummā',meaning:'la fièvre',kind:'Nom'},
        {term:'الدَّوَا',latin:'ad-dawā',meaning:'le médicament',kind:'Nom'},
        {term:'التَّعْلِيمَات',latin:'at-taʿlīmāt',meaning:'les instructions',kind:'Nom pluriel'},
        {term:'الجُرْعَة',latin:'al-jurʿa',meaning:'la dose',kind:'Nom'},
        {term:'العُلْبَة',latin:'al-ʿulba',meaning:'la boîte',kind:'Nom'},
        {term:'اِسْتَمَرّ',latin:'istamarr',meaning:'persister, continuer',kind:'Verbe'},
        {term:'اِتْحَسَّن',latin:'itḥassan',meaning:'aller mieux',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « hier » en soudanais ?',options:['مُبَارِح','بُكْرَة','هَسَّع'],accepted:['مُبَارِح'],explanation:'مبارح signifie hier.'},
        {type:'text',question:'Complète : « la pharmacie »',prompt:'___',accepted:['الصَّيْدَلِيَّة'],solution:'الصَّيْدَلِيَّة',explanation:'الصيدلية signifie pharmacie.'},
        {type:'text',question:'Traduis : « la fièvre »',prompt:'___',accepted:['حُمَّى'],solution:'حُمَّى',explanation:'حُمَّى signifie fièvre.'},
        {type:'choice',question:'Quel mot introduit une condition ?',options:['لَو','مِن','بَسّ'],accepted:['لَو'],explanation:'لو introduit une condition.'}
      ]
    },
    5: {
      title:'نُزْهَة في النِّيل', setting:'Organiser une sortie au bord du Nil',
      dialogue:[
        {speaker:'سَلْمَى',original:'عَايِز تَمْشِي مَعَانا النِّيل بُكْرَة؟',latin:'ʿāyiz timshī maʿāna an-Nīl bukra?',fr:'Tu veux venir avec nous au Nil demain ?'},
        {speaker:'خَالِد',original:'أَيُوَة، فِكْرَة حِلْوَة. حَنَتْلَاقَى مَتِين؟',latin:'aywa, fikra ḥilwa. ḥanatlāqā matēn?',fr:'Oui, bonne idée. Quand allons-nous nous retrouver ?'},
        {speaker:'سَلْمَى',original:'السَّاعَة خَمْسَة بَعْد الظُّهْر.',latin:'as-sāʿa khamsa baʿd aẓ-ẓuhr.',fr:'À cinq heures de l’après-midi.'},
        {speaker:'خَالِد',original:'حَنِقْعُد هُنَاك لِحَدِّي المَغْرِب؟',latin:'ḥaniqʿud hunāk liḥaddi al-maghrib?',fr:'Nous resterons là-bas jusqu’au coucher du soleil ?'},
        {speaker:'سَلْمَى',original:'أَيُوَة، مُمْكِن نِشْرَب شَاي وَنِتْكَلَّم.',latin:'aywa, mumkin nishrab shāy wa-nitkallam.',fr:'Oui, nous pourrons boire du thé et discuter.'},
        {speaker:'خَالِد',original:'الجَوّ حَيَكُون كَيْف؟',latin:'al-jaww ḥayakūn kēf?',fr:'Quel temps fera-t-il ?'},
        {speaker:'سَلْمَى',original:'حِلْو، وَمَا في مَطَر حَسَب النَّشْرَة.',latin:'ḥilw, wa-mā fī maṭar ḥasab an-nashra.',fr:'Beau, et il n’y aura pas de pluie selon les prévisions.'},
        {speaker:'خَالِد',original:'طَيِّب، حَجِيب مَعَايَ كِرْسِي صَغِير.',latin:'ṭayyib, ḥajīb maʿāya kursī ṣaghīr.',fr:'D’accord, j’apporterai une petite chaise.'},
        {speaker:'سَلْمَى',original:'وَأَنا حَجِيب الشَّاي وَالحَلْوَيَات.',latin:'wa-ana ḥajīb ash-shāy wal-ḥalawiyyāt.',fr:'Et moi, j’apporterai le thé et des douceurs.'},
        {speaker:'خَالِد',original:'تَمَام. أَشُوفَك بُكْرَة!',latin:'tamām. ashūfak bukra!',fr:'Parfait. À demain !'}
      ],
      grammar:[
        {title:'Inviter avec عايز تمشي معانا',example:'عَايِز تَمْشِي مَعَانا؟',explanation:'عايز + verbe introduit une envie ou une invitation. معانا signifie avec nous.'},
        {title:'Exprimer le futur avec حَـ',example:'حَنَتْلَاقَى مَتِين؟',explanation:'حَـ marque le futur en soudanais parlé.'},
        {title:'Exprimer une limite avec لحدي',example:'لِحَدِّي المَغْرِب.',explanation:'لحدي signifie jusqu’à et introduit une limite temporelle ou spatiale.'},
        {title:'Exprimer une possibilité avec ممكن',example:'مُمْكِن نِشْرَب شَاي.',explanation:'ممكن signifie pouvoir / il est possible de.'},
        {title:'Exprimer une prévision avec حسب',example:'حَسَب النَّشْرَة.',explanation:'حسب signifie selon / d’après et introduit la source d’une information.'}
      ],
      vocabulary:[
        {term:'نُزْهَة',latin:'nuzha',meaning:'la sortie, la promenade',kind:'Nom'},
        {term:'النِّيل',latin:'an-Nīl',meaning:'le Nil',kind:'Nom propre'},
        {term:'بُكْرَة',latin:'bukra',meaning:'demain',kind:'Adverbe'},
        {term:'فِكْرَة',latin:'fikra',meaning:'une idée',kind:'Nom'},
        {term:'بَعْد الظُّهْر',latin:'baʿd aẓ-ẓuhr',meaning:'l’après-midi',kind:'Expression'},
        {term:'المَغْرِب',latin:'al-maghrib',meaning:'le coucher du soleil',kind:'Nom'},
        {term:'النَّشْرَة',latin:'an-nashra',meaning:'le bulletin (météo)',kind:'Nom'},
        {term:'مَطَر',latin:'maṭar',meaning:'la pluie',kind:'Nom'},
        {term:'كُرْسِي',latin:'kursī',meaning:'la chaise',kind:'Nom'},
        {term:'حَلْوَيَات',latin:'ḥalawiyyāt',meaning:'les douceurs, pâtisseries',kind:'Nom pluriel'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « demain » ?',options:['بُكْرَة','مُبَارِح','هَسَّع'],accepted:['بُكْرَة'],explanation:'بُكْرَة signifie demain.'},
        {type:'text',question:'Complète : « la pluie »',prompt:'___',accepted:['مَطَر'],solution:'مَطَر',explanation:'مَطَر signifie pluie.'},
        {type:'text',question:'Traduis : « la chaise »',prompt:'___',accepted:['كُرْسِي'],solution:'كُرْسِي',explanation:'كُرْسِي signifie chaise.'},
        {type:'choice',question:'Quel mot signifie « jusqu’à » ?',options:['لِحَدِّي','مَعَانا','حَسَب'],accepted:['لِحَدِّي'],explanation:'لِحَدِّي indique une limite.'}
      ]
    }
  }
};
