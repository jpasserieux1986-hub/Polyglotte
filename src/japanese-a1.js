export const japaneseA1Lessons = {
  A1: {
    1: {
      title:'レストランを予約する', setting:'電話でレストランに予約を入れる',
      dialogue:[
        {speaker:'客',original:'もしもし、今晩の予約をしたいのですが。',latin:'Moshi moshi, konban no yoyaku o shitai no desu ga.',fr:'Allô, je voudrais réserver pour ce soir.'},
        {speaker:'店員',original:'ありがとうございます。何名様でしょうか。',latin:'Arigatō gozaimasu. Nan-mei-sama deshō ka.',fr:'Merci. Pour combien de personnes ?'},
        {speaker:'客',original:'大人二人と子ども一人です。',latin:'Otona futari to kodomo hitori desu.',fr:'Deux adultes et un enfant.'},
        {speaker:'店員',original:'何時ごろがよろしいですか。',latin:'Nanji-goro ga yoroshii desu ka.',fr:'Vers quelle heure cela vous conviendrait-il ?'},
        {speaker:'客',original:'七時半ごろにお願いできますか。',latin:'Shichiji-han-goro ni onegai dekimasu ka.',fr:'Serait-il possible vers 19 h 30 ?'},
        {speaker:'店員',original:'はい、大丈夫です。窓側の席とテーブル席、どちらがよろしいですか。',latin:'Hai, daijōbu desu. Madogawa no seki to tēburu-seki, dochira ga yoroshii desu ka.',fr:'Oui, c’est possible. Préférez-vous une place près de la fenêtre ou une table ?'},
        {speaker:'客',original:'窓側の席があれば、そちらをお願いします。',latin:'Madogawa no seki ga areba, sochira o onegaishimasu.',fr:'S’il y a une place près de la fenêtre, nous la préférerions.'},
        {speaker:'店員',original:'かしこまりました。お名前と電話番号をお願いします。',latin:'Kashikomarimashita. Onamae to denwa-bangō o onegaishimasu.',fr:'Très bien. Votre nom et votre numéro de téléphone, s’il vous plaît.'},
        {speaker:'客',original:'佐藤です。電話番号は〇九〇の一二三四の五六七八です。',latin:'Satō desu. Denwa-bangō wa zero-kyū-zero no ichi-ni-san-yon no go-roku-nana-hachi desu.',fr:'Je m’appelle Sato. Mon numéro est le 090-1234-5678.'},
        {speaker:'店員',original:'佐藤様ですね。では、今晩七時半にお待ちしております。',latin:'Satō-sama desu ne. Dewa, konban shichiji-han ni omachi shite orimasu.',fr:'Monsieur/Madame Sato, c’est bien cela. Nous vous attendons donc ce soir à 19 h 30.'}
      ],
      grammar:[
        {title:'Formuler une demande avec ～たいのですが',example:'予約をしたいのですが。',explanation:'～たい exprime un souhait. La terminaison のですが adoucit l’introduction d’une demande : « je souhaiterais… ».'},
        {title:'Compter les personnes avec 人 et 名',example:'大人二人と子ども一人 · 何名様',explanation:'二人 (ふたり) et 一人 (ひとり) sont des formes particulières. 名 (めい) est un compteur poli pour les personnes.'},
        {title:'Demander une préférence avec どちら',example:'どちらがよろしいですか。',explanation:'どちら signifie « lequel des deux ». よろしい est une forme polie de いい.'},
        {title:'Exprimer une condition avec ～ば',example:'席があれば、そちらをお願いします。',explanation:'La forme conditionnelle en ば exprime « si ». Pour les verbes en -る, on remplace る par れば.'},
        {title:'Faire une demande avec ～をお願いします',example:'電話番号をお願いします。',explanation:'Cette formule elliptique et polie signifie « le numéro de téléphone, s’il vous plaît ».'}
      ],
      vocabulary:[
        {term:'もしもし',latin:'moshi moshi',meaning:'allô (au téléphone)',kind:'Expression'},
        {term:'今晩',latin:'konban',meaning:'ce soir',kind:'Nom / adverbe'},
        {term:'予約',latin:'yoyaku',meaning:'la réservation',kind:'Nom'},
        {term:'何名様',latin:'nan-mei-sama',meaning:'combien de personnes (poli)',kind:'Expression'},
        {term:'大人',latin:'otona',meaning:'un adulte',kind:'Nom'},
        {term:'子ども',latin:'kodomo',meaning:'un enfant',kind:'Nom'},
        {term:'窓側',latin:'madogawa',meaning:'le côté fenêtre',kind:'Nom'},
        {term:'席',latin:'seki',meaning:'la place, le siège',kind:'Nom'},
        {term:'電話番号',latin:'denwa-bangō',meaning:'le numéro de téléphone',kind:'Nom'},
        {term:'お待ちしております',latin:'omachi shite orimasu',meaning:'nous vous attendons (très poli)',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule introduit poliment une demande ?',options:['～たいのですが','～ませんでした','～たことがあります'],accepted:['～たいのですが'],explanation:'～たいのですが adoucit une demande.'},
        {type:'text',question:'Complétez : « deux personnes »',prompt:'二___',accepted:['人'],solution:'人',explanation:'二人 se lit futari.'},
        {type:'text',question:'Traduisez : « la réservation »',prompt:'___',accepted:['予約'],solution:'予約',explanation:'予約 se lit yoyaku.'},
        {type:'choice',question:'Que signifie どちら ?',options:['Lequel des deux','Combien','À quelle heure'],accepted:['Lequel des deux'],explanation:'どちら demande de choisir entre deux possibilités.'}
      ]
    },
    2: {
      title:'ホテルで困ったとき', setting:'Signaler un problème à la réception',
      dialogue:[
        {speaker:'宿泊客',original:'すみません、部屋のエアコンが動かないんです。',latin:'Sumimasen, heya no eakon ga ugokanai n desu.',fr:'Excusez-moi, la climatisation de ma chambre ne fonctionne pas.'},
        {speaker:'受付',original:'それは申し訳ございません。いつからですか。',latin:'Sore wa mōshiwake gozaimasen. Itsu kara desu ka.',fr:'Je suis désolé. Depuis quand ?'},
        {speaker:'宿泊客',original:'部屋に入ったときから、一度も動いていません。',latin:'Heya ni haitta toki kara, ichido mo ugoite imasen.',fr:'Depuis que je suis entré dans la chambre, elle n’a pas fonctionné une seule fois.'},
        {speaker:'受付',original:'すぐに係の者を部屋に向かわせます。',latin:'Sugu ni kakari no mono o heya ni mukawasemasu.',fr:'Nous allons envoyer immédiatement un membre du personnel dans votre chambre.'},
        {speaker:'宿泊客',original:'ありがとうございます。あと、タオルをもう二枚いただけますか。',latin:'Arigatō gozaimasu. Ato, taoru o mō ni-mai itadakemasu ka.',fr:'Merci. Pourriez-vous également me donner deux serviettes de plus ?'},
        {speaker:'受付',original:'もちろんです。新しいタオルをお持ちします。',latin:'Mochiron desu. Atarashii taoru o omochi shimasu.',fr:'Bien sûr. Nous vous apporterons des serviettes propres.'},
        {speaker:'宿泊客',original:'修理に時間がかかる場合、別の部屋に移ることはできますか。',latin:'Shūri ni jikan ga kakaru baai, betsu no heya ni utsuru koto wa dekimasu ka.',fr:'Si la réparation prend du temps, est-il possible de changer de chambre ?'},
        {speaker:'受付',original:'はい。空いている部屋があるかどうか、確認いたします。',latin:'Hai. Aite iru heya ga aru ka dō ka, kakunin itashimasu.',fr:'Oui. Je vais vérifier s’il reste une chambre libre.'},
        {speaker:'宿泊客',original:'お手数をおかけしますが、よろしくお願いします。',latin:'Otesū o okake shimasu ga, yoroshiku onegaishimasu.',fr:'Je suis désolé de vous donner du travail, merci de votre aide.'},
        {speaker:'受付',original:'とんでもございません。確認できしだい、お部屋にご連絡いたします。',latin:'Tondemo gozaimasen. Kakunin deki shidai, oheya ni go-renraku itashimasu.',fr:'Je vous en prie. Dès que nous aurons vérifié, nous vous contacterons dans votre chambre.'}
      ],
      grammar:[
        {title:'Expliquer une situation avec ～んです',example:'エアコンが動かないんです。',explanation:'～んです présente une situation en donnant le contexte ou en sollicitant une explication. La forme familière 動かない devient 動かないんです.'},
        {title:'Exprimer une durée depuis un moment avec ～てから',example:'部屋に入ったときから…',explanation:'から marque le point de départ. Ici, ときから signifie « depuis le moment où… ».'},
        {title:'Demander un service avec ～ていただけますか',example:'タオルをいただけますか。',explanation:'いただけますか est une demande très polie, littéralement « pourrais-je recevoir… ? ».'},
        {title:'Exprimer une éventualité avec ～場合',example:'時間がかかる場合…',explanation:'場合 signifie « dans le cas où ». Il est précédé d’une forme neutre du verbe ou d’un nom avec の.'},
        {title:'Transformer un verbe en nom avec こと',example:'別の部屋に移ることはできますか。',explanation:'こと transforme une action en notion nominale : « le fait de changer de chambre ».'}
      ],
      vocabulary:[
        {term:'部屋',latin:'heya',meaning:'la chambre, la pièce',kind:'Nom'},
        {term:'エアコン',latin:'eakon',meaning:'la climatisation',kind:'Nom'},
        {term:'動く',latin:'ugoku',meaning:'fonctionner, bouger',kind:'Verbe'},
        {term:'申し訳ございません',latin:'mōshiwake gozaimasen',meaning:'je vous prie de m’excuser',kind:'Expression très polie'},
        {term:'係の者',latin:'kakari no mono',meaning:'un membre du personnel',kind:'Expression'},
        {term:'タオル',latin:'taoru',meaning:'la serviette',kind:'Nom'},
        {term:'修理',latin:'shūri',meaning:'la réparation',kind:'Nom'},
        {term:'場合',latin:'baai',meaning:'le cas, la situation',kind:'Nom'},
        {term:'確認する',latin:'kakunin suru',meaning:'vérifier, confirmer',kind:'Verbe'},
        {term:'お手数をおかけします',latin:'otesū o okake shimasu',meaning:'désolé de vous donner du travail',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule donne une explication ou un contexte ?',options:['～んです','～ながら','～そうです'],accepted:['～んです'],explanation:'～んです présente une situation avec une nuance explicative.'},
        {type:'text',question:'Complétez : « dans le cas où »',prompt:'___',accepted:['場合'],solution:'場合',explanation:'場合 signifie « cas / situation ».'},
        {type:'text',question:'Traduisez : « vérifier »',prompt:'確認___',accepted:['する'],solution:'する',explanation:'確認する signifie vérifier ou confirmer.'},
        {type:'choice',question:'Quelle tournure permet une demande très polie ?',options:['～ていただけますか','～てもいい','～ている'],accepted:['～ていただけますか'],explanation:'いただけますか est une forme humble et polie de demande.'}
      ]
    },
    3: {
      title:'週末の予定を相談する', setting:'Organiser le week-end avec un ami japonais',
      dialogue:[
        {speaker:'ゆき',original:'今週末、何か予定がありますか。',latin:'Konshūmatsu, nanika yotei ga arimasu ka.',fr:'As-tu quelque chose de prévu ce week-end ?'},
        {speaker:'マーク',original:'土曜日は空いていますが、日曜日は友達と出かけるつもりです。',latin:'Doyōbi wa aite imasu ga, nichiyōbi wa tomodachi to dekakeru tsumori desu.',fr:'Je suis libre samedi, mais dimanche j’ai l’intention de sortir avec un ami.'},
        {speaker:'ゆき',original:'それなら、土曜日に一緒に美術館へ行きませんか。',latin:'Sore nara, doyōbi ni issho ni bijutsukan e ikimasen ka.',fr:'Dans ce cas, veux-tu aller au musée avec moi samedi ?'},
        {speaker:'マーク',original:'いいですね。何か特別な展示がありますか。',latin:'Ii desu ne. Nanika tokubetsu na tenji ga arimasu ka.',fr:'Bonne idée. Y a-t-il une exposition particulière ?'},
        {speaker:'ゆき',original:'日本の写真家の作品展が開かれているそうです。',latin:'Nihon no shashinka no sakuhinten ga hirakarete iru sō desu.',fr:'Il paraît qu’une exposition de photographies d’un artiste japonais est présentée.'},
        {speaker:'マーク',original:'面白そうですね。何時ごろ会いましょうか。',latin:'Omoshirosō desu ne. Nanji-goro aimashō ka.',fr:'Cela a l’air intéressant. Vers quelle heure nous retrouvons-nous ?'},
        {speaker:'ゆき',original:'午後一時に駅の前でどうですか。',latin:'Gogo ichiji ni eki no mae de dō desu ka.',fr:'Que dirais-tu de 13 heures devant la gare ?'},
        {speaker:'マーク',original:'大丈夫です。昼ご飯を食べてから行きましょう。',latin:'Daijōbu desu. Hirugohan o tabete kara ikimashō.',fr:'Ça me va. Allons-y après avoir déjeuné.'},
        {speaker:'ゆき',original:'では、近くのお店で食べてから美術館に行きましょう。',latin:'Dewa, chikaku no omise de tabete kara bijutsukan ni ikimashō.',fr:'Alors, mangeons dans un restaurant du quartier avant d’aller au musée.'},
        {speaker:'マーク',original:'楽しみにしています。チケットは先に買っておきますね。',latin:'Tanoshimi ni shite imasu. Chiketto wa saki ni katte okimasu ne.',fr:'J’ai hâte. Je vais acheter les billets à l’avance.'}
      ],
      grammar:[
        {title:'Exprimer une intention avec ～つもりです',example:'出かけるつもりです。',explanation:'つもりです placé après la forme neutre du verbe exprime une intention ou un projet personnel.'},
        {title:'Proposer une activité avec ～ませんか',example:'美術館へ行きませんか。',explanation:'La forme négative polie en question est une invitation : « voulez-vous / veux-tu… ? ».'},
        {title:'Rapporter une information avec ～そうです',example:'展示が開かれているそうです。',explanation:'そうです après une proposition signifie « il paraît que / j’ai entendu dire que ».'},
        {title:'Faire une suggestion avec ～ましょうか',example:'何時ごろ会いましょうか。',explanation:'ましょうか sert à proposer une action commune ou à demander l’avis de l’autre.'},
        {title:'Exprimer une préparation avec ～ておく',example:'チケットを買っておきます。',explanation:'ておく indique qu’une action est faite à l’avance en vue d’un besoin futur.'}
      ],
      vocabulary:[
        {term:'週末',latin:'shūmatsu',meaning:'le week-end',kind:'Nom'},
        {term:'予定',latin:'yotei',meaning:'le programme, le projet',kind:'Nom'},
        {term:'空いている',latin:'aite iru',meaning:'être libre, disponible',kind:'Expression'},
        {term:'出かける',latin:'dekakeru',meaning:'sortir',kind:'Verbe'},
        {term:'美術館',latin:'bijutsukan',meaning:'le musée d’art',kind:'Nom'},
        {term:'展示',latin:'tenji',meaning:'l’exposition',kind:'Nom'},
        {term:'写真家',latin:'shashinka',meaning:'le photographe',kind:'Nom'},
        {term:'作品展',latin:'sakuhinten',meaning:'l’exposition d’œuvres',kind:'Nom'},
        {term:'楽しみにする',latin:'tanoshimi ni suru',meaning:'avoir hâte de',kind:'Expression'},
        {term:'先に',latin:'saki ni',meaning:'à l’avance, avant',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle structure exprime une intention ?',options:['～つもりです','～そうです','～ておく'],accepted:['～つもりです'],explanation:'つもりです indique un projet ou une intention.'},
        {type:'text',question:'Complétez : « acheter à l’avance »',prompt:'買って___',accepted:['おきます'],solution:'おきます',explanation:'～ておく indique une préparation anticipée.'},
        {type:'text',question:'Traduisez : « le week-end »',prompt:'___',accepted:['週末'],solution:'週末',explanation:'週末 se lit shūmatsu.'},
        {type:'choice',question:'Que signifie ～そうです dans « il paraît que » ?',options:['Information rapportée','Obligation','Comparaison'],accepted:['Information rapportée'],explanation:'そうです peut rapporter une information entendue.'}
      ]
    },
    4: {
      title:'病院で症状を説明する', setting:'À l’accueil d’une clinique au Japon',
      dialogue:[
        {speaker:'患者',original:'すみません。昨日から頭が痛いんです。',latin:'Sumimasen. Kinō kara atama ga itai n desu.',fr:'Excusez-moi. J’ai mal à la tête depuis hier.'},
        {speaker:'受付',original:'熱もありますか。',latin:'Netsu mo arimasu ka.',fr:'Avez-vous aussi de la fièvre ?'},
        {speaker:'患者',original:'少しあります。それに、せきも出ます。',latin:'Sukoshi arimasu. Soreni, seki mo demasu.',fr:'Un peu. Et j’ai aussi de la toux.'},
        {speaker:'受付',original:'保険証をお持ちですか。',latin:'Hokenshō o omochi desu ka.',fr:'Avez-vous votre carte d’assurance maladie ?'},
        {speaker:'患者',original:'はい、持っています。初めてこの病院に来ました。',latin:'Hai, motte imasu. Hajimete kono byōin ni kimashita.',fr:'Oui, je l’ai. C’est la première fois que je viens dans cet hôpital.'},
        {speaker:'受付',original:'では、こちらの用紙に名前と住所を書いてください。',latin:'Dewa, kochira no yōshi ni namae to jūsho o kaite kudasai.',fr:'Alors, veuillez écrire votre nom et votre adresse sur ce formulaire.'},
        {speaker:'患者',original:'分かりました。診察までどのくらい待ちますか。',latin:'Wakarimashita. Shinsatsu made dono kurai machimasu ka.',fr:'D’accord. Combien de temps faut-il attendre avant la consultation ?'},
        {speaker:'受付',original:'今は少し混んでいますので、三十分ほどかかると思います。',latin:'Ima wa sukoshi konde imasu node, sanjuppun hodo kakaru to omoimasu.',fr:'Il y a un peu de monde actuellement, donc je pense qu’il faudra environ trente minutes.'},
        {speaker:'患者',original:'大丈夫です。待合室で待っています。',latin:'Daijōbu desu. Machiaishitsu de matte imasu.',fr:'Cela va. J’attendrai dans la salle d’attente.'},
        {speaker:'受付',original:'ありがとうございます。名前を呼ばれるまで、こちらでお待ちください。',latin:'Arigatō gozaimasu. Namae o yobareru made, kochira de omachi kudasai.',fr:'Merci. Veuillez attendre ici jusqu’à ce que votre nom soit appelé.'}
      ],
      grammar:[
        {title:'Exprimer une douleur avec ～が痛い',example:'頭が痛いんです。',explanation:'Le nom de la partie du corps est suivi de が, puis de 痛い : « avoir mal à… ».'},
        {title:'Indiquer une durée avec ～から',example:'昨日から頭が痛い。',explanation:'から indique le point de départ temporel : « depuis hier ».'},
        {title:'Ajouter une information avec それに',example:'それに、せきも出ます。',explanation:'それに signifie « de plus / en outre ». Il ajoute un élément à la description.'},
        {title:'Exprimer une cause avec ので',example:'混んでいますので、三十分ほどかかります。',explanation:'ので introduit une cause de façon relativement douce et explicative.'},
        {title:'La forme passive avec ～れる',example:'名前を呼ばれるまで',explanation:'呼ばれる est le passif de 呼ぶ : « être appelé ». まで signifie « jusqu’à ».'}
      ],
      vocabulary:[
        {term:'頭',latin:'atama',meaning:'la tête',kind:'Nom'},
        {term:'痛い',latin:'itai',meaning:'douloureux, avoir mal',kind:'Adjectif'},
        {term:'熱',latin:'netsu',meaning:'la fièvre',kind:'Nom'},
        {term:'せき',latin:'seki',meaning:'la toux',kind:'Nom'},
        {term:'保険証',latin:'hokenshō',meaning:'la carte d’assurance maladie',kind:'Nom'},
        {term:'用紙',latin:'yōshi',meaning:'le formulaire, la feuille',kind:'Nom'},
        {term:'診察',latin:'shinsatsu',meaning:'la consultation médicale',kind:'Nom'},
        {term:'混んでいる',latin:'konde iru',meaning:'être bondé',kind:'Expression'},
        {term:'待合室',latin:'machiaishitsu',meaning:'la salle d’attente',kind:'Nom'},
        {term:'呼ばれる',latin:'yobareru',meaning:'être appelé',kind:'Verbe passif'}
      ],
      exercises:[
        {type:'choice',question:'Comment exprimer « depuis hier » ?',options:['昨日から','昨日まで','昨日ごろ'],accepted:['昨日から'],explanation:'から indique le point de départ temporel.'},
        {type:'text',question:'Complétez : « la salle d’attente »',prompt:'___',accepted:['待合室'],solution:'待合室',explanation:'待合室 se lit machiaishitsu.'},
        {type:'text',question:'Traduisez : « être appelé »',prompt:'___',accepted:['呼ばれる'],solution:'呼ばれる',explanation:'呼ばれる est la forme passive de 呼ぶ.'},
        {type:'choice',question:'Quelle conjonction introduit une cause explicative ?',options:['ので','それに','まで'],accepted:['ので'],explanation:'ので exprime une cause ou une raison.'}
      ]
    },
    5: {
      title:'買い物でサイズを聞く', setting:'Dans un magasin de vêtements à Osaka',
      dialogue:[
        {speaker:'客',original:'すみません。このシャツのMサイズはありますか。',latin:'Sumimasen. Kono shatsu no emu-saizu wa arimasu ka.',fr:'Excusez-moi. Avez-vous cette chemise en taille M ?'},
        {speaker:'店員',original:'はい、ございます。こちらで試着できますよ。',latin:'Hai, gozaimasu. Kochira de shichaku dekimasu yo.',fr:'Oui, nous l’avons. Vous pouvez l’essayez ici.'},
        {speaker:'客',original:'ありがとうございます。試着室はどこですか。',latin:'Arigatō gozaimasu. Shichakushitsu wa doko desu ka.',fr:'Merci. Où se trouve la cabine d’essayage ?'},
        {speaker:'店員',original:'あちらの奥にあります。',latin:'Achira no oku ni arimasu.',fr:'Elle se trouve au fond, là-bas.'},
        {speaker:'客',original:'この色も気に入っていますが、少し大きいかもしれません。',latin:'Kono iro mo ki ni itte imasu ga, sukoshi ōkii kamo shiremasen.',fr:'J’aime aussi cette couleur, mais elle est peut-être un peu grande.'},
        {speaker:'店員',original:'でしたら、Sサイズをお持ちしましょうか。',latin:'Deshitara, esu-saizu o omochi shimashō ka.',fr:'Dans ce cas, voulez-vous que je vous apporte la taille S ?'},
        {speaker:'客',original:'はい、お願いします。もう少し短いものも見たいです。',latin:'Hai, onegaishimasu. Mō sukoshi mijikai mono mo mitai desu.',fr:'Oui, s’il vous plaît. J’aimerais aussi voir un modèle un peu plus court.'},
        {speaker:'店員',original:'こちらはいかがですか。先ほどのものより軽い素材です。',latin:'Kochira wa ikaga desu ka. Sakihodo no mono yori karui sozai desu.',fr:'Que pensez-vous de celui-ci ? Le tissu est plus léger que celui du précédent.'},
        {speaker:'客',original:'いいですね。これにします。クレジットカードで払えますか。',latin:'Ii desu ne. Kore ni shimasu. Kurejitto kādo de haraemasu ka.',fr:'Il me plaît. Je prends celui-ci. Puis-je payer par carte bancaire ?'},
        {speaker:'店員',original:'もちろんです。こちらのレジでお支払いください。',latin:'Mochiron desu. Kochira no reji de oshiharai kudasai.',fr:'Bien sûr. Veuillez régler à cette caisse.'}
      ],
      grammar:[
        {title:'Demander une disponibilité avec ありますか',example:'Mサイズはありますか。',explanation:'ありますか demande si un objet ou une taille est disponible.'},
        {title:'Exprimer une possibilité avec ～かもしれません',example:'少し大きいかもしれません。',explanation:'かもしれません signifie « peut-être ». Il exprime une hypothèse sans certitude.'},
        {title:'Proposer de faire quelque chose avec ～ましょうか',example:'Sサイズをお持ちしましょうか。',explanation:'ましょうか permet de proposer son aide : « voulez-vous que je vous apporte… ? ».'},
        {title:'Comparer avec より',example:'先ほどのものより軽いです。',explanation:'より introduit le terme de comparaison : « plus léger que… ».'},
        {title:'Choisir un objet avec これにします',example:'これにします。',explanation:'これにする signifie « je choisis celui-ci ». に marque le choix retenu.'}
      ],
      vocabulary:[
        {term:'シャツ',latin:'shatsu',meaning:'la chemise',kind:'Nom'},
        {term:'サイズ',latin:'saizu',meaning:'la taille',kind:'Nom'},
        {term:'試着する',latin:'shichaku suru',meaning:'essayer un vêtement',kind:'Verbe'},
        {term:'試着室',latin:'shichakushitsu',meaning:'la cabine d’essayage',kind:'Nom'},
        {term:'色',latin:'iro',meaning:'la couleur',kind:'Nom'},
        {term:'気に入る',latin:'ki ni iru',meaning:'plaire, apprécier',kind:'Verbe'},
        {term:'短い',latin:'mijikai',meaning:'court',kind:'Adjectif'},
        {term:'素材',latin:'sozai',meaning:'la matière, le tissu',kind:'Nom'},
        {term:'軽い',latin:'karui',meaning:'léger',kind:'Adjectif'},
        {term:'レジ',latin:'reji',meaning:'la caisse',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « peut-être » ?',options:['かもしれません','にします','より'],accepted:['かもしれません'],explanation:'かもしれません exprime une possibilité.'},
        {type:'text',question:'Complétez : « Je choisis celui-ci. »',prompt:'これ___します。',accepted:['に'],solution:'に',explanation:'に marque le choix retenu dans これにします.'},
        {type:'text',question:'Traduisez : « léger »',prompt:'___',accepted:['軽い'],solution:'軽い',explanation:'軽い se lit karui.'},
        {type:'choice',question:'Quelle particule introduit le terme de comparaison ?',options:['より','まで','から'],accepted:['より'],explanation:'より signifie « que » dans une comparaison.'}
      ]
    }
  }
};
