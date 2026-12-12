export const dutchA2Lessons = {
  A2: {
    1: {
      title:'Een nieuwe baan', setting:'Parler d’un nouvel emploi',
      dialogue:[
        {speaker:'Emma',original:'Hoe bevalt je nieuwe baan?',latin:'Hou bevalt ye neuwe baan?',fr:'Comment te plaît ton nouvel emploi ?'},
        {speaker:'Thomas',original:'Heel goed. Mijn collega’s zijn vriendelijk en behulpzaam.',latin:'Heel khoot. Mayn kollekhaas zayn vrindelijk en behulpzaam.',fr:'Très bien. Mes collègues sont sympathiques et serviables.'},
        {speaker:'Emma',original:'Werk je elke dag op kantoor?',latin:'Werk ye elke dakh op kantoor?',fr:'Travailles-tu au bureau tous les jours ?'},
        {speaker:'Thomas',original:'Nee, ik werk twee dagen per week thuis.',latin:'Nay, ik werk tvee dakhən per week thoys.',fr:'Non, je travaille deux jours par semaine à la maison.'},
        {speaker:'Emma',original:'Dat lijkt me handig. Kun je je goed concentreren?',latin:'Dat laykt me handig. Kun ye ye khoot konsentreeren?',fr:'Cela me semble pratique. Arrives-tu à bien te concentrer ?'},
        {speaker:'Thomas',original:'Meestal wel, omdat het thuis rustiger is.',latin:'Meestal vel, omdat et thoys rustigher is.',fr:'La plupart du temps, oui, parce que c’est plus calme à la maison.'},
        {speaker:'Emma',original:'Mis je het contact met je collega’s niet?',latin:'Mis ye et kontakt met ye kollekhaas niet?',fr:'Le contact avec tes collègues ne te manque-t-il pas ?'},
        {speaker:'Thomas',original:'Soms wel. Daarom ga ik op dinsdag en donderdag naar kantoor.',latin:'Soms vel. Daarom kha ik op dinsdag en donderdag naar kantoor.',fr:'Parfois si. C’est pourquoi je vais au bureau le mardi et le jeudi.'},
        {speaker:'Emma',original:'Zo heb je een goede balans tussen werk en privé.',latin:'Zo hep ye een khoude balans tussen werk en privee.',fr:'Ainsi, tu as un bon équilibre entre travail et vie privée.'},
        {speaker:'Thomas',original:'Precies. Ik ben blij met deze regeling.',latin:'Preesays. Ik ben blay met deze regeling.',fr:'Exactement. Je suis content de cette organisation.'}
      ],
      grammar:[
        {title:'Exprimer une appréciation avec hoe bevalt',example:'Hoe bevalt je nieuwe baan?',explanation:'Bevallen signifie plaire / convenir. La chose appréciée est le sujet grammatical.'},
        {title:'Exprimer une fréquence avec per week',example:'Twee dagen per week.',explanation:'Per signifie par et introduit une fréquence ou une quantité.'},
        {title:'Exprimer une cause avec omdat',example:'Omdat het thuis rustiger is.',explanation:'Omdat signifie parce que. Dans cette subordonnée, le verbe conjugué se place à la fin.'},
        {title:'Exprimer une conséquence avec daarom',example:'Daarom ga ik naar kantoor.',explanation:'Daarom signifie c’est pourquoi. Il est suivi du verbe en deuxième position.'},
        {title:'Exprimer une opposition avec tussen… en…',example:'Tussen werk en privé.',explanation:'Tussen… en… signifie entre… et… et relie deux éléments.'}
      ],
      vocabulary:[
        {term:'baan',latin:'baan',meaning:'l’emploi',kind:'Nom'},
        {term:'collega',latin:'kollekha',meaning:'le collègue',kind:'Nom'},
        {term:'behulpzaam',latin:'behulpzaam',meaning:'serviable',kind:'Adjectif'},
        {term:'thuiswerken',latin:'thoyswerken',meaning:'télétravailler',kind:'Verbe'},
        {term:'handig',latin:'handikh',meaning:'pratique',kind:'Adjectif'},
        {term:'zich concentreren',latin:'zikh konsentreeren',meaning:'se concentrer',kind:'Verbe pronominal'},
        {term:'rustig',latin:'rustikh',meaning:'calme',kind:'Adjectif'},
        {term:'daarom',latin:'daarom',meaning:'c’est pourquoi',kind:'Adverbe'},
        {term:'balans',latin:'balans',meaning:'l’équilibre',kind:'Nom'},
        {term:'regeling',latin:'rehel-ing',meaning:'l’organisation, l’arrangement',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot introduit une cause ?',options:['omdat','daarom','tussen'],accepted:['omdat'],explanation:'Omdat signifie parce que et introduit une subordonnée.'},
        {type:'text',question:'Complète : « le collègue »',prompt:'___',accepted:['collega'],solution:'collega',explanation:'Collega signifie collègue.'},
        {type:'text',question:'Traduis : « l’équilibre »',prompt:'___',accepted:['balans'],solution:'balans',explanation:'Balans signifie équilibre.'},
        {type:'choice',question:'Que signifie daarom ?',options:['C’est pourquoi','Pourtant','Parfois'],accepted:['C’est pourquoi'],explanation:'Daarom introduit une conséquence.'}
      ]
    },
    2: {
      title:'Een afspraak bij de dokter', setting:'Prendre rendez-vous chez le médecin',
      dialogue:[
        {speaker:'Patiënt',original:'Goedemorgen. Ik wil graag een afspraak maken.',latin:'Khoudemorkhen. Ik vil khraakh een afspraak maaken.',fr:'Bonjour. Je voudrais prendre rendez-vous.'},
        {speaker:'Assistente',original:'Natuurlijk. Wat is er aan de hand?',latin:'Natuurluk. Vat is er aan de hand?',fr:'Bien sûr. Que se passe-t-il ?'},
        {speaker:'Patiënt',original:'Ik heb sinds gisteren keelpijn en ik hoest veel.',latin:'Ik hep sinds khisteren keelpayn en ik hoest veel.',fr:'J’ai mal à la gorge depuis hier et je tousse beaucoup.'},
        {speaker:'Assistente',original:'Heeft u ook koorts?',latin:'Hayft u ook koorts?',fr:'Avez-vous aussi de la fièvre ?'},
        {speaker:'Patiënt',original:'Nee, maar ik voel me erg moe.',latin:'Nay, maar ik voel me erkh mou.',fr:'Non, mais je me sens très fatigué.'},
        {speaker:'Assistente',original:'De dokter heeft morgen om half elf tijd.',latin:'De dokter hayft mor-khen om half elf tayt.',fr:'Le médecin a un créneau demain à dix heures et demie.'},
        {speaker:'Patiënt',original:'Dat komt goed uit. Hoe lang duurt de afspraak?',latin:'Dat komt khoot eyt. Hou lang duurt de afspraak?',fr:'Cela tombe bien. Combien de temps dure le rendez-vous ?'},
        {speaker:'Assistente',original:'Ongeveer vijftien minuten.',latin:'Onkheveer vayftien minuten.',fr:'Environ quinze minutes.'},
        {speaker:'Patiënt',original:'Moet ik mijn identiteitsbewijs meenemen?',latin:'Moot ik mayn identitaytsbeways meenemen?',fr:'Dois-je apporter ma pièce d’identité ?'},
        {speaker:'Assistente',original:'Ja, neem het voor de zekerheid mee.',latin:'Ya, neem et voor de zekerheid mee.',fr:'Oui, prenez-la par précaution.'}
      ],
      grammar:[
        {title:'Prendre rendez-vous avec een afspraak maken',example:'Ik wil graag een afspraak maken.',explanation:'Afspraak maken signifie prendre rendez-vous. La formule ik wil graag rend la demande polie.'},
        {title:'Exprimer une durée avec sinds',example:'Sinds gisteren.',explanation:'Sinds signifie depuis et introduit le point de départ d’une situation qui continue.'},
        {title:'Exprimer une douleur avec pijn hebben',example:'Ik heb keelpijn.',explanation:'Le néerlandais utilise hebben + nom composé pour exprimer certaines douleurs.'},
        {title:'Indiquer une heure avec half elf',example:'Om half elf.',explanation:'En néerlandais, half elf signifie littéralement « la moitié vers onze heures » : 10 h 30.'},
        {title:'Exprimer une recommandation avec voor de zekerheid',example:'Neem het voor de zekerheid mee.',explanation:'Voor de zekerheid signifie par précaution. Neem mee est l’impératif de meenemen.'}
      ],
      vocabulary:[
        {term:'afspraak',latin:'afspraak',meaning:'le rendez-vous',kind:'Nom'},
        {term:'dokter',latin:'dokter',meaning:'le médecin',kind:'Nom'},
        {term:'assistente',latin:'assistente',meaning:'l’assistante',kind:'Nom'},
        {term:'aan de hand zijn',latin:'aan de hand zayn',meaning:'se passer, y avoir',kind:'Expression'},
        {term:'keelpijn',latin:'keelpayn',meaning:'le mal de gorge',kind:'Nom'},
        {term:'hoesten',latin:'hoesten',meaning:'tousser',kind:'Verbe'},
        {term:'koorts',latin:'koorts',meaning:'la fièvre',kind:'Nom'},
        {term:'moe',latin:'mou',meaning:'fatigué',kind:'Adjectif'},
        {term:'identiteitsbewijs',latin:'identitaytsbeways',meaning:'la pièce d’identité',kind:'Nom'},
        {term:'meenemen',latin:'meenemen',meaning:'emporter',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie half elf ?',options:['10 h 30','11 h 30','10 h 15'],accepted:['10 h 30'],explanation:'Half elf signifie la moitié vers onze heures, donc 10 h 30.'},
        {type:'text',question:'Complète : « le rendez-vous »',prompt:'___',accepted:['afspraak'],solution:'afspraak',explanation:'Afspraak signifie rendez-vous.'},
        {type:'text',question:'Traduis : « tousser »',prompt:'___',accepted:['hoesten'],solution:'hoesten',explanation:'Hoesten signifie tousser.'},
        {type:'choice',question:'Quelle expression signifie « par précaution » ?',options:['voor de zekerheid','sinds gisteren','aan de hand'],accepted:['voor de zekerheid'],explanation:'Voor de zekerheid signifie par précaution.'}
      ]
    },
    3: {
      title:'Een dagje aan zee', setting:'Organiser une journée à la mer',
      dialogue:[
        {speaker:'Noor',original:'Heb je zin om zaterdag naar het strand te gaan?',latin:'Hep ye zin om zaterdag naar et strand te khan?',fr:'Cela te dit d’aller à la plage samedi ?'},
        {speaker:'Jasper',original:'Leuk idee! Hoe laat zullen we vertrekken?',latin:'Leuk idee! Hou laat zullen ve vertrekken?',fr:'Bonne idée ! À quelle heure partirons-nous ?'},
        {speaker:'Noor',original:'Laten we om negen uur afspreken.',latin:'Laten ve om neekhen uur afspreeken.',fr:'Retrouvons-nous à neuf heures.'},
        {speaker:'Jasper',original:'Hoe gaan we erheen, met de trein of met de auto?',latin:'Hou khan ve erheen, met de trayn of met de auto?',fr:'Comment y allons-nous, en train ou en voiture ?'},
        {speaker:'Noor',original:'Met de trein is makkelijker, want het station ligt vlak bij het strand.',latin:'Met de trayn is makkeluk, vant et station likht vlak bay et strand.',fr:'En train, c’est plus facile, car la gare est tout près de la plage.'},
        {speaker:'Jasper',original:'Goed. Moeten we zelf eten meenemen?',latin:'Khoot. Mooten ve zelf eeten meenemen?',fr:'Bien. Devons-nous apporter notre propre nourriture ?'},
        {speaker:'Noor',original:'Ik neem broodjes en fruit mee. Kun jij drinken meenemen?',latin:'Ik neem broodyes en freyt mee. Kun yey drinken meenemen?',fr:'Je prends des sandwichs et des fruits. Peux-tu apporter des boissons ?'},
        {speaker:'Jasper',original:'Natuurlijk. Ik zal ook een grote fles water meenemen.',latin:'Natuurluk. Ik zal ook een khrote fles water meenemen.',fr:'Bien sûr. J’apporterai aussi une grande bouteille d’eau.'},
        {speaker:'Noor',original:'Vergeet je zonnebrandcrème niet!',latin:'Verkheet ye zonnebrandkrem niet!',fr:'N’oublie pas la crème solaire !'},
        {speaker:'Jasper',original:'Geen zorgen. Ik heb alles al klaargelegd.',latin:'Kheen zorkhen. Ik hep alles al klaarkhelekht.',fr:'Ne t’inquiète pas. J’ai déjà tout préparé.'}
      ],
      grammar:[
        {title:'Proposer une activité avec zin hebben om… te',example:'Heb je zin om naar het strand te gaan?',explanation:'Zin hebben om + infinitif avec te signifie avoir envie de faire quelque chose.'},
        {title:'Faire une proposition avec laten we',example:'Laten we om negen uur afspreken.',explanation:'Laten we + infinitif signifie « retrouvons-nous / faisons… ».'},
        {title:'Exprimer une cause avec want',example:'Want het station ligt vlak bij het strand.',explanation:'Want signifie car. Contrairement à omdat, l’ordre des mots reste celui d’une phrase principale.'},
        {title:'Exprimer une obligation avec moeten',example:'Moeten we zelf eten meenemen?',explanation:'Moeten signifie devoir. Le verbe principal se place à l’infinitif.'},
        {title:'Former un futur avec zullen',example:'Ik zal water meenemen.',explanation:'Zullen + infinitif exprime le futur ou une décision prise au moment de parler.'}
      ],
      vocabulary:[
        {term:'zin hebben om',latin:'zin hebben om',meaning:'avoir envie de',kind:'Expression'},
        {term:'strand',latin:'strand',meaning:'la plage',kind:'Nom'},
        {term:'vertrekken',latin:'vertrekken',meaning:'partir',kind:'Verbe'},
        {term:'afspreken',latin:'afspreeken',meaning:'se donner rendez-vous',kind:'Verbe'},
        {term:'makkelijk',latin:'makkeluk',meaning:'facile',kind:'Adjectif'},
        {term:'vlak bij',latin:'vlak bay',meaning:'tout près de',kind:'Expression'},
        {term:'broodje',latin:'brood-ye',meaning:'le sandwich',kind:'Nom'},
        {term:'meenemen',latin:'meenemen',meaning:'emporter',kind:'Verbe'},
        {term:'zonnebrandcrème',latin:'zonnebrandkrem',meaning:'la crème solaire',kind:'Nom'},
        {term:'klaarleggen',latin:'klaarkhelekhen',meaning:'préparer à l’avance',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle structure signifie « avoir envie de » ?',options:['zin hebben om','laten we','vlak bij'],accepted:['zin hebben om'],explanation:'Zin hebben om exprime une envie.'},
        {type:'text',question:'Complète : « la plage »',prompt:'___',accepted:['strand'],solution:'strand',explanation:'Strand signifie plage.'},
        {type:'text',question:'Traduis : « la crème solaire »',prompt:'___',accepted:['zonnebrandcrème'],solution:'zonnebrandcrème',explanation:'Zonnebrandcrème signifie crème solaire.'},
        {type:'choice',question:'Quel mot introduit une cause sans inversion ?',options:['want','omdat','als'],accepted:['want'],explanation:'Want introduit une cause avec l’ordre d’une phrase principale.'}
      ]
    },
    4: {
      title:'Een probleem in huis', setting:'Signaler un problème à son propriétaire',
      dialogue:[
        {speaker:'Huurder',original:'Goedemiddag, ik bel omdat de verwarming niet werkt.',latin:'Khoudemidakh, ik bel omdat de verwarming niet werkt.',fr:'Bonjour, j’appelle parce que le chauffage ne fonctionne pas.'},
        {speaker:'Verhuurder',original:'Dat is vervelend. Sinds wanneer heeft u dit probleem?',latin:'Dat is vervelend. Sinds wanneer hayft u dit probleem?',fr:'C’est embêtant. Depuis quand avez-vous ce problème ?'},
        {speaker:'Huurder',original:'Sinds gisteravond. Het wordt steeds kouder in huis.',latin:'Sinds khisteravond. Et wordt steeds kouder in heys.',fr:'Depuis hier soir. Il fait de plus en plus froid dans la maison.'},
        {speaker:'Verhuurder',original:'Heeft u al geprobeerd de thermostaat opnieuw in te stellen?',latin:'Hayft u al geprobeerd de thermostaat opnieuw in te stellen?',fr:'Avez-vous déjà essayé de réinitialiser le thermostat ?'},
        {speaker:'Huurder',original:'Ja, maar dat heeft helaas niet geholpen.',latin:'Ya, maar dat hayft helaas niet geholpen.',fr:'Oui, mais malheureusement cela n’a pas aidé.'},
        {speaker:'Verhuurder',original:'Dan stuur ik morgen een monteur langs.',latin:'Dan stuur ik mor-khen een monteur langs.',fr:'Alors je vous envoie un technicien demain.'},
        {speaker:'Huurder',original:'Kunt u hem vragen om in de ochtend te komen?',latin:'Kunt u hem vragen om in de ochtend te komen?',fr:'Pouvez-vous lui demander de venir le matin ?'},
        {speaker:'Verhuurder',original:'Ik zal kijken wat mogelijk is.',latin:'Ik zal kayken vat mokheluk is.',fr:'Je vais voir ce qui est possible.'},
        {speaker:'Huurder',original:'Alvast bedankt voor uw hulp.',latin:'Alvast bedankt voor uw hulp.',fr:'Merci d’avance pour votre aide.'},
        {speaker:'Verhuurder',original:'Geen probleem. Ik houd u op de hoogte.',latin:'Kheen probleem. Ik hout u op de hoogte.',fr:'Pas de problème. Je vous tiendrai au courant.'}
      ],
      grammar:[
        {title:'Expliquer une cause avec omdat',example:'Ik bel omdat de verwarming niet werkt.',explanation:'Omdat signifie parce que et place le verbe conjugué à la fin de la subordonnée.'},
        {title:'Exprimer une durée avec sinds',example:'Sinds gisteravond.',explanation:'Sinds signifie depuis et introduit le début d’une situation.'},
        {title:'Exprimer une progression avec steeds',example:'Het wordt steeds kouder.',explanation:'Steeds signifie de plus en plus / toujours davantage.'},
        {title:'Exprimer une tentative avec proberen te',example:'Geprobeerd de thermostaat in te stellen.',explanation:'Proberen + infinitif avec te signifie essayer de faire quelque chose.'},
        {title:'Exprimer une action future avec zullen',example:'Ik zal kijken wat mogelijk is.',explanation:'Zal + infinitif exprime une décision ou une action future.'}
      ],
      vocabulary:[
        {term:'huurder',latin:'huurder',meaning:'le locataire',kind:'Nom'},
        {term:'verhuurder',latin:'verhuurder',meaning:'le propriétaire bailleur',kind:'Nom'},
        {term:'verwarming',latin:'verwarming',meaning:'le chauffage',kind:'Nom'},
        {term:'vervelend',latin:'vervelend',meaning:'ennuyeux, embêtant',kind:'Adjectif'},
        {term:'thermostaat',latin:'thermostaat',meaning:'le thermostat',kind:'Nom'},
        {term:'opnieuw',latin:'opnieuw',meaning:'à nouveau',kind:'Adverbe'},
        {term:'instellen',latin:'instellen',meaning:'régler, configurer',kind:'Verbe'},
        {term:'monteur',latin:'monteur',meaning:'le technicien',kind:'Nom'},
        {term:'alvast',latin:'alvast',meaning:'d’avance',kind:'Adverbe'},
        {term:'op de hoogte houden',latin:'op de hoogte houden',meaning:'tenir au courant',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « le chauffage » ?',options:['verwarming','thermostaat','monteur'],accepted:['verwarming'],explanation:'Verwarming signifie chauffage.'},
        {type:'text',question:'Complète : « le locataire »',prompt:'___',accepted:['huurder'],solution:'huurder',explanation:'Huurder signifie locataire.'},
        {type:'text',question:'Traduis : « d’avance »',prompt:'___',accepted:['alvast'],solution:'alvast',explanation:'Alvast signifie d’avance.'},
        {type:'choice',question:'Quel mot signifie « de plus en plus » ?',options:['steeds','opnieuw','alvast'],accepted:['steeds'],explanation:'Steeds indique une progression.'}
      ]
    },
    5: {
      title:'Een weekendje weg', setting:'Organiser un week-end à la campagne',
      dialogue:[
        {speaker:'Femke',original:'Zullen we volgende maand een weekendje weggaan?',latin:'Zullen ve volkhende maand een weekendye vekhaan?',fr:'Et si nous partions un week-end le mois prochain ?'},
        {speaker:'Pieter',original:'Dat lijkt me heerlijk. Waar zou je naartoe willen?',latin:'Dat laykt me heereluk. Waar zout ye naartoe willen?',fr:'Cela me ferait très plaisir. Où aimerais-tu aller ?'},
        {speaker:'Femke',original:'Misschien naar de Veluwe. Daar kun je prachtig wandelen.',latin:'Misskheen naar de Veluwe. Daar kun ye prakh-tikh wandelen.',fr:'Peut-être dans la Veluwe. On peut y faire de très belles promenades.'},
        {speaker:'Pieter',original:'Goed idee. Ik heb gehoord dat er ook mooie fietsroutes zijn.',latin:'Khoot idee. Ik hep khehoord dat er ook mooye fietsroutes zayn.',fr:'Bonne idée. J’ai entendu dire qu’il y a aussi de beaux itinéraires à vélo.'},
        {speaker:'Femke',original:'We kunnen een huisje huren in de buurt van het bos.',latin:'Ve kunnen een heysye huuren in de buurt van et bos.',fr:'Nous pouvons louer un petit gîte près de la forêt.'},
        {speaker:'Pieter',original:'Laten we eerst de prijzen vergelijken.',latin:'Laten ve eerst de prayzen verkhelayken.',fr:'Comparons d’abord les prix.'},
        {speaker:'Femke',original:'Ik zoek vanavond een paar mogelijkheden op internet.',latin:'Ik zoek vanavond een paar mokhelukheden op internet.',fr:'Je chercherai quelques possibilités sur Internet ce soir.'},
        {speaker:'Pieter',original:'Als we vroeg boeken, is het waarschijnlijk goedkoper.',latin:'Als ve vrook booken, is et waarschijnlijk khoudekoper.',fr:'Si nous réservons tôt, ce sera probablement moins cher.'},
        {speaker:'Femke',original:'Prima. Dan kunnen we ook nog een museum bezoeken.',latin:'Prima. Dan kunnen ve ook nokh een museum bezoeken.',fr:'Parfait. Nous pourrons aussi visiter un musée.'},
        {speaker:'Pieter',original:'Ik heb er nu al zin in!',latin:'Ik hep er nu al zin in!',fr:'J’en ai déjà hâte !'}
      ],
      grammar:[
        {title:'Faire une suggestion avec zullen we',example:'Zullen we een weekendje weggaan?',explanation:'Zullen we + infinitif est une manière courante de proposer une activité.'},
        {title:'Exprimer une préférence hypothétique avec zou willen',example:'Waar zou je naartoe willen?',explanation:'Zou willen est le conditionnel de vouloir et signifie « aimerais-tu ».'},
        {title:'Exprimer une possibilité avec kunnen',example:'We kunnen een huisje huren.',explanation:'Kunnen signifie pouvoir. Le verbe principal se place à l’infinitif en fin de proposition.'},
        {title:'Exprimer une condition avec als',example:'Als we vroeg boeken…',explanation:'Als signifie si. Dans la subordonnée, le verbe conjugué se place à la fin.'},
        {title:'Exprimer une conséquence avec dan',example:'Dan kunnen we een museum bezoeken.',explanation:'Dan signifie alors. Il occupe la première position et le verbe conjugué vient immédiatement après.'}
      ],
      vocabulary:[
        {term:'volgende maand',latin:'volkhende maand',meaning:'le mois prochain',kind:'Expression'},
        {term:'weekendje weg',latin:'weekendye vekh',meaning:'un petit week-end à l’extérieur',kind:'Expression'},
        {term:'heerlijk',latin:'heereluk',meaning:'délicieux, merveilleux',kind:'Adjectif'},
        {term:'wandelen',latin:'wandelen',meaning:'se promener, marcher',kind:'Verbe'},
        {term:'fietsroute',latin:'fietsrout',meaning:'l’itinéraire cyclable',kind:'Nom'},
        {term:'huisje',latin:'heysye',meaning:'petite maison, gîte',kind:'Nom'},
        {term:'vergelijken',latin:'verkhelayken',meaning:'comparer',kind:'Verbe'},
        {term:'mogelijkheid',latin:'mokhelukhayt',meaning:'la possibilité',kind:'Nom'},
        {term:'waarschijnlijk',latin:'waarskhayn-luk',meaning:'probablement',kind:'Adverbe'},
        {term:'zin in hebben',latin:'zin in hebben',meaning:'avoir hâte de / avoir envie de',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle structure sert à faire une suggestion ?',options:['Zullen we…?','Omdat…','Sinds…'],accepted:['Zullen we…?'],explanation:'Zullen we + infinitif propose une activité.'},
        {type:'text',question:'Complète : « comparer »',prompt:'___',accepted:['vergelijken'],solution:'vergelijken',explanation:'Vergelijken signifie comparer.'},
        {type:'text',question:'Traduis : « probablement »',prompt:'___',accepted:['waarschijnlijk'],solution:'waarschijnlijk',explanation:'Waarschijnlijk signifie probablement.'},
        {type:'choice',question:'Que signifie zin in hebben ?',options:['Avoir envie de','Être obligé de','Avoir peur de'],accepted:['Avoir envie de'],explanation:'Zin in hebben exprime une envie.'}
      ]
    }
  }
};
