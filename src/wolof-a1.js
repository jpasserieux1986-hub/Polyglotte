export const wolofA1Lessons = {
  A1: {
    1: {
      title:'Ci aeroport bi', setting:'Arriver à l’aéroport Blaise-Diagne',
      dialogue:[
        {speaker:'Xëx-na',original:'Salaam aleekum. Fan la biro bagages bi?',latin:'Salaam aleekum. Fan la biro bagages bi?',fr:'Bonjour. Où se trouve le bureau des bagages ?'},
        {speaker:'Jàppalekat',original:'Maalekum salaam. Fii la, ci wetu porte bi.',latin:'Maalekum salaam. Fii la, ci wetu porte bi.',fr:'Bonjour. C’est ici, à côté de la porte.'},
        {speaker:'Xëx-na',original:'Jërëjëf. Sama valise amul ci tapis bi.',latin:'Jërëjëf. Sama valise amul ci tapis bi.',fr:'Merci. Ma valise n’est pas sur le tapis.'},
        {speaker:'Jàppalekat',original:'Ndax am nga numéro bagage bi?',latin:'Ndax am nga numéro bagage bi?',fr:'Avez-vous le numéro du bagage ?'},
        {speaker:'Xëx-na',original:'Waaw, mooy numéro ci sama ticket bi.',latin:'Waaw, mooy numéro ci sama ticket bi.',fr:'Oui, il est sur mon billet.'},
        {speaker:'Jàppalekat',original:'Jox ma ko, ma seet.',latin:'Jox ma ko, ma seet.',fr:'Donnez-le-moi, je vais vérifier.'},
        {speaker:'Xëx-na',original:'Ndax dinañu ko gis?',latin:'Ndax dinañu ko gis?',fr:'Est-ce qu’on va le retrouver ?'},
        {speaker:'Jàppalekat',original:'Dinañu seet ci biro bagages yi.',latin:'Dinañu seet ci biro bagages yi.',fr:'Nous allons chercher au service des bagages.'},
        {speaker:'Xëx-na',original:'Baax na. Naka laay def su fekkee ne gisunu ko?',latin:'Baax na. Naka laay def su fekkee ne gisunu ko?',fr:'D’accord. Que dois-je faire si on ne le retrouve pas ?'},
        {speaker:'Jàppalekat',original:'Bindal sa tur ak sa telefon. Dinañu la woow bu ñu ko gisee.',latin:'Bindal sa tur ak sa telefon. Dinañu la woow bu ñu ko gisee.',fr:'Écrivez votre nom et votre téléphone. Nous vous appellerons quand nous l’aurons retrouvé.'}
      ],
      grammar:[
        {title:'Demander un lieu avec fan la',example:'Fan la biro bagages bi?',explanation:'Fan demande où se trouve un lieu. La structure place le repère après fan.'},
        {title:'Exprimer la possession avec sama',example:'Sama valise.',explanation:'Sama signifie « mon / ma ». Il précède le nom possédé.'},
        {title:'Poser une question avec ndax',example:'Ndax am nga numéro bi?',explanation:'Ndax introduit une question fermée. Am nga signifie « as-tu / avez-vous ».'},
        {title:'Demander de donner avec jox ma ko',example:'Jox ma ko.',explanation:'Jox signifie donner ; ma signifie à moi et ko le/la. L’expression veut dire « donnez-le-moi ».'},
        {title:'Exprimer le futur pluriel avec dinañu',example:'Dinañu la woow.',explanation:'Dinañu marque le futur à la troisième personne du pluriel : « ils / nous allons… » selon le contexte.'}
      ],
      vocabulary:[
        {term:'aeroport',latin:'aeroport',meaning:'l’aéroport',kind:'Nom emprunté'},
        {term:'bagages',latin:'bagages',meaning:'les bagages',kind:'Nom emprunté'},
        {term:'valise',latin:'valise',meaning:'la valise',kind:'Nom emprunté'},
        {term:'tapis',latin:'tapis',meaning:'le tapis à bagages',kind:'Nom emprunté'},
        {term:'numéro',latin:'numéro',meaning:'le numéro',kind:'Nom emprunté'},
        {term:'ticket',latin:'ticket',meaning:'le billet',kind:'Nom emprunté'},
        {term:'seet',latin:'seet',meaning:'chercher, vérifier',kind:'Verbe'},
        {term:'gis',latin:'gis',meaning:'voir, trouver',kind:'Verbe'},
        {term:'bind',latin:'bind',meaning:'écrire',kind:'Verbe'},
        {term:'woow',latin:'woow',meaning:'appeler',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « où » ?',options:['fan','sama','jox'],accepted:['fan'],explanation:'Fan sert à demander un lieu.'},
        {type:'text',question:'Complète : « ma valise »',prompt:'___ valise',accepted:['sama'],solution:'sama',explanation:'Sama signifie mon ou ma.'},
        {type:'text',question:'Traduis : « écrire »',prompt:'___',accepted:['bind'],solution:'bind',explanation:'Bind signifie écrire.'},
        {type:'choice',question:'Que signifie jox ma ko ?',options:['Donnez-le-moi','Cherchez-le','Appelez-moi'],accepted:['Donnez-le-moi'],explanation:'Jox signifie donner, ma à moi, ko le/la.'}
      ]
    },
    2: {
      title:'Jottali ci xaalis ak waxtu', setting:'Organiser une rencontre avec un ami',
      dialogue:[
        {speaker:'Saliou',original:'Ndax am nga waxtu tey ci ngoon?',latin:'Ndax am nga waxtu tey ci ngoon?',fr:'As-tu du temps aujourd’hui en fin d’après-midi ?'},
        {speaker:'Mame',original:'Waaw, am naa waxtu. Lu tax?',latin:'Waaw, am naa waxtu. Lu tax?',fr:'Oui, j’ai du temps. Pourquoi ?'},
        {speaker:'Saliou',original:'Dama bëgg ñu daje ci café bi.',latin:'Dama bëgg ñu daje ci café bi.',fr:'J’aimerais que nous nous retrouvions au café.'},
        {speaker:'Mame',original:'Ci ban waxtu?',latin:'Ci ban waxtu?',fr:'À quelle heure ?'},
        {speaker:'Saliou',original:'Ci juróom-benni waxtu ak genn-wàll.',latin:'Ci juróom-benni waxtu ak genn-wàll.',fr:'À cinq heures et demie.'},
        {speaker:'Mame',original:'Baax na, waaye dama war a génn ci juróom-ñett waxtu.',latin:'Baax na, waaye dama war a génn ci juróom-ñett waxtu.',fr:'D’accord, mais je dois partir à trois heures.'},
        {speaker:'Saliou',original:'Amul solo. Dinañu waxtaan lu gaaw.',latin:'Amul solo. Dinañu waxtaan lu gaaw.',fr:'Ce n’est pas grave. Nous discuterons brièvement.'},
        {speaker:'Mame',original:'Ndax bëgg nga naan café walla ataya?',latin:'Ndax bëgg nga naan café walla ataya?',fr:'Veux-tu boire un café ou de l’ataya ?'},
        {speaker:'Saliou',original:'Ataya laa bëgg. Dama bëgg ko lool.',latin:'Ataya laa bëgg. Dama bëgg ko lool.',fr:'Je voudrais de l’ataya. J’aime beaucoup ça.'},
        {speaker:'Mame',original:'Baax na. Ba ci kanam!',latin:'Baax na. Ba ci kanam!',fr:'Très bien. À tout à l’heure !'}
      ],
      grammar:[
        {title:'Situer un moment avec tey ci ngoon',example:'Tey ci ngoon.',explanation:'Tey signifie aujourd’hui ; ci ngoon situe le moment en fin d’après-midi ou le soir.'},
        {title:'Exprimer une disponibilité avec am naa',example:'Am naa waxtu.',explanation:'Am naa signifie « j’ai ». La terminaison naa marque ici la première personne.'},
        {title:'Proposer une rencontre avec ñu daje',example:'Dama bëgg ñu daje.',explanation:'Daje signifie se rencontrer. Ñu marque ici « nous » dans la proposition souhaitée.'},
        {title:'Exprimer une obligation avec war a',example:'Dama war a génn.',explanation:'War a signifie devoir. Il est suivi du verbe à la forme de base.'},
        {title:'Exprimer une alternative avec walla',example:'Café walla ataya?',explanation:'Walla signifie « ou » et introduit une alternative.'}
      ],
      vocabulary:[
        {term:'waxtu',latin:'waxtu',meaning:'le temps, l’heure',kind:'Nom'},
        {term:'tey',latin:'tey',meaning:'aujourd’hui',kind:'Adverbe'},
        {term:'ngoon',latin:'ngoon',meaning:'l’après-midi, le soir',kind:'Nom'},
        {term:'daje',latin:'daje',meaning:'se rencontrer',kind:'Verbe'},
        {term:'café',latin:'café',meaning:'le café',kind:'Nom emprunté'},
        {term:'génn',latin:'génn',meaning:'sortir',kind:'Verbe'},
        {term:'waxtaan',latin:'waxtaan',meaning:'discuter, conversation',kind:'Verbe / nom'},
        {term:'gaaw',latin:'gaaw',meaning:'rapide, brièvement',kind:'Adjectif / adverbe'},
        {term:'ataya',latin:'ataya',meaning:'thé traditionnel sénégalais',kind:'Nom'},
        {term:'walla',latin:'walla',meaning:'ou',kind:'Conjonction'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « aujourd’hui » ?',options:['tey','ngoon','waxtu'],accepted:['tey'],explanation:'Tey signifie aujourd’hui.'},
        {type:'text',question:'Complète : « J’ai du temps. »',prompt:'Am ___ waxtu.',accepted:['naa'],solution:'naa',explanation:'Am naa signifie j’ai.'},
        {type:'text',question:'Traduis : « ou »',prompt:'___',accepted:['walla'],solution:'walla',explanation:'Walla introduit une alternative.'},
        {type:'choice',question:'Que signifie dama war a génn ?',options:['Je dois sortir','Je veux dormir','Je vais arriver'],accepted:['Je dois sortir'],explanation:'War a exprime l’obligation.'}
      ]
    },
    3: {
      title:'Ci kër sama xarit', setting:'Rendre visite à un ami',
      dialogue:[
        {speaker:'Fatou',original:'Dalal ak jàmm ci sama kër!',latin:'Dalal ak jàmm ci sama kër!',fr:'Bienvenue chez moi !'},
        {speaker:'Aminata',original:'Jërëjëf. Kër gi rafet na lool.',latin:'Jërëjëf. Kër gi rafet na lool.',fr:'Merci. Ta maison est très belle.'},
        {speaker:'Fatou',original:'Tëddal sa yére ci kaw tool bi.',latin:'Tëddal sa yére ci kaw tool bi.',fr:'Pose tes affaires sur la table.'},
        {speaker:'Aminata',original:'Ndax sa waajur yi ñëw nañu?',latin:'Ndax sa waajur yi ñëw nañu?',fr:'Tes parents sont-ils arrivés ?'},
        {speaker:'Fatou',original:'Déedéet, ñu ngi ci këru sama mag.',latin:'Déedéet, ñu ngi ci kër u sama mag.',fr:'Non, ils sont chez mon aîné.'},
        {speaker:'Aminata',original:'Lan mooy sa liggéey léegi?',latin:'Lan mooy sa liggéey léegi?',fr:'Quel est ton travail maintenant ?'},
        {speaker:'Fatou',original:'Dama jàngale ci école bi.',latin:'Dama jàngale ci école bi.',fr:'J’enseigne à l’école.'},
        {speaker:'Aminata',original:'Baax na. Ndax bëgg nga liggéey bi?',latin:'Baax na. Ndax bëgg nga liggéey bi?',fr:'Très bien. Aimes-tu ton travail ?'},
        {speaker:'Fatou',original:'Waaw, dama bëgg jàngalekat yi ak xale yi.',latin:'Waaw, dama bëgg jàngalekat yi ak xale yi.',fr:'Oui, j’aime les enseignants et les enfants.'},
        {speaker:'Aminata',original:'Maa ngi sant ci sa teranga.',latin:'Maa ngi sant ci sa teranga.',fr:'Je te remercie pour ton hospitalité.'}
      ],
      grammar:[
        {title:'Souhaiter la bienvenue avec dalal ak jàmm',example:'Dalal ak jàmm ci sama kër!',explanation:'Formule d’accueil chaleureuse qui souhaite la paix à la personne qui arrive.'},
        {title:'Qualifier avec rafet na',example:'Kër gi rafet na lool.',explanation:'Rafet signifie beau. Na sert ici à former une phrase descriptive ; lool renforce le sens (« très »).'},
        {title:'Interroger sur une personne avec waajur yi',example:'Sa waajur yi ñëw nañu?',explanation:'Yi est un marqueur de pluriel défini après le nom. Sa signifie ton / ta.'},
        {title:'Demander une activité avec lan mooy',example:'Lan mooy sa liggéey?',explanation:'Lan signifie quoi. Lan mooy sert à demander l’identité ou la nature d’une chose.'},
        {title:'Exprimer la gratitude avec maa ngi sant',example:'Maa ngi sant ci sa teranga.',explanation:'Maa ngi sant signifie « je remercie ». Ci introduit ici le motif du remerciement.'}
      ],
      vocabulary:[
        {term:'dalal ak jàmm',latin:'dalal ak jàmm',meaning:'bienvenue',kind:'Expression'},
        {term:'kër',latin:'kër',meaning:'la maison',kind:'Nom'},
        {term:'rafet',latin:'rafet',meaning:'beau, joli',kind:'Adjectif'},
        {term:'waajur',latin:'waajur',meaning:'le parent',kind:'Nom'},
        {term:'mag',latin:'mag',meaning:'l’aîné, le grand frère/la grande sœur',kind:'Nom'},
        {term:'liggéey',latin:'liggéey',meaning:'le travail / travailler',kind:'Nom / verbe'},
        {term:'jàngale',latin:'jàngale',meaning:'enseigner',kind:'Verbe'},
        {term:'école',latin:'école',meaning:'l’école',kind:'Nom emprunté'},
        {term:'xale',latin:'xale',meaning:'l’enfant',kind:'Nom'},
        {term:'teranga',latin:'teranga',meaning:'l’hospitalité sénégalaise',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie teranga ?',options:['L’hospitalité','Le travail','La maison'],accepted:['L’hospitalité'],explanation:'Teranga désigne l’hospitalité, valeur culturelle importante au Sénégal.'},
        {type:'text',question:'Complète : « beau / joli »',prompt:'___',accepted:['rafet'],solution:'rafet',explanation:'Rafet signifie beau ou joli.'},
        {type:'text',question:'Traduis : « le travail »',prompt:'___',accepted:['liggéey'],solution:'liggéey',explanation:'Liggéey signifie le travail.'},
        {type:'choice',question:'Quel mot signifie « enfant » ?',options:['xale','mag','waajur'],accepted:['xale'],explanation:'Xale signifie enfant.'}
      ]
    },
    4: {
      title:'Ci taxi bi', setting:'Prendre un taxi en ville',
      dialogue:[
        {speaker:'Jàmbaar',original:'Taxi! Ndax mën nga ma yóbbu ci Plateau?',latin:'Taxi! Ndax mën nga ma yóbbu ci Plateau?',fr:'Taxi ! Pouvez-vous m’emmener au Plateau ?'},
        {speaker:'Dëkkandoo',original:'Waaw, duggal. Fan nga bëgg ma la teg?',latin:'Waaw, dugg al. Fan nga bëgg ma la teg?',fr:'Oui, montez. Où voulez-vous que je vous dépose ?'},
        {speaker:'Jàmbaar',original:'Teg ma ci wetu poste bi.',latin:'Teg ma ci wetu poste bi.',fr:'Déposez-moi près de la poste.'},
        {speaker:'Dëkkandoo',original:'Baax na. Ndax xam nga yoon wi?',latin:'Baax na. Ndax xam nga yoon wi?',fr:'D’accord. Connaissez-vous la route ?'},
        {speaker:'Jàmbaar',original:'Déedéet, waaye sama xarit ne ma ne yoon wi yomb na.',latin:'Déedéet, waaye sama xarit ne ma ne yoon wi yomb na.',fr:'Non, mais mon ami m’a dit que la route est facile.'},
        {speaker:'Dëkkandoo',original:'Dinañu jaar ci avenue bi, su fekkee ne trafic amul.',latin:'Dinañu jaar ci avenue bi, su fekkee ne trafic amul.',fr:'Nous passerons par l’avenue s’il n’y a pas d’embouteillage.'},
        {speaker:'Jàmbaar',original:'Ñaata la xaalis bi?',latin:'Ñaata la xaalis bi?',fr:'Combien coûte la course ?'},
        {speaker:'Dëkkandoo',original:'Ci xaalis bu tollu ci ñaar junni.',latin:'Ci xaalis bu tollu ci ñaar junni.',fr:'Environ deux mille francs.'},
        {speaker:'Jàmbaar',original:'Baax na, yóbbu ma foofu.',latin:'Baax na, yóbbu ma foofu.',fr:'D’accord, emmenez-moi là-bas.'},
        {speaker:'Dëkkandoo',original:'Nuyoo, nu ngi dem.',latin:'Nuyoo, nu ngi dem.',fr:'Très bien, nous partons.'}
      ],
      grammar:[
        {title:'Demander un service avec mën nga ma',example:'Mën nga ma yóbbu?',explanation:'Mën nga ma signifie « peux-tu / pouvez-vous me… ». Le verbe suit directement.'},
        {title:'Exprimer une destination avec ci',example:'Ci Plateau.',explanation:'Ci introduit le lieu où l’on va ou où l’on se trouve.'},
        {title:'Indiquer un point de dépose avec teg',example:'Teg ma ci wetu poste bi.',explanation:'Teg signifie poser ou déposer. Wetu signifie à côté de.'},
        {title:'Rapporter une parole avec ne',example:'Sama xarit ne ma ne…',explanation:'Ne introduit les paroles rapportées ou ce que quelqu’un a dit.'},
        {title:'Exprimer une condition avec su fekkee ne',example:'Su fekkee ne trafic amul.',explanation:'Su fekkee ne signifie « si / dans le cas où ». Il introduit une condition.'}
      ],
      vocabulary:[
        {term:'taxi',latin:'taxi',meaning:'le taxi',kind:'Nom emprunté'},
        {term:'yóbbu',latin:'yóbbu',meaning:'emmener, transporter',kind:'Verbe'},
        {term:'dugg',latin:'dugg',meaning:'entrer, monter',kind:'Verbe'},
        {term:'teg',latin:'teg',meaning:'poser, déposer',kind:'Verbe'},
        {term:'wetu',latin:'wetu',meaning:'à côté de',kind:'Préposition'},
        {term:'poste',latin:'poste',meaning:'la poste',kind:'Nom emprunté'},
        {term:'yoon',latin:'yoon',meaning:'la route',kind:'Nom'},
        {term:'trafic',latin:'trafic',meaning:'la circulation',kind:'Nom emprunté'},
        {term:'xaalis',latin:'xaalis',meaning:'l’argent',kind:'Nom'},
        {term:'tollu',latin:'tollu',meaning:'atteindre, s’élever à',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie yóbbu ?',options:['Emmener','Attendre','Acheter'],accepted:['Emmener'],explanation:'Yóbbu signifie emmener ou transporter.'},
        {type:'text',question:'Complète : « l’argent »',prompt:'___',accepted:['xaalis'],solution:'xaalis',explanation:'Xaalis signifie l’argent.'},
        {type:'text',question:'Traduis : « à côté de »',prompt:'___',accepted:['wetu'],solution:'wetu',explanation:'Wetu signifie à côté de.'},
        {type:'choice',question:'Que signifie su fekkee ne ?',options:['Si / dans le cas où','Parce que','Après'],accepted:['Si / dans le cas où'],explanation:'Su fekkee ne introduit une condition.'}
      ]
    },
    5: {
      title:'Jëfandikoo telefon bi', setting:'Téléphoner pour confirmer un rendez-vous',
      dialogue:[
        {speaker:'Moussa',original:'Salaam aleekum, maa ngi woo Awa.',latin:'Salaam aleekum, maa ngi woo Awa.',fr:'Bonjour, je voudrais parler à Awa.'},
        {speaker:'Awa',original:'Maa ngi nii. Kan mooy wax?',latin:'Maa ngi nii. Kan mooy wax?',fr:'Je suis là. Qui est à l’appareil ?'},
        {speaker:'Moussa',original:'Moussa la. Dama bëgg dëggal sunu rendez-vous.',latin:'Moussa la. Dama bëgg dëggal sunu rendez-vous.',fr:'C’est Moussa. Je voudrais confirmer notre rendez-vous.'},
        {speaker:'Awa',original:'Waaw, dinañu daje suba ci juróom-ñett waxtu.',latin:'Waaw, dinañu daje suba ci juróom-ñett waxtu.',fr:'Oui, nous nous retrouvons demain à trois heures.'},
        {speaker:'Moussa',original:'Ndax ci café bi ci wetu marché bi?',latin:'Ndax ci café bi ci wetu marché bi?',fr:'Au café près du marché ?'},
        {speaker:'Awa',original:'Waaw, foofu la. Su ma tarde, dinaa la telefon.',latin:'Waaw, foofu la. Su ma tarde, dinaa la telefon.',fr:'Oui, c’est là. Si je suis en retard, je t’appellerai.'},
        {speaker:'Moussa',original:'Baax na. Dinaa ñëw ci waxtu.',latin:'Baax na. Dinaa ñëw ci waxtu.',fr:'D’accord. Je viendrai à l’heure.'},
        {speaker:'Awa',original:'Bul fàtte, yóbbu sa dokument yi.',latin:'Bul fàtte, yóbbu sa dokument yi.',fr:'N’oublie pas d’apporter tes documents.'},
        {speaker:'Moussa',original:'Duma ko fàtte. Ba suba!',latin:'Duma ko fàtte. Ba suba!',fr:'Je ne l’oublierai pas. À demain !'},
        {speaker:'Awa',original:'Ba suba, jàmm ak yow.',latin:'Ba suba, jàmm ak yow.',fr:'À demain, que la paix soit avec toi.'}
      ],
      grammar:[
        {title:'Téléphoner avec maa ngi woo',example:'Maa ngi woo Awa.',explanation:'Woo signifie appeler ou demander quelqu’un au téléphone. Maa ngi présente l’action en cours.'},
        {title:'Demander l’identité avec kan mooy',example:'Kan mooy wax?',explanation:'Kan signifie « qui ». Kan mooy demande qui est la personne qui parle.'},
        {title:'Confirmer un rendez-vous avec dëggal',example:'Dama bëgg dëggal sunu rendez-vous.',explanation:'Dëggal signifie confirmer. Sunu signifie notre.'},
        {title:'Exprimer le futur avec dinaa',example:'Dinaa la telefon.',explanation:'Dinaa marque le futur à la première personne du singulier : « je vais / je ferai ».'},
        {title:'Donner une consigne négative avec bul',example:'Bul fàtte.',explanation:'Bul + verbe forme une interdiction ou un conseil négatif à une personne : « n’oublie pas ».'}
      ],
      vocabulary:[
        {term:'jëfandikoo',latin:'jëfandikoo',meaning:'utiliser',kind:'Verbe'},
        {term:'telefon',latin:'telefon',meaning:'le téléphone',kind:'Nom emprunté'},
        {term:'woo',latin:'woo',meaning:'appeler',kind:'Verbe'},
        {term:'kan',latin:'kan',meaning:'qui',kind:'Pronom interrogatif'},
        {term:'wax',latin:'wax',meaning:'parler, dire',kind:'Verbe'},
        {term:'dëggal',latin:'dëggal',meaning:'confirmer',kind:'Verbe'},
        {term:'sunu',latin:'sunu',meaning:'notre',kind:'Déterminant possessif'},
        {term:'suba',latin:'suba',meaning:'demain matin / demain',kind:'Adverbe'},
        {term:'tarde',latin:'tarde',meaning:'être en retard',kind:'Verbe emprunté'},
        {term:'dokument',latin:'dokument',meaning:'le document',kind:'Nom emprunté'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « qui » ?',options:['kan','fan','ñaata'],accepted:['kan'],explanation:'Kan est le pronom interrogatif qui.'},
        {type:'text',question:'Complète : « notre »',prompt:'___',accepted:['sunu'],solution:'sunu',explanation:'Sunu signifie notre.'},
        {type:'text',question:'Traduis : « demain »',prompt:'___',accepted:['suba'],solution:'suba',explanation:'Suba signifie demain.'},
        {type:'choice',question:'Quelle structure exprime un ordre négatif ?',options:['bul + verbe','dinaa + verbe','am na'],accepted:['bul + verbe'],explanation:'Bul + verbe signifie ne fais pas / n’oublie pas.'}
      ]
    }
  }
};
