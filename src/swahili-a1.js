export const swahiliA1Lessons = {
  A1: {
    1: {
      title:'Kuweka nafasi hotelini', setting:'Réserver une chambre à Zanzibar',
      dialogue:[
        {speaker:'Mgeni',original:'Habari za jioni. Ningependa kuweka nafasi ya chumba.',latin:'Habari za jioni. Ningependa kuweka nafasi ya chumba.',fr:'Bonsoir. Je voudrais réserver une chambre.'},
        {speaker:'Mhudumu',original:'Karibu. Unahitaji chumba kwa usiku mingapi?',latin:'Karibu. Unahitaji chumba kwa usiku mingapi?',fr:'Bienvenue. Pour combien de nuits avez-vous besoin d’une chambre ?'},
        {speaker:'Mgeni',original:'Kwa usiku tatu, kuanzia Ijumaa.',latin:'Kwa usiku tatu, kuanzia Ijumaa.',fr:'Pour trois nuits, à partir de vendredi.'},
        {speaker:'Mhudumu',original:'Ungependa chumba cha mtu mmoja au watu wawili?',latin:'Ungependa chumba cha mtu mmoja au watu wawili?',fr:'Souhaitez-vous une chambre simple ou double ?'},
        {speaker:'Mgeni',original:'Chumba cha watu wawili, tafadhali.',latin:'Chumba cha watu wawili, tafadhali.',fr:'Une chambre double, s’il vous plaît.'},
        {speaker:'Mhudumu',original:'Sawa. Kiamsha kinywa kimejumuishwa katika bei.',latin:'Sawa. Kiamsha kinywa kimejumuishwa katika bei.',fr:'Très bien. Le petit-déjeuner est compris dans le prix.'},
        {speaker:'Mgeni',original:'Je, chumba kina roshani inayoangalia bahari?',latin:'Je, chumba kina roshani inayoangalia bahari?',fr:'La chambre a-t-elle un balcon qui donne sur la mer ?'},
        {speaker:'Mhudumu',original:'Ndiyo, tuna chumba kimoja kama hicho kilichobaki.',latin:'Ndiyo, tuna chumba kimoja kama hicho kilichobaki.',fr:'Oui, il nous reste une chambre de ce type.'},
        {speaker:'Mgeni',original:'Vizuri. Naweza kulipa kwa kadi?',latin:'Vizuri. Naweza kulipa kwa kadi?',fr:'Parfait. Puis-je payer par carte ?'},
        {speaker:'Mhudumu',original:'Ndiyo, bila shaka. Tutakutumia uthibitisho kwa barua pepe.',latin:'Ndiyo, bila shaka. Tutakutumia uthibitisho kwa barua pepe.',fr:'Oui, bien sûr. Nous vous enverrons une confirmation par e-mail.'}
      ],
      grammar:[
        {title:'Exprimer un souhait poli avec ningependa',example:'Ningependa kuweka nafasi.',explanation:'Ningependa signifie « je souhaiterais ». Cette forme est plus polie que nataka.'},
        {title:'Demander une durée avec kwa… mingapi',example:'Kwa usiku mingapi?',explanation:'Kwa signifie « pour / pendant ». Mingapi demande combien pour un nom au pluriel.'},
        {title:'Indiquer un point de départ avec kuanzia',example:'Kuanzia Ijumaa.',explanation:'Kuanzia signifie « à partir de » et introduit le début d’une période.'},
        {title:'Former une relative avec -o-',example:'Roshani inayoangalia bahari.',explanation:'Inayoangalia signifie « qui donne sur / qui regarde ». Le marqueur relatif -o- est intégré au verbe.'},
        {title:'Former le futur avec -ta-',example:'Tutakutumia uthibitisho.',explanation:'Tu- marque « nous » et -ta- le futur. -ku- représente ici « à toi » dans le verbe envoyer.'}
      ],
      vocabulary:[
        {term:'kuweka nafasi',latin:'kuweka nafasi',meaning:'réserver',kind:'Expression verbale'},
        {term:'chumba',latin:'chumba',meaning:'la chambre',kind:'Nom'},
        {term:'usiku',latin:'usiku',meaning:'la nuit',kind:'Nom'},
        {term:'kuanzia',latin:'kuanzia',meaning:'à partir de',kind:'Préposition'},
        {term:'Ijumaa',latin:'Ijumaa',meaning:'vendredi',kind:'Nom propre'},
        {term:'kiamsha kinywa',latin:'kiamsha kinywa',meaning:'le petit-déjeuner',kind:'Expression'},
        {term:'bei',latin:'bei',meaning:'le prix',kind:'Nom'},
        {term:'roshani',latin:'roshani',meaning:'le balcon',kind:'Nom'},
        {term:'bahari',latin:'bahari',meaning:'la mer',kind:'Nom'},
        {term:'uthibitisho',latin:'uthibitisho',meaning:'la confirmation',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule signifie « je souhaiterais » ?',options:['Ningependa','Ninaweza','Nimefika'],accepted:['Ningependa'],explanation:'Ningependa exprime un souhait poli.'},
        {type:'text',question:'Complète : « la chambre »',prompt:'___',accepted:['chumba'],solution:'chumba',explanation:'Chumba signifie la chambre.'},
        {type:'text',question:'Traduis : « la mer »',prompt:'___',accepted:['bahari'],solution:'bahari',explanation:'Bahari signifie la mer.'},
        {type:'choice',question:'Quel marqueur exprime le futur ?',options:['-ta-','-li-','-me-'],accepted:['-ta-'],explanation:'-ta- marque le futur.'}
      ]
    },
    2: {
      title:'Kupanda basi mjini', setting:'Prendre le bus en ville',
      dialogue:[
        {speaker:'Abiria',original:'Samahani, basi la kwenda katikati ya mji linapita hapa?',latin:'Samahani, basi la kwenda katikati ya mji linapita hapa?',fr:'Excusez-moi, le bus pour le centre-ville passe-t-il ici ?'},
        {speaker:'Mkazi',original:'Ndiyo, lakini unahitaji basi namba tano.',latin:'Ndiyo, lakini unahitaji basi namba tano.',fr:'Oui, mais vous avez besoin du bus numéro cinq.'},
        {speaker:'Abiria',original:'Nitalipata wapi?',latin:'Nitalipata wapi?',fr:'Où puis-je le prendre ?'},
        {speaker:'Mkazi',original:'Kwenye kituo kilicho mbele ya duka lile.',latin:'Kwenye kituo kilicho mbele ya duka lile.',fr:'À l’arrêt qui se trouve devant ce magasin.'},
        {speaker:'Abiria',original:'Safari inachukua muda gani?',latin:'Safari inachukua muda gani?',fr:'Combien de temps dure le trajet ?'},
        {speaker:'Mkazi',original:'Takribani dakika ishirini, ikiwa hakuna foleni.',latin:'Takribani dakika ishirini, ikiwa hakuna foleni.',fr:'Environ vingt minutes, s’il n’y a pas d’embouteillages.'},
        {speaker:'Abiria',original:'Nauli ni shilingi ngapi?',latin:'Nauli ni shilingi ngapi?',fr:'Combien coûte le trajet ?'},
        {speaker:'Mkazi',original:'Ni shilingi mia tano tu.',latin:'Ni shilingi mia tano tu.',fr:'Cela coûte seulement cinq cents shillings.'},
        {speaker:'Abiria',original:'Asante sana kwa msaada wako.',latin:'Asante sana kwa msaada wako.',fr:'Merci beaucoup pour votre aide.'},
        {speaker:'Mkazi',original:'Karibu. Usishuke kabla ya kituo cha mwisho.',latin:'Karibu. Usishuke kabla ya kituo cha mwisho.',fr:'Je vous en prie. Ne descendez pas avant le dernier arrêt.'}
      ],
      grammar:[
        {title:'Parler d’un trajet avec basi la kwenda',example:'Basi la kwenda katikati ya mji.',explanation:'La classe nominale de basi utilise le connecteur la pour relier le nom à son complément.'},
        {title:'Situer un lieu avec kwenye',example:'Kwenye kituo.',explanation:'Kwenye signifie « à / dans / sur » et introduit un lieu.'},
        {title:'Décrire un nom avec -o- relatif',example:'Kituo kilicho mbele ya duka.',explanation:'Kilicho est une forme relative accordée avec kituo (classe ki-): « l’arrêt qui se trouve… ».'},
        {title:'Demander une durée avec muda gani',example:'Inachukua muda gani?',explanation:'Inachukua signifie « cela prend ». Muda gani demande combien de temps.'},
        {title:'Donner une interdiction avec usi-',example:'Usishuke kabla ya kituo.',explanation:'Usi- forme l’impératif négatif à la deuxième personne du singulier.'}
      ],
      vocabulary:[
        {term:'abiria',latin:'abiria',meaning:'le passager',kind:'Nom'},
        {term:'basi',latin:'basi',meaning:'le bus',kind:'Nom'},
        {term:'katikati ya mji',latin:'katikati ya mji',meaning:'le centre-ville',kind:'Expression'},
        {term:'kituo',latin:'kituo',meaning:'l’arrêt, la station',kind:'Nom'},
        {term:'duka',latin:'duka',meaning:'le magasin',kind:'Nom'},
        {term:'safari',latin:'safari',meaning:'le trajet, le voyage',kind:'Nom'},
        {term:'takribani',latin:'takribani',meaning:'environ',kind:'Adverbe'},
        {term:'foleni',latin:'foleni',meaning:'l’embouteillage, la file',kind:'Nom'},
        {term:'nauli',latin:'nauli',meaning:'le tarif du transport',kind:'Nom'},
        {term:'msaada',latin:'msaada',meaning:'l’aide',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie kituo ?',options:['L’arrêt','Le billet','Le magasin'],accepted:['L’arrêt'],explanation:'Kituo signifie l’arrêt ou la station.'},
        {type:'text',question:'Complète : « environ »',prompt:'___',accepted:['takribani'],solution:'takribani',explanation:'Takribani signifie environ.'},
        {type:'text',question:'Traduis : « l’aide »',prompt:'___',accepted:['msaada'],solution:'msaada',explanation:'Msaada signifie l’aide.'},
        {type:'choice',question:'Quel préfixe forme l’interdiction ?',options:['usi-','ni-','tu-'],accepted:['usi-'],explanation:'Usi- forme l’impératif négatif au singulier.'}
      ]
    },
    3: {
      title:'Kupanga safari', setting:'Préparer un voyage avec un ami',
      dialogue:[
        {speaker:'Rehema',original:'Ungependa kwenda wapi wakati wa likizo?',latin:'Ungependa kwenda wapi wakati wa likizo?',fr:'Où aimerais-tu aller pendant les vacances ?'},
        {speaker:'David',original:'Ningependa kutembelea Arusha na kuona mlima Kilimanjaro.',latin:'Ningependa kutembelea Arusha na kuona mlima Kilimanjaro.',fr:'J’aimerais visiter Arusha et voir le mont Kilimandjaro.'},
        {speaker:'Rehema',original:'Ni wazo zuri. Utasafiri lini?',latin:'Ni wazo zuri. Utasafiri lini?',fr:'C’est une bonne idée. Quand voyageras-tu ?'},
        {speaker:'David',original:'Nitaondoka mwanzoni mwa Agosti.',latin:'Nitaondoka mwanzoni mwa Agosti.',fr:'Je partirai au début du mois d’août.'},
        {speaker:'Rehema',original:'Utakwenda kwa ndege au kwa basi?',latin:'Utakwenda kwa ndege au kwa basi?',fr:'Iras-tu en avion ou en bus ?'},
        {speaker:'David',original:'Kwa ndege, kwa sababu safari ni ndefu sana kwa basi.',latin:'Kwa ndege, kwa sababu safari ni ndefu sana kwa basi.',fr:'En avion, parce que le trajet est très long en bus.'},
        {speaker:'Rehema',original:'Umeweka nafasi ya hoteli tayari?',latin:'Umeweka nafasi ya hoteli tayari?',fr:'As-tu déjà réservé l’hôtel ?'},
        {speaker:'David',original:'Bado. Nitafanya hivyo wiki hii.',latin:'Bado. Nitafanya hivyo wiki hii.',fr:'Pas encore. Je le ferai cette semaine.'},
        {speaker:'Rehema',original:'Usisahau kuangalia hali ya hewa kabla ya kuondoka.',latin:'Usisahau kuangalia hali ya hewa kabla ya kuondoka.',fr:'N’oublie pas de vérifier la météo avant de partir.'},
        {speaker:'David',original:'Asante kwa ushauri. Nitakuambia nikirudi.',latin:'Asante kwa ushauri. Nitakuambia nikirudi.',fr:'Merci pour le conseil. Je te raconterai à mon retour.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec ungependa / ningependa',example:'Ningependa kutembelea Arusha.',explanation:'Ningependa exprime « j’aimerais ». Ungependa est la forme correspondante pour « tu aimerais ».'},
        {title:'Parler d’un futur avec -ta-',example:'Nitasafiri mwezi ujao.',explanation:'Le marqueur -ta- exprime le futur. Il se place après le préfixe sujet.'},
        {title:'Indiquer une période avec mwanzoni mwa',example:'Mwanzoni mwa Agosti.',explanation:'Mwanzoni mwa signifie « au début de ». Mwa introduit le mois ou la période.'},
        {title:'Exprimer une cause avec kwa sababu',example:'Kwa sababu safari ni ndefu.',explanation:'Kwa sababu signifie « parce que ». Il introduit une explication.'},
        {title:'Exprimer « pas encore » avec bado',example:'Bado sijaweka nafasi.',explanation:'Bado signifie « pas encore ». Avec un verbe, la négation peut utiliser le préfixe si-.'}
      ],
      vocabulary:[
        {term:'likizo',latin:'likizo',meaning:'les vacances',kind:'Nom'},
        {term:'kutembelea',latin:'kutembelea',meaning:'visiter',kind:'Verbe'},
        {term:'mlima',latin:'mlima',meaning:'la montagne',kind:'Nom'},
        {term:'mwanzoni mwa',latin:'mwanzoni mwa',meaning:'au début de',kind:'Expression'},
        {term:'Agosti',latin:'Agosti',meaning:'août',kind:'Nom propre'},
        {term:'ndege',latin:'ndege',meaning:'l’avion, l’oiseau',kind:'Nom'},
        {term:'kwa sababu',latin:'kwa sababu',meaning:'parce que',kind:'Conjonction'},
        {term:'tayari',latin:'tayari',meaning:'déjà, prêt',kind:'Adverbe'},
        {term:'ushauri',latin:'ushauri',meaning:'le conseil',kind:'Nom'},
        {term:'kurudi',latin:'kurudi',meaning:'revenir',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « parce que » ?',options:['kwa sababu','mwanzoni mwa','bado'],accepted:['kwa sababu'],explanation:'Kwa sababu introduit une cause.'},
        {type:'text',question:'Complète : « les vacances »',prompt:'___',accepted:['likizo'],solution:'likizo',explanation:'Likizo signifie les vacances.'},
        {type:'text',question:'Traduis : « au début de »',prompt:'___',accepted:['mwanzoni mwa'],solution:'mwanzoni mwa',explanation:'Mwanzoni mwa introduit le début d’une période.'},
        {type:'choice',question:'Quel marqueur exprime le futur ?',options:['-ta-','-me-','-li-'],accepted:['-ta-'],explanation:'-ta- marque le futur.'}
      ]
    },
    4: {
      title:'Kazini', setting:'Parler de son travail',
      dialogue:[
        {speaker:'Mwalimu',original:'Unafanya kazi gani?',latin:'Unafanya kazi gani?',fr:'Quel travail fais-tu ?'},
        {speaker:'Mhandisi',original:'Mimi ni mhandisi katika kampuni ya ujenzi.',latin:'Mimi ni mhandisi katika kampuni ya ujenzi.',fr:'Je suis ingénieur dans une entreprise de construction.'},
        {speaker:'Mwalimu',original:'Unafanya kazi hapo kwa muda gani?',latin:'Unafanya kazi hapo kwa muda gani?',fr:'Depuis combien de temps travailles-tu là-bas ?'},
        {speaker:'Mhandisi',original:'Nimefanya kazi hapo kwa miaka mitatu.',latin:'Nimefanya kazi hapo kwa miaka mitatu.',fr:'J’y travaille depuis trois ans.'},
        {speaker:'Mwalimu',original:'Unapenda kazi yako?',latin:'Unapenda kazi yako?',fr:'Aimes-tu ton travail ?'},
        {speaker:'Mhandisi',original:'Ndiyo, lakini wakati mwingine kazi ni ngumu.',latin:'Ndiyo, lakini wakati mwingine kazi ni ngumu.',fr:'Oui, mais parfois le travail est difficile.'},
        {speaker:'Mwalimu',original:'Unafanya kazi na watu wengi?',latin:'Unafanya kazi na watu wengi?',fr:'Travailles-tu avec beaucoup de personnes ?'},
        {speaker:'Mhandisi',original:'Ndiyo, tunafanya kazi pamoja kila siku.',latin:'Ndiyo, tunafanya kazi pamoja kila siku.',fr:'Oui, nous travaillons ensemble chaque jour.'},
        {speaker:'Mwalimu',original:'Unapumzika lini?',latin:'Unapumzika lini?',fr:'Quand te reposes-tu ?'},
        {speaker:'Mhandisi',original:'Mara nyingi napumzika Jumapili.',latin:'Mara nyingi napumzika Jumapili.',fr:'Je me repose souvent le dimanche.'}
      ],
      grammar:[
        {title:'Demander un métier avec unafanya kazi gani',example:'Unafanya kazi gani?',explanation:'Unafanya kazi signifie « tu travailles ». Gani demande quel type ou quelle nature.'},
        {title:'Exprimer une durée avec kwa miaka',example:'Kwa miaka mitatu.',explanation:'Kwa signifie « pendant / depuis » dans une indication de durée. Miaka est le pluriel de mwaka.'},
        {title:'Le parfait avec nime-',example:'Nimefanya kazi hapo.',explanation:'Ni- marque la première personne et -me- indique une action accomplie ou une situation commencée et toujours pertinente.'},
        {title:'Exprimer la fréquence avec mara nyingi',example:'Mara nyingi napumzika.',explanation:'Mara nyingi signifie souvent. Il se place généralement avant le verbe.'},
        {title:'Exprimer une action collective avec tu-',example:'Tunafanya kazi pamoja.',explanation:'Tu- est le préfixe sujet de la première personne du pluriel : nous.'}
      ],
      vocabulary:[
        {term:'kazi',latin:'kazi',meaning:'le travail',kind:'Nom'},
        {term:'mhandisi',latin:'mhandisi',meaning:'l’ingénieur',kind:'Nom'},
        {term:'kampuni',latin:'kampuni',meaning:'l’entreprise',kind:'Nom'},
        {term:'ujenzi',latin:'ujenzi',meaning:'la construction',kind:'Nom'},
        {term:'muda',latin:'muda',meaning:'la durée, le temps',kind:'Nom'},
        {term:'mwaka / miaka',latin:'mwaka / miaka',meaning:'année / années',kind:'Nom'},
        {term:'ngumu',latin:'ngumu',meaning:'difficile',kind:'Adjectif'},
        {term:'pamoja',latin:'pamoja',meaning:'ensemble',kind:'Adverbe'},
        {term:'kupumzika',latin:'kupumzika',meaning:'se reposer',kind:'Verbe'},
        {term:'mara nyingi',latin:'mara nyingi',meaning:'souvent',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie ngumu ?',options:['Difficile','Facile','Rapide'],accepted:['Difficile'],explanation:'Ngumu signifie difficile.'},
        {type:'text',question:'Complète : « ensemble »',prompt:'___',accepted:['pamoja'],solution:'pamoja',explanation:'Pamoja signifie ensemble.'},
        {type:'text',question:'Traduis : « se reposer »',prompt:'___',accepted:['kupumzika'],solution:'kupumzika',explanation:'Kupumzika signifie se reposer.'},
        {type:'choice',question:'Quel préfixe signifie « nous » ?',options:['tu-','ni-','u-'],accepted:['tu-'],explanation:'Tu- marque la première personne du pluriel.'}
      ]
    },
    5: {
      title:'Kwenye duka la dawa', setting:'Acheter un produit courant à la pharmacie',
      dialogue:[
        {speaker:'Mteja',original:'Habari. Nina mafua na koo linauma.',latin:'Habari. Nina mafua na koo linauma.',fr:'Bonjour. J’ai un rhume et mal à la gorge.'},
        {speaker:'Mfamasia',original:'Pole. Una homa pia?',latin:'Pole. Una homa pia?',fr:'Désolé. As-tu aussi de la fièvre ?'},
        {speaker:'Mteja',original:'Hapana, sina homa. Lakini ninakohoa kidogo.',latin:'Hapana, sina homa. Lakini ninakohoa kidogo.',fr:'Non, je n’ai pas de fièvre. Mais je tousse un peu.'},
        {speaker:'Mfamasia',original:'Dalili zilianza lini?',latin:'Dalili zilianza lini?',fr:'Quand les symptômes ont-ils commencé ?'},
        {speaker:'Mteja',original:'Zilianza jana usiku.',latin:'Zilianza jana usiku.',fr:'Ils ont commencé hier soir.'},
        {speaker:'Mfamasia',original:'Je, una mzio wa dawa yoyote?',latin:'Je, una mzio wa dawa yoyote?',fr:'As-tu une allergie à un médicament ?'},
        {speaker:'Mteja',original:'Hapana, sina mzio ninaoujua.',latin:'Hapana, sina mzio ninaoujua.',fr:'Non, je n’ai pas d’allergie connue.'},
        {speaker:'Mfamasia',original:'Sawa. Soma maelekezo kwenye kifurushi kabla ya kutumia dawa.',latin:'Sawa. Soma maelekezo kwenye kifurushi kabla ya kutumia dawa.',fr:'D’accord. Lisez les instructions sur l’emballage avant d’utiliser le médicament.'},
        {speaker:'Mteja',original:'Asante. Nitarudi ikiwa hali haitakuwa nzuri.',latin:'Asante. Nitarudi ikiwa hali haitakuwa nzuri.',fr:'Merci. Je reviendrai si mon état ne s’améliore pas.'},
        {speaker:'Mfamasia',original:'Karibu. Pole sana, upone haraka.',latin:'Karibu. Pole sana, upone haraka.',fr:'Je vous en prie. Bon rétablissement, guérissez vite.'}
      ],
      grammar:[
        {title:'Exprimer un symptôme avec nina',example:'Nina mafua.',explanation:'Nina signifie « j’ai ». Le nom qui suit décrit le symptôme.'},
        {title:'Former une négation avec sina',example:'Sina homa.',explanation:'Sina signifie « je n’ai pas ». La forme négative remplace nina par sina.'},
        {title:'Exprimer le passé avec -li-',example:'Dalili zilianza jana.',explanation:'-li- est le marqueur du passé. Zi- correspond au sujet pluriel de classe zi-.'},
        {title:'Demander une allergie avec una mzio wa',example:'Una mzio wa dawa?',explanation:'Mzio wa signifie allergie à. Wa relie le nom à ce qui provoque l’allergie.'},
        {title:'Exprimer une condition avec ikiwa',example:'Ikiwa hali haitakuwa nzuri…',explanation:'Ikiwa signifie « si / dans le cas où ». Il introduit une condition.'}
      ],
      vocabulary:[
        {term:'duka la dawa',latin:'duka la dawa',meaning:'la pharmacie',kind:'Expression'},
        {term:'mafua',latin:'mafua',meaning:'le rhume',kind:'Nom'},
        {term:'koo',latin:'koo',meaning:'la gorge',kind:'Nom'},
        {term:'kuuma',latin:'kuuma',meaning:'faire mal',kind:'Verbe'},
        {term:'homa',latin:'homa',meaning:'la fièvre',kind:'Nom'},
        {term:'kukohoa',latin:'kukohoa',meaning:'tousser',kind:'Verbe'},
        {term:'dalili',latin:'dalili',meaning:'les symptômes',kind:'Nom'},
        {term:'mzio',latin:'mzio',meaning:'l’allergie',kind:'Nom'},
        {term:'maelekezo',latin:'maelekezo',meaning:'les instructions',kind:'Nom'},
        {term:'upone haraka',latin:'upone haraka',meaning:'guérissez vite',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie sina homa ?',options:['Je n’ai pas de fièvre','J’ai de la fièvre','J’ai un rhume'],accepted:['Je n’ai pas de fièvre'],explanation:'Sina signifie je n’ai pas ; homa signifie fièvre.'},
        {type:'text',question:'Complète : « le rhume »',prompt:'___',accepted:['mafua'],solution:'mafua',explanation:'Mafua signifie le rhume.'},
        {type:'text',question:'Traduis : « les symptômes »',prompt:'___',accepted:['dalili'],solution:'dalili',explanation:'Dalili signifie les symptômes.'},
        {type:'choice',question:'Quel marqueur exprime le passé ?',options:['-li-','-ta-','-na-'],accepted:['-li-'],explanation:'-li- marque le passé.'}
      ]
    }
  }
};
