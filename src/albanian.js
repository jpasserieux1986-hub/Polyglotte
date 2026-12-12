export const albanianLessons = {
  A0: {
    1: {
      title:'Le të njihemi', setting:'Faire connaissance à Tirana',
      dialogue:[
        {speaker:'Arta',original:'Përshëndetje!',latin:'Përshëndetje!',fr:'Bonjour !'},
        {speaker:'Paul',original:'Përshëndetje! Si quhesh?',latin:'Si kouhesh?',fr:'Bonjour ! Comment t’appelles-tu ?'},
        {speaker:'Arta',original:'Quhem Arta. Po ti?',latin:'Tchouhem Arta. Po ti?',fr:'Je m’appelle Arta. Et toi ?'},
        {speaker:'Paul',original:'Unë quhem Paul.',latin:'Unë tchouhem Paul.',fr:'Moi, je m’appelle Paul.'},
        {speaker:'Arta',original:'Nga je, Paul?',latin:'Nga ye, Paul?',fr:'D’où viens-tu, Paul ?'},
        {speaker:'Paul',original:'Jam nga Franca. Po ti?',latin:'Yam nga Frantsa. Po ti?',fr:'Je viens de France. Et toi ?'},
        {speaker:'Arta',original:'Jam nga Shqipëria, nga Tirana.',latin:'Yam nga Chkipëria, nga Tirana.',fr:'Je viens d’Albanie, de Tirana.'},
        {speaker:'Paul',original:'A flet frëngjisht?',latin:'A flet frëngjisht?',fr:'Parles-tu français ?'},
        {speaker:'Arta',original:'Po, flas frëngjisht dhe pak anglisht.',latin:'Po, flas frëngjisht dhe pak anglisht.',fr:'Oui, je parle français et un peu anglais.'},
        {speaker:'Paul',original:'Shumë mirë! Gëzohem që u njohëm.',latin:'Choumë mirë! Gëzohem tchë ou njohem.',fr:'Très bien ! Ravi de faire ta connaissance.'}
      ],
      grammar:[
        {title:'Saluer avec përshëndetje',example:'Përshëndetje!',explanation:'Përshëndetje est une salutation neutre qui convient dans la plupart des situations.'},
        {title:'Demander le prénom avec si quhesh',example:'Si quhesh?',explanation:'Si quhesh signifie « comment t’appelles-tu ? ». Quhem signifie « je m’appelle ».'},
        {title:'Dire son origine avec jam nga',example:'Jam nga Franca.',explanation:'Jam est la première personne de jam (être). Nga signifie « de / depuis » pour l’origine.'},
        {title:'Poser une question avec a',example:'A flet frëngjisht?',explanation:'A placé au début d’une phrase peut introduire une question oui/non.'},
        {title:'Exprimer une langue avec -isht',example:'Flas frëngjisht.',explanation:'De nombreux adverbes de langue se terminent en -isht : frëngjisht, anglisht, shqip.'}
      ],
      vocabulary:[
        {term:'përshëndetje',latin:'përshëndetje',meaning:'bonjour, salutations',kind:'Expression'},
        {term:'si',latin:'si',meaning:'comment',kind:'Adverbe interrogatif'},
        {term:'quhem',latin:'tchouhem',meaning:'je m’appelle',kind:'Verbe'},
        {term:'unë',latin:'ounë',meaning:'moi, je',kind:'Pronom'},
        {term:'ti',latin:'ti',meaning:'toi, tu',kind:'Pronom'},
        {term:'nga',latin:'nga',meaning:'de, depuis',kind:'Préposition'},
        {term:'jam',latin:'yam',meaning:'je suis',kind:'Verbe'},
        {term:'flas',latin:'flas',meaning:'je parle',kind:'Verbe'},
        {term:'pak',latin:'pak',meaning:'un peu',kind:'Adverbe'},
        {term:'gëzohem',latin:'gëzohem',meaning:'je suis ravi',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « comment t’appelles-tu ? » ?',options:['Si quhesh?','Nga je?','A flet?'],accepted:['Si quhesh?'],explanation:'Si quhesh demande le prénom.'},
        {type:'text',question:'Complète : « Je viens de France. »',prompt:'Jam ___ Franca.',accepted:['nga'],solution:'nga',explanation:'Nga introduit l’origine.'},
        {type:'text',question:'Traduis : « un peu »',prompt:'___',accepted:['pak'],solution:'pak',explanation:'Pak signifie un peu.'},
        {type:'choice',question:'Que signifie përshëndetje ?',options:['Bonjour','Merci','Au revoir'],accepted:['Bonjour'],explanation:'Përshëndetje est une salutation.'}
      ]
    },
    2: {
      title:'Në kafene', setting:'Commander un café à Tirana',
      dialogue:[
        {speaker:'Kamerieri',original:'Mirëdita! Çfarë dëshironi?',latin:'Mirëdita! Tchfarë dëshironi?',fr:'Bonjour ! Que désirez-vous ?'},
        {speaker:'Klienti',original:'Një kafe, ju lutem.',latin:'Një kafe, you loutem.',fr:'Un café, s’il vous plaît.'},
        {speaker:'Kamerieri',original:'Me qumësht apo pa qumësht?',latin:'Me tchoumësht apo pa tchoumësht?',fr:'Avec du lait ou sans lait ?'},
        {speaker:'Klienti',original:'Me pak qumësht.',latin:'Me pak tchoumësht.',fr:'Avec un peu de lait.'},
        {speaker:'Kamerieri',original:'Dëshironi edhe ujë?',latin:'Dëshironi edhe oujë?',fr:'Voulez-vous aussi de l’eau ?'},
        {speaker:'Klienti',original:'Po, një gotë ujë, ju lutem.',latin:'Po, një gotë oujë, you loutem.',fr:'Oui, un verre d’eau, s’il vous plaît.'},
        {speaker:'Kamerieri',original:'Dëshironi diçka për të ngrënë?',latin:'Dëshironi ditchka për të ngrënë?',fr:'Voulez-vous quelque chose à manger ?'},
        {speaker:'Klienti',original:'Jo, faleminderit. Vetëm kafe.',latin:'Yo, faleminderit. Vetëm kafe.',fr:'Non, merci. Seulement un café.'},
        {speaker:'Kamerieri',original:'Në rregull. Kafeja kushton njëqind lekë.',latin:'Në rregoull. Kafeja kouston njëtchind lekë.',fr:'Très bien. Le café coûte cent lekë.'},
        {speaker:'Klienti',original:'Ja ku janë. Faleminderit!',latin:'Ya kou janë. Faleminderit!',fr:'Les voici. Merci !'}
      ],
      grammar:[
        {title:'Commander avec një + nom',example:'Një kafe, ju lutem.',explanation:'Një signifie un/une et sert à commander une unité.'},
        {title:'Exprimer « avec » et « sans » avec me / pa',example:'Me qumësht · pa qumësht.',explanation:'Me signifie avec et pa signifie sans.'},
        {title:'Demander poliment avec dëshironi',example:'Dëshironi edhe ujë?',explanation:'Dëshironi est la forme polie ou plurielle de dëshiroj, vouloir.'},
        {title:'Exprimer une négation avec jo',example:'Jo, faleminderit.',explanation:'Jo signifie non. Il peut être suivi d’une explication ou d’un remerciement.'},
        {title:'Dire le prix avec kushton',example:'Kafeja kushton njëqind lekë.',explanation:'Kushton signifie coûte. Le nom défini kafeja signifie le café.'}
      ],
      vocabulary:[
        {term:'kafene',latin:'kafene',meaning:'le café',kind:'Nom féminin'},
        {term:'kafe',latin:'kafe',meaning:'le café (boisson)',kind:'Nom féminin'},
        {term:'qumësht',latin:'tchoumësht',meaning:'le lait',kind:'Nom masculin'},
        {term:'ujë',latin:'oujë',meaning:'l’eau',kind:'Nom masculin'},
        {term:'gotë',latin:'gotë',meaning:'le verre',kind:'Nom féminin'},
        {term:'të ngrënë',latin:'të ngrënë',meaning:'manger',kind:'Expression verbale'},
        {term:'vetëm',latin:'vetëm',meaning:'seulement',kind:'Adverbe'},
        {term:'kushton',latin:'kouston',meaning:'coûte',kind:'Verbe'},
        {term:'lekë',latin:'lekë',meaning:'lek (monnaie)',kind:'Nom'},
        {term:'ju lutem',latin:'you loutem',meaning:'s’il vous plaît',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « sans » ?',options:['pa','me','edhe'],accepted:['pa'],explanation:'Pa signifie sans.'},
        {type:'text',question:'Complète : « un verre d’eau »',prompt:'një ___ ujë',accepted:['gotë'],solution:'gotë',explanation:'Gotë signifie verre.'},
        {type:'text',question:'Traduis : « seulement »',prompt:'___',accepted:['vetëm'],solution:'vetëm',explanation:'Vetëm signifie seulement.'},
        {type:'choice',question:'Que signifie ju lutem ?',options:['S’il vous plaît','Au revoir','Bonjour'],accepted:['S’il vous plaît'],explanation:'Ju lutem est la formule de politesse.'}
      ]
    },
    3: {
      title:'Familja ime', setting:'Présenter sa famille',
      dialogue:[
        {speaker:'Beni',original:'Sa veta jeni në familje?',latin:'Sa veta yeni në familje?',fr:'Combien êtes-vous dans la famille ?'},
        {speaker:'Mira',original:'Jemi katër veta.',latin:'Yemi katër veta.',fr:'Nous sommes quatre.'},
        {speaker:'Beni',original:'A ke vëllezër ose motra?',latin:'A ke vëllezër ose motra?',fr:'As-tu des frères ou des sœurs ?'},
        {speaker:'Mira',original:'Po, kam një vëlla dhe një motër.',latin:'Po, kam një vëlla dhe një motër.',fr:'Oui, j’ai un frère et une sœur.'},
        {speaker:'Beni',original:'Sa vjeç është motra jote?',latin:'Sa vjetch është motra yote?',fr:'Quel âge a ta sœur ?'},
        {speaker:'Mira',original:'Ajo është njëzet vjeçe.',latin:'Ayo është njëzet vjetche.',fr:'Elle a vingt ans.'},
        {speaker:'Beni',original:'Ku jetojnë prindërit e tu?',latin:'Kou yetojnë prindërit e tou?',fr:'Où vivent tes parents ?'},
        {speaker:'Mira',original:'Prindërit e mi jetojnë në Durrës.',latin:'Prindërit e mi yetojnë në Dourrës.',fr:'Mes parents vivent à Durrës.'},
        {speaker:'Beni',original:'A i viziton shpesh?',latin:'A i viziton shpesh?',fr:'Leur rends-tu souvent visite ?'},
        {speaker:'Mira',original:'Po, shkoj atje pothuajse çdo fundjavë.',latin:'Po, shkoy atye pothouayse tchdo foundyavë.',fr:'Oui, j’y vais presque chaque week-end.'}
      ],
      grammar:[
        {title:'Compter les personnes avec sa veta',example:'Jemi katër veta.',explanation:'Veta est un mot utilisé pour compter les personnes dans un groupe.'},
        {title:'Exprimer la possession avec kam',example:'Kam një vëlla.',explanation:'Kam signifie j’ai. C’est la première personne du singulier de kam.'},
        {title:'Demander l’âge avec sa vjeç',example:'Sa vjeç është motra?',explanation:'Sa vjeç signifie quel âge. L’âge s’exprime avec être : është njëzet vjeçe.'},
        {title:'Exprimer la possession avec le possessif après le nom',example:'Motra jote · prindërit e tu.',explanation:'Les possessifs jote et tu suivent le nom. Leur forme dépend du genre et du nombre.'},
        {title:'Exprimer une fréquence avec shpesh',example:'A i viziton shpesh?',explanation:'Shpesh signifie souvent. Çdo signifie chaque : çdo fundjavë, chaque week-end.'}
      ],
      vocabulary:[
        {term:'familje',latin:'familje',meaning:'la famille',kind:'Nom féminin'},
        {term:'vëlla',latin:'vëlla',meaning:'le frère',kind:'Nom masculin'},
        {term:'motër',latin:'motër',meaning:'la sœur',kind:'Nom féminin'},
        {term:'vjeç',latin:'vjetch',meaning:'an(s) (pour l’âge)',kind:'Expression'},
        {term:'prindër',latin:'prindër',meaning:'les parents',kind:'Nom pluriel'},
        {term:'jetoj',latin:'yetoy',meaning:'habiter, vivre',kind:'Verbe'},
        {term:'vizitoj',latin:'vizitoy',meaning:'rendre visite, visiter',kind:'Verbe'},
        {term:'shpesh',latin:'shpesh',meaning:'souvent',kind:'Adverbe'},
        {term:'pothuajse',latin:'pothouayse',meaning:'presque',kind:'Adverbe'},
        {term:'fundjavë',latin:'foundyavë',meaning:'le week-end',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie motër ?',options:['La sœur','Le frère','Les parents'],accepted:['La sœur'],explanation:'Motër signifie sœur.'},
        {type:'text',question:'Complète : « J’ai un frère. »',prompt:'Kam një ___.',accepted:['vëlla'],solution:'vëlla',explanation:'Vëlla signifie frère.'},
        {type:'text',question:'Traduis : « souvent »',prompt:'___',accepted:['shpesh'],solution:'shpesh',explanation:'Shpesh signifie souvent.'},
        {type:'choice',question:'Quelle expression demande l’âge ?',options:['Sa vjeç?','Sa veta?','Ku jeton?'],accepted:['Sa vjeç?'],explanation:'Sa vjeç demande l’âge.'}
      ]
    },
    4: {
      title:'Në hotel', setting:'Demander une chambre à la réception',
      dialogue:[
        {speaker:'Mysafir',original:'Mirëmbrëma. A keni një dhomë të lirë?',latin:'Mirëmbrëma. A keni një dhomë të lirë?',fr:'Bonsoir. Avez-vous une chambre libre ?'},
        {speaker:'Recepsionist',original:'Po, kemi një dhomë për dy persona.',latin:'Po, kemi një dhomë për dy persona.',fr:'Oui, nous avons une chambre pour deux personnes.'},
        {speaker:'Mysafir',original:'Sa kushton për një natë?',latin:'Sa kouston për një natë?',fr:'Combien coûte-t-elle pour une nuit ?'},
        {speaker:'Recepsionist',original:'Pesëdhjetë euro, me mëngjes.',latin:'Pesëdhjetë euro, me mëngjes.',fr:'Cinquante euros, avec le petit-déjeuner.'},
        {speaker:'Mysafir',original:'A ka banjo private?',latin:'A ka banyo private?',fr:'Y a-t-il une salle de bains privée ?'},
        {speaker:'Recepsionist',original:'Po, dhe dhoma ka edhe një ballkon të vogël.',latin:'Po, dhe dhoma ka edhe një ballkon të vogël.',fr:'Oui, et la chambre a aussi un petit balcon.'},
        {speaker:'Mysafir',original:'Shumë mirë. A mund të paguaj me kartë?',latin:'Shumë mirë. A mound të pagouay me kartë?',fr:'Très bien. Puis-je payer par carte ?'},
        {speaker:'Recepsionist',original:'Sigurisht. Më duhet vetëm pasaporta juaj.',latin:'Sigourisht. Më dоуhet vetëm pasaporta youay.',fr:'Bien sûr. J’ai seulement besoin de votre passeport.'},
        {speaker:'Mysafir',original:'Ja ku është. Faleminderit.',latin:'Ya kou është. Faleminderit.',fr:'Le voici. Merci.'},
        {speaker:'Recepsionist',original:'Faleminderit. Kjo është çelësi i dhomës suaj.',latin:'Faleminderit. Kyo është tchelësi i dhomës souay.',fr:'Merci. Voici la clé de votre chambre.'}
      ],
      grammar:[
        {title:'Demander une disponibilité avec a keni',example:'A keni një dhomë të lirë?',explanation:'A en début de phrase introduit une question oui/non. Keni signifie vous avez.'},
        {title:'Exprimer un prix avec sa kushton',example:'Sa kushton për një natë?',explanation:'Sa kushton signifie combien cela coûte.'},
        {title:'Exprimer une caractéristique avec të',example:'Një dhomë të lirë.',explanation:'Të est un marqueur qui relie l’adjectif au nom dans cette construction.'},
        {title:'Demander une permission avec a mund të',example:'A mund të paguaj me kartë?',explanation:'A mund të + verbe signifie « puis-je / peut-on ».'},
        {title:'Exprimer un besoin avec më duhet',example:'Më duhet pasaporta.',explanation:'Më duhet signifie « il me faut ». Le nom suit directement.'}
      ],
      vocabulary:[
        {term:'mysafir',latin:'mysafir',meaning:'le client, l’invité',kind:'Nom masculin'},
        {term:'dhomë',latin:'dhomë',meaning:'la chambre',kind:'Nom féminin'},
        {term:'i lirë',latin:'i lirë',meaning:'libre, disponible',kind:'Adjectif'},
        {term:'natë',latin:'natë',meaning:'la nuit',kind:'Nom féminin'},
        {term:'mëngjes',latin:'mëngjes',meaning:'le petit-déjeuner, le matin',kind:'Nom masculin'},
        {term:'banjo',latin:'banjo',meaning:'la salle de bains',kind:'Nom féminin'},
        {term:'ballkon',latin:'ballkon',meaning:'le balcon',kind:'Nom masculin'},
        {term:'të paguaj',latin:'të pagouay',meaning:'payer',kind:'Verbe'},
        {term:'pasaportë',latin:'pasaportë',meaning:'le passeport',kind:'Nom féminin'},
        {term:'çelës',latin:'tchelës',meaning:'la clé',kind:'Nom masculin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « puis-je payer ? » ?',options:['A mund të paguaj?','Sa kushton?','A keni?'],accepted:['A mund të paguaj?'],explanation:'A mund të introduit une demande de permission.'},
        {type:'text',question:'Complète : « la chambre »',prompt:'___',accepted:['dhomë'],solution:'dhomë',explanation:'Dhomë signifie chambre.'},
        {type:'text',question:'Traduis : « la clé »',prompt:'___',accepted:['çelës'],solution:'çelës',explanation:'Çelës signifie clé.'},
        {type:'choice',question:'Que signifie më duhet ?',options:['Il me faut','Je veux','Je peux'],accepted:['Il me faut'],explanation:'Më duhet exprime un besoin.'}
      ]
    },
    5: {
      title:'Si shkojmë në qendër?', setting:'Demander son chemin en ville',
      dialogue:[
        {speaker:'Turist',original:'Më falni, si shkoj në qendër të qytetit?',latin:'Më falni, si shkoy në qendër të qytetit?',fr:'Excusez-moi, comment aller au centre-ville ?'},
        {speaker:'Kalimtari',original:'Shkoni drejt deri te semafori.',latin:'Shkoni drejt deri te semafori.',fr:'Allez tout droit jusqu’au feu.'},
        {speaker:'Turist',original:'Pastaj kthehem majtas?',latin:'Pastay kthehem maytas?',fr:'Ensuite, je tourne à gauche ?'},
        {speaker:'Kalimtari',original:'Jo, kthehuni djathtas te banka.',latin:'Yo, kthehuni dyathtas te banka.',fr:'Non, tournez à droite à la banque.'},
        {speaker:'Turist',original:'A është larg nga këtu?',latin:'A është larg nga këtu?',fr:'Est-ce loin d’ici ?'},
        {speaker:'Kalimtari',original:'Jo, vetëm pesë minuta në këmbë.',latin:'Yo, vetëm pesë minuta në këmbë.',fr:'Non, seulement cinq minutes à pied.'},
        {speaker:'Turist',original:'A duhet të kaloj urën?',latin:'A duhet të kaloy urën?',fr:'Dois-je traverser le pont ?'},
        {speaker:'Kalimtari',original:'Po, pastaj do të shihni sheshin kryesor.',latin:'Po, pastay do të shihni sheshin kryesor.',fr:'Oui, ensuite vous verrez la place principale.'},
        {speaker:'Turist',original:'Faleminderit shumë për ndihmën!',latin:'Faleminderit shumë për ndihmën!',fr:'Merci beaucoup pour votre aide !'},
        {speaker:'Kalimtari',original:'Me kënaqësi. Kalofshi mirë!',latin:'Me kënaqësi. Kalofshi mirë!',fr:'Avec plaisir. Bonne journée !'}
      ],
      grammar:[
        {title:'Demander un itinéraire avec si shkoj',example:'Si shkoj në qendër?',explanation:'Si shkoj signifie « comment aller ». Në indique la destination ou le lieu.'},
        {title:'Donner une instruction polie avec shkoni',example:'Shkoni drejt.',explanation:'Shkoni est l’impératif poli ou la deuxième personne du pluriel de shkoj.'},
        {title:'Indiquer une direction avec majtas / djathtas',example:'Kthehuni djathtas.',explanation:'Majtas signifie à gauche et djathtas à droite.'},
        {title:'Exprimer une obligation avec duhet të',example:'A duhet të kaloj urën?',explanation:'Duhet të + verbe signifie devoir / il faut.'},
        {title:'Exprimer un futur avec do të',example:'Do të shihni sheshin.',explanation:'Do të + verbe forme le futur : vous verrez.'}
      ],
      vocabulary:[
        {term:'qendër',latin:'qendër',meaning:'le centre',kind:'Nom féminin'},
        {term:'qytet',latin:'qytet',meaning:'la ville',kind:'Nom masculin'},
        {term:'drejt',latin:'drejt',meaning:'tout droit',kind:'Adverbe'},
        {term:'semafor',latin:'semafor',meaning:'le feu de circulation',kind:'Nom masculin'},
        {term:'majtas',latin:'maytas',meaning:'à gauche',kind:'Adverbe'},
        {term:'djathtas',latin:'dyathtas',meaning:'à droite',kind:'Adverbe'},
        {term:'larg',latin:'larg',meaning:'loin',kind:'Adverbe'},
        {term:'në këmbë',latin:'në këmbë',meaning:'à pied',kind:'Expression'},
        {term:'urë',latin:'urë',meaning:'le pont',kind:'Nom féminin'},
        {term:'shesh',latin:'shesh',meaning:'la place',kind:'Nom masculin'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie majtas ?',options:['À gauche','À droite','Tout droit'],accepted:['À gauche'],explanation:'Majtas signifie à gauche.'},
        {type:'text',question:'Complète : « à pied »',prompt:'në ___',accepted:['këmbë'],solution:'këmbë',explanation:'Në këmbë signifie à pied.'},
        {type:'text',question:'Traduis : « le pont »',prompt:'___',accepted:['urë'],solution:'urë',explanation:'Urë signifie pont.'},
        {type:'choice',question:'Quel marqueur forme le futur ?',options:['do të','duhet të','a mund të'],accepted:['do të'],explanation:'Do të forme le futur en albanais.'}
      ]
    }
  }
};
