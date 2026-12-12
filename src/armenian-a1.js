export const armenianA1Lessons = {
  A1: {
    1: {
      title:'Քաղաքում հանդիպում', setting:'Se retrouver dans le centre d’Erevan',
      dialogue:[
        {speaker:'Անի',original:'Որտե՞ղ հանդիպենք այսօր։',latin:'Vortegh handipenk aysor?',fr:'Où nous retrouvons-nous aujourd’hui ?'},
        {speaker:'Դավիթ',original:'Կարող ենք հանդիպել Հանրապետության հրապարակում։',latin:'Karogh enk handipel Hanrapetutyan hraparakum.',fr:'Nous pouvons nous retrouver sur la place de la République.'},
        {speaker:'Անի',original:'Ժամը քանի՞սին։',latin:'Zhamy kanisin?',fr:'À quelle heure ?'},
        {speaker:'Դավիթ',original:'Երեկոյան վեցին։',latin:'Yerekoyan vetsin.',fr:'À six heures du soir.'},
        {speaker:'Անի',original:'Լավ է։ Մետրոյով գա՞մ, թե՞ ավտոբուսով։',latin:'Lav e. Metroyov gam, te avtobusov?',fr:'Très bien. Dois-je venir en métro ou en bus ?'},
        {speaker:'Դավիթ',original:'Մետրոյով ավելի արագ կլինի։',latin:'Metroyov aveli arag klini.',fr:'En métro, ce sera plus rapide.'},
        {speaker:'Անի',original:'Որտե՞ղ է մոտակա կայարանը։',latin:'Vortegh e motaka kayarany?',fr:'Où est la station la plus proche ?'},
        {speaker:'Դավիթ',original:'Հրապարակից երկու րոպե հեռու է։',latin:'Hraparakits yerku rope heru e.',fr:'Elle est à deux minutes de la place.'},
        {speaker:'Անի',original:'Հիանալի է։ Եթե ուշանամ, քեզ կզանգեմ։',latin:'Hyanali e. Yete ushanam, kez kզangem.',fr:'Parfait. Si je suis en retard, je t’appellerai.'},
        {speaker:'Դավիթ',original:'Լավ, ուրեմն մինչև երեկո։',latin:'Lav, ure mn minchev yerek o.',fr:'Très bien, alors à ce soir.'}
      ],
      grammar:[
        {title:'Proposer un rendez-vous avec կարող ենք',example:'Կարող ենք հանդիպել հրապարակում։',explanation:'Կարող ենք signifie « nous pouvons ». Il est suivi de l’infinitif.'},
        {title:'Demander l’heure avec ժամը քանիսին',example:'Ժամը քանիսին։',explanation:'Cette expression demande à quelle heure. La terminaison -ին marque ici le moment précis.'},
        {title:'Comparer avec ավելի + adjectif',example:'Ավելի արագ կլինի։',explanation:'Ավելի signifie plus et précède l’adjectif : ավելի արագ, plus rapide.'},
        {title:'Exprimer une condition avec եթե',example:'Եթե ուշանամ…',explanation:'Եթե signifie si. Il introduit une condition ; le verbe peut prendre une forme subjonctive.'},
        {title:'Exprimer un futur avec կ-',example:'Քեզ կզանգեմ։',explanation:'Le préfixe կ- marque le futur : կզանգեմ, je t’appellerai.'}
      ],
      vocabulary:[
        {term:'հանդիպել',latin:'handipel',meaning:'rencontrer, se retrouver',kind:'Verbe'},
        {term:'հրապարակ',latin:'hraparak',meaning:'la place',kind:'Nom'},
        {term:'երեկոյան',latin:'yerekoyan',meaning:'le soir',kind:'Adverbe'},
        {term:'մետրո',latin:'metro',meaning:'le métro',kind:'Nom'},
        {term:'ավտոբուս',latin:'avtobus',meaning:'le bus',kind:'Nom'},
        {term:'արագ',latin:'arag',meaning:'rapide',kind:'Adjectif'},
        {term:'մոտակա',latin:'motaka',meaning:'le plus proche',kind:'Adjectif'},
        {term:'կայարան',latin:'kayaran',meaning:'la station, la gare',kind:'Nom'},
        {term:'ուշանալ',latin:'ushanal',meaning:'être en retard',kind:'Verbe'},
        {term:'զանգել',latin:'zangel',meaning:'appeler au téléphone',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « à quelle heure ? » ?',options:['ժամը քանիսին','որտեղից','ինչու'],accepted:['ժամը քանիսին'],explanation:'Ժամը քանիսին demande l’heure précise.'},
        {type:'text',question:'Complète : « le métro »',prompt:'___',accepted:['մետրո'],solution:'մետրո',explanation:'Մետրո signifie métro.'},
        {type:'text',question:'Traduis : « être en retard »',prompt:'___',accepted:['ուշանալ'],solution:'ուշանալ',explanation:'Ուշանալ signifie être en retard.'},
        {type:'choice',question:'Quel marqueur forme le futur ?',options:['կ-','-ում','մի քիչ'],accepted:['կ-'],explanation:'Կ- est un marqueur du futur.'}
      ]
    },
    2: {
      title:'Աշխատանքի մասին', setting:'Parler de son travail et de ses horaires',
      dialogue:[
        {speaker:'Մարի',original:'Ի՞նչ աշխատանք ես անում։',latin:'Inch ashkhatanq es anum?',fr:'Quel travail fais-tu ?'},
        {speaker:'Արամ',original:'Ես աշխատում եմ բանկում։',latin:'Yes ashkhatum em bankum.',fr:'Je travaille dans une banque.'},
        {speaker:'Մարի',original:'Քեզ դո՞ւր է գալիս աշխատանքդ։',latin:'Kez dur e galis ashkhatanqd?',fr:'Ton travail te plaît-il ?'},
        {speaker:'Արամ',original:'Այո, բայց երբեմն շատ զբաղված եմ։',latin:'Ayo, bayts yerbemn shat zbaghvats em.',fr:'Oui, mais parfois je suis très occupé.'},
        {speaker:'Մարի',original:'Ժամը քանի՞սին ես սկսում։',latin:'Zhamy kanisin es sksum?',fr:'À quelle heure commences-tu ?'},
        {speaker:'Արամ',original:'Սկսում եմ առավոտյան իննին։',latin:'Sksum em aravotyan innin.',fr:'Je commence à neuf heures du matin.'},
        {speaker:'Մարի',original:'Իսկ ե՞րբ ես ավարտում։',latin:'Isk yerb es avartum?',fr:'Et quand termines-tu ?'},
        {speaker:'Արամ',original:'Սովորաբար ավարտում եմ ժամը վեցին։',latin:'Sovorabar avartum em zhamy vetsin.',fr:'En général, je termine à six heures.'},
        {speaker:'Մարի',original:'Աշխատանքից հետո հանգստանո՞ւմ ես։',latin:'Ashkhatanqits heto hangstanum es?',fr:'Te reposes-tu après le travail ?'},
        {speaker:'Արամ',original:'Այո, երեկոյան զբոսնում եմ կամ գիրք եմ կարդում։',latin:'Ayo, yerekoyan zb osnum em kam girq em kardum.',fr:'Oui, le soir je me promène ou je lis un livre.'}
      ],
      grammar:[
        {title:'Exprimer une action en cours avec -ում եմ',example:'Աշխատում եմ բանկում։',explanation:'La forme en -ում եմ exprime le présent : je travaille.'},
        {title:'Exprimer un goût avec դուրը գալ',example:'Քեզ դուր է գալիս աշխատանքդ։',explanation:'Դուր է գալիս signifie plaire. La personne à qui plaît l’action ou la chose est au datif.'},
        {title:'Exprimer une fréquence avec երբեմն / սովորաբար',example:'Երբեմն շատ զբաղված եմ։',explanation:'Երբեմն signifie parfois ; սովորաբար signifie habituellement.'},
        {title:'Indiquer une heure précise avec -ին',example:'Առավոտյան իննին։',explanation:'La terminaison -ին peut marquer l’heure à laquelle une action se déroule.'},
        {title:'Exprimer une succession avec հետո',example:'Աշխատանքից հետո։',explanation:'Հետո signifie après. Le nom qui précède peut porter la terminaison -ից pour indiquer le point de départ.'}
      ],
      vocabulary:[
        {term:'աշխատանք',latin:'ashkhatanq',meaning:'le travail',kind:'Nom'},
        {term:'բանկ',latin:'bank',meaning:'la banque',kind:'Nom'},
        {term:'զբաղված',latin:'zbaghvats',meaning:'occupé',kind:'Adjectif'},
        {term:'սկսել',latin:'sk sel',meaning:'commencer',kind:'Verbe'},
        {term:'ավարտել',latin:'avartel',meaning:'terminer',kind:'Verbe'},
        {term:'սովորաբար',latin:'sovorabar',meaning:'habituellement',kind:'Adverbe'},
        {term:'հանգստանալ',latin:'hangstanal',meaning:'se reposer',kind:'Verbe'},
        {term:'զբոսնել',latin:'zbosnel',meaning:'se promener',kind:'Verbe'},
        {term:'գիրք',latin:'girq',meaning:'le livre',kind:'Nom'},
        {term:'կարդալ',latin:'kardal',meaning:'lire',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « habituellement » ?',options:['սովորաբար','երբեմն','հետո'],accepted:['սովորաբար'],explanation:'Սովորաբար signifie habituellement.'},
        {type:'text',question:'Complète : « le travail »',prompt:'___',accepted:['աշխատանք'],solution:'աշխատանք',explanation:'Աշխատանք signifie travail.'},
        {type:'text',question:'Traduis : « se reposer »',prompt:'___',accepted:['հանգստանալ'],solution:'հանգստանալ',explanation:'Հանգստանալ signifie se reposer.'},
        {type:'choice',question:'Que signifie հետո ?',options:['Après','Avant','Parfois'],accepted:['Après'],explanation:'Հետո signifie après.'}
      ]
    },
    3: {
      title:'Շուկայում գնումներ', setting:'Acheter des fruits au marché',
      dialogue:[
        {speaker:'Վաճառող',original:'Բարի օր։ Ի՞նչ եք փնտրում։',latin:'Bari or. Inch ek pnt rum?',fr:'Bonjour. Que cherchez-vous ?'},
        {speaker:'Գնորդ',original:'Կուզեի մեկ կիլոգրամ խնձոր։',latin:'Kuzei mek kilogram khndzor.',fr:'Je voudrais un kilo de pommes.'},
        {speaker:'Վաճառող',original:'Կարմիր, թե՞ կանաչ խնձոր։',latin:'Karmir, te kanach khndzor?',fr:'Des pommes rouges ou vertes ?'},
        {speaker:'Գնորդ',original:'Կարմիր, խնդրում եմ։ Դրանք քաղցր են՞։',latin:'Karmir, khndrum em. Drank khaghtsr en?',fr:'Rouges, s’il vous plaît. Sont-elles sucrées ?'},
        {speaker:'Վաճառող',original:'Այո, շատ քաղցր են և թարմ։',latin:'Ayo, shat khaghtsr en yev tarm.',fr:'Oui, elles sont très sucrées et fraîches.'},
        {speaker:'Գնորդ',original:'Իսկ տանձ ունե՞ք։',latin:'Isk tandz unek?',fr:'Et avez-vous des poires ?'},
        {speaker:'Վաճառող',original:'Այո, բայց այսօր միայն կանաչ տանձ ունենք։',latin:'Ayo, bayts aysor miayn kanach tandz unenk.',fr:'Oui, mais aujourd’hui nous n’avons que des poires vertes.'},
        {speaker:'Գնորդ',original:'Լավ, երկու հատ էլ տվեք։',latin:'Lav, yerku hat el tveq.',fr:'D’accord, donnez-m’en aussi deux.'},
        {speaker:'Վաճառող',original:'Ամբողջը երեք հազար դրամ է։',latin:'Amboghjy yerek hazar dram e.',fr:'Le tout fait trois mille drams.'},
        {speaker:'Գնորդ',original:'Ահա։ Շնորհակալություն։',latin:'Aha. Shnorhakalutyun.',fr:'Voilà. Merci.'}
      ],
      grammar:[
        {title:'Commander poliment avec կուզեի',example:'Կուզեի մեկ կիլոգրամ խնձոր։',explanation:'Կուզեի est une forme conditionnelle de vouloir et signifie « je voudrais ».'},
        {title:'Proposer une alternative avec թե',example:'Կարմիր, թե՞ կանաչ։',explanation:'Թե introduit une alternative : rouge ou vert.'},
        {title:'Exprimer une qualité avec քաղցր են',example:'Դրանք քաղցր են։',explanation:'Են est la troisième personne du pluriel de « être ». L’adjectif reste invariable.'},
        {title:'Demander une disponibilité avec ունե՞ք',example:'Տանձ ունե՞ք։',explanation:'Ունե՞ք signifie avez-vous ? et s’emploie dans une demande polie.'},
        {title:'Compter des objets avec հատ',example:'Երկու հատ։',explanation:'Հատ est un compteur général pour les objets : deux pièces / deux unités.'}
      ],
      vocabulary:[
        {term:'շուկա',latin:'shuka',meaning:'le marché',kind:'Nom'},
        {term:'վաճառող',latin:'vacharogh',meaning:'le vendeur',kind:'Nom'},
        {term:'գնորդ',latin:'gnord',meaning:'l’acheteur',kind:'Nom'},
        {term:'փնտրել',latin:'pntrel',meaning:'chercher',kind:'Verbe'},
        {term:'կիլոգրամ',latin:'kilogram',meaning:'le kilogramme',kind:'Nom'},
        {term:'խնձոր',latin:'khndzor',meaning:'la pomme',kind:'Nom'},
        {term:'կարմիր',latin:'karmir',meaning:'rouge',kind:'Adjectif'},
        {term:'կանաչ',latin:'kanach',meaning:'vert',kind:'Adjectif'},
        {term:'քաղցր',latin:'khaghtsr',meaning:'sucré',kind:'Adjectif'},
        {term:'տանձ',latin:'tandz',meaning:'la poire',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quelle forme signifie « je voudrais » ?',options:['կուզեի','ունեմ','եմ'],accepted:['կուզեի'],explanation:'Կուզեի est une forme polie de souhait.'},
        {type:'text',question:'Complète : « la pomme »',prompt:'___',accepted:['խնձոր'],solution:'խնձոր',explanation:'Խնձոր signifie pomme.'},
        {type:'text',question:'Traduis : « sucré »',prompt:'___',accepted:['քաղցր'],solution:'քաղցր',explanation:'Քաղցր signifie sucré.'},
        {type:'choice',question:'Quel mot sert de compteur général ?',options:['հատ','թե','հետո'],accepted:['հատ'],explanation:'Հատ compte les objets.'}
      ]
    },
    4: {
      title:'Մի օր Գյումրիում', setting:'Parler d’une visite dans une autre ville',
      dialogue:[
        {speaker:'Նարե',original:'Անցյալ շաբաթ Գյումրի գնացի՞ր։',latin:'Antsyal shabat Gyumri gnatsir?',fr:'Es-tu allé à Gyumri la semaine dernière ?'},
        {speaker:'Արման',original:'Այո, ընկերներիս հետ երկու օր անցկացրի այնտեղ։',latin:'Ayo, ynkerneris het yerku or antskatsri ayntegh.',fr:'Oui, j’y ai passé deux jours avec mes amis.'},
        {speaker:'Նարե',original:'Ի՞նչ տեսար քաղաքում։',latin:'Inch tesar kaghakum?',fr:'Qu’as-tu vu dans la ville ?'},
        {speaker:'Արման',original:'Այցելեցինք հին փողոցները և քաղաքի թանգարանը։',latin:'Aytsel itsink hin poghotsnery yev kaghaki tangarany.',fr:'Nous avons visité les vieilles rues et le musée de la ville.'},
        {speaker:'Նարե',original:'Իսկ ուտելիքը հավանեցի՞ր։',latin:'Isk uteliky havanetsir?',fr:'Et as-tu aimé la nourriture ?'},
        {speaker:'Արման',original:'Շատ։ Տեղական ուտեստները համեղ էին։',latin:'Shat. Teghakan outestnery hamegh ein.',fr:'Beaucoup. Les plats locaux étaient délicieux.'},
        {speaker:'Նարե',original:'Ինչպե՞ս հասաք այնտեղ։',latin:'Inchpes hasak ayntegh?',fr:'Comment êtes-vous arrivés là-bas ?'},
        {speaker:'Արման',original:'Գնացքով։ Ճանապարհը մոտ երկու ժամ տևեց։',latin:'Gnatskov. Chanaparhy mot yerku zham teve ts.',fr:'En train. Le trajet a duré environ deux heures.'},
        {speaker:'Նարե',original:'Կուզեի մի օր էլ գնալ։',latin:'Kuzei mi or el gnal.',fr:'J’aimerais y aller un jour aussi.'},
        {speaker:'Արման',original:'Անպայման գնա։ Շատ գեղեցիկ քաղաք է։',latin:'Anpayman gna. Shat geghetsik kaghak e.',fr:'Vas-y absolument. C’est une très belle ville.'}
      ],
      grammar:[
        {title:'Exprimer un passé avec գնացի',example:'Գյումրի գնացի։',explanation:'Գնացի est le passé de գնալ à la première personne du singulier : je suis allé.'},
        {title:'Exprimer une durée passée avec անցկացրի',example:'Երկու օր անցկացրի այնտեղ։',explanation:'Անցկացնել signifie passer du temps. Անցկացրի est le passé à la première personne.'},
        {title:'Former un complément de lieu avec -ում',example:'Քաղաքում։',explanation:'La terminaison -ում indique le lieu où l’action se déroule.'},
        {title:'Exprimer une appréciation avec հավանել',example:'Ուտելիքը հավանեցի՞ր։',explanation:'Հավանել signifie aimer / apprécier. Le passé հարցը demande si l’on a aimé.'},
        {title:'Exprimer une obligation forte avec անպայման',example:'Անպայման գնա։',explanation:'Անպայման signifie absolument / sans faute et renforce une recommandation.'}
      ],
      vocabulary:[
        {term:'անցյալ շաբաթ',latin:'antsyal shabat',meaning:'la semaine dernière',kind:'Expression'},
        {term:'ընկեր',latin:'ynker',meaning:'l’ami',kind:'Nom'},
        {term:'անցկացնել',latin:'antskatsnel',meaning:'passer (du temps)',kind:'Verbe'},
        {term:'քաղաք',latin:'kaghak',meaning:'la ville',kind:'Nom'},
        {term:'թանգարան',latin:'tangaran',meaning:'le musée',kind:'Nom'},
        {term:'ուտելիք',latin:'outelik',meaning:'la nourriture',kind:'Nom'},
        {term:'տեղական',latin:'teghakan',meaning:'local',kind:'Adjectif'},
        {term:'համեղ',latin:'hamegh',meaning:'délicieux',kind:'Adjectif'},
        {term:'գնացք',latin:'gnatsk',meaning:'le train',kind:'Nom'},
        {term:'ճանապարհ',latin:'chanaparh',meaning:'la route, le trajet',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « la semaine dernière » ?',options:['անցյալ շաբաթ','այսօր','ամեն օր'],accepted:['անցյալ շաբաթ'],explanation:'Անցյալ շաբաթ signifie la semaine dernière.'},
        {type:'text',question:'Complète : « le musée »',prompt:'___',accepted:['թանգարան'],solution:'թանգարան',explanation:'Թանգարան signifie musée.'},
        {type:'text',question:'Traduis : « délicieux »',prompt:'___',accepted:['համեղ'],solution:'համեղ',explanation:'Համեղ signifie délicieux.'},
        {type:'choice',question:'Que signifie անպայման ?',options:['Absolument','Peut-être','Parfois'],accepted:['Absolument'],explanation:'Անպայման renforce une recommandation.'}
      ]
    },
    5: {
      title:'Հանգստյան օրերի ծրագրերը', setting:'Organiser une sortie le week-end',
      dialogue:[
        {speaker:'Սոնա',original:'Ի՞նչ ես անելու այս հանգստյան օրերին։',latin:'Inch es anelu ays hangstyan orerin?',fr:'Que vas-tu faire ce week-end ?'},
        {speaker:'Գոռ',original:'Ընտանիքիս հետ քաղաքից դուրս ենք գնալու։',latin:'Yntanikis het kaghakits durs enk gnalu.',fr:'Nous allons sortir de la ville avec ma famille.'},
        {speaker:'Սոնա',original:'Ո՞ւր եք գնալու։',latin:'Ur ek gnalu?',fr:'Où allez-vous aller ?'},
        {speaker:'Գոռ',original:'Դիլիջան։ Այնտեղ շատ գեղեցիկ բնություն կա։',latin:'Dilijan. Ayntegh shat geghetsik bnutyun ka.',fr:'À Dilidjan. Il y a une très belle nature là-bas.'},
        {speaker:'Սոնա',original:'Քանի՞ օր եք մնալու։',latin:'Kani or ek mnalu?',fr:'Combien de jours allez-vous rester ?'},
        {speaker:'Գոռ',original:'Երկու օր։ Հյուրանոց ենք պատվիրել։',latin:'Yerku or. Hyuranots enk patvirel.',fr:'Deux jours. Nous avons réservé un hôtel.'},
        {speaker:'Սոնա',original:'Ի՞նչ եք վերցնելու ձեզ հետ։',latin:'Inch ek vertsnelu dzez het?',fr:'Qu’allez-vous emporter avec vous ?'},
        {speaker:'Գոռ',original:'Տաք հագուստ և քայլելու կոշիկներ։',latin:'Tak hagoust yev kaylelu koshikner.',fr:'Des vêtements chauds et des chaussures de marche.'},
        {speaker:'Սոնա',original:'Լավ հանգիստ ունեցեք։',latin:'Lav hangist unets ek.',fr:'Passez un bon séjour.'},
        {speaker:'Գոռ',original:'Շնորհակալություն։ Վերադառնալուց հետո քեզ կպատմեմ։',latin:'Shnorhakalutyun. Veradarnaluts heto kez kpatmem.',fr:'Merci. Je te raconterai à mon retour.'}
      ],
      grammar:[
        {title:'Exprimer un futur proche avec -ելու ենք',example:'Գնալու ենք քաղաքից դուրս։',explanation:'La construction verbe en -ելու + être exprime un projet futur : nous allons aller.'},
        {title:'Demander une destination avec ուր',example:'Ո՞ւր եք գնալու։',explanation:'Ուր signifie où et demande la destination.'},
        {title:'Exprimer une durée future avec քանի օր',example:'Քանի՞ օր եք մնալու։',explanation:'Քանի օր signifie combien de jours. La construction en -ելու exprime le futur.'},
        {title:'Exprimer une obligation ou un équipement avec վերցնել',example:'Ի՞նչ եք վերցնելու ձեզ հետ։',explanation:'Վերցնել signifie prendre / emporter. Ձեզ հետ signifie avec vous.'},
        {title:'Exprimer une action postérieure avec հետո',example:'Վերադառնալուց հետո։',explanation:'Հետո signifie après. Le verbe nominalisé en -ուց indique l’action qui précède.'}
      ],
      vocabulary:[
        {term:'հանգստյան օրեր',latin:'hangstyan orer',meaning:'les jours de repos, le week-end',kind:'Expression'},
        {term:'քաղաքից դուրս',latin:'kaghakits durs',meaning:'hors de la ville',kind:'Expression'},
        {term:'բնություն',latin:'bnutyun',meaning:'la nature',kind:'Nom'},
        {term:'մնալ',latin:'mnal',meaning:'rester',kind:'Verbe'},
        {term:'հյուրանոց',latin:'hyuranots',meaning:'l’hôtel',kind:'Nom'},
        {term:'պատվիրել',latin:'patvirel',meaning:'réserver, commander',kind:'Verbe'},
        {term:'վերցնել',latin:'vertsnel',meaning:'prendre, emporter',kind:'Verbe'},
        {term:'տաք',latin:'tak',meaning:'chaud',kind:'Adjectif'},
        {term:'հագուստ',latin:'hagust',meaning:'les vêtements',kind:'Nom'},
        {term:'կոշիկ',latin:'koshik',meaning:'la chaussure',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quelle construction exprime un projet futur ?',options:['-ելու ենք','-ում ենք','-ել ենք'],accepted:['-ելու ենք'],explanation:'-ելու ենք exprime une action future planifiée.'},
        {type:'text',question:'Complète : « la nature »',prompt:'___',accepted:['բնություն'],solution:'բնություն',explanation:'Բնություն signifie nature.'},
        {type:'text',question:'Traduis : « les vêtements »',prompt:'___',accepted:['հագուստ'],solution:'հագուստ',explanation:'Հագուստ signifie vêtements.'},
        {type:'choice',question:'Que signifie քաղաքից դուրս ?',options:['Hors de la ville','Au centre-ville','À côté de la ville'],accepted:['Hors de la ville'],explanation:'Քաղաքից դուրս signifie hors de la ville.'}
      ]
    }
  }
};
