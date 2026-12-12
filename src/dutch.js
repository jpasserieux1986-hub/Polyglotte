export const dutchLessons = {
  A1: {
    1: {
      title:'Kennismaken', setting:'Faire connaissance à Amsterdam',
      dialogue:[
        {speaker:'Sophie',original:'Goedemorgen! Hoe heet je?',latin:'Khoudemorkhen! Hou heet ye?',fr:'Bonjour ! Comment t’appelles-tu ?'},
        {speaker:'Lucas',original:'Ik heet Lucas. En jij?',latin:'Ik heet Lukas. En yey?',fr:'Je m’appelle Lucas. Et toi ?'},
        {speaker:'Sophie',original:'Ik ben Sophie. Aangenaam!',latin:'Ik ben Sofie. Aankhenaam!',fr:'Je suis Sophie. Enchantée !'},
        {speaker:'Lucas',original:'Waar kom je vandaan?',latin:'Waar kom ye vandaan?',fr:'D’où viens-tu ?'},
        {speaker:'Sophie',original:'Ik kom uit Nederland, uit Utrecht. En jij?',latin:'Ik kom eyt Neederland, eyt Utrekht. En yey?',fr:'Je viens des Pays-Bas, d’Utrecht. Et toi ?'},
        {speaker:'Lucas',original:'Ik kom uit Frankrijk, maar ik woon nu in Amsterdam.',latin:'Ik kom eyt Frankrijk, maar ik woon nu in Amsterdam.',fr:'Je viens de France, mais j’habite maintenant à Amsterdam.'},
        {speaker:'Sophie',original:'Spreek je Nederlands?',latin:'Spraak ye Neederlands?',fr:'Parles-tu néerlandais ?'},
        {speaker:'Lucas',original:'Een beetje. Ik leer het sinds drie maanden.',latin:'Een bayt-ye. Ik leer et sinds drie maanden.',fr:'Un peu. Je l’apprends depuis trois mois.'},
        {speaker:'Sophie',original:'Wat leuk! Wil je samen oefenen?',latin:'Vat leuk! Vil ye saamen oefenen?',fr:'Super ! Veux-tu pratiquer ensemble ?'},
        {speaker:'Lucas',original:'Graag. Dat lijkt me een goed idee.',latin:'Khraakh. Dat laykt me een khoot idee.',fr:'Avec plaisir. Cela me semble être une bonne idée.'}
      ],
      grammar:[
        {title:'Demander le prénom avec hoe heet je?',example:'Hoe heet je?',explanation:'Littéralement « comment t’appelles-tu ? ». La forme polie est Hoe heet u?'},
        {title:'Exprimer l’origine avec uit',example:'Ik kom uit Frankrijk.',explanation:'Uit signifie « de / depuis » pour indiquer le pays ou la ville d’origine.'},
        {title:'Exprimer le lieu de résidence avec wonen',example:'Ik woon in Amsterdam.',explanation:'Wonen signifie habiter. In introduit le lieu où l’on réside.'},
        {title:'Exprimer une durée avec sinds',example:'Sinds drie maanden.',explanation:'Sinds signifie depuis et est suivi du point de départ ou de la durée.'},
        {title:'Faire une proposition avec wil je…?',example:'Wil je samen oefenen?',explanation:'Wil je + infinitif signifie « veux-tu… ? ». Samen signifie ensemble.'}
      ],
      vocabulary:[
        {term:'goedemorgen',latin:'khoudemorkhen',meaning:'bonjour (le matin)',kind:'Salutation'},
        {term:'heten',latin:'heeten',meaning:'s’appeler',kind:'Verbe'},
        {term:'aangenaam',latin:'aankhenaam',meaning:'enchanté',kind:'Adjectif'},
        {term:'vandaan',latin:'vandaan',meaning:'d’origine, de provenance',kind:'Adverbe'},
        {term:'uit',latin:'eyt',meaning:'de, depuis',kind:'Préposition'},
        {term:'wonen',latin:'woonen',meaning:'habiter',kind:'Verbe'},
        {term:'spreken',latin:'spraaken',meaning:'parler',kind:'Verbe'},
        {term:'een beetje',latin:'een bayt-ye',meaning:'un peu',kind:'Expression'},
        {term:'samen',latin:'saamen',meaning:'ensemble',kind:'Adverbe'},
        {term:'graag',latin:'khraakh',meaning:'avec plaisir, volontiers',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle question signifie « comment t’appelles-tu ? » ?',options:['Hoe heet je?','Waar woon je?','Waar kom je vandaan?'],accepted:['Hoe heet je?'],explanation:'Hoe heet je? demande le prénom.'},
        {type:'text',question:'Complète : « Je viens de France. »',prompt:'Ik kom ___ Frankrijk.',accepted:['uit'],solution:'uit',explanation:'Uit introduit l’origine.'},
        {type:'text',question:'Traduis : « ensemble »',prompt:'___',accepted:['samen'],solution:'samen',explanation:'Samen signifie ensemble.'},
        {type:'choice',question:'Que signifie graag ?',options:['Avec plaisir','Peut-être','Demain'],accepted:['Avec plaisir'],explanation:'Graag exprime volontiers ou avec plaisir.'}
      ]
    },
    2: {
      title:'In het café', setting:'Commander un café à Rotterdam',
      dialogue:[
        {speaker:'Bediening',original:'Goedemiddag! Wat wilt u bestellen?',latin:'Khoudemidakh! Vat vilt u bestellen?',fr:'Bonjour ! Que souhaitez-vous commander ?'},
        {speaker:'Klant',original:'Ik wil graag een koffie met melk.',latin:'Ik vil khraakh een koffie met melk.',fr:'Je voudrais un café au lait.'},
        {speaker:'Bediening',original:'Wilt u er suiker bij?',latin:'Vilt u er seuyker bay?',fr:'Voulez-vous du sucre avec ?'},
        {speaker:'Klant',original:'Nee, liever zonder suiker.',latin:'Nay, liever zonder seuyker.',fr:'Non, plutôt sans sucre.'},
        {speaker:'Bediening',original:'Wilt u er ook iets bij eten?',latin:'Vilt u er ook iets bay eeten?',fr:'Voulez-vous aussi quelque chose à manger ?'},
        {speaker:'Klant',original:'Ja, een stuk appeltaart alstublieft.',latin:'Ya, een steuk appeltaart alstublieft.',fr:'Oui, une part de tarte aux pommes, s’il vous plaît.'},
        {speaker:'Bediening',original:'Natuurlijk. Wilt u binnen of buiten zitten?',latin:'Natuurluk. Vilt u binnen of beyten zitten?',fr:'Bien sûr. Voulez-vous vous installer à l’intérieur ou dehors ?'},
        {speaker:'Klant',original:'Buiten, als het kan.',latin:'Beyten, als et kan.',fr:'Dehors, si possible.'},
        {speaker:'Bediening',original:'Dat is goed. Ik breng uw bestelling zo.',latin:'Dat is khoot. Ik breng uw bestelling zo.',fr:'Très bien. Je vous apporte votre commande tout de suite.'},
        {speaker:'Klant',original:'Dank u wel!',latin:'Dank u vel!',fr:'Merci beaucoup !'}
      ],
      grammar:[
        {title:'Commander poliment avec ik wil graag',example:'Ik wil graag een koffie.',explanation:'Ik wil graag signifie « je voudrais ». C’est une formule naturelle et polie.'},
        {title:'S’adresser poliment avec u',example:'Wat wilt u bestellen?',explanation:'U est le pronom de politesse « vous ». Le verbe se conjugue comme à la troisième personne du singulier.'},
        {title:'Exprimer une préférence avec liever',example:'Liever zonder suiker.',explanation:'Liever signifie plutôt / de préférence. Zonder signifie sans.'},
        {title:'Exprimer une possibilité avec als het kan',example:'Buiten, als het kan.',explanation:'Als signifie si et kan est la troisième personne de kunnen : pouvoir.'},
        {title:'Placer le verbe dans une subordonnée',example:'Als het kan.',explanation:'Dans une subordonnée introduite par als, le verbe conjugué se place à la fin.'}
      ],
      vocabulary:[
        {term:'bestellen',latin:'bestellen',meaning:'commander',kind:'Verbe'},
        {term:'koffie',latin:'koffie',meaning:'le café',kind:'Nom'},
        {term:'melk',latin:'melk',meaning:'le lait',kind:'Nom'},
        {term:'suiker',latin:'seuyker',meaning:'le sucre',kind:'Nom'},
        {term:'zonder',latin:'zonder',meaning:'sans',kind:'Préposition'},
        {term:'appeltaart',latin:'appeltaart',meaning:'la tarte aux pommes',kind:'Nom'},
        {term:'binnen',latin:'binnen',meaning:'à l’intérieur',kind:'Adverbe'},
        {term:'buiten',latin:'beyten',meaning:'à l’extérieur',kind:'Adverbe'},
        {term:'bestelling',latin:'bestelling',meaning:'la commande',kind:'Nom'},
        {term:'alstublieft',latin:'alstublieft',meaning:'s’il vous plaît',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule signifie « je voudrais » ?',options:['Ik wil graag','Ik ben graag','Ik heb graag'],accepted:['Ik wil graag'],explanation:'Ik wil graag est une formule polie pour commander.'},
        {type:'text',question:'Complète : « sans sucre »',prompt:'zonder ___',accepted:['suiker'],solution:'suiker',explanation:'Suiker signifie sucre.'},
        {type:'text',question:'Traduis : « à l’extérieur »',prompt:'___',accepted:['buiten'],solution:'buiten',explanation:'Buiten signifie dehors.'},
        {type:'choice',question:'Quel pronom correspond au vouvoiement ?',options:['u','jij','ik'],accepted:['u'],explanation:'U est le pronom de politesse.'}
      ]
    },
    3: {
      title:'Op de markt', setting:'Acheter des fruits et des légumes',
      dialogue:[
        {speaker:'Verkoper',original:'Goedemorgen! Kan ik u helpen?',latin:'Khoudemorkhen! Kan ik u helpen?',fr:'Bonjour ! Puis-je vous aider ?'},
        {speaker:'Klant',original:'Ja, ik zoek een kilo appels en een halve kilo tomaten.',latin:'Ya, ik zoek een kilo appels en een halve kilo tomaaten.',fr:'Oui, je cherche un kilo de pommes et un demi-kilo de tomates.'},
        {speaker:'Verkoper',original:'De appels zijn vandaag erg lekker.',latin:'De appels zayn vandakh erkh lekker.',fr:'Les pommes sont très bonnes aujourd’hui.'},
        {speaker:'Klant',original:'Zijn ze lokaal geteeld?',latin:'Zayn ze lokaal kheteelt?',fr:'Sont-elles cultivées localement ?'},
        {speaker:'Verkoper',original:'Ja, ze komen van een boerderij in de buurt.',latin:'Ya, ze koomen van een boerderay in de buurt.',fr:'Oui, elles viennent d’une ferme du quartier.'},
        {speaker:'Klant',original:'Dan neem ik ook drie komkommers.',latin:'Dan neem ik ook drie komkommers.',fr:'Alors je prends aussi trois concombres.'},
        {speaker:'Verkoper',original:'Wilt u nog iets anders?',latin:'Vilt u nokh iets anders?',fr:'Voulez-vous autre chose ?'},
        {speaker:'Klant',original:'Nee, dat is alles. Hoeveel kost het samen?',latin:'Nay, dat is alles. Houveel kost et saamen?',fr:'Non, c’est tout. Combien cela coûte-t-il en tout ?'},
        {speaker:'Verkoper',original:'Dat is zeven euro vijftig.',latin:'Dat is zeuven euro vayftig.',fr:'Cela fait sept euros cinquante.'},
        {speaker:'Klant',original:'Alstublieft. Fijne dag verder!',latin:'Alstublieft. Fayne dakh verder!',fr:'Tenez. Bonne fin de journée !'}
      ],
      grammar:[
        {title:'Exprimer une quantité avec een kilo / een halve kilo',example:'Een halve kilo tomaten.',explanation:'Halve est la forme de moitié devant un nom féminin ou un nom de quantité.'},
        {title:'Exprimer une provenance avec van',example:'Ze komen van een boerderij.',explanation:'Van signifie de et introduit la provenance.'},
        {title:'Exprimer une conséquence avec dan',example:'Dan neem ik ook drie komkommers.',explanation:'Dan signifie alors / dans ce cas et introduit une conséquence.'},
        {title:'Exprimer une quantité supplémentaire avec nog',example:'Wilt u nog iets anders?',explanation:'Nog signifie encore / en plus.'},
        {title:'Demander un prix avec hoeveel kost',example:'Hoeveel kost het samen?',explanation:'Hoeveel kost… signifie combien coûte… ; samen signifie ensemble / au total.'}
      ],
      vocabulary:[
        {term:'markt',latin:'markt',meaning:'le marché',kind:'Nom'},
        {term:'verkoper',latin:'verkoper',meaning:'le vendeur',kind:'Nom'},
        {term:'helpen',latin:'helpen',meaning:'aider',kind:'Verbe'},
        {term:'appel',latin:'appel',meaning:'la pomme',kind:'Nom'},
        {term:'tomaat',latin:'tomaat',meaning:'la tomate',kind:'Nom'},
        {term:'lokaal',latin:'lokaal',meaning:'local',kind:'Adjectif'},
        {term:'geteeld',latin:'kheteelt',meaning:'cultivé',kind:'Participe'},
        {term:'boerderij',latin:'boerderay',meaning:'la ferme',kind:'Nom'},
        {term:'komkommer',latin:'komkommer',meaning:'le concombre',kind:'Nom'},
        {term:'samen',latin:'saamen',meaning:'ensemble, au total',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie een halve kilo ?',options:['Un demi-kilo','Un kilo et demi','Un kilo entier'],accepted:['Un demi-kilo'],explanation:'Halve signifie moitié.'},
        {type:'text',question:'Complète : « le concombre »',prompt:'___',accepted:['komkommer'],solution:'komkommer',explanation:'Komkommer signifie concombre.'},
        {type:'text',question:'Traduis : « la ferme »',prompt:'___',accepted:['boerderij'],solution:'boerderij',explanation:'Boerderij signifie ferme.'},
        {type:'choice',question:'Quel mot signifie « alors » ?',options:['dan','nog','van'],accepted:['dan'],explanation:'Dan introduit une conséquence.'}
      ]
    },
    4: {
      title:'Met de trein reizen', setting:'Acheter un billet de train',
      dialogue:[
        {speaker:'Reiziger',original:'Goedemiddag. Ik wil graag een kaartje naar Den Haag.',latin:'Khoudemidakh. Ik vil khraakh een kaartye naar Den Haakh.',fr:'Bonjour. Je voudrais un billet pour La Haye.'},
        {speaker:'Medewerker',original:'Voor vandaag of morgen?',latin:'Voor vandakh of mor-khen?',fr:'Pour aujourd’hui ou demain ?'},
        {speaker:'Reiziger',original:'Voor vandaag, rond twee uur.',latin:'Voor vandakh, rond twee uur.',fr:'Pour aujourd’hui, vers deux heures.'},
        {speaker:'Medewerker',original:'U kunt de trein van kwart over twee nemen.',latin:'U kunt de trein van kwart over twee neemen.',fr:'Vous pouvez prendre le train de deux heures et quart.'},
        {speaker:'Reiziger',original:'Hoe lang duurt de reis?',latin:'Hou lang duurt de rays?',fr:'Combien de temps dure le trajet ?'},
        {speaker:'Medewerker',original:'Ongeveer vijfenveertig minuten.',latin:'Onkheveer vayfenveertig minuten.',fr:'Environ quarante-cinq minutes.'},
        {speaker:'Reiziger',original:'Moet ik overstappen?',latin:'Moot ik overstaapen?',fr:'Dois-je changer de train ?'},
        {speaker:'Medewerker',original:'Nee, het is een rechtstreekse trein.',latin:'Nay, et is een rekhtstreekse trayn.',fr:'Non, c’est un train direct.'},
        {speaker:'Reiziger',original:'Op welk spoor vertrekt hij?',latin:'Op welk spoor vertrekt hey?',fr:'De quelle voie part-il ?'},
        {speaker:'Medewerker',original:'Van spoor vier. Goede reis!',latin:'Van spoor vier. Khoude rays!',fr:'De la voie quatre. Bon voyage !'}
      ],
      grammar:[
        {title:'Exprimer une destination avec naar',example:'Een kaartje naar Den Haag.',explanation:'Naar signifie vers / à et introduit une destination.'},
        {title:'Exprimer une possibilité avec kunnen',example:'U kunt de trein nemen.',explanation:'Kunt est la forme de kunnen avec u. Le verbe principal se place à l’infinitif.'},
        {title:'Demander une durée avec hoe lang duurt',example:'Hoe lang duurt de reis?',explanation:'Hoe lang signifie combien de temps ; duren signifie durer.'},
        {title:'Exprimer une obligation avec moeten',example:'Moet ik overstappen?',explanation:'Moeten signifie devoir. Le verbe principal reste à l’infinitif.'},
        {title:'Former un adjectif composé avec rechtstreekse',example:'Een rechtstreekse trein.',explanation:'Rechtstreeks signifie direct. L’adjectif prend -e devant un nom commun défini ou indéfini avec de.'}
      ],
      vocabulary:[
        {term:'reiziger',latin:'rayzigher',meaning:'le voyageur',kind:'Nom'},
        {term:'kaartje',latin:'kaartye',meaning:'le billet',kind:'Nom'},
        {term:'kwart over',latin:'kvart over',meaning:'et quart',kind:'Expression'},
        {term:'reis',latin:'rays',meaning:'le voyage, le trajet',kind:'Nom'},
        {term:'overstappen',latin:'overstaapen',meaning:'changer (de train)',kind:'Verbe'},
        {term:'rechtstreeks',latin:'rekhtstreeks',meaning:'direct',kind:'Adjectif'},
        {term:'spoor',latin:'spoor',meaning:'la voie',kind:'Nom'},
        {term:'vertrekken',latin:'vertrekken',meaning:'partir',kind:'Verbe'},
        {term:'nemen',latin:'neemen',meaning:'prendre',kind:'Verbe'},
        {term:'goede reis',latin:'khoude rays',meaning:'bon voyage',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot introduit une destination ?',options:['naar','van','met'],accepted:['naar'],explanation:'Naar signifie vers / à.'},
        {type:'text',question:'Complète : « le billet »',prompt:'___',accepted:['kaartje'],solution:'kaartje',explanation:'Kaartje signifie billet.'},
        {type:'text',question:'Traduis : « changer de train »',prompt:'___',accepted:['overstappen'],solution:'overstappen',explanation:'Overstappen signifie changer de train.'},
        {type:'choice',question:'Que signifie spoor ?',options:['La voie','Le billet','Le quai'],accepted:['La voie'],explanation:'Spoor désigne la voie ferrée.'}
      ]
    },
    5: {
      title:'In het hotel', setting:'Arriver à la réception d’un hôtel',
      dialogue:[
        {speaker:'Gast',original:'Goedenavond. Ik heb een reservering op naam van Martin.',latin:'Khoudeavond. Ik hep een reserveering op naam van Martin.',fr:'Bonsoir. J’ai une réservation au nom de Martin.'},
        {speaker:'Receptionist',original:'Natuurlijk. Mag ik uw paspoort even zien?',latin:'Natuurluk. Makh ik uw paspoort even zeen?',fr:'Bien sûr. Puis-je voir votre passeport ?'},
        {speaker:'Gast',original:'Ja, alstublieft.',latin:'Ya, alstublieft.',fr:'Oui, le voici.'},
        {speaker:'Receptionist',original:'U heeft een kamer voor twee nachten geboekt.',latin:'U heeft een kamer voor twee nakhten kheboekt.',fr:'Vous avez réservé une chambre pour deux nuits.'},
        {speaker:'Gast',original:'Klopt. Is het ontbijt bij de prijs inbegrepen?',latin:'Klopt. Is et ontbayt bay de prays inbekhrepen?',fr:'C’est exact. Le petit-déjeuner est-il compris dans le prix ?'},
        {speaker:'Receptionist',original:'Ja, het ontbijt wordt tussen zeven en tien uur geserveerd.',latin:'Ya, et ontbayt wordt tussen zeuven en tien uur khe serveerd.',fr:'Oui, le petit-déjeuner est servi entre sept et dix heures.'},
        {speaker:'Gast',original:'Waar kan ik de lift vinden?',latin:'Waar kan ik de lift vinden?',fr:'Où puis-je trouver l’ascenseur ?'},
        {speaker:'Receptionist',original:'Aan het einde van de gang, tegenover de trap.',latin:'Aan et einde van de khang, tegenover de trap.',fr:'Au bout du couloir, en face de l’escalier.'},
        {speaker:'Gast',original:'Hartelijk dank voor uw hulp.',latin:'Harteluk dank voor uw hulp.',fr:'Merci beaucoup pour votre aide.'},
        {speaker:'Receptionist',original:'Graag gedaan. Ik wens u een prettig verblijf.',latin:'Khraakh khedaan. Ik wens u een prettig verblijf.',fr:'Je vous en prie. Je vous souhaite un agréable séjour.'}
      ],
      grammar:[
        {title:'Exprimer une réservation avec hebben + participe passé',example:'Ik heb een reservering geboekt.',explanation:'Le passé composé néerlandais se forme avec hebben ou zijn + participe passé.'},
        {title:'S’adresser poliment avec uw',example:'Uw paspoort.',explanation:'Uw est le possessif de politesse « votre ».'},
        {title:'Exprimer une inclusion avec inbegrepen',example:'Bij de prijs inbegrepen.',explanation:'Inbegrepen signifie compris / inclus. Bij de prijs signifie dans le prix.'},
        {title:'Exprimer un intervalle avec tussen… en…',example:'Tussen zeven en tien uur.',explanation:'Tussen… en… signifie entre… et…'},
        {title:'Localiser avec tegenover',example:'Tegenover de trap.',explanation:'Tegenover signifie en face de.'}
      ],
      vocabulary:[
        {term:'reservering',latin:'reserveering',meaning:'la réservation',kind:'Nom'},
        {term:'op naam van',latin:'op naam van',meaning:'au nom de',kind:'Expression'},
        {term:'paspoort',latin:'paspoort',meaning:'le passeport',kind:'Nom'},
        {term:'boeken',latin:'booken',meaning:'réserver',kind:'Verbe'},
        {term:'ontbijt',latin:'ontbayt',meaning:'le petit-déjeuner',kind:'Nom'},
        {term:'inbegrepen',latin:'inbekhrepen',meaning:'inclus',kind:'Adjectif'},
        {term:'geserveerd',latin:'kheserveerd',meaning:'servi',kind:'Participe'},
        {term:'lift',latin:'lift',meaning:'l’ascenseur',kind:'Nom'},
        {term:'gang',latin:'khang',meaning:'le couloir',kind:'Nom'},
        {term:'verblijf',latin:'verblayf',meaning:'le séjour',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie inbegrepen ?',options:['Inclus','Réservé','Disponible'],accepted:['Inclus'],explanation:'Inbegrepen signifie compris dans le prix.'},
        {type:'text',question:'Complète : « le passeport »',prompt:'___',accepted:['paspoort'],solution:'paspoort',explanation:'Paspoort signifie passeport.'},
        {type:'text',question:'Traduis : « en face de »',prompt:'___',accepted:['tegenover'],solution:'tegenover',explanation:'Tegenover signifie en face de.'},
        {type:'choice',question:'Quel possessif est la forme polie de « votre » ?',options:['uw','jouw','mijn'],accepted:['uw'],explanation:'Uw est le possessif de politesse.'}
      ]
    }
  }
};
