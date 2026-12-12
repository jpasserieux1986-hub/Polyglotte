export const tigrinyaLessons = {
  A0: {
    1: {
      title:'ንፋለጥ', setting:'Faire connaissance à Asmara',
      dialogue:[
        {speaker:'ሳራ',original:'ሰላም!',latin:'Selam!',fr:'Bonjour !'},
        {speaker:'ጳውሎስ',original:'ሰላም! ከመይ ኣለኺ?',latin:'Kemey alekhi?',fr:'Bonjour ! Comment vas-tu ?'},
        {speaker:'ሳራ',original:'ጽቡቕ ኣለኹ፣ የቐንየለይ። ንስኻኸ?',latin:'Tsebuk alekhu, yeqenyeley. Niskakha?',fr:'Je vais bien, merci. Et toi ?'},
        {speaker:'ጳውሎስ',original:'ኣነ እውን ጽቡቕ ኣለኹ።',latin:'Ane ewn tsebuk alekhu.',fr:'Moi aussi, je vais bien.'},
        {speaker:'ሳራ',original:'ስምካ መን እዩ?',latin:'Semka men eyu?',fr:'Comment t’appelles-tu ?'},
        {speaker:'ጳውሎስ',original:'ስመይ ጳውሎስ እዩ። ናትኪኸ?',latin:'Semey Pawlos eyu. Natkikha?',fr:'Je m’appelle Paul. Et toi ?'},
        {speaker:'ሳራ',original:'ስመይ ሳራ እዩ።',latin:'Semey Sara eyu.',fr:'Je m’appelle Sara.'},
        {speaker:'ጳውሎስ',original:'ካበይ ኢኺ?',latin:'Kabey ikhi?',fr:'D’où viens-tu ?'},
        {speaker:'ሳራ',original:'ካብ ኤርትራ፣ ካብ ኣስመራ እየ።',latin:'Kab Eritrea, kab Asmara eye.',fr:'Je viens d’Érythrée, d’Asmara.'},
        {speaker:'ጳውሎስ',original:'ብምልላይኪ ተሓጒሰ።',latin:'Bimellalayki tehaguse.',fr:'Enchanté de faire ta connaissance.'}
      ],
      grammar:[
        {title:'Saluer avec ሰላም',example:'ሰላም!',explanation:'ሰላም est la salutation courante « bonjour / salut ».'},
        {title:'Demander comment ça va avec ከመይ ኣለኺ',example:'ከመይ ኣለኺ?',explanation:'Cette forme s’adresse à une femme. À un homme, on dit ከመይ ኣለኻ?'},
        {title:'Se présenter avec ስመይ… እዩ',example:'ስመይ ሳራ እዩ።',explanation:'ስመይ signifie « mon nom ». እዩ est une copule masculine/neutre fréquemment employée dans cette formule.'},
        {title:'Demander l’origine avec ካበይ',example:'ካበይ ኢኺ?',explanation:'ካበይ signifie « d’où ». ኢኺ s’adresse à une femme ; ኢኻ à un homme.'},
        {title:'Exprimer l’origine avec ካብ',example:'ካብ ኤርትራ እየ።',explanation:'ካብ signifie « de / depuis » et introduit l’origine.'}
      ],
      vocabulary:[
        {term:'ሰላም',latin:'selam',meaning:'bonjour, paix',kind:'Salutation'},
        {term:'ከመይ',latin:'kemey',meaning:'comment',kind:'Adverbe interrogatif'},
        {term:'ጽቡቕ',latin:'tsebuk',meaning:'bien, bon',kind:'Adjectif'},
        {term:'የቐንየለይ',latin:'yeqenyeley',meaning:'merci',kind:'Expression'},
        {term:'ኣነ',latin:'ane',meaning:'je, moi',kind:'Pronom'},
        {term:'ስም',latin:'sem',meaning:'le nom',kind:'Nom masculin'},
        {term:'ስመይ',latin:'semey',meaning:'mon nom',kind:'Expression'},
        {term:'ካበይ',latin:'kabey',meaning:'d’où',kind:'Adverbe interrogatif'},
        {term:'ካብ',latin:'kab',meaning:'de, depuis',kind:'Préposition'},
        {term:'ተሓጒሰ',latin:'tehaguse',meaning:'je suis heureux / ravi',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie ሰላም ?',options:['Bonjour','Merci','Au revoir'],accepted:['Bonjour'],explanation:'ሰላም est la salutation courante.'},
        {type:'text',question:'Complète : « mon nom »',prompt:'___',accepted:['ስመይ'],solution:'ስመይ',explanation:'ስመይ signifie mon nom.'},
        {type:'text',question:'Traduis : « merci »',prompt:'___',accepted:['የቐንየለይ'],solution:'የቐንየለይ',explanation:'የቐንየለይ signifie merci.'},
        {type:'choice',question:'Quel mot signifie « d’où » ?',options:['ካበይ','ከመይ','ስም'],accepted:['ካበይ'],explanation:'ካበይ demande l’origine.'}
      ]
    },
    2: {
      title:'ኣብ ካፈ', setting:'Commander un café à Asmara',
      dialogue:[
        {speaker:'ኣገልጋሊ',original:'ሰላም። እንታይ ትደልዩ?',latin:'Selam. Entay tideliyu?',fr:'Bonjour. Que désirez-vous ?'},
        {speaker:'ዓሚል',original:'ሓደ ቡን፣ በጃኻ።',latin:'Hade bun, bejakha.',fr:'Un café, s’il te plaît.'},
        {speaker:'ኣገልጋሊ',original:'ሽኮር ትደሊ?',latin:'Shikor tideli?',fr:'Veux-tu du sucre ?'},
        {speaker:'ዓሚል',original:'ኣይፋልን፣ ብዘይ ሽኮር።',latin:'Ayfalən, bəzey shikor.',fr:'Non, sans sucre.'},
        {speaker:'ኣገልጋሊ',original:'ጸባ እውን ትደሊ?',latin:'Tseba ewn tideli?',fr:'Veux-tu aussi du lait ?'},
        {speaker:'ዓሚል',original:'እወ፣ ቁሩብ ጸባ።',latin:'Ewe, qurub tseba.',fr:'Oui, un peu de lait.'},
        {speaker:'ኣገልጋሊ',original:'ካልእ ነገር ትደሊ?',latin:'Kalə neger tideli?',fr:'Désires-tu autre chose ?'},
        {speaker:'ዓሚል',original:'ኣይፋልን፣ ቡን ጥራይ።',latin:'Ayfalən, bun tiray.',fr:'Non, seulement un café.'},
        {speaker:'ኣገልጋሊ',original:'ሰላሳ ናቕፋ እዩ።',latin:'Selasa nakfa eyu.',fr:'Cela fait trente nakfas.'},
        {speaker:'ዓሚል',original:'እንሆ። የቐንየለይ።',latin:'Enho. Yeqenyeley.',fr:'Voilà. Merci.'}
      ],
      grammar:[
        {title:'Commander avec ሓደ + nom',example:'ሓደ ቡን።',explanation:'ሓደ signifie un/une et précède le nom.'},
        {title:'Exprimer une absence avec ብዘይ',example:'ብዘይ ሽኮር።',explanation:'ብዘይ signifie sans et précède le nom.'},
        {title:'Demander poliment avec ትደልዩ',example:'እንታይ ትደልዩ?',explanation:'ትደልዩ est une forme polie ou plurielle de vouloir.'},
        {title:'Exprimer une petite quantité avec ቁሩብ',example:'ቁሩብ ጸባ።',explanation:'ቁሩብ signifie un peu et précède le nom.'},
        {title:'Limiter avec ጥራይ',example:'ቡን ጥራይ።',explanation:'ጥራይ signifie seulement et se place après le nom.'}
      ],
      vocabulary:[
        {term:'ካፈ',latin:'kafe',meaning:'le café',kind:'Nom'},
        {term:'ቡን',latin:'bun',meaning:'le café (boisson)',kind:'Nom'},
        {term:'ሽኮር',latin:'shikor',meaning:'le sucre',kind:'Nom'},
        {term:'ጸባ',latin:'tseba',meaning:'le lait',kind:'Nom'},
        {term:'ብዘይ',latin:'bə zey',meaning:'sans',kind:'Préposition'},
        {term:'ካልእ',latin:'kalə',meaning:'autre',kind:'Adjectif'},
        {term:'ነገር',latin:'neger',meaning:'la chose',kind:'Nom'},
        {term:'ጥራይ',latin:'tiray',meaning:'seulement',kind:'Adverbe'},
        {term:'ናቕፋ',latin:'nakfa',meaning:'le nakfa (monnaie)',kind:'Nom'},
        {term:'እንሆ',latin:'enho',meaning:'voilà, tenez',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « sans » ?',options:['ብዘይ','ጥራይ','ካልእ'],accepted:['ብዘይ'],explanation:'ብዘይ signifie sans.'},
        {type:'text',question:'Complète : « le lait »',prompt:'___',accepted:['ጸባ'],solution:'ጸባ',explanation:'ጸባ signifie lait.'},
        {type:'text',question:'Traduis : « seulement »',prompt:'___',accepted:['ጥራይ'],solution:'ጥራይ',explanation:'ጥራይ signifie seulement.'},
        {type:'choice',question:'Que signifie ቁሩብ ?',options:['Un peu','Beaucoup','Jamais'],accepted:['Un peu'],explanation:'ቁሩብ signifie un peu.'}
      ]
    },
    3: {
      title:'ስድራይ', setting:'Présenter sa famille',
      dialogue:[
        {speaker:'ሚልካ',original:'ስድራኻ ዓባይ ድያ?',latin:'Sidrakha abay diya?',fr:'Ta famille est-elle grande ?'},
        {speaker:'ዳዊት',original:'ኣይፋልን፣ ኣርባዕተ ኢና።',latin:'Ayfalən, arbaete ina.',fr:'Non, nous sommes quatre.'},
        {speaker:'ሚልካ',original:'ኣሕዋት ኣለዉኻ?',latin:'Ahwat alewukha?',fr:'As-tu des frères et sœurs ?'},
        {speaker:'ዳዊት',original:'እወ፣ ሓደ ሓውን ሓንቲ ሓፍትን ኣለዉኒ።',latin:'Ewe, hade hawən hanti haftən alewni.',fr:'Oui, j’ai un frère et une sœur.'},
        {speaker:'ሚልካ',original:'ወለድኻ ኣበይ ይነብሩ?',latin:'Weledkha abey yənəbru?',fr:'Où vivent tes parents ?'},
        {speaker:'ዳዊት',original:'ኣብ ኣስመራ ይነብሩ።',latin:'Ab Asmara yənəbru.',fr:'Ils vivent à Asmara.'},
        {speaker:'ሚልካ',original:'ብብዙሕ ግዜ ትርእዮም ዲኻ?',latin:'Bəbəzuh gize tiriyom dikha?',fr:'Les vois-tu souvent ?'},
        {speaker:'ዳዊት',original:'እወ፣ ኣብ ሰሙን ሓንሳብ እኸይድ እየ።',latin:'Ewe, ab semun hansab ekheyd eye.',fr:'Oui, j’y vais une fois par semaine.'},
        {speaker:'ሚልካ',original:'ጽቡቕ እዩ። ስድራ ኣገዳሲት እያ።',latin:'Tsebuk eyu. Sidra agedasit iya.',fr:'C’est bien. La famille est importante.'},
        {speaker:'ዳዊት',original:'እወ፣ ንስድራይ እፈትዋ።',latin:'Ewe, nəsidray efetwa.',fr:'Oui, j’aime ma famille.'}
      ],
      grammar:[
        {title:'Exprimer la possession avec ኣለዉኒ',example:'ሓደ ሓው ኣለዉኒ።',explanation:'ኣለዉኒ exprime « j’ai ». La forme varie selon le nombre et la classe du possédé.'},
        {title:'Compter avec ኣርባዕተ ኢና',example:'ኣርባዕተ ኢና።',explanation:'ኢና signifie « nous sommes ». Le nombre précède le verbe.'},
        {title:'Exprimer un lieu avec ኣብ',example:'ኣብ ኣስመራ።',explanation:'ኣብ signifie dans / à et introduit le lieu.'},
        {title:'Exprimer une fréquence avec ኣብ ሰሙን',example:'ኣብ ሰሙን ሓንሳብ።',explanation:'Cette expression signifie une fois par semaine.'},
        {title:'Exprimer un sentiment avec ፈትዋ',example:'ንስድራይ እፈትዋ።',explanation:'ፈትዋ signifie aimer. Le suffixe pronominal renvoie à la personne ou à la chose aimée.'}
      ],
      vocabulary:[
        {term:'ስድራ',latin:'sidra',meaning:'la famille',kind:'Nom'},
        {term:'ዓባይ',latin:'abay',meaning:'grand',kind:'Adjectif'},
        {term:'ኣሕዋት',latin:'ahwat',meaning:'les frères et sœurs',kind:'Nom pluriel'},
        {term:'ሓው',latin:'haw',meaning:'le frère',kind:'Nom masculin'},
        {term:'ሓፍቲ',latin:'hafti',meaning:'la sœur',kind:'Nom féminin'},
        {term:'ወለዲ',latin:'weledi',meaning:'les parents',kind:'Nom pluriel'},
        {term:'ነብር',latin:'neber',meaning:'habiter',kind:'Verbe'},
        {term:'ርእየ',latin:'riye',meaning:'voir',kind:'Verbe'},
        {term:'ሰሙን',latin:'semun',meaning:'la semaine',kind:'Nom'},
        {term:'ኣገዳሲ',latin:'agedasi',meaning:'important',kind:'Adjectif'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « la sœur » ?',options:['ሓፍቲ','ሓው','ወለዲ'],accepted:['ሓፍቲ'],explanation:'ሓፍቲ signifie sœur.'},
        {type:'text',question:'Complète : « la famille »',prompt:'___',accepted:['ስድራ'],solution:'ስድራ',explanation:'ስድራ signifie famille.'},
        {type:'text',question:'Traduis : « important »',prompt:'___',accepted:['ኣገዳሲ'],solution:'ኣገዳሲ',explanation:'ኣገዳሲ signifie important.'},
        {type:'choice',question:'Quel mot introduit le lieu « à / dans » ?',options:['ኣብ','ን','እወ'],accepted:['ኣብ'],explanation:'ኣብ introduit un lieu.'}
      ]
    },
    4: {
      title:'ኣብ ሆቴል', setting:'Demander une chambre à la réception',
      dialogue:[
        {speaker:'ጋሻ',original:'ሰላም። ክፉት ክፍሊ ኣለኩም?',latin:'Selam. Kifut kifli alekum?',fr:'Bonjour. Avez-vous une chambre disponible ?'},
        {speaker:'ሰራሕተኛ',original:'እወ፣ ንኽልተ ሰባት ዝኸውን ክፍሊ ኣለና።',latin:'Ewe, nəkhilte sebat zəkhewn kifli alena.',fr:'Oui, nous avons une chambre pour deux personnes.'},
        {speaker:'ጋሻ',original:'ሓደ ለይቲ ክንደይ እዩ?',latin:'Hade leyti kindey eyu?',fr:'Combien coûte une nuit ?'},
        {speaker:'ሰራሕተኛ',original:'ሓደ ሚእቲ ናቕፋ፣ ብቁርሲ ሓዊሱ።',latin:'Hade miiti nakfa, bəqursi hawisu.',fr:'Cent nakfas, petit-déjeuner compris.'},
        {speaker:'ጋሻ',original:'ኣብቲ ክፍሊ ሻወር ኣሎ?',latin:'Abti kifli shower alo?',fr:'Y a-t-il une douche dans la chambre ?'},
        {speaker:'ሰራሕተኛ',original:'እወ፣ ኣሎ። ባልኮን እውን ኣለዎ።',latin:'Ewe, alo. Balkon ewn alewo.',fr:'Oui. Elle a aussi un balcon.'},
        {speaker:'ጋሻ',original:'ብካርድ ክኸፍል ይኽእል?',latin:'Bəkard kəkhefil yikhel?',fr:'Puis-je payer par carte ?'},
        {speaker:'ሰራሕተኛ',original:'እወ። ፓስፖርትካ ሃበኒ፣ በጃኻ።',latin:'Ewe. Pasportka habeni, bejakha.',fr:'Oui. Donnez-moi votre passeport, s’il vous plaît.'},
        {speaker:'ጋሻ',original:'እንሆ። የቐንየለይ።',latin:'Enho. Yeqenyeley.',fr:'Le voici. Merci.'},
        {speaker:'ሰራሕተኛ',original:'እንኳዕ ደሓን መጻእካ። ጽቡቕ ምቕማጥ።',latin:'Enkua dehan metsakhka. Tsebuk meqemat.',fr:'Bienvenue. Bon séjour.'}
      ],
      grammar:[
        {title:'Demander une disponibilité avec ኣለኩም',example:'ክፉት ክፍሊ ኣለኩም?',explanation:'ኣለኩም signifie « avez-vous ? » à la forme polie ou plurielle.'},
        {title:'Demander un prix avec ክንደይ እዩ',example:'ሓደ ለይቲ ክንደይ እዩ?',explanation:'ክንደይ signifie combien et demande le prix ou la quantité.'},
        {title:'Exprimer l’existence avec ኣሎ',example:'ሻወር ኣሎ?',explanation:'ኣሎ signifie il y a / il existe au singulier.'},
        {title:'Exprimer un moyen avec ብ-',example:'ብካርድ ክኸፍል?',explanation:'ብ- signifie par / au moyen de et se rattache au nom.'},
        {title:'Demander poliment avec ሃበኒ',example:'ፓስፖርትካ ሃበኒ።',explanation:'ሃበኒ signifie « donne-moi ». Le suffixe -ኒ indique le destinataire.'}
      ],
      vocabulary:[
        {term:'ሆቴል',latin:'hotel',meaning:'l’hôtel',kind:'Nom'},
        {term:'ጋሻ',latin:'gasha',meaning:'le client, l’invité',kind:'Nom'},
        {term:'ክፉት',latin:'kifut',meaning:'libre, disponible',kind:'Adjectif'},
        {term:'ክፍሊ',latin:'kifli',meaning:'la chambre',kind:'Nom'},
        {term:'ለይቲ',latin:'leyti',meaning:'la nuit',kind:'Nom'},
        {term:'ቁርሲ',latin:'qursi',meaning:'le petit-déjeuner',kind:'Nom'},
        {term:'ሻወር',latin:'shower',meaning:'la douche',kind:'Nom'},
        {term:'ባልኮን',latin:'balkon',meaning:'le balcon',kind:'Nom'},
        {term:'ካርድ',latin:'kard',meaning:'la carte',kind:'Nom'},
        {term:'ፓስፖርት',latin:'pasport',meaning:'le passeport',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « la chambre » ?',options:['ክፍሊ','ሆቴል','ለይቲ'],accepted:['ክፍሊ'],explanation:'ክፍሊ signifie chambre.'},
        {type:'text',question:'Complète : « le passeport »',prompt:'___',accepted:['ፓስፖርት'],solution:'ፓስፖርት',explanation:'ፓስፖርት signifie passeport.'},
        {type:'text',question:'Traduis : « la nuit »',prompt:'___',accepted:['ለይቲ'],solution:'ለይቲ',explanation:'ለይቲ signifie nuit.'},
        {type:'choice',question:'Quel mot signifie « il y a » ?',options:['ኣሎ','ክንደይ','ብ'],accepted:['ኣሎ'],explanation:'ኣሎ exprime l’existence.'}
      ]
    },
    5: {
      title:'መደብ ቀዳመ ሰንበት', setting:'Organiser une sortie le week-end',
      dialogue:[
        {speaker:'ሳራ',original:'ቀዳመ ሰንበት እንታይ ክትገብር ኢኻ?',latin:'Qedame senbet entay kətgeber ikha?',fr:'Que vas-tu faire ce week-end ?'},
        {speaker:'ዳዊት',original:'ምስ ስድራይ ናብ ባሕሪ ክኸይድ እየ።',latin:'Mis sidray nab bahri kəkheyd eye.',fr:'Je vais aller à la mer avec ma famille.'},
        {speaker:'ሳራ',original:'ኣበይ ክትቅመጡ ኢኹም?',latin:'Abey kətqemetu ikhum?',fr:'Où allez-vous loger ?'},
        {speaker:'ዳዊት',original:'ኣብ ሓደ ንእሽቶ ሆቴል።',latin:'Ab hade nishito hotel.',fr:'Dans un petit hôtel.'},
        {speaker:'ሳራ',original:'ክንደይ መዓልቲ ክትጸንሑ?',latin:'Kindey mealti kətetsenhu?',fr:'Combien de jours allez-vous rester ?'},
        {speaker:'ዳዊት',original:'ክልተ መዓልቲ። ብሰንበት ክንምለስ ኢና።',latin:'Kilte mealti. Bəsənbet kənməles ina.',fr:'Deux jours. Nous rentrerons dimanche.'},
        {speaker:'ሳራ',original:'ኣብቲ ግዜ ኣየር ጽቡቕ እዩ?',latin:'Abti gize ayer tsebuk eyu?',fr:'Le temps est-il beau à cette période ?'},
        {speaker:'ዳዊት',original:'እወ፣ ግን ምሸት ቁሩብ ይዝሕል።',latin:'Ewe, gin mshet qurub yizəhl.',fr:'Oui, mais le soir il fait un peu frais.'},
        {speaker:'ሳራ',original:'ጽቡቕ ጉዕዞ ይሃልኩም!',latin:'Tsebuk gudzo yihalkum!',fr:'Bon voyage !'},
        {speaker:'ዳዊት',original:'የቐንየለይ። ምስ ተመለስና ክነግረኪ እየ።',latin:'Yeqenyeley. Mis temelesna kenegreki eye.',fr:'Merci. Je te raconterai à notre retour.'}
      ],
      grammar:[
        {title:'Exprimer un projet futur avec ክ- + verbe',example:'ክኸይድ እየ።',explanation:'Le préfixe ክ- avec la forme verbale et እየ exprime une action future ou un projet.'},
        {title:'Exprimer une destination avec ናብ',example:'ናብ ባሕሪ።',explanation:'ናብ signifie vers / à et introduit une destination.'},
        {title:'Demander une durée avec ክንደይ መዓልቲ',example:'ክንደይ መዓልቲ?',explanation:'ክንደይ መዓልቲ signifie combien de jours.'},
        {title:'Exprimer une opposition avec ግን',example:'እወ፣ ግን ምሸት…',explanation:'ግን signifie mais et introduit un contraste.'},
        {title:'Exprimer une postériorité avec ምስ',example:'ምስ ተመለስና።',explanation:'ምስ peut signifier quand / après que et introduit un événement postérieur.'}
      ],
      vocabulary:[
        {term:'ቀዳመ ሰንበት',latin:'qedame senbet',meaning:'le week-end',kind:'Expression'},
        {term:'መደብ',latin:'medeb',meaning:'le programme, le plan',kind:'Nom'},
        {term:'ባሕሪ',latin:'bahri',meaning:'la mer',kind:'Nom'},
        {term:'ንእሽቶ',latin:'nishito',meaning:'petit',kind:'Adjectif'},
        {term:'መዓልቲ',latin:'mealti',meaning:'le jour',kind:'Nom'},
        {term:'ሰንበት',latin:'senbet',meaning:'dimanche',kind:'Nom'},
        {term:'ኣየር',latin:'ayer',meaning:'le temps, l’air',kind:'Nom'},
        {term:'ምሸት',latin:'mshet',meaning:'le soir',kind:'Nom'},
        {term:'ይዝሕል',latin:'yizəhl',meaning:'il fait frais',kind:'Verbe'},
        {term:'ጉዕዞ',latin:'gudzo',meaning:'le voyage',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « la mer » ?',options:['ባሕሪ','ኣየር','ሆቴል'],accepted:['ባሕሪ'],explanation:'ባሕሪ signifie mer.'},
        {type:'text',question:'Complète : « le jour »',prompt:'___',accepted:['መዓልቲ'],solution:'መዓልቲ',explanation:'መዓልቲ signifie jour.'},
        {type:'text',question:'Traduis : « le voyage »',prompt:'___',accepted:['ጉዕዞ'],solution:'ጉዕዞ',explanation:'ጉዕዞ signifie voyage.'},
        {type:'choice',question:'Quel mot signifie « mais » ?',options:['ግን','ምስ','ናብ'],accepted:['ግን'],explanation:'ግን introduit une opposition.'}
      ]
    }
  }
};
