export const hebrewA1Lessons = {
  A1: {
    1: {
      title:'נָעִים לְהַכִּיר', setting:'Faire connaissance à Tel-Aviv',
      dialogue:[
        {speaker:'מִיכָל',original:'שָׁלוֹם! מָה שִׁמְךָ?',latin:'Shalom! Mah shimkha?',fr:'Bonjour ! Comment t’appelles-tu ?'},
        {speaker:'פְּאוּל',original:'שְׁמִי פָּאוּל. וּמָה שְׁמֵךְ?',latin:'Shmi Paul. U-mah shmekh?',fr:'Je m’appelle Paul. Et toi ?'},
        {speaker:'מִיכָל',original:'אֲנִי מִיכָל. נָעִים לְהַכִּיר.',latin:'Ani Mikhal. Naʿim le-hakir.',fr:'Je suis Michal. Enchantée.'},
        {speaker:'פְּאוּל',original:'נָעִים מְאֹד. מֵאֵיפֹה אַתְּ?',latin:'Naʿim meod. Me-eifo at?',fr:'Enchanté. D’où viens-tu ?'},
        {speaker:'מִיכָל',original:'אֲנִי מִירוּשָׁלַיִם. וְאַתָּה?',latin:'Ani mi-Yerushalayim. Ve-atah?',fr:'Je viens de Jérusalem. Et toi ?'},
        {speaker:'פְּאוּל',original:'אֲנִי מִצָּרְפַת, מִפָּרִיז.',latin:'Ani mi-Tsarfat, mi-Pariz.',fr:'Je viens de France, de Paris.'},
        {speaker:'מִיכָל',original:'אַתָּה גָּר בְּיִשְׂרָאֵל?',latin:'Atah gar be-Yisrael?',fr:'Tu habites en Israël ?'},
        {speaker:'פְּאוּל',original:'כֵּן, אֲנִי גָּר בְּתֵל אָבִיב.',latin:'Ken, ani gar be-Tel Aviv.',fr:'Oui, j’habite à Tel-Aviv.'},
        {speaker:'מִיכָל',original:'אַתָּה מְדַבֵּר עִבְרִית?',latin:'Atah medaber ivrit?',fr:'Tu parles hébreu ?'},
        {speaker:'פְּאוּל',original:'קְצָת. אֲנִי לוֹמֵד עִבְרִית.',latin:'Ktsat. Ani lomed ivrit.',fr:'Un peu. J’apprends l’hébreu.'}
      ],
      grammar:[
        {title:'Demander le prénom avec מה שמך',example:'מָה שִׁמְךָ? / מָה שְׁמֵךְ?',explanation:'מה שמך signifie comment t’appelles-tu ? שמך se prononce shimkha pour un homme et shmekh pour une femme.'},
        {title:'Se présenter avec אני',example:'אֲנִי מִיכָל.',explanation:'אני signifie je. Le verbe être est généralement omis au présent.'},
        {title:'Exprimer l’origine avec מ־',example:'אֲנִי מִצָּרְפַת.',explanation:'La préposition מ־ signifie de / depuis et s’attache au nom.'},
        {title:'Exprimer le lieu avec ב־',example:'אֲנִי גָּר בְּתֵל אָבִיב.',explanation:'ב־ signifie à / dans et s’attache au nom de lieu.'},
        {title:'Exprimer une capacité linguistique avec מדבר',example:'אַתָּה מְדַבֵּר עִבְרִית?',explanation:'מדבר signifie parler au masculin. Au féminin, on dit מדברת.'}
      ],
      vocabulary:[
        {term:'שָׁלוֹם',latin:'shalom',meaning:'bonjour, paix',kind:'Salutation'},
        {term:'שֵׁם',latin:'shem',meaning:'le nom',kind:'Nom masculin'},
        {term:'נָעִים לְהַכִּיר',latin:'naʿim le-hakir',meaning:'enchanté de faire connaissance',kind:'Expression'},
        {term:'מֵאֵיפֹה',latin:'me-eifo',meaning:'d’où',kind:'Adverbe interrogatif'},
        {term:'מִצָּרְפַת',latin:'mi-Tsarfat',meaning:'de France',kind:'Expression'},
        {term:'לָגוּר',latin:'lagur',meaning:'habiter',kind:'Verbe'},
        {term:'בְּ',latin:'be',meaning:'à, dans',kind:'Préposition'},
        {term:'לְדַבֵּר',latin:'ledaber',meaning:'parler',kind:'Verbe'},
        {term:'עִבְרִית',latin:'ivrit',meaning:'l’hébreu',kind:'Nom féminin'},
        {term:'קְצָת',latin:'ktsat',meaning:'un peu',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « enchanté de faire connaissance » ?',options:['נָעִים לְהַכִּיר','מֵאֵיפֹה','קְצָת'],accepted:['נָעִים לְהַכִּיר'],explanation:'נעים להכיר est la formule pour faire connaissance.'},
        {type:'text',question:'Complète : « Je viens de France. »',prompt:'אֲנִי ___ צָרְפַת.',accepted:['מִצָּרְפַת'],solution:'מִצָּרְפַת',explanation:'מ־ introduit l’origine.'},
        {type:'text',question:'Traduis : « un peu »',prompt:'___',accepted:['קְצָת'],solution:'קְצָת',explanation:'קְצָת signifie un peu.'},
        {type:'choice',question:'Quel mot signifie « parler » ?',options:['לְדַבֵּר','לָגוּר','לִלְמוֹד'],accepted:['לְדַבֵּר'],explanation:'לדבר signifie parler.'}
      ]
    },
    2: {
      title:'בְּבֵית קָפֶה', setting:'Commander une boisson',
      dialogue:[
        {speaker:'מַלְצָר',original:'שָׁלוֹם, מָה אַתָּה רוֹצֶה לִשְׁתּוֹת?',latin:'Shalom, mah atah rotseh lishtot?',fr:'Bonjour, que veux-tu boire ?'},
        {speaker:'לָקוֹחַ',original:'אֲנִי רוֹצֶה קָפֶה, בְּבַקָּשָׁה.',latin:'Ani rotseh kafe, be-vakashah.',fr:'Je voudrais un café, s’il vous plaît.'},
        {speaker:'מַלְצָר',original:'עִם חָלָב אוֹ בְּלִי חָלָב?',latin:'ʿIm khalav o bli khalav?',fr:'Avec du lait ou sans lait ?'},
        {speaker:'לָקוֹחַ',original:'עִם מְעַט חָלָב.',latin:'ʿIm meʿat khalav.',fr:'Avec un peu de lait.'},
        {speaker:'מַלְצָר',original:'אַתָּה רוֹצֶה גַּם סֻכָּר?',latin:'Atah rotseh gam sukar?',fr:'Veux-tu aussi du sucre ?'},
        {speaker:'לָקוֹחַ',original:'לֹא, תּוֹדָה. בְּלִי סֻכָּר.',latin:'Lo, todah. Bli sukar.',fr:'Non, merci. Sans sucre.'},
        {speaker:'מַלְצָר',original:'אַתָּה רוֹצֶה מַשֶּׁהוּ לֶאֱכֹל?',latin:'Atah rotseh mashehu le-ekhol?',fr:'Veux-tu quelque chose à manger ?'},
        {speaker:'לָקוֹחַ',original:'כֵּן, עוּגָה קְטַנָּה.',latin:'Ken, ugah ktanah.',fr:'Oui, un petit gâteau.'},
        {speaker:'מַלְצָר',original:'בְּסֵדֶר. אֲנִי מֵבִיא לְךָ אֶת הַהַזְמָנָה.',latin:'Be-seder. Ani mevi lekha et ha-hazmanah.',fr:'Très bien. Je t’apporte ta commande.'},
        {speaker:'לָקוֹחַ',original:'תּוֹדָה רַבָּה.',latin:'Todah rabah.',fr:'Merci beaucoup.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec רוצה ל־',example:'אֲנִי רוֹצֶה קָפֶה.',explanation:'רוצה signifie vouloir au masculin ; רוצה s’emploie aussi au féminin à l’écrit, mais la prononciation est rotzah.'},
        {title:'Exprimer une alternative avec או',example:'עִם חָלָב אוֹ בְּלִי חָלָב?',explanation:'או signifie ou et relie deux possibilités.'},
        {title:'Exprimer l’absence avec בלי',example:'בְּלִי סֻכָּר.',explanation:'בלי signifie sans et précède le nom.'},
        {title:'Exprimer une petite quantité avec מעט',example:'מְעַט חָלָב.',explanation:'מעט signifie un peu de et précède le nom.'},
        {title:'Exprimer un souhait avec משהו ל־',example:'מַשֶּׁהוּ לֶאֱכֹל?',explanation:'משהו signifie quelque chose. L’infinitif qui suit précise l’action.'}
      ],
      vocabulary:[
        {term:'בֵּית קָפֶה',latin:'beit kafe',meaning:'le café',kind:'Expression'},
        {term:'מַלְצָר',latin:'meltzar',meaning:'le serveur',kind:'Nom masculin'},
        {term:'לִשְׁתּוֹת',latin:'lishtot',meaning:'boire',kind:'Verbe'},
        {term:'קָפֶה',latin:'kafe',meaning:'le café',kind:'Nom masculin'},
        {term:'חָלָב',latin:'khalav',meaning:'le lait',kind:'Nom masculin'},
        {term:'מְעַט',latin:'meʿat',meaning:'un peu de',kind:'Adverbe'},
        {term:'סֻכָּר',latin:'sukar',meaning:'le sucre',kind:'Nom masculin'},
        {term:'לֶאֱכֹל',latin:'le-ekhol',meaning:'manger',kind:'Verbe'},
        {term:'עוּגָה',latin:'ugah',meaning:'le gâteau',kind:'Nom féminin'},
        {term:'הַזְמָנָה',latin:'hazmanah',meaning:'la commande, la réservation',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « sans » ?',options:['בְּלִי','עִם','אוֹ'],accepted:['בְּלִי'],explanation:'בלי signifie sans.'},
        {type:'text',question:'Complète : « le lait »',prompt:'___',accepted:['חָלָב'],solution:'חָלָב',explanation:'חָלָב signifie lait.'},
        {type:'text',question:'Traduis : « boire »',prompt:'___',accepted:['לִשְׁתּוֹת'],solution:'לִשְׁתּוֹת',explanation:'לשתות signifie boire.'},
        {type:'choice',question:'Que signifie מְעַט ?',options:['Un peu','Beaucoup','Encore'],accepted:['Un peu'],explanation:'מעט signifie un peu.'}
      ]
    },
    3: {
      title:'הַמִּשְׁפָּחָה שֶׁלִּי', setting:'Présenter sa famille',
      dialogue:[
        {speaker:'נֹעַם',original:'כַּמָּה אֲנָשִׁים יֵשׁ בַּמִּשְׁפָּחָה שֶׁלְּךָ?',latin:'Kamah anashim yesh ba-mishpakhah shelkha?',fr:'Combien de personnes y a-t-il dans ta famille ?'},
        {speaker:'דָּנִי',original:'יֵשׁ אַרְבָּעָה אֲנָשִׁים: הַהוֹרִים שֶׁלִּי, אָחוֹת וַאֲנִי.',latin:'Yesh arbaʿah anashim: ha-horim sheli, akhot va-ani.',fr:'Nous sommes quatre : mes parents, ma sœur et moi.'},
        {speaker:'נֹעַם',original:'בַּת כַּמָּה אָחוֹתְךָ?',latin:'Bat kamah akhotkha?',fr:'Quel âge a ta sœur ?'},
        {speaker:'דָּנִי',original:'הִיא בַּת שְׁמוֹנֶה עֶשְׂרֵה.',latin:'Hi bat shmoneh esreh.',fr:'Elle a dix-huit ans.'},
        {speaker:'נֹעַם',original:'הִיא לוֹמֶדֶת אוֹ עוֹבֶדֶת?',latin:'Hi lomedet o ovedet?',fr:'Elle étudie ou elle travaille ?'},
        {speaker:'דָּנִי',original:'הִיא לוֹמֶדֶת בָּאוּנִיבֶרְסִיטָה.',latin:'Hi lomedet ba-universitah.',fr:'Elle étudie à l’université.'},
        {speaker:'נֹעַם',original:'הַהוֹרִים שֶׁלְּךָ גָּרִים בְּאוֹתוֹ עִיר?',latin:'Ha-horim shelkha garim be-oto ir?',fr:'Tes parents habitent-ils dans la même ville ?'},
        {speaker:'דָּנִי',original:'כֵּן, הֵם גָּרִים בְּחֵיפָה.',latin:'Ken, hem garim be-Kheifah.',fr:'Oui, ils habitent à Haïfa.'},
        {speaker:'נֹעַם',original:'אַתָּה רוֹאֶה אוֹתָם הַרְבֵּה?',latin:'Atah roʾeh otam harbeh?',fr:'Tu les vois souvent ?'},
        {speaker:'דָּנִי',original:'כֵּן, אֲנִי מְבַקֵּר אוֹתָם כָּל שָׁבוּעַ.',latin:'Ken, ani mevarer otam kol shavua.',fr:'Oui, je leur rends visite chaque semaine.'}
      ],
      grammar:[
        {title:'Demander une quantité avec כמה',example:'כַּמָּה אֲנָשִׁים?',explanation:'כמה signifie combien et précède le nom.'},
        {title:'Exprimer l’âge avec בן / בת',example:'הִיא בַּת שְׁמוֹנֶה עֶשְׂרֵה.',explanation:'L’âge se construit avec בן pour un homme et בת pour une femme, suivi du nombre.'},
        {title:'Exprimer une alternative avec או',example:'הִיא לוֹמֶדֶת אוֹ עוֹבֶדֶת?',explanation:'או signifie ou et relie deux possibilités.'},
        {title:'Exprimer une habitude avec כל שבוע',example:'כָּל שָׁבוּעַ.',explanation:'כל signifie chaque et précède la période.'},
        {title:'Exprimer une relation avec של',example:'הַהוֹרִים שֶׁלִּי.',explanation:'של exprime la possession : mes parents, littéralement les parents de moi.'}
      ],
      vocabulary:[
        {term:'מִשְׁפָּחָה',latin:'mishpakhah',meaning:'la famille',kind:'Nom féminin'},
        {term:'אֲנָשִׁים',latin:'anashim',meaning:'les personnes',kind:'Nom pluriel'},
        {term:'הוֹרִים',latin:'horim',meaning:'les parents',kind:'Nom pluriel'},
        {term:'אָחוֹת',latin:'akhot',meaning:'la sœur',kind:'Nom féminin'},
        {term:'בַּת',latin:'bat',meaning:'fille, âgée de (féminin)',kind:'Nom'},
        {term:'לוֹמֵד',latin:'lomed',meaning:'étudier (masculin)',kind:'Verbe'},
        {term:'אוּנִיבֶרְסִיטָה',latin:'universitah',meaning:'l’université',kind:'Nom féminin'},
        {term:'עִיר',latin:'ir',meaning:'la ville',kind:'Nom féminin'},
        {term:'לִרְאוֹת',latin:'lirot',meaning:'voir',kind:'Verbe'},
        {term:'לְבַקֵּר',latin:'levaker',meaning:'rendre visite',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « la sœur » ?',options:['אָחוֹת','אָח','הוֹרִים'],accepted:['אָחוֹת'],explanation:'אחות signifie sœur.'},
        {type:'text',question:'Complète : « la famille »',prompt:'___',accepted:['מִשְׁפָּחָה'],solution:'מִשְׁפָּחָה',explanation:'משפחה signifie famille.'},
        {type:'text',question:'Traduis : « chaque semaine »',prompt:'כָּל ___',accepted:['שָׁבוּעַ'],solution:'שָׁבוּעַ',explanation:'שבוע signifie semaine.'},
        {type:'choice',question:'Quel mot exprime la possession ?',options:['של','או','כמה'],accepted:['של'],explanation:'של exprime la possession.'}
      ]
    },
    4: {
      title:'אֵיךְ מַגִּיעִים לַתַּחֲנָה?', setting:'Demander son chemin',
      dialogue:[
        {speaker:'תּוּרִיסְט',original:'סְלִיחָה, אֵיךְ מַגִּיעִים לַתַּחֲנָה הַמֶּרְכָּזִית?',latin:'Slikhah, eikh magiʿim la-takhanah ha-merkazit?',fr:'Excusez-moi, comment aller à la gare centrale ?'},
        {speaker:'עוֹבֵר אוֹרֵחַ',original:'תֵּלֵךְ יָשָׁר וְאַחֲרֵי הָרֶמְזוֹר תִּפְנֶה שְׂמֹאל.',latin:'Telekh yashar ve-akharei ha-remzor tifneh smol.',fr:'Allez tout droit et après le feu, tournez à gauche.'},
        {speaker:'תּוּרִיסְט',original:'זֶה רָחוֹק מִכָּאן?',latin:'Ze rakhok mi-kan?',fr:'Est-ce loin d’ici ?'},
        {speaker:'עוֹבֵר אוֹרֵחַ',original:'לֹא, בְּעֶרֶךְ עֶשֶׂר דַּקּוֹת בְּרֶגֶל.',latin:'Lo, be-erekh eser dakot be-regel.',fr:'Non, environ dix minutes à pied.'},
        {speaker:'תּוּרִיסְט',original:'צָרִיךְ לַעֲבֹר אֶת הַכְּבִישׁ?',latin:'Tsarikh laʿavor et ha-kvish?',fr:'Faut-il traverser la route ?'},
        {speaker:'עוֹבֵר אוֹרֵחַ',original:'כֵּן, אַחֲרֵי הַכְּבִישׁ תִּרְאֶה בִּנְיָן גָּדוֹל.',latin:'Ken, akharei ha-kvish tireh binyan gadol.',fr:'Oui, après la route tu verras un grand bâtiment.'},
        {speaker:'תּוּרִיסְט',original:'הַתַּחֲנָה לְיַד הַבִּנְיָן?',latin:'Ha-takhanah le-yad ha-binyan?',fr:'La gare est à côté du bâtiment ?'},
        {speaker:'עוֹבֵר אוֹרֵחַ',original:'בְּדִיּוּק, מוּל הַבִּנְיָן.',latin:'Be-diyuk, mul ha-binyan.',fr:'Exactement, en face du bâtiment.'},
        {speaker:'תּוּרִיסְט',original:'תּוֹדָה רַבָּה עַל הָעֶזְרָה.',latin:'Todah rabah ʿal ha-ezrah.',fr:'Merci beaucoup pour votre aide.'},
        {speaker:'עוֹבֵר אוֹרֵחַ',original:'בְּכֵיף. יוֹם טוֹב!',latin:'Be-kef. Yom tov!',fr:'Avec plaisir. Bonne journée !'}
      ],
      grammar:[
        {title:'Demander un itinéraire avec איך מגיעים ל־',example:'אֵיךְ מַגִּיעִים לַתַּחֲנָה?',explanation:'איך מגיעים ל־ signifie comment aller à… / comment rejoindre…' },
        {title:'Donner une direction avec ישר',example:'תֵּלֵךְ יָשָׁר.',explanation:'ישר signifie tout droit. תֵּלֵךְ est l’impératif ou le futur à la deuxième personne masculine selon le contexte.'},
        {title:'Exprimer une distance avec רחוק מ־',example:'זֶה רָחוֹק מִכָּאן?',explanation:'רחוק signifie loin ; מ־ introduit le point de référence.'},
        {title:'Exprimer une durée avec דקות ברגל',example:'עֶשֶׂר דַּקּוֹת בְּרֶגֶל.',explanation:'ברגל signifie à pied. La durée précède l’expression.'},
        {title:'Localiser avec ליד / מול',example:'לְיַד הַבִּנְיָן · מוּל הַבִּנְיָן.',explanation:'ליד signifie à côté de ; מול signifie en face de.'}
      ],
      vocabulary:[
        {term:'תַּחֲנָה',latin:'takhanah',meaning:'la gare, la station',kind:'Nom féminin'},
        {term:'מֶרְכָּזִית',latin:'merkazit',meaning:'central',kind:'Adjectif'},
        {term:'יָשָׁר',latin:'yashar',meaning:'tout droit',kind:'Adverbe'},
        {term:'רֶמְזוֹר',latin:'remzor',meaning:'le feu de circulation',kind:'Nom masculin'},
        {term:'לִפְנוֹת',latin:'lifnot',meaning:'tourner',kind:'Verbe'},
        {term:'שְׂמֹאל',latin:'smol',meaning:'gauche',kind:'Nom / adverbe'},
        {term:'רָחוֹק',latin:'rakhok',meaning:'loin',kind:'Adjectif'},
        {term:'דַּקָּה',latin:'dakah',meaning:'la minute',kind:'Nom féminin'},
        {term:'כְּבִישׁ',latin:'kvish',meaning:'la route',kind:'Nom masculin'},
        {term:'מוּל',latin:'mul',meaning:'en face de',kind:'Préposition'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « tout droit » ?',options:['יָשָׁר','שְׂמֹאל','מוּל'],accepted:['יָשָׁר'],explanation:'ישר signifie tout droit.'},
        {type:'text',question:'Complète : « la gare / station »',prompt:'___',accepted:['תַּחֲנָה'],solution:'תַּחֲנָה',explanation:'תחנה signifie station ou gare.'},
        {type:'text',question:'Traduis : « à pied »',prompt:'בְּ___',accepted:['רֶגֶל'],solution:'רֶגֶל',explanation:'ברגל signifie à pied.'},
        {type:'choice',question:'Que signifie מוּל ?',options:['En face de','À côté de','Derrière'],accepted:['En face de'],explanation:'מול signifie en face de.'}
      ]
    },
    5: {
      title:'הַיּוֹם שֶׁלִּי', setting:'Décrire une journée habituelle',
      dialogue:[
        {speaker:'לִיאוֹר',original:'מָה אַתָּה עוֹשֶׂה בַּבֹּקֶר?',latin:'Mah atah ose ba-boker?',fr:'Que fais-tu le matin ?'},
        {speaker:'דָּנָה',original:'אֲנִי קָם בְּשֶׁבַע וְשׁוֹתֶה קָפֶה.',latin:'Ani kam be-sheva ve-shoté kafe.',fr:'Je me lève à sept heures et je bois un café.'},
        {speaker:'לִיאוֹר',original:'אַתְּ אוֹכֶלֶת אֲרוּחַת בֹּקֶר בַּבַּיִת?',latin:'At okhelet arukhat boker ba-bayit?',fr:'Tu prends ton petit-déjeuner à la maison ?'},
        {speaker:'דָּנָה',original:'לִפְעָמִים. אִם אֲנִי מְמַהֶרֶת, אֲנִי אוֹכֶלֶת בַּעֲבוֹדָה.',latin:'Lifʿamim. Im ani memaheret, ani okhelet ba-avodah.',fr:'Parfois. Si je suis pressée, je mange au travail.'},
        {speaker:'לִיאוֹר',original:'בְּאֵיזוֹ שָׁעָה אַתְּ מַתְחִילָה לַעֲבוֹד?',latin:'Be-eizo shaʿah at matkhilah laʿavod?',fr:'À quelle heure commences-tu à travailler ?'},
        {speaker:'דָּנָה',original:'בְּתֵשַׁע. אֲנִי נוֹסַעַת לָעֲבוֹדָה בָּאוֹטוֹבּוּס.',latin:'Be-tesha. Ani nosaʿat la-avodah ba-otobus.',fr:'À neuf heures. Je vais au travail en bus.'},
        {speaker:'לִיאוֹר',original:'מָה אַתְּ עוֹשָׂה אַחֲרֵי הָעֲבוֹדָה?',latin:'Mah at osah akharei ha-avodah?',fr:'Que fais-tu après le travail ?'},
        {speaker:'דָּנָה',original:'אֲנִי חוֹזֶרֶת הַבַּיְתָה, מְבַשֶּׁלֶת וְקוֹרֵאת סֵפֶר.',latin:'Ani khozeret ha-baytah, mevashelet ve-koreʾet sefer.',fr:'Je rentre à la maison, je cuisine et je lis un livre.'},
        {speaker:'לִיאוֹר',original:'אַתְּ הוֹלֶכֶת לִישׁוֹן מֻקְדָּם?',latin:'At holekhet lishon mukdam?',fr:'Tu te couches tôt ?'},
        {speaker:'דָּנָה',original:'בְּדֶרֶךְ כְּלָל בְּאַחַת עֶשְׂרֵה. אֲנִי אוֹהֶבֶת לִישׁוֹן טוֹב.',latin:'Be-derekh klal be-akhat esreh. Ani ohevet lishon tov.',fr:'En général à onze heures. J’aime bien dormir.'}
      ],
      grammar:[
        {title:'Exprimer une habitude au présent',example:'אֲנִי קָם בְּשֶׁבַע.',explanation:'Le présent hébreu sert à décrire les habitudes quotidiennes.'},
        {title:'Exprimer une condition avec אם',example:'אִם אֲנִי מְמַהֶרֶת…',explanation:'אם signifie si et introduit une condition.'},
        {title:'Demander une heure avec באיזו שעה',example:'בְּאֵיזוֹ שָׁעָה אַתְּ מַתְחִילָה?',explanation:'באיזו שעה signifie à quelle heure. La forme féminine du verbe est מתחילה.'},
        {title:'Exprimer un moyen de transport avec ב־',example:'בָּאוֹטוֹבּוּס.',explanation:'ב־ signifie en / par et introduit le moyen de transport.'},
        {title:'Exprimer une succession avec après + infinitif',example:'אַחֲרֵי הָעֲבוֹדָה.',explanation:'אחרי signifie après et introduit un nom ou un moment.'}
      ],
      vocabulary:[
        {term:'בֹּקֶר',latin:'boker',meaning:'le matin',kind:'Nom masculin'},
        {term:'לָקוּם',latin:'lakum',meaning:'se lever',kind:'Verbe'},
        {term:'לִשְׁתּוֹת',latin:'lishtot',meaning:'boire',kind:'Verbe'},
        {term:'אֲרוּחַת בֹּקֶר',latin:'arukhat boker',meaning:'le petit-déjeuner',kind:'Expression'},
        {term:'לְמַהֵר',latin:'lemaher',meaning:'être pressé',kind:'Verbe'},
        {term:'לְהַתְחִיל',latin:'lehatkhil',meaning:'commencer',kind:'Verbe'},
        {term:'לִנְסֹעַ',latin:'linsoʿa',meaning:'voyager, se déplacer',kind:'Verbe'},
        {term:'לְבַשֵּׁל',latin:'levashel',meaning:'cuisiner',kind:'Verbe'},
        {term:'לִקְרֹא',latin:'likro',meaning:'lire',kind:'Verbe'},
        {term:'לִישׁוֹן',latin:'lishon',meaning:'dormir',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « le matin » ?',options:['בֹּקֶר','עֶרֶב','לַיְלָה'],accepted:['בֹּקֶר'],explanation:'בוקר signifie matin.'},
        {type:'text',question:'Complète : « se lever »',prompt:'לָ___',accepted:['קוּם'],solution:'קוּם',explanation:'לקום signifie se lever.'},
        {type:'text',question:'Traduis : « cuisiner »',prompt:'___',accepted:['לְבַשֵּׁל'],solution:'לְבַשֵּׁל',explanation:'לבשל signifie cuisiner.'},
        {type:'choice',question:'Que signifie לִישׁוֹן ?',options:['Dormir','Lire','Boire'],accepted:['Dormir'],explanation:'לישון signifie dormir.'}
      ]
    }
  }
};
