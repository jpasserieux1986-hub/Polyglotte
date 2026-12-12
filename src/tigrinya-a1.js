export const tigrinyaA1Lessons = {
  A1: {
    1: {
      title:'ኣብ ከተማ ጉዕዞ', setting:'Prendre le bus à Asmara',
      dialogue:[
        {speaker:'ተጓዓዛይ',original:'ይቕሬታ፣ ናብ ማእከል ከተማ ዝኸይድ ኣውቶቡስ ኣየናይ እዩ?',latin:'Yiqreta, nab maekel ketema zəkheyd autobus ayenay eyu?',fr:'Excusez-moi, quel bus va au centre-ville ?'},
        {speaker:'ነባሪ',original:'ቁጽሪ ሓሙሽተ ዝኾነ ኣውቶቡስ ውሰድ።',latin:'Qetsri hamushte zəkone autobus wused.',fr:'Prenez le bus numéro cinq.'},
        {speaker:'ተጓዓዛይ',original:'መደበር ኣበይ ኣሎ?',latin:'Medebər abey alo?',fr:'Où est l’arrêt ?'},
        {speaker:'ነባሪ',original:'ኣብ ቅድሚ እቲ ድኳን እዩ።',latin:'Ab qidmi eti dikan eyu.',fr:'Il est devant ce magasin.'},
        {speaker:'ተጓዓዛይ',original:'ክሳብ ማእከል ክንደይ ደቒቕ ይወስድ?',latin:'Kisab maekel kindey deqiq yewesed?',fr:'Combien de minutes faut-il pour arriver au centre ?'},
        {speaker:'ነባሪ',original:'ኣስታት ዕስራ ደቒቕ፣ ትራፊክ እንተዘይሃልዩ።',latin:'Astat esra deqiq, trafik entezeyhalyu.',fr:'Environ vingt minutes, s’il n’y a pas de circulation.'},
        {speaker:'ተጓዓዛይ',original:'ክፍሊት ክንደይ እዩ?',latin:'Kiflit kindey eyu?',fr:'Combien coûte le trajet ?'},
        {speaker:'ነባሪ',original:'ኣስራ ናቕፋ እዩ።',latin:'Asra nakfa eyu.',fr:'Cela coûte dix nakfas.'},
        {speaker:'ተጓዓዛይ',original:'ኣብ ኣየናይ መደበር ክወርድ ኣለኒ?',latin:'Ab ayenay medebər kəwered aleni?',fr:'À quel arrêt dois-je descendre ?'},
        {speaker:'ነባሪ',original:'ኣብ መወዳእታ መደበር ውረድ።',latin:'Ab mewedeta medebər wured.',fr:'Descendez au dernier arrêt.'}
      ],
      grammar:[
        {title:'Demander un moyen de transport avec ኣየናይ',example:'ኣየናይ ኣውቶቡስ?',explanation:'ኣየናይ signifie quel / lequel et précède le nom.'},
        {title:'Localiser avec ኣብ ቅድሚ',example:'ኣብ ቅድሚ እቲ ድኳን።',explanation:'ኣብ ቅድሚ signifie devant et introduit un repère spatial.'},
        {title:'Demander une durée avec ክንደይ ደቒቕ',example:'ክንደይ ደቒቕ ይወስድ?',explanation:'Cette expression signifie combien de minutes cela prend.'},
        {title:'Exprimer une condition avec እንተ',example:'ትራፊክ እንተዘይሃልዩ።',explanation:'እንተ introduit une condition : si…' },
        {title:'Exprimer une obligation avec ኣለኒ',example:'ክወርድ ኣለኒ።',explanation:'ኣለኒ signifie « je dois / il me faut » dans cette construction.'}
      ],
      vocabulary:[
        {term:'ተጓዓዛይ',latin:'tegwazay',meaning:'le voyageur',kind:'Nom'},
        {term:'ማእከል',latin:'maekel',meaning:'le centre',kind:'Nom'},
        {term:'ከተማ',latin:'ketema',meaning:'la ville',kind:'Nom'},
        {term:'ኣውቶቡስ',latin:'autobus',meaning:'le bus',kind:'Nom'},
        {term:'መደበር',latin:'medebər',meaning:'l’arrêt, la station',kind:'Nom'},
        {term:'ቅድሚ',latin:'qidmi',meaning:'devant, avant',kind:'Préposition'},
        {term:'ደቒቕ',latin:'deqiq',meaning:'la minute',kind:'Nom'},
        {term:'ትራፊክ',latin:'trafik',meaning:'la circulation',kind:'Nom'},
        {term:'ክፍሊት',latin:'kiflit',meaning:'le tarif',kind:'Nom'},
        {term:'ወሪድ',latin:'werid',meaning:'descendre',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « le centre » ?',options:['ማእከል','መደበር','ከተማ'],accepted:['ማእከል'],explanation:'ማእከል signifie centre.'},
        {type:'text',question:'Complète : « la minute »',prompt:'___',accepted:['ደቒቕ'],solution:'ደቒቕ',explanation:'ደቒቕ signifie minute.'},
        {type:'text',question:'Traduis : « le tarif »',prompt:'___',accepted:['ክፍሊት'],solution:'ክፍሊት',explanation:'ክፍሊት signifie tarif.'},
        {type:'choice',question:'Quelle expression introduit une condition ?',options:['እንተ','ኣብ','ክንደይ'],accepted:['እንተ'],explanation:'እንተ introduit une condition.'}
      ]
    },
    2: {
      title:'ኣብ ስራሕ', setting:'Parler de son travail',
      dialogue:[
        {speaker:'ሚካኤል',original:'ኣበይ ትሰርሕ ኣለኻ?',latin:'Abey tisərəh aləkha?',fr:'Où travailles-tu ?'},
        {speaker:'ሄለን',original:'ኣብ ሓደ ቤት ጽሕፈት እሰርሕ።',latin:'Ab hade bet tsihfet əsərəh.',fr:'Je travaille dans un bureau.'},
        {speaker:'ሚካኤል',original:'እንታይ ስራሕ ትገብሪ?',latin:'Entay siraḥ tigebri?',fr:'Quel travail fais-tu ?'},
        {speaker:'ሄለን',original:'ሕሳብ እቆጽር እየ።',latin:'Hisab eqotsər eye.',fr:'Je fais de la comptabilité.'},
        {speaker:'ሚካኤል',original:'ስራሕኪ ትፈትዊዶ?',latin:'Sirahki tifetwido?',fr:'Aimes-tu ton travail ?'},
        {speaker:'ሄለን',original:'እወ፣ ግን ሓደ ሓደ ግዜ ብዙሕ ስራሕ ኣሎ።',latin:'Ewe, gin hade hade gize bizuh sirah alo.',fr:'Oui, mais parfois il y a beaucoup de travail.'},
        {speaker:'ሚካኤል',original:'ኣብ ሰዓት ክንደይ ትጅምሪ?',latin:'Ab seat kindey tijemri?',fr:'À quelle heure commences-tu ?'},
        {speaker:'ሄለን',original:'ኣብ ሰዓት ሸሞንተ እጅምር።',latin:'Ab seat shemonte ejemər.',fr:'Je commence à huit heures.'},
        {speaker:'ሚካኤል',original:'ድሕሪ ስራሕ እንታይ ትገብሪ?',latin:'Dihri sirah entay tigebri?',fr:'Que fais-tu après le travail ?'},
        {speaker:'ሄለን',original:'ኣንብብ ወይ ምስ መሓዙተይ እወጽእ።',latin:'Anbeb wey mis mehazutey ewetsə.',fr:'Je lis ou je sors avec mes amies.'}
      ],
      grammar:[
        {title:'Exprimer une action habituelle avec እ- + verbe',example:'እሰርሕ።',explanation:'Le préfixe verbal እ- marque ici la première personne au présent.'},
        {title:'Demander une activité avec እንታይ ስራሕ',example:'እንታይ ስራሕ ትገብሪ?',explanation:'እንታይ signifie quoi / quel. ስራሕ désigne le travail.'},
        {title:'Exprimer un goût avec ትፈትዊ',example:'ስራሕኪ ትፈትዊዶ?',explanation:'ፈትወ signifie aimer. La forme varie selon la personne à qui l’on s’adresse.'},
        {title:'Exprimer une fréquence avec ሓደ ሓደ ግዜ',example:'ሓደ ሓደ ግዜ።',explanation:'Cette expression signifie parfois / de temps en temps.'},
        {title:'Exprimer une succession avec ድሕሪ',example:'ድሕሪ ስራሕ።',explanation:'ድሕሪ signifie après et introduit le moment qui suit.'}
      ],
      vocabulary:[
        {term:'ስራሕ',latin:'sirah',meaning:'le travail',kind:'Nom'},
        {term:'ቤት ጽሕፈት',latin:'bet tsihfet',meaning:'le bureau',kind:'Expression'},
        {term:'ሕሳብ',latin:'hisab',meaning:'le compte, la comptabilité',kind:'Nom'},
        {term:'ምቑጻር',latin:'məqotsar',meaning:'compter',kind:'Verbe'},
        {term:'ሰዓት',latin:'seat',meaning:'l’heure',kind:'Nom'},
        {term:'ጅምር',latin:'jemər',meaning:'commencer',kind:'Verbe'},
        {term:'ድሕሪ',latin:'dihri',meaning:'après',kind:'Préposition'},
        {term:'ሓደ ሓደ ግዜ',latin:'hade hade gize',meaning:'parfois',kind:'Expression'},
        {term:'ምስ',latin:'mis',meaning:'avec',kind:'Préposition'},
        {term:'መሓዛ',latin:'mehaz',meaning:'l’amie',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « parfois » ?',options:['ሓደ ሓደ ግዜ','ድሕሪ ስራሕ','ኣብ ሰዓት'],accepted:['ሓደ ሓደ ግዜ'],explanation:'ሓደ ሓደ ግዜ signifie parfois.'},
        {type:'text',question:'Complète : « le travail »',prompt:'___',accepted:['ስራሕ'],solution:'ስራሕ',explanation:'ስራሕ signifie travail.'},
        {type:'text',question:'Traduis : « après »',prompt:'___',accepted:['ድሕሪ'],solution:'ድሕሪ',explanation:'ድሕሪ signifie après.'},
        {type:'choice',question:'Quel mot signifie « l’heure » ?',options:['ሰዓት','ሕሳብ','መሓዛ'],accepted:['ሰዓት'],explanation:'ሰዓት signifie heure.'}
      ]
    },
    3: {
      title:'ኣብ ምግቢ ቤት', setting:'Commander un repas',
      dialogue:[
        {speaker:'ኣገልጋሊ',original:'እንቋዕ ብደሓን መጻእኩም። እንታይ ትእዝዙ?',latin:'Enkua bdehan metsakum. Entay tiezu?',fr:'Bienvenue. Que désirez-vous commander ?'},
        {speaker:'ዓሚል',original:'እንጀራ ምስ ዝግኒ ክበልዕ እደሊ።',latin:'Enjera mis zigni kəbelə edeli.',fr:'Je voudrais manger de l’injera avec du zigni.'},
        {speaker:'ኣገልጋሊ',original:'ጽቡቕ ምርጫ እዩ። እንታይ ክትሰትዩ?',latin:'Tsebuk mərtsha eyu. Entay kətsəteyu?',fr:'Bon choix. Que souhaitez-vous boire ?'},
        {speaker:'ዓሚል',original:'ሓደ ብርጭቆ ማይ።',latin:'Hade birchqo may.',fr:'Un verre d’eau.'},
        {speaker:'ኣገልጋሊ',original:'ቀዝሒ ወይ ሙቐት?',latin:'Qezhi wey muqet?',fr:'Froide ou chaude ?'},
        {speaker:'ዓሚል',original:'ቀዝሒ፣ በጃኻ።',latin:'Qezhi, bejakha.',fr:'Froide, s’il te plaît.'},
        {speaker:'ኣገልጋሊ',original:'እቲ ምግቢ ብዕስራ ደቒቕ ድሉው ክኸውን እዩ።',latin:'Eti megbi besra deqiq dəluy kəkhewn eyu.',fr:'Le repas sera prêt dans vingt minutes.'},
        {speaker:'ዓሚል',original:'ጽቡቕ። የቐንየለይ።',latin:'Tsebuk. Yeqenyeley.',fr:'Très bien. Merci.'},
        {speaker:'ኣገልጋሊ',original:'ካልእ ነገር ትደልዩ?',latin:'Kalə neger tideliyu?',fr:'Désirez-vous autre chose ?'},
        {speaker:'ዓሚል',original:'ኣይፋልን። ሕሳብ ኣብ መወዳእታ ክሓትት እየ።',latin:'Ayfalən. Hisab ab mewedeta kəhatet eye.',fr:'Non. Je demanderai l’addition à la fin.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec እደሊ',example:'ክበልዕ እደሊ።',explanation:'እደሊ signifie je veux. Le verbe souhaité précède la forme de vouloir.'},
        {title:'Exprimer un accompagnement avec ምስ',example:'እንጀራ ምስ ዝግኒ።',explanation:'ምስ signifie avec et relie deux éléments.'},
        {title:'Demander une boisson avec እንታይ ክትሰትዩ',example:'እንታይ ክትሰትዩ?',explanation:'ክትሰትዩ signifie boire à la forme polie/plurielle.'},
        {title:'Exprimer une durée avec ብ… ደቒቕ',example:'ብዕስራ ደቒቕ።',explanation:'ብ + durée indique le temps nécessaire.'},
        {title:'Exprimer une postériorité avec ኣብ መወዳእታ',example:'ኣብ መወዳእታ።',explanation:'Cette expression signifie à la fin.'}
      ],
      vocabulary:[
        {term:'ምግቢ ቤት',latin:'megbi bet',meaning:'le restaurant',kind:'Expression'},
        {term:'እንጀራ',latin:'enjera',meaning:'l’injera',kind:'Nom'},
        {term:'ዝግኒ',latin:'zigni',meaning:'le zigni (ragoût érythréen)',kind:'Nom'},
        {term:'ምብላዕ',latin:'mebla',meaning:'manger',kind:'Verbe'},
        {term:'ምርጫ',latin:'mərtsha',meaning:'le choix',kind:'Nom'},
        {term:'ምስታይ',latin:'mestay',meaning:'boire',kind:'Verbe'},
        {term:'ብርጭቆ',latin:'birchqo',meaning:'le verre',kind:'Nom'},
        {term:'ማይ',latin:'may',meaning:'l’eau',kind:'Nom'},
        {term:'ቀዝሒ',latin:'qezhi',meaning:'froid',kind:'Adjectif'},
        {term:'ሕሳብ',latin:'hisab',meaning:'l’addition, le compte',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « l’eau » ?',options:['ማይ','ሕሳብ','ምርጫ'],accepted:['ማይ'],explanation:'ማይ signifie eau.'},
        {type:'text',question:'Complète : « le restaurant »',prompt:'___ ___',accepted:['ምግቢ ቤት'],solution:'ምግቢ ቤት',explanation:'ምግቢ ቤት signifie restaurant.'},
        {type:'text',question:'Traduis : « manger »',prompt:'___',accepted:['ምብላዕ'],solution:'ምብላዕ',explanation:'ምብላዕ signifie manger.'},
        {type:'choice',question:'Que signifie ኣብ መወዳእታ ?',options:['À la fin','Au début','À côté'],accepted:['À la fin'],explanation:'ኣብ መወዳእታ signifie à la fin.'}
      ]
    },
    4: {
      title:'ኣብ ዕዳጋ', setting:'Acheter des fruits au marché',
      dialogue:[
        {speaker:'ሸያጢ',original:'እንታይ ክሕግዘኩም ይኽእል?',latin:'Entay kəhegzekum yikhel?',fr:'Que puis-je faire pour vous ?'},
        {speaker:'ዓሚል',original:'ሓደ ኪሎ ኣፕል ክዕድግ እደሊ።',latin:'Hade kilo apl kəedeg edeli.',fr:'Je voudrais acheter un kilo de pommes.'},
        {speaker:'ሸያጢ',original:'እዚ ኣፕል ካብ ከባቢ እዩ።',latin:'Ezi apl kab kebabi eyu.',fr:'Ces pommes viennent de la région.'},
        {speaker:'ዓሚል',original:'ጽቡቕ እዩ። ብዙሕ ጥዑም ድዩ?',latin:'Tsebuk eyu. Bizuh tium diyu?',fr:'Très bien. Sont-elles très sucrées ?'},
        {speaker:'ሸያጢ',original:'እወ፣ ብጣዕሚ ጥዑም እየን።',latin:'Ewe, bitaemi tium eyen.',fr:'Oui, elles sont très sucrées.'},
        {speaker:'ዓሚል',original:'እንታይ ዋጋ ኣለዎ?',latin:'Entay waga alewo?',fr:'Quel est le prix ?'},
        {speaker:'ሸያጢ',original:'ሰላሳ ናቕፋ ንኪሎ።',latin:'Selasa nakfa nəkilo.',fr:'Trente nakfas le kilo.'},
        {speaker:'ዓሚል',original:'ክልተ ኪሎ ሃበኒ።',latin:'Kilte kilo habeni.',fr:'Donnez-m’en deux kilos.'},
        {speaker:'ሸያጢ',original:'እንሆ። ስልሳ ናቕፋ እዩ።',latin:'Enho. Silsa nakfa eyu.',fr:'Voilà. Cela fait soixante nakfas.'},
        {speaker:'ዓሚል',original:'የቐንየለይ። ሰናይ መዓልቲ!',latin:'Yeqenyeley. Senay mealti!',fr:'Merci. Bonne journée !'}
      ],
      grammar:[
        {title:'Demander de l’aide avec ክሕግዘኩም',example:'እንታይ ክሕግዘኩም ይኽእል?',explanation:'ክሕግዘኩም signifie « vous aider ». La forme polie inclut le suffixe du destinataire.'},
        {title:'Exprimer un achat souhaité avec ክዕድግ እደሊ',example:'ክዕድግ እደሊ።',explanation:'እደሊ signifie je veux. Le verbe acheter précède cette forme.'},
        {title:'Exprimer une provenance avec ካብ',example:'ካብ ከባቢ እዩ።',explanation:'ካብ signifie de / provenant de.'},
        {title:'Demander un prix avec እንታይ ዋጋ',example:'እንታይ ዋጋ ኣለዎ?',explanation:'ዋጋ signifie prix. ኣለዎ demande quel prix il a.'},
        {title:'Exprimer une quantité avec ኪሎ',example:'ክልተ ኪሎ።',explanation:'ኪሎ signifie kilo. Le nombre précède l’unité.'}
      ],
      vocabulary:[
        {term:'ዕዳጋ',latin:'edaga',meaning:'le marché',kind:'Nom'},
        {term:'ሸያጢ',latin:'sheyati',meaning:'le vendeur',kind:'Nom'},
        {term:'ኣፕል',latin:'apl',meaning:'la pomme',kind:'Nom'},
        {term:'ኪሎ',latin:'kilo',meaning:'le kilo',kind:'Nom'},
        {term:'ከባቢ',latin:'kebabi',meaning:'la région, les environs',kind:'Nom'},
        {term:'ጥዑም',latin:'tium',meaning:'sucré, délicieux',kind:'Adjectif'},
        {term:'ዋጋ',latin:'waga',meaning:'le prix',kind:'Nom'},
        {term:'ሃበኒ',latin:'habeni',meaning:'donnez-moi',kind:'Impératif'},
        {term:'ስልሳ',latin:'silsa',meaning:'soixante',kind:'Nombre'},
        {term:'ሰናይ መዓልቲ',latin:'senay mealti',meaning:'bonne journée',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « le marché » ?',options:['ዕዳጋ','ከባቢ','ዋጋ'],accepted:['ዕዳጋ'],explanation:'ዕዳጋ signifie marché.'},
        {type:'text',question:'Complète : « le prix »',prompt:'___',accepted:['ዋጋ'],solution:'ዋጋ',explanation:'ዋጋ signifie prix.'},
        {type:'text',question:'Traduis : « le vendeur »',prompt:'___',accepted:['ሸያጢ'],solution:'ሸያጢ',explanation:'ሸያጢ signifie vendeur.'},
        {type:'choice',question:'Quel mot signifie « soixante » ?',options:['ስልሳ','ሰላሳ','ክልተ'],accepted:['ስልሳ'],explanation:'ስልሳ signifie soixante.'}
      ]
    },
    5: {
      title:'መደብ ናይ ቀዳመ ሰንበት', setting:'Organiser une sortie le week-end',
      dialogue:[
        {speaker:'ሚርያም',original:'ቀዳመ ሰንበት እንታይ ክትገብር ኢኻ?',latin:'Qedame senbet entay kətgeber ikha?',fr:'Que vas-tu faire ce week-end ?'},
        {speaker:'ዮናስ',original:'ምስ ዓርከይ ናብ ዓዲ ክኸይድ እየ።',latin:'Mis arkey nab adi kəkheyd eye.',fr:'Je vais aller au village avec mon ami.'},
        {speaker:'ሚርያም',original:'ኣበይ እዩ እቲ ዓዲ?',latin:'Abey eyu eti adi?',fr:'Où se trouve ce village ?'},
        {speaker:'ዮናስ',original:'ካብ ኣስመራ ሓደ ሰዓት ርሑቕ እዩ።',latin:'Kab Asmara hade seat rikhuk eyu.',fr:'Il est à une heure d’Asmara.'},
        {speaker:'ሚርያም',original:'ክንደይ መዓልቲ ክትጸንሑ?',latin:'Kindey mealti kətetsenhu?',fr:'Combien de jours allez-vous rester ?'},
        {speaker:'ዮናስ',original:'ሓደ መዓልቲ። ምሸት ክንምለስ ኢና።',latin:'Hade mealti. Mshet kənməles ina.',fr:'Un jour. Nous rentrerons le soir.'},
        {speaker:'ሚርያም',original:'ኣብቲ ዓዲ እንታይ ክትገብሩ?',latin:'Abti adi entay kətgeberu?',fr:'Que ferez-vous dans ce village ?'},
        {speaker:'ዮናስ',original:'ኣብ ገጠር ክንዘውር ኢና።',latin:'Ab geter kənzewər ina.',fr:'Nous nous promènerons à la campagne.'},
        {speaker:'ሚርያም',original:'ጽቡቕ ግዜ ይሃልኩም!',latin:'Tsebuk gize yihalkum!',fr:'Passez un bon moment !'},
        {speaker:'ዮናስ',original:'የቐንየለይ። ምስ ተመለስና ክንራኸብ ኢና።',latin:'Yeqenyeley. Mis temelesna kenrakheb ina.',fr:'Merci. Nous nous reverrons à notre retour.'}
      ],
      grammar:[
        {title:'Exprimer un projet futur avec ክ- + verbe',example:'ክኸይድ እየ።',explanation:'La forme ክ- + verbe + እየ exprime une intention ou un projet futur.'},
        {title:'Exprimer une destination avec ናብ',example:'ናብ ዓዲ።',explanation:'ናብ signifie vers / à et introduit la destination.'},
        {title:'Exprimer une distance avec ርሑቕ',example:'ሓደ ሰዓት ርሑቕ።',explanation:'ርሑቕ signifie loin. La durée peut être utilisée pour mesurer la distance.'},
        {title:'Exprimer une durée avec ክንደይ መዓልቲ',example:'ክንደይ መዓልቲ?',explanation:'Cette expression signifie combien de jours.'},
        {title:'Exprimer une action future collective avec ክን-',example:'ክንዘውር ኢና።',explanation:'Le préfixe ክን- marque une action future à la première personne du pluriel.'}
      ],
      vocabulary:[
        {term:'ቀዳመ ሰንበት',latin:'qedame senbet',meaning:'le week-end',kind:'Expression'},
        {term:'ዓርኪ',latin:'arki',meaning:'l’ami',kind:'Nom'},
        {term:'ዓዲ',latin:'adi',meaning:'le village',kind:'Nom'},
        {term:'ርሑቕ',latin:'rikhuk',meaning:'loin',kind:'Adjectif'},
        {term:'ሰዓት',latin:'seat',meaning:'l’heure',kind:'Nom'},
        {term:'ምሸት',latin:'mshet',meaning:'le soir',kind:'Nom'},
        {term:'ገጠር',latin:'geter',meaning:'la campagne',kind:'Nom'},
        {term:'ምዝዋር',latin:'mezewar',meaning:'se promener',kind:'Verbe'},
        {term:'ግዜ',latin:'gize',meaning:'le temps, le moment',kind:'Nom'},
        {term:'ምምላስ',latin:'memelas',meaning:'le retour',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « le village » ?',options:['ዓዲ','ገጠር','ርሑቕ'],accepted:['ዓዲ'],explanation:'ዓዲ signifie village.'},
        {type:'text',question:'Complète : « la campagne »',prompt:'___',accepted:['ገጠር'],solution:'ገጠር',explanation:'ገጠር signifie campagne.'},
        {type:'text',question:'Traduis : « loin »',prompt:'___',accepted:['ርሑቕ'],solution:'ርሑቕ',explanation:'ርሑቕ signifie loin.'},
        {type:'choice',question:'Quel préfixe marque ici le futur collectif ?',options:['ክን-','ኣብ','ካብ'],accepted:['ክን-'],explanation:'ክን- marque une action future à la première personne du pluriel.'}
      ]
    }
  }
};
