export const hebrewA2Lessons = {
  A2: {
    1: {
      title:'יוֹם עֲבוֹדָה חָדָשׁ', setting:'לדבר על יום העבודה',
      dialogue:[
        {speaker:'דָּנָה',original:'אֵיךְ הָעֲבוֹדָה הַחֲדָשָׁה שֶׁלְּךָ?',latin:'Eikh ha-avodah ha-khadashah shelkha?',fr:'Comment se passe ton nouveau travail ?'},
        {speaker:'יוֹנָתָן',original:'מְאוֹד טוֹב. הַצֶּוֶת נֶחְמָד וְכֻלָּם עוֹזְרִים לִי.',latin:'Meod tov. Ha-tsevet nekhmad ve-khulam ozrim li.',fr:'Très bien. L’équipe est sympathique et tout le monde m’aide.'},
        {speaker:'דָּנָה',original:'אַתָּה עוֹבֵד בַּמִּשְׂרָד כָּל יוֹם?',latin:'Atah oved ba-misrad kol yom?',fr:'Tu travailles au bureau tous les jours ?'},
        {speaker:'יוֹנָתָן',original:'לֹא, יוֹמַיִם בַּשָּׁבוּעַ אֲנִי עוֹבֵד מֵהַבַּיִת.',latin:'Lo, yomayim ba-shavua ani oved me-ha-bayit.',fr:'Non, deux jours par semaine je travaille depuis chez moi.'},
        {speaker:'דָּנָה',original:'זֶה נוֹחַ לְךָ?',latin:'Ze noakh lekha?',fr:'C’est pratique pour toi ?'},
        {speaker:'יוֹנָתָן',original:'כֵּן, כִּי אֲנִי חוֹסֵךְ זְמַן בַּדֶּרֶךְ.',latin:'Ken, ki ani khosekh zman ba-derekh.',fr:'Oui, parce que j’économise du temps de trajet.'},
        {speaker:'דָּנָה',original:'אַתָּה לֹא מִתְגַּעְגֵּעַ לַחֲבֵרִים לָעֲבוֹדָה?',latin:'Atah lo mitgaʿgea la-khaverim la-avodah?',fr:'Les collègues ne te manquent-ils pas ?'},
        {speaker:'יוֹנָתָן',original:'לִפְעָמִים כֵּן, לָכֵן אֲנִי מַגִּיעַ לַמִּשְׂרָד בְּיוֹם רְבִיעִי.',latin:'Lifʿamim ken, lakhen ani magiʿa la-misrad be-yom reviʿi.',fr:'Parfois si, c’est pourquoi je viens au bureau le mercredi.'},
        {speaker:'דָּנָה',original:'נִשְׁמָע שֶׁמָּצָאתָ אֶת הָאִזּוּן הַנָּכוֹן.',latin:'Nishma she-matsata et ha-izun ha-nakhon.',fr:'On dirait que tu as trouvé le bon équilibre.'},
        {speaker:'יוֹנָתָן',original:'נָכוֹן. כָּכָה אֲנִי יָכוֹל לַעֲבוֹד בְּשֶׁקֶט וְגַם לִפְגֹּשׁ אֶת הַצֶּוֶת.',latin:'Nakhon. Kakhah ani yakhol la-avod be-sheket ve-gam lifgosh et ha-tsevet.',fr:'Exactement. Ainsi, je peux travailler au calme et aussi retrouver l’équipe.'}
      ],
      grammar:[
        {title:'Exprimer une fréquence avec כל יום / יומיים בשבוע',example:'יוֹמַיִם בַּשָּׁבוּעַ.',explanation:'כל יום signifie chaque jour. יומיים est le nombre duel : deux jours.'},
        {title:'Exprimer une cause avec כי',example:'כִּי אֲנִי חוֹסֵךְ זְמַן.',explanation:'כי signifie parce que et introduit une explication.'},
        {title:'Exprimer une conséquence avec לכן',example:'לָכֵן אֲנִי מַגִּיעַ לַמִּשְׂרָד.',explanation:'לכן signifie c’est pourquoi et introduit une conséquence.'},
        {title:'Exprimer une habitude avec לִפְעָמִים',example:'לִפְעָמִים כֵּן.',explanation:'לפעמים signifie parfois. Il se place souvent en début de proposition.'},
        {title:'Exprimer une possibilité avec יכול ל־',example:'אֲנִי יָכוֹל לַעֲבוֹד.',explanation:'יכול + infinitif signifie pouvoir faire quelque chose. La forme féminine est יכולה.'}
      ],
      vocabulary:[
        {term:'הָעֲבוֹדָה',latin:'ha-avodah',meaning:'le travail',kind:'Nom féminin'},
        {term:'צֶּוֶת',latin:'tsevet',meaning:'l’équipe',kind:'Nom masculin'},
        {term:'נֶחְמָד',latin:'nekhmad',meaning:'sympathique, agréable',kind:'Adjectif'},
        {term:'מִשְׂרָד',latin:'misrad',meaning:'le bureau',kind:'Nom masculin'},
        {term:'מֵהַבַּיִת',latin:'me-ha-bayit',meaning:'depuis la maison',kind:'Expression'},
        {term:'חוֹסֵךְ',latin:'khosekh',meaning:'économise',kind:'Verbe'},
        {term:'זְמַן',latin:'zman',meaning:'le temps',kind:'Nom masculin'},
        {term:'מִתְגַּעְגֵּעַ',latin:'mitgaʿgea',meaning:'ressentir le manque de',kind:'Verbe'},
        {term:'אִזּוּן',latin:'izun',meaning:'l’équilibre',kind:'Nom masculin'},
        {term:'בְּשֶׁקֶט',latin:'be-sheket',meaning:'au calme',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « parce que » ?',options:['כִּי','לָכֵן','לִפְעָמִים'],accepted:['כִּי'],explanation:'כי introduit une cause.'},
        {type:'text',question:'Complète : « l’équipe »',prompt:'הַ___',accepted:['צֶּוֶת'],solution:'צֶּוֶת',explanation:'צֶּוֶת signifie équipe.'},
        {type:'text',question:'Traduis : « l’équilibre »',prompt:'___',accepted:['אִזּוּן'],solution:'אִזּוּן',explanation:'אִזּוּן signifie équilibre.'},
        {type:'choice',question:'Que signifie לָכֵן ?',options:['C’est pourquoi','Parfois','Au calme'],accepted:['C’est pourquoi'],explanation:'לכן introduit une conséquence.'}
      ]
    },
    2: {
      title:'לְתַכְנֵן סוֹף שָׁבוּעַ', setting:'Organiser une sortie le week-end',
      dialogue:[
        {speaker:'מִיכַל',original:'מָה אַתָּה רוֹצֶה לַעֲשׂוֹת בְּסוֹף הַשָּׁבוּעַ?',latin:'Mah atah rotseh laʿasot be-sof ha-shavua?',fr:'Que veux-tu faire ce week-end ?'},
        {speaker:'אִיתַי',original:'אֲנִי רוֹצֶה לָצֵאת לַטֶּבַע עִם חֲבֵרִים.',latin:'Ani rotseh latset la-teva ʿim khaverim.',fr:'Je veux aller dans la nature avec des amis.'},
        {speaker:'מִיכַל',original:'לְאָן אַתֶּם רוֹצִים לִנְסֹעַ?',latin:'Le-an atem rotsim linsoʿa?',fr:'Où voulez-vous aller ?'},
        {speaker:'אִיתַי',original:'אֶפְשָׁר לִנְסֹעַ לַגָּלִיל. יֵשׁ שָׁם מְקוֹמוֹת יָפִים לְטַיֵּל.',latin:'Efshar linsoʿa la-Galil. Yesh sham mekomot yafim letayel.',fr:'On pourrait aller en Galilée. Il y a de beaux endroits pour se promener.'},
        {speaker:'מִיכַל',original:'כַּמָּה זְמַן הַנְּסִיעָה?',latin:'Kamah zman ha-nesiʿah?',fr:'Combien de temps dure le trajet ?'},
        {speaker:'אִיתַי',original:'בְּעֶרֶךְ שָׁעָה וָחֵצִי בִּמְכוֹנִית.',latin:'Be-erekh shaʿah va-khetsi bi-mekhonit.',fr:'Environ une heure et demie en voiture.'},
        {speaker:'מִיכַל',original:'צָרִיךְ לְהָבִיא אֹכֶל וּמַיִם?',latin:'Tsarikh lehavi okhel u-mayim?',fr:'Faut-il apporter de la nourriture et de l’eau ?'},
        {speaker:'אִיתַי',original:'כֵּן, וְגַם נַעֲלֵי הֲלִיכָה נוֹחוֹת.',latin:'Ken, ve-gam naʿalei halikhah nokhot.',fr:'Oui, ainsi que des chaussures de randonnée confortables.'},
        {speaker:'מִיכַל',original:'מְעוּלֶּה. אֲנִי אֶבְדֹּק אֶת מֶזֶג הָאֲוִיר לִפְנֵי שֶׁנֵּצֵא.',latin:'Meʿuleh. Ani evdok et mezeg ha-avir lifnei she-netse.',fr:'Super. Je vérifierai la météo avant que nous partions.'},
        {speaker:'אִיתַי',original:'בְּסֵדֶר. נִפְגָּשׁ בְּשַׁבָּת בַּבֹּקֶר.',latin:'Be-seder. Nifgash be-shabbat ba-boker.',fr:'D’accord. Retrouvons-nous samedi matin.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec רוצה ל־',example:'אֲנִי רוֹצֶה לָצֵאת.',explanation:'רוצה suivi de l’infinitif signifie vouloir faire quelque chose. La forme féminine est רוצה également, avec un accord du sujet.'},
        {title:'Exprimer une possibilité avec אפשר ל־',example:'אֶפְשָׁר לִנְסֹעַ לַגָּלִיל.',explanation:'אפשר + infinitif signifie il est possible de / on peut.'},
        {title:'Demander une durée avec כמה זמן',example:'כַּמָּה זְמַן הַנְּסִיעָה?',explanation:'כמה זמן signifie combien de temps.'},
        {title:'Exprimer une obligation avec צריך ל־',example:'צָרִיךְ לְהָבִיא אֹכֶל.',explanation:'צריך + infinitif signifie il faut. La forme féminine est צריכה.'},
        {title:'Exprimer une antériorité avec לפני ש־',example:'לִפְנֵי שֶׁנֵּצֵא.',explanation:'לפני ש־ signifie avant que et introduit une proposition.'}
      ],
      vocabulary:[
        {term:'סוֹף הַשָּׁבוּעַ',latin:'sof ha-shavua',meaning:'le week-end',kind:'Expression'},
        {term:'לָצֵאת',latin:'latset',meaning:'sortir',kind:'Verbe'},
        {term:'טֶּבַע',latin:'teva',meaning:'la nature',kind:'Nom masculin'},
        {term:'לְטַיֵּל',latin:'letayel',meaning:'se promener, faire une excursion',kind:'Verbe'},
        {term:'נְסִיעָה',latin:'nesiʿah',meaning:'le trajet, le voyage',kind:'Nom féminin'},
        {term:'בְּעֶרֶךְ',latin:'be-erekh',meaning:'environ',kind:'Adverbe'},
        {term:'מְכוֹנִית',latin:'mekhonit',meaning:'la voiture',kind:'Nom féminin'},
        {term:'נַעֲלֵי הֲלִיכָה',latin:'naʿalei halikhah',meaning:'les chaussures de randonnée',kind:'Expression'},
        {term:'מֶזֶג הָאֲוִיר',latin:'mezeg ha-avir',meaning:'la météo',kind:'Expression'},
        {term:'לִפְנֵי',latin:'lifnei',meaning:'avant',kind:'Préposition'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « il est possible de » ?',options:['אֶפְשָׁר לְ','צָרִיךְ לְ','רוֹצֶה לְ'],accepted:['אֶפְשָׁר לְ'],explanation:'אפשר + infinitif exprime une possibilité.'},
        {type:'text',question:'Complète : « la nature »',prompt:'הַ___',accepted:['טֶּבַע'],solution:'טֶּבַע',explanation:'טֶּבַע signifie nature.'},
        {type:'text',question:'Traduis : « environ »',prompt:'___',accepted:['בְּעֶרֶךְ'],solution:'בְּעֶרֶךְ',explanation:'בְּעֶרֶךְ signifie environ.'},
        {type:'choice',question:'Que signifie לפני ש־ ?',options:['Avant que','Après que','Parce que'],accepted:['Avant que'],explanation:'לפני ש־ introduit une action antérieure.'}
      ]
    },
    3: {
      title:'לִקְנוֹת בַּשּׁוּק', setting:'Acheter des produits frais au marché',
      dialogue:[
        {speaker:'מוֹכֵר',original:'שָׁלוֹם, מָה אַתָּה מְחַפֵּשׂ הַיּוֹם?',latin:'Shalom, mah atah mekhapes ha-yom?',fr:'Bonjour, que cherchez-vous aujourd’hui ?'},
        {speaker:'קוֹנֶה',original:'אֲנִי רוֹצֶה קִילוֹ עַגְבָנִיּוֹת וַחֲצִי קִילוֹ מְלָפְפוֹנִים.',latin:'Ani rotseh kilo agvaniyot va-khatsi kilo melafefonim.',fr:'Je voudrais un kilo de tomates et un demi-kilo de concombres.'},
        {speaker:'מוֹכֵר',original:'הַעַגְבָנִיּוֹת הָאֵלֶּה טְרִיּוֹת מְאוֹד.',latin:'Ha-agvaniyot ha-eleh triyot meod.',fr:'Ces tomates sont très fraîches.'},
        {speaker:'קוֹנֶה',original:'הֵן מְקוֹמִיּוֹת?',latin:'Hen mekomiyot?',fr:'Sont-elles locales ?'},
        {speaker:'מוֹכֵר',original:'כֵּן, הֵן מֵהַמּוֹשָׁב הַסָּמוּךְ.',latin:'Ken, hen me-ha-moshav ha-samukh.',fr:'Oui, elles viennent du village voisin.'},
        {speaker:'קוֹנֶה',original:'אֶפְשָׁר לְקַבֵּל גַּם שְׁתֵּי חֲבִילוֹת פֶּטְרוֹזִילְיָה?',latin:'Efshar lekabel gam shtei khavilot petrozilyah?',fr:'Puis-je aussi avoir deux bottes de persil ?'},
        {speaker:'מוֹכֵר',original:'בְּוַדַּאי. אַתָּה רוֹצֶה עוֹד מַשֶּׁהוּ?',latin:'Be-vaday. Atah rotseh od mashehu?',fr:'Bien sûr. Voulez-vous autre chose ?'},
        {speaker:'קוֹנֶה',original:'לֹא, זֶה הַכֹּל. כַּמָּה זֶה עוֹלֶה?',latin:'Lo, ze ha-kol. Kamah ze oleh?',fr:'Non, c’est tout. Combien cela coûte-t-il ?'},
        {speaker:'מוֹכֵר',original:'אַרְבָּעִים וַחֲמִשָּׁה שְׁקָלִים.',latin:'Arbaʿim va-khamishah shekalim.',fr:'Quarante-cinq shekels.'},
        {speaker:'קוֹנֶה',original:'הִנֵּה. תּוֹדָה וְיוֹם נָעִים!',latin:'Hineh. Todah ve-yom naʿim!',fr:'Tenez. Merci et bonne journée !'}
      ],
      grammar:[
        {title:'Exprimer une quantité avec חצי קילו',example:'חֲצִי קִילוֹ מְלָפְפוֹנִים.',explanation:'חצי signifie moitié et précède la quantité.'},
        {title:'Exprimer une qualité avec האלה',example:'הָעַגְבָנִיּוֹת הָאֵלֶּה טְרִיּוֹת.',explanation:'האלה signifie ces (féminin pluriel) et suit le nom défini.'},
        {title:'Demander une provenance avec מ־',example:'הֵן מֵהַמּוֹשָׁב.',explanation:'מ־ signifie de / depuis et introduit la provenance.'},
        {title:'Demander poliment avec אפשר לקבל',example:'אֶפְשָׁר לְקַבֵּל…?',explanation:'אפשר לקבל signifie est-il possible d’obtenir… ?' },
        {title:'Demander un prix avec כמה זה עולה',example:'כַּמָּה זֶה עוֹלֶה?',explanation:'כמה זה עולה signifie combien cela coûte.'}
      ],
      vocabulary:[
        {term:'שׁוּק',latin:'shuk',meaning:'le marché',kind:'Nom masculin'},
        {term:'מוֹכֵר',latin:'mokher',meaning:'le vendeur',kind:'Nom masculin'},
        {term:'קוֹנֶה',latin:'koneh',meaning:'l’acheteur',kind:'Nom masculin'},
        {term:'עַגְבָנִיָּה',latin:'agvaniyah',meaning:'la tomate',kind:'Nom féminin'},
        {term:'מְלָפְפוֹן',latin:'melafefon',meaning:'le concombre',kind:'Nom masculin'},
        {term:'טָרִי',latin:'tari',meaning:'frais',kind:'Adjectif'},
        {term:'מְקוֹמִי',latin:'mekomi',meaning:'local',kind:'Adjectif'},
        {term:'מוֹשָׁב',latin:'moshav',meaning:'le village, la localité agricole',kind:'Nom masculin'},
        {term:'פֶּטְרוֹזִילְיָה',latin:'petrozilyah',meaning:'le persil',kind:'Nom féminin'},
        {term:'שֶׁקֶל',latin:'shekel',meaning:'le shekel',kind:'Nom masculin'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « frais » ?',options:['טָרִי','מְקוֹמִי','סָמוּךְ'],accepted:['טָרִי'],explanation:'טָרִי signifie frais.'},
        {type:'text',question:'Complète : « le marché »',prompt:'___',accepted:['שׁוּק'],solution:'שׁוּק',explanation:'שׁוּק signifie marché.'},
        {type:'text',question:'Traduis : « le persil »',prompt:'___',accepted:['פֶּטְרוֹזִילְיָה'],solution:'פֶּטְרוֹזִילְיָה',explanation:'פטרוזיליה signifie persil.'},
        {type:'choice',question:'Quelle expression demande le prix ?',options:['כַּמָּה זֶה עוֹלֶה','מָה אַתָּה מְחַפֵּשׂ','הֵן מְקוֹמִיּוֹת'],accepted:['כַּמָּה זֶה עוֹלֶה'],explanation:'כמה זה עולה demande le prix.'}
      ]
    },
    4: {
      title:'לְדַבֵּר עִם הַשְּׁכֵנִים', setting:'Discuter d’un problème dans l’immeuble',
      dialogue:[
        {speaker:'רֹנִי',original:'סְלִיחָה, רָצִיתִי לְדַבֵּר אִתְּךָ עַל הָרַעַשׁ בַּלַּיְלָה.',latin:'Slikhah, ratsiti ledaber itkha ʿal ha-raʿash ba-laylah.',fr:'Excuse-moi, je voulais te parler du bruit la nuit.'},
        {speaker:'דָּוִד',original:'אֲנִי מִצְטַעֵר. לֹא יָדַעְתִּי שֶׁשּׁוֹמְעִים אוֹתָנוּ.',latin:'Ani mitstaʿer. Lo yadati she-shomʿim otanu.',fr:'Je suis désolé. Je ne savais pas qu’on nous entendait.'},
        {speaker:'רֹנִי',original:'בְּדֶרֶךְ כְּלָל זֶה לֹא מַפְרִיעַ, אֲבָל אַחֲרֵי אַחַת עֶשְׂרֵה זֶה קָשֶׁה.',latin:'Be-derekh klal ze lo mafriʿa, aval akharei akhat esreh ze kasheh.',fr:'En général, cela ne dérange pas, mais après onze heures c’est difficile.'},
        {speaker:'דָּוִד',original:'אַתָּה צוֹדֵק. אֲנַחְנוּ נִסְתַּדֵּר עִם הַמּוּזִיקָה בְּשָׁעוֹת הָאֵלֶּה.',latin:'Atah tsodek. Anakhnu nistader ʿim ha-muzikah be-shaʿot ha-eleh.',fr:'Tu as raison. Nous ferons attention à la musique à ces heures-là.'},
        {speaker:'רֹנִי',original:'תּוֹדָה. אֲנִי לֹא רוֹצֶה לִיצֹר בְּעָיָה בֵּין הַשְּׁכֵנִים.',latin:'Todah. Ani lo rotseh litsor beʿayah bein ha-shkhenim.',fr:'Merci. Je ne veux pas créer de problème entre voisins.'},
        {speaker:'דָּוִד',original:'אֵין בְּעָיָה. עָדִיף לְדַבֵּר עַל הַדְּבָרִים בְּצוּרָה פְּתוּחָה.',latin:'Ein beʿayah. Adif ledaber ʿal ha-devarim be-tsurah ptukhah.',fr:'Pas de problème. Il vaut mieux parler des choses ouvertement.'},
        {speaker:'רֹנִי',original:'אִם תִּצְטָרֵךְ עֶזְרָה עִם מַשֶּׁהוּ, אַתָּה יָכוֹל לִפְנוֹת אֵלַי.',latin:'Im titsṭarekh ezrah ʿim mashehu, atah yakhol lifnot elay.',fr:'Si tu as besoin d’aide pour quelque chose, tu peux me contacter.'},
        {speaker:'דָּוִד',original:'זֶה נֶחְמָד מִצִּדְּךָ. גַּם אֲנִי כָּאן אִם תִּצְטָרֵךְ מַשֶּׁהוּ.',latin:'Ze nekhmad mitsidkha. Gam ani kan im titsṭarekh mashehu.',fr:'C’est gentil de ta part. Moi aussi, je suis là si tu as besoin de quelque chose.'},
        {speaker:'רֹנִי',original:'יָפֶה. אֲנִי שָׂמֵחַ שֶׁהִסְתַּדַּרְנוּ.',latin:'Yafeh. Ani sameakh she-histadarnu.',fr:'Très bien. Je suis content que nous ayons trouvé un arrangement.'},
        {speaker:'דָּוִד',original:'גַּם אֲנִי. שָׁכֵנוּת טוֹבָה חֲשׁוּבָה לְכֻלָּנוּ.',latin:'Gam ani. Shkhenut tovah khashuvah le-khulanu.',fr:'Moi aussi. De bonnes relations de voisinage sont importantes pour nous tous.'}
      ],
      grammar:[
        {title:'Exprimer une intention passée avec רציתי ל־',example:'רָצִיתִי לְדַבֵּר אִתְּךָ.',explanation:'רציתי est le passé de vouloir et sert à adoucir une demande : je voulais te parler.'},
        {title:'Exprimer une concession avec בדרך כלל… אבל',example:'בְּדֶרֶךְ כְּלָל… אֲבָל…',explanation:'בדרך כלל signifie en général ; אבל introduit une réserve ou un contraste.'},
        {title:'Exprimer une préférence avec עדיף ל־',example:'עָדִיף לְדַבֵּר עַל הַדְּבָרִים.',explanation:'עדיף + infinitif signifie il vaut mieux faire quelque chose.'},
        {title:'Exprimer une condition avec אם',example:'אִם תִּצְטָרֵךְ עֶזְרָה…',explanation:'אם signifie si. Le verbe suit la personne et le temps de la condition.'},
        {title:'Exprimer un sentiment avec שמח ש־',example:'אֲנִי שָׂמֵחַ שֶׁהִסְתַּדַּרְנוּ.',explanation:'שמח ש־ signifie être content que. La proposition introduite par שֶׁ exprime la cause du sentiment.'}
      ],
      vocabulary:[
        {term:'רַעַשׁ',latin:'raʿash',meaning:'le bruit',kind:'Nom masculin'},
        {term:'לְהַפְרִיעַ',latin:'lehafriʿa',meaning:'déranger',kind:'Verbe'},
        {term:'לְהִסְתַּדֵּר',latin:'lehistader',meaning:'s’arranger, trouver une solution',kind:'Verbe'},
        {term:'מוּזִיקָה',latin:'muzikah',meaning:'la musique',kind:'Nom féminin'},
        {term:'לִיצֹר',latin:'litsor',meaning:'créer',kind:'Verbe'},
        {term:'שָׁכֵן',latin:'shakhen',meaning:'le voisin',kind:'Nom masculin'},
        {term:'בְּצוּרָה פְּתוּחָה',latin:'be-tsurah ptukhah',meaning:'ouvertement',kind:'Expression'},
        {term:'לִפְנוֹת אֶל',latin:'lifnot el',meaning:'s’adresser à, contacter',kind:'Verbe'},
        {term:'נֶחְמָד',latin:'nekhmad',meaning:'gentil, agréable',kind:'Adjectif'},
        {term:'שְׁכֵנוּת',latin:'shkhenut',meaning:'le voisinage',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « il vaut mieux » ?',options:['עָדִיף לְ','אֵין בְּעָיָה','בְּדֶרֶךְ כְּלָל'],accepted:['עָדִיף לְ'],explanation:'עדיף + infinitif exprime une préférence ou un conseil.'},
        {type:'text',question:'Complète : « le bruit »',prompt:'___',accepted:['רַעַשׁ'],solution:'רַעַשׁ',explanation:'רַעַשׁ signifie bruit.'},
        {type:'text',question:'Traduis : « le voisinage »',prompt:'___',accepted:['שְׁכֵנוּת'],solution:'שְׁכֵנוּת',explanation:'שְׁכֵנוּת signifie voisinage.'},
        {type:'choice',question:'Quel mot signifie « si » ?',options:['אִם','אֲבָל','גַּם'],accepted:['אִם'],explanation:'אם introduit une condition.'}
      ]
    },
    5: {
      title:'לִתְכְנֵן טִיּוּל', setting:'Organiser un voyage entre amis',
      dialogue:[
        {speaker:'נֹעָה',original:'אֲנַחְנוּ חוֹשְׁבִים לִנְסֹעַ לְחוּפְשָׁה בַּקַּיִץ. מָה אַתָּה אוֹמֵר?',latin:'Anakhnu khoshvim linsoʿa le-khufshah ba-kayits. Mah atah omer?',fr:'Nous pensons partir en vacances cet été. Qu’en dis-tu ?'},
        {speaker:'עִידוֹ',original:'נִשְׁמָע מְעוּלֶּה. אֲנִי מַעֲדִיף מָקוֹם שֶׁיֵּשׁ בּוֹ גַּם טֶבַע וְגַם אֶפְשָׁרוּיוֹת לְטַיֵּל.',latin:'Nishma meʿuleh. Ani maʿadif makom she-yesh bo gam teva ve-gam efsharuyot letayel.',fr:'Cela semble excellent. Je préfère un endroit avec de la nature et des possibilités de randonnée.'},
        {speaker:'נֹעָה',original:'אֶפְשָׁר לִבְדֹּק אֶת הַגָּלִיל אוֹ אֶת הַגּוֹלָן.',latin:'Efshar livdok et ha-Galil o et ha-Golan.',fr:'On pourrait regarder la Galilée ou le Golan.'},
        {speaker:'עִידוֹ',original:'כַּמָּה זְמַן לוֹקֵחַ לְהַגִּיעַ לְשָׁם?',latin:'Kamah zman lokeakh lehagia lesham?',fr:'Combien de temps faut-il pour y arriver ?'},
        {speaker:'נֹעָה',original:'בְּעֶרֶךְ שְׁלוֹשׁ שָׁעוֹת בִּמְכוֹנִית, תָּלוּי בַּתְּנוּעָה.',latin:'Be-erekh shalosh shaʿot bi-mekhonit, taluy ba-tnuʿah.',fr:'Environ trois heures en voiture, selon la circulation.'},
        {speaker:'עִידוֹ',original:'אֲנִי חוֹשֵׁב שֶׁכְּדַאי לְהַזְמִין מָקוֹם לִישׁוּן מֵרֹאשׁ.',latin:'Ani khoshev she-kedai lehazmin makom lishun me-rosh.',fr:'Je pense qu’il vaut mieux réserver un hébergement à l’avance.'},
        {speaker:'נֹעָה',original:'נָכוֹן, בִּמְיוּחָד אִם נִסְעָה בְּסוֹף הַשָּׁבוּעַ.',latin:'Nakhon, bi-meyukhad im nisaʿ be-sof ha-shavua.',fr:'C’est vrai, surtout si nous partons le week-end.'},
        {speaker:'עִידוֹ',original:'בּוֹאִי נַשְׁוֶה מְחִירִים וְנִבְדֹּק אֶת תַּחְזִית מֶזֶג הָאֲוִיר.',latin:'Boʾi nashveh mekhirim ve-nivdok et takhज़it mezeg ha-avir.',fr:'Comparons les prix et vérifions les prévisions météo.'},
        {speaker:'נֹעָה',original:'אֲנִי אֶשְׁלַח הוֹדָעָה לַחֲבֵרִים כְּדֵי לִבְדֹּק מִי רוֹצֶה לְהִצְטָרֵף.',latin:'Ani eshlakh hodaʿah la-khaverim kedei livdok mi rotseh lehitstaref.',fr:'J’enverrai un message aux amis pour voir qui souhaite se joindre à nous.'},
        {speaker:'עִידוֹ',original:'מְעוּלֶּה. אַחֲרֵי שֶׁנְּקַבֵּל תְּשׁוּבוֹת, נוּכַל לְהַחְלִיט.',latin:'Meʿuleh. Akharei she-nekabel teshuvot, nukhal lehakhlit.',fr:'Excellent. Après avoir reçu les réponses, nous pourrons décider.'}
      ],
      grammar:[
        {title:'Exprimer un projet avec חושבים ל־',example:'חוֹשְׁבִים לִנְסֹעַ לְחוּפְשָׁה.',explanation:'חושבים + infinitif signifie envisager de faire quelque chose.'},
        {title:'Exprimer une préférence avec מעדיף',example:'אֲנִי מַעֲדִיף מָקוֹם שֶׁיֵּשׁ בּוֹ טֶבַע.',explanation:'מעדיף signifie préférer. La forme féminine est מעדיפה.'},
        {title:'Exprimer une recommandation avec כדאי ל־',example:'כְּדַאי לְהַזְמִין מֵרֹאשׁ.',explanation:'כדאי + infinitif signifie il vaut mieux / il est conseillé de.'},
        {title:'Exprimer un but avec כדי ל־',example:'כְּדֵי לִבְדֹּק מִי רוֹצֶה לְהִצְטָרֵף.',explanation:'כדי + infinitif signifie afin de.'},
        {title:'Exprimer une postériorité avec אחרי ש־',example:'אַחֲרֵי שֶׁנְּקַבֵּל תְּשׁוּבוֹת.',explanation:'אחרי ש־ signifie après que et introduit une proposition.'}
      ],
      vocabulary:[
        {term:'חוּפְשָׁה',latin:'khufshah',meaning:'les vacances',kind:'Nom féminin'},
        {term:'קַיִץ',latin:'kayits',meaning:'l’été',kind:'Nom masculin'},
        {term:'מַעֲדִיף',latin:'maʿadif',meaning:'préfère',kind:'Verbe'},
        {term:'אֶפְשָׁרוּת',latin:'efsharut',meaning:'la possibilité',kind:'Nom féminin'},
        {term:'לְהַגִּיעַ',latin:'lehagia',meaning:'arriver',kind:'Verbe'},
        {term:'תְּנוּעָה',latin:'tnuʿah',meaning:'la circulation',kind:'Nom féminin'},
        {term:'לִישׁוּן',latin:'lishun',meaning:'dormir, hébergement',kind:'Verbe / nom'},
        {term:'מֵרֹאשׁ',latin:'me-rosh',meaning:'à l’avance',kind:'Adverbe'},
        {term:'תַּחְזִית',latin:'takhzit',meaning:'la prévision',kind:'Nom féminin'},
        {term:'לְהִצְטָרֵף',latin:'lehitstaref',meaning:'se joindre à',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « il vaut mieux » ?',options:['כְּדַאי לְ','מַעֲדִיף','אַחֲרֵי שֶׁ'],accepted:['כְּדַאי לְ'],explanation:'כדאי + infinitif exprime une recommandation.'},
        {type:'text',question:'Complète : « les vacances »',prompt:'___',accepted:['חוּפְשָׁה'],solution:'חוּפְשָׁה',explanation:'חוּפְשָׁה signifie vacances.'},
        {type:'text',question:'Traduis : « à l’avance »',prompt:'___',accepted:['מֵרֹאשׁ'],solution:'מֵרֹאשׁ',explanation:'מֵרֹאשׁ signifie à l’avance.'},
        {type:'choice',question:'Que signifie להצטָרֵף ?',options:['Se joindre à','Réserver','Arriver'],accepted:['Se joindre à'],explanation:'להצטרף signifie se joindre à.'}
      ]
    }
  }
};
