export const albanianA1Lessons = {
  A1: {
    1: {
      title:'Udhëtimi me autobus', setting:'Blerja e një bilete për në Shkodër',
      dialogue:[
        {speaker:'Pasagjeri',original:'Mirëmëngjes. Dua një biletë për në Shkodër.',latin:'Mirëmëngjes. Doua një biletë për në Shkodër.',fr:'Bonjour. Je voudrais un billet pour Shkodër.'},
        {speaker:'Shoferi',original:'Për sot apo për nesër?',latin:'Për sot apo për nesër?',fr:'Pour aujourd’hui ou pour demain ?'},
        {speaker:'Pasagjeri',original:'Për sot, në orën dhjetë.',latin:'Për sot, në orën dhyetë.',fr:'Pour aujourd’hui, à dix heures.'},
        {speaker:'Shoferi',original:'Autobusi niset nga stacioni qendror.',latin:'Autobousi niset nga stacioni qendror.',fr:'Le bus part de la gare routière centrale.'},
        {speaker:'Pasagjeri',original:'Sa zgjat udhëtimi?',latin:'Sa zgjat oudhëtimi?',fr:'Combien de temps dure le trajet ?'},
        {speaker:'Shoferi',original:'Rreth dy orë e gjysmë, nëse nuk ka trafik.',latin:'Rreth dy orë e gyzmë, nëse nouk ka trafik.',fr:'Environ deux heures et demie, s’il n’y a pas de circulation.'},
        {speaker:'Pasagjeri',original:'A ndaloni gjatë rrugës?',latin:'A ndaloni gjatë rrougës?',fr:'Faites-vous un arrêt en route ?'},
        {speaker:'Shoferi',original:'Po, bëjmë një pushim prej pesëmbëdhjetë minutash.',latin:'Po, bëymë një pouchim pre ypesëmbëdhyetë minutash.',fr:'Oui, nous faisons une pause de quinze minutes.'},
        {speaker:'Pasagjeri',original:'Shumë mirë. Sa kushton bileta?',latin:'Shoumë mirë. Sa kouston bileta?',fr:'Très bien. Combien coûte le billet ?'},
        {speaker:'Shoferi',original:'Tetëqind lekë. Udhëtim të mbarë!',latin:'Tetëqind lekë. Oudhëtim të mbarë!',fr:'Huit cents lekë. Bon voyage !'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec dua',example:'Dua një biletë për në Shkodër.',explanation:'Dua signifie « je veux ». Dans une demande polie, on peut employer dëshiroj.'},
        {title:'Exprimer une destination avec për në',example:'Për në Shkodër.',explanation:'Për në introduit une destination : vers / pour aller à.'},
        {title:'Exprimer une durée avec sa zgjat',example:'Sa zgjat udhëtimi?',explanation:'Sa zgjat signifie « combien de temps dure ? ». Zgjat est la troisième personne du singulier de zgjas.'},
        {title:'Exprimer une condition avec nëse',example:'Nëse nuk ka trafik.',explanation:'Nëse signifie si et introduit une condition.'},
        {title:'Exprimer une durée de pause avec prej',example:'Një pushim prej pesëmbëdhjetë minutash.',explanation:'Prej introduit une quantité ou une durée : « d’une durée de ».'}
      ],
      vocabulary:[
        {term:'udhëtim',latin:'oudhëtim',meaning:'le voyage, le trajet',kind:'Nom masculin'},
        {term:'biletë',latin:'biletë',meaning:'le billet',kind:'Nom féminin'},
        {term:'autobus',latin:'autobous',meaning:'le bus',kind:'Nom masculin'},
        {term:'stacion',latin:'stasyon',meaning:'la gare, la station',kind:'Nom masculin'},
        {term:'qendror',latin:'qendror',meaning:'central',kind:'Adjectif'},
        {term:'të zgjasë',latin:'të zgjase',meaning:'durer',kind:'Verbe'},
        {term:'trafik',latin:'trafik',meaning:'la circulation',kind:'Nom masculin'},
        {term:'rrugë',latin:'rrugë',meaning:'la route',kind:'Nom féminin'},
        {term:'pushim',latin:'pushim',meaning:'la pause, le repos',kind:'Nom masculin'},
        {term:'i mbarë',latin:'i mbarë',meaning:'bon (dans un souhait)',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « combien de temps dure ? » ?',options:['Sa zgjat?','Sa kushton?','Ku është?'],accepted:['Sa zgjat?'],explanation:'Sa zgjat demande la durée.'},
        {type:'text',question:'Complète : « le billet »',prompt:'___',accepted:['biletë'],solution:'biletë',explanation:'Biletë signifie billet.'},
        {type:'text',question:'Traduis : « la pause »',prompt:'___',accepted:['pushim'],solution:'pushim',explanation:'Pushim signifie pause ou repos.'},
        {type:'choice',question:'Que signifie nëse ?',options:['Si','Parce que','Quand'],accepted:['Si'],explanation:'Nëse introduit une condition.'}
      ]
    },
    2: {
      title:'Një ditë në punë', setting:'Parler de son travail',
      dialogue:[
        {speaker:'Elira',original:'Ku punon tani?',latin:'Kou pounon tani?',fr:'Où travailles-tu maintenant ?'},
        {speaker:'Dritan',original:'Punoj në një kompani të vogël në qendër.',latin:'Pounoy në një kompani të vogël në qendër.',fr:'Je travaille dans une petite entreprise au centre.'},
        {speaker:'Elira',original:'Çfarë pune bën?',latin:'Tchfarë poune bën?',fr:'Quel travail fais-tu ?'},
        {speaker:'Dritan',original:'Jam inxhinier dhe merrem me projekte të reja.',latin:'Yam inxhinier dhe merrem me projekte të reya.',fr:'Je suis ingénieur et je m’occupe de nouveaux projets.'},
        {speaker:'Elira',original:'A të pëlqen puna?',latin:'A të pëlqen pouna?',fr:'Aimes-tu ton travail ?'},
        {speaker:'Dritan',original:'Po, sepse mësoj gjëra të reja çdo ditë.',latin:'Po, sepse mësoy gjëra të reya tchdo ditë.',fr:'Oui, parce que j’apprends de nouvelles choses chaque jour.'},
        {speaker:'Elira',original:'Në çfarë ore fillon punën?',latin:'Në tchfarë ore fillon punën?',fr:'À quelle heure commences-tu le travail ?'},
        {speaker:'Dritan',original:'Filloj në orën tetë dhe mbaroj në katër.',latin:'Filloy në orën tetë dhe mbaroy në katër.',fr:'Je commence à huit heures et je termine à quatre heures.'},
        {speaker:'Elira',original:'A punon edhe të shtunën?',latin:'A pounon edhe të shtounën?',fr:'Travailles-tu aussi le samedi ?'},
        {speaker:'Dritan',original:'Jo, fundjavën e kaloj me familjen.',latin:'Yo, foundyavën e kaloy me familjen.',fr:'Non, je passe le week-end avec ma famille.'}
      ],
      grammar:[
        {title:'Parler d’un emploi avec punoj në',example:'Punoj në një kompani.',explanation:'Punoj est la première personne du singulier de punoj, travailler. Në introduit le lieu.'},
        {title:'Exprimer une activité avec merrem me',example:'Merrem me projekte të reja.',explanation:'Merrem me signifie « je m’occupe de ». Me est suivi du nom ou de l’activité.'},
        {title:'Exprimer un goût avec më pëlqen',example:'Më pëlqen puna.',explanation:'Më pëlqen signifie « le travail me plaît ». Le pronom më correspond à « à moi ».'},
        {title:'Exprimer une cause avec sepse',example:'Sepse mësoj gjëra të reja.',explanation:'Sepse signifie parce que et introduit une explication.'},
        {title:'Exprimer une fréquence avec çdo',example:'Çdo ditë.',explanation:'Çdo signifie chaque et est suivi d’un nom au singulier.'}
      ],
      vocabulary:[
        {term:'punë',latin:'punë',meaning:'le travail',kind:'Nom féminin'},
        {term:'kompani',latin:'kompani',meaning:'l’entreprise',kind:'Nom féminin'},
        {term:'i vogël',latin:'i vogël',meaning:'petit',kind:'Adjectif'},
        {term:'inxhinier',latin:'inxhinier',meaning:'l’ingénieur',kind:'Nom masculin'},
        {term:'projekti',latin:'projekti',meaning:'le projet',kind:'Nom masculin'},
        {term:'i ri',latin:'i ri',meaning:'nouveau, jeune',kind:'Adjectif'},
        {term:'të pëlqejë',latin:'të pëlqejë',meaning:'plaire',kind:'Verbe'},
        {term:'të mësoj',latin:'të mësoy',meaning:'apprendre',kind:'Verbe'},
        {term:'të filloj',latin:'të filloy',meaning:'commencer',kind:'Verbe'},
        {term:'fundjavë',latin:'foundyavë',meaning:'le week-end',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « je m’occupe de » ?',options:['merrem me','më pëlqen','punoj në'],accepted:['merrem me'],explanation:'Merrem me signifie s’occuper de.'},
        {type:'text',question:'Complète : « le travail »',prompt:'___',accepted:['punë'],solution:'punë',explanation:'Punë signifie travail.'},
        {type:'text',question:'Traduis : « chaque jour »',prompt:'çdo ___',accepted:['ditë'],solution:'ditë',explanation:'Çdo ditë signifie chaque jour.'},
        {type:'choice',question:'Que signifie sepse ?',options:['Parce que','Mais','Ensuite'],accepted:['Parce que'],explanation:'Sepse introduit une cause.'}
      ]
    },
    3: {
      title:'Në restorant', setting:'Commander un repas traditionnel',
      dialogue:[
        {speaker:'Kamerierja',original:'Mirë se erdhët! A keni zgjedhur?',latin:'Mirë se erdhët! A keni zgjedhour?',fr:'Bienvenue ! Avez-vous choisi ?'},
        {speaker:'Klienti',original:'Po. Do të doja një tavë kosi.',latin:'Po. Do të doya një tavë kosi.',fr:'Oui. Je voudrais un tavë kosi.'},
        {speaker:'Kamerierja',original:'Dëshironi edhe sallatë?',latin:'Dëshironi edhe sallatë?',fr:'Voulez-vous aussi une salade ?'},
        {speaker:'Klienti',original:'Po, një sallatë të vogël, ju lutem.',latin:'Po, një sallatë të vogël, you loutem.',fr:'Oui, une petite salade, s’il vous plaît.'},
        {speaker:'Kamerierja',original:'Çfarë dëshironi për të pirë?',latin:'Tchfarë dëshironi për të pirë?',fr:'Que souhaitez-vous boire ?'},
        {speaker:'Klienti',original:'Një ujë pa gaz dhe një gotë verë.',latin:'Një oujë pa gaz dhe një gotë verë.',fr:'Une eau plate et un verre de vin.'},
        {speaker:'Kamerierja',original:'Në rregull. Ushqimi do të jetë gati për dhjetë minuta.',latin:'Në rregoull. Oushqimi do të jetë gati për dhjetë minuta.',fr:'Très bien. Le repas sera prêt dans dix minutes.'},
        {speaker:'Klienti',original:'A mund të paguaj me kartë?',latin:'A mound të pagouay me kartë?',fr:'Puis-je payer par carte ?'},
        {speaker:'Kamerierja',original:'Sigurisht. Mund të paguani te arka.',latin:'Sigourisht. Mound të pagouani te arka.',fr:'Bien sûr. Vous pouvez payer à la caisse.'},
        {speaker:'Klienti',original:'Faleminderit. Mezi pres ta provoj!',latin:'Faleminderit. Mezi pres ta provey!',fr:'Merci. J’ai hâte de le goûter !'}
      ],
      grammar:[
        {title:'Commander avec do të doja',example:'Do të doja një tavë kosi.',explanation:'Do të doja est une forme conditionnelle polie : « je voudrais ».'},
        {title:'Exprimer un souhait avec dëshiroj',example:'Çfarë dëshironi për të pirë?',explanation:'Dëshironi est la forme de politesse de dëshiroj.'},
        {title:'Exprimer le futur avec do të',example:'Ushqimi do të jetë gati.',explanation:'Do të + verbe forme le futur : sera prêt.'},
        {title:'Exprimer une possibilité avec mund të',example:'Mund të paguani me kartë.',explanation:'Mund të signifie pouvoir / être autorisé à et est suivi du verbe.'},
        {title:'Exprimer une attente avec mezi pres',example:'Mezi pres ta provoj.',explanation:'Mezi pres signifie « j’ai hâte ». Ta reprend l’objet direct défini.'}
      ],
      vocabulary:[
        {term:'restorant',latin:'restorant',meaning:'le restaurant',kind:'Nom masculin'},
        {term:'zgjedhur',latin:'zgjedhour',meaning:'choisi',kind:'Participe'},
        {term:'tavë kosi',latin:'tavë kosi',meaning:'plat albanais au yaourt et à l’agneau',kind:'Expression'},
        {term:'sallatë',latin:'sallatë',meaning:'la salade',kind:'Nom féminin'},
        {term:'për të pirë',latin:'për të pirë',meaning:'à boire',kind:'Expression'},
        {term:'pa gaz',latin:'pa gaz',meaning:'sans gaz, plate',kind:'Expression'},
        {term:'verë',latin:'verë',meaning:'le vin',kind:'Nom féminin'},
        {term:'ushqim',latin:'oushqim',meaning:'la nourriture',kind:'Nom masculin'},
        {term:'arka',latin:'arka',meaning:'la caisse',kind:'Nom féminin'},
        {term:'mezi pres',latin:'mezi pres',meaning:'j’ai hâte',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule signifie « je voudrais » ?',options:['do të doja','mund të','mezi pres'],accepted:['do të doja'],explanation:'Do të doja est une forme polie au conditionnel.'},
        {type:'text',question:'Complète : « la salade »',prompt:'___',accepted:['sallatë'],solution:'sallatë',explanation:'Sallatë signifie salade.'},
        {type:'text',question:'Traduis : « j’ai hâte »',prompt:'___ ___',accepted:['mezi pres'],solution:'mezi pres',explanation:'Mezi pres signifie j’ai hâte.'},
        {type:'choice',question:'Quel marqueur forme le futur ?',options:['do të','a','pa'],accepted:['do të'],explanation:'Do të forme le futur.'}
      ]
    },
    4: {
      title:'Blerje në qytet', setting:'Acheter des vêtements',
      dialogue:[
        {speaker:'Klientja',original:'Mirëdita. Po kërkoj një xhaketë për dimër.',latin:'Mirëdita. Po kërkoy një xhaketë për dimër.',fr:'Bonjour. Je cherche une veste pour l’hiver.'},
        {speaker:'Shitësja',original:'Çfarë ngjyre preferoni?',latin:'Tchfarë ngjyre preferoni?',fr:'Quelle couleur préférez-vous ?'},
        {speaker:'Klientja',original:'E zezë ose blu e errët.',latin:'E zezë ose blu e errët.',fr:'Noire ou bleu foncé.'},
        {speaker:'Shitësja',original:'Kemi këtë model në të dyja ngjyrat.',latin:'Kemi këtë model në të dyya ngjyrat.',fr:'Nous avons ce modèle dans les deux couleurs.'},
        {speaker:'Klientja',original:'A mund ta provoj?',latin:'A mound ta provey?',fr:'Puis-je l’essayer ?'},
        {speaker:'Shitësja',original:'Sigurisht. Dhoma e provës është atje.',latin:'Sigourisht. Dhoma e provës është atye.',fr:'Bien sûr. La cabine d’essayage est là-bas.'},
        {speaker:'Klientja',original:'Më pëlqen, por është pak e madhe.',latin:'Më pëlqen, por është pak e madhe.',fr:'Elle me plaît, mais elle est un peu grande.'},
        {speaker:'Shitësja',original:'Mund t’ju sjell një madhësi më të vogël.',latin:'Mound tyou syell një madhësi më të vogël.',fr:'Je peux vous apporter une taille plus petite.'},
        {speaker:'Klientja',original:'Po, ju lutem. Sa kushton?',latin:'Po, you loutem. Sa kouston?',fr:'Oui, s’il vous plaît. Combien coûte-t-elle ?'},
        {speaker:'Shitësja',original:'Pesë mijë lekë, por sot ka një zbritje.',latin:'Pesë miyë lekë, por sot ka një zbritye.',fr:'Cinq mille lekë, mais aujourd’hui il y a une réduction.'}
      ],
      grammar:[
        {title:'Exprimer une recherche en cours avec po + verbe',example:'Po kërkoj një xhaketë.',explanation:'Po placé avant le verbe marque une action en cours ou actuelle.'},
        {title:'Exprimer une préférence avec preferoj',example:'Çfarë ngjyre preferoni?',explanation:'Preferoni est la forme de politesse de preferoj.'},
        {title:'Demander la permission avec a mund ta',example:'A mund ta provoj?',explanation:'A mund të demande une permission. Ta reprend l’objet défini.'},
        {title:'Exprimer un goût avec më pëlqen',example:'Më pëlqen kjo xhaketë.',explanation:'Më pëlqen signifie « cela me plaît ». Le sujet de la phrase est la chose appréciée.'},
        {title:'Comparer avec më + adjectif',example:'Një madhësi më të vogël.',explanation:'Më + adjectif forme le comparatif : plus petit, plus grand, etc.'}
      ],
      vocabulary:[
        {term:'xhaketë',latin:'xhaketë',meaning:'la veste',kind:'Nom féminin'},
        {term:'dimër',latin:'dimër',meaning:'l’hiver',kind:'Nom masculin'},
        {term:'ngjyrë',latin:'ngjyrë',meaning:'la couleur',kind:'Nom féminin'},
        {term:'i errët',latin:'i errët',meaning:'foncé',kind:'Adjectif'},
        {term:'model',latin:'model',meaning:'le modèle',kind:'Nom masculin'},
        {term:'dhomë prove',latin:'dhomë prove',meaning:'la cabine d’essayage',kind:'Expression'},
        {term:'i madh',latin:'i madh',meaning:'grand',kind:'Adjectif'},
        {term:'madhësi',latin:'madhësi',meaning:'la taille',kind:'Nom féminin'},
        {term:'i vogël',latin:'i vogël',meaning:'petit',kind:'Adjectif'},
        {term:'zbritje',latin:'zbritje',meaning:'la réduction',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « je cherche » ?',options:['po kërkoj','më pëlqen','do të doja'],accepted:['po kërkoj'],explanation:'Po kërkoj exprime une action en cours : je cherche.'},
        {type:'text',question:'Complète : « la couleur »',prompt:'___',accepted:['ngjyrë'],solution:'ngjyrë',explanation:'Ngjyrë signifie couleur.'},
        {type:'text',question:'Traduis : « la réduction »',prompt:'___',accepted:['zbritje'],solution:'zbritje',explanation:'Zbritje signifie réduction.'},
        {type:'choice',question:'Comment forme-t-on le comparatif ?',options:['më + adjectif','do të + adjectif','pa + adjectif'],accepted:['më + adjectif'],explanation:'Më + adjectif signifie plus…'}
      ]
    },
    5: {
      title:'Planet për fundjavën', setting:'Organiser une sortie le week-end',
      dialogue:[
        {speaker:'Arben',original:'Çfarë do të bësh këtë fundjavë?',latin:'Tchfarë do të bësh këtë foundyavë?',fr:'Que vas-tu faire ce week-end ?'},
        {speaker:'Mira',original:'Dua të shkoj në mal me disa miq.',latin:'Doua të shkoy në mal me disa miq.',fr:'Je veux aller à la montagne avec quelques amis.'},
        {speaker:'Arben',original:'Sa bukur! Kur do të niseni?',latin:'Sa boukour! Kour do të niseni?',fr:'Super ! Quand partirez-vous ?'},
        {speaker:'Mira',original:'Të shtunën në mëngjes, rreth orës shtatë.',latin:'Të shtounën në mëngjes, rreth orës shtatë.',fr:'Samedi matin, vers sept heures.'},
        {speaker:'Arben',original:'A do të ktheheni të dielën?',latin:'A do të ktheheni të dielën?',fr:'Reviendrez-vous dimanche ?'},
        {speaker:'Mira',original:'Po, pasdite. Do të bëjmë një shëtitje dhe do të hamë drekë atje.',latin:'Po, pasdite. Do të bëymë një shëtitje dhe do të hamë drekë atye.',fr:'Oui, l’après-midi. Nous ferons une promenade et déjeunerons là-bas.'},
        {speaker:'Arben',original:'Do të jetë ftohtë në mal. Merrni rroba të ngrohta.',latin:'Do të yete ftohtë në mal. Merrni roba të ngrohta.',fr:'Il fera froid à la montagne. Prenez des vêtements chauds.'},
        {speaker:'Mira',original:'Faleminderit për këshillën. Do të marr edhe një xhaketë.',latin:'Faleminderit për këshillën. Do të marr edhe një xhaketë.',fr:'Merci pour le conseil. Je prendrai aussi une veste.'},
        {speaker:'Arben',original:'Shpresoj të kaloni një fundjavë të bukur!',latin:'Shpresoy të kaloni një foundyavë të boukour!',fr:'J’espère que vous passerez un bon week-end !'},
        {speaker:'Mira',original:'Faleminderit! Do të të tregoj si shkoi.',latin:'Faleminderit! Do të të tregoy si shkoy.',fr:'Merci ! Je te raconterai comment cela s’est passé.'}
      ],
      grammar:[
        {title:'Exprimer un projet avec do të + verbe',example:'Do të shkoj në mal.',explanation:'Do të + forme verbale exprime le futur ou un projet.'},
        {title:'Exprimer une obligation ou un souhait avec dua të',example:'Dua të shkoj me miq.',explanation:'Dua të signifie vouloir faire quelque chose et est suivi du subjonctif.'},
        {title:'Exprimer une date avec të shtunën',example:'Të shtunën në mëngjes.',explanation:'Të shtunën signifie samedi. Në mëngjes signifie le matin.'},
        {title:'Exprimer une recommandation avec merrni',example:'Merrni rroba të ngrohta.',explanation:'Merrni est l’impératif poli ou pluriel de marr : prendre.'},
        {title:'Exprimer un espoir avec shpresoj të',example:'Shpresoj të kaloni mirë.',explanation:'Shpresoj të signifie « j’espère que ». Il est suivi du subjonctif.'}
      ],
      vocabulary:[
        {term:'fundjavë',latin:'foundyavë',meaning:'le week-end',kind:'Nom féminin'},
        {term:'mal',latin:'mal',meaning:'la montagne',kind:'Nom masculin'},
        {term:'mik',latin:'mik',meaning:'l’ami',kind:'Nom masculin'},
        {term:'të nisem',latin:'të nisam',meaning:'partir',kind:'Verbe'},
        {term:'të kthehem',latin:'të kthehem',meaning:'revenir',kind:'Verbe pronominal'},
        {term:'pasdite',latin:'pasdite',meaning:'l’après-midi',kind:'Adverbe'},
        {term:'shëtitje',latin:'shëtitje',meaning:'la promenade',kind:'Nom féminin'},
        {term:'ftohtë',latin:'ftohtë',meaning:'froid',kind:'Adjectif'},
        {term:'rroba',latin:'rroba',meaning:'les vêtements',kind:'Nom pluriel'},
        {term:'këshillë',latin:'këshillë',meaning:'le conseil',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle structure exprime le futur ?',options:['do të + verbe','po + verbe','më + adjectif'],accepted:['do të + verbe'],explanation:'Do të marque le futur.'},
        {type:'text',question:'Complète : « la montagne »',prompt:'___',accepted:['mal'],solution:'mal',explanation:'Mal signifie montagne.'},
        {type:'text',question:'Traduis : « les vêtements »',prompt:'___',accepted:['rroba'],solution:'rroba',explanation:'Rroba signifie vêtements.'},
        {type:'choice',question:'Que signifie shpresoj të ?',options:['J’espère que','Je dois','Je préfère'],accepted:['J’espère que'],explanation:'Shpresoj të introduit un espoir.'}
      ]
    }
  }
};
