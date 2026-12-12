export const japaneseLessons = {
  A0: {
    1: {
      title:'はじめまして', setting:'Première rencontre à Kyoto',
      dialogue:[
        {speaker:'あき',original:'こんにちは。',latin:'Konnichiwa.',fr:'Bonjour.'},
        {speaker:'ルイ',original:'こんにちは。',latin:'Konnichiwa.',fr:'Bonjour.'},
        {speaker:'あき',original:'お名前は何ですか。',latin:'Onamae wa nan desu ka.',fr:'Comment vous appelez-vous ?'},
        {speaker:'ルイ',original:'ルイです。',latin:'Rui desu.',fr:'Je m’appelle Louis.'},
        {speaker:'あき',original:'フランス人ですか。',latin:'Furansujin desu ka.',fr:'Êtes-vous français ?'},
        {speaker:'ルイ',original:'はい、フランス人です。',latin:'Hai, Furansujin desu.',fr:'Oui, je suis français.'},
        {speaker:'あき',original:'日本語を話しますか。',latin:'Nihongo o hanashimasu ka.',fr:'Parlez-vous japonais ?'},
        {speaker:'ルイ',original:'少し話します。',latin:'Sukoshi hanashimasu.',fr:'J’en parle un peu.'},
        {speaker:'あき',original:'そうですか。よろしくお願いします。',latin:'Sō desu ka. Yoroshiku onegaishimasu.',fr:'Je vois. Enchantée.'},
        {speaker:'ルイ',original:'こちらこそ、よろしくお願いします。',latin:'Kochira koso, yoroshiku onegaishimasu.',fr:'Enchanté également.'}
      ],
      grammar:[
        {title:'La particule は pour le thème',example:'お名前は何ですか。',explanation:'は (wa) indique le thème de la phrase. Elle s’écrit は mais se prononce wa.'},
        {title:'Former une question avec か',example:'フランス人ですか。',explanation:'か placé à la fin transforme une phrase polie en question, sans changer l’ordre des mots.'},
        {title:'La copule polie です',example:'フランス人です。',explanation:'です (desu) correspond à « être » dans une phrase nominale polie. Elle se place après le nom ou l’adjectif.'},
        {title:'La réponse affirmative はい',example:'はい、フランス人です。',explanation:'はい signifie « oui ». On reprend souvent ensuite l’information principale de la question.'},
        {title:'La particule を pour le complément',example:'日本語を話します。',explanation:'を (o) marque le complément d’objet direct. Elle s’écrit を et se prononce o.'}
      ],
      vocabulary:[
        {term:'こんにちは',latin:'konnichiwa',meaning:'bonjour',kind:'Salutation'},
        {term:'お名前',latin:'onamae',meaning:'le nom (forme polie)',kind:'Nom'},
        {term:'何',latin:'nan',meaning:'quoi, quel',kind:'Pronom interrogatif'},
        {term:'です',latin:'desu',meaning:'être (forme polie)',kind:'Copule'},
        {term:'フランス人',latin:'furansujin',meaning:'Français(e)',kind:'Nom'},
        {term:'日本語',latin:'nihongo',meaning:'la langue japonaise',kind:'Nom'},
        {term:'話します',latin:'hanashimasu',meaning:'parler (poli)',kind:'Verbe'},
        {term:'少し',latin:'sukoshi',meaning:'un peu',kind:'Adverbe'},
        {term:'よろしくお願いします',latin:'yoroshiku onegaishimasu',meaning:'enchanté / je compte sur vous',kind:'Expression'},
        {term:'こちらこそ',latin:'kochira koso',meaning:'moi également',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie こんにちは ?',options:['Bonjour','Merci','Au revoir'],accepted:['Bonjour'],explanation:'こんにちは est une salutation utilisée pendant la journée.'},
        {type:'text',question:'Complétez : « Je suis français. »',prompt:'フランス人___。',accepted:['です'],solution:'です',explanation:'です est la copule polie.'},
        {type:'text',question:'Traduisez : « un peu »',prompt:'___',accepted:['少し'],solution:'少し',explanation:'少し se lit sukoshi et signifie un peu.'},
        {type:'choice',question:'Quelle particule marque le complément d’objet ?',options:['を','は','か'],accepted:['を'],explanation:'を marque le complément d’objet direct.'}
      ]
    },
    2: {
      title:'わたしの家族', setting:'Présenter sa famille à un nouvel ami',
      dialogue:[
        {speaker:'みか',original:'ご家族は何人ですか。',latin:'Gokazoku wa nan-nin desu ka.',fr:'Combien êtes-vous dans votre famille ?'},
        {speaker:'アレックス',original:'四人です。',latin:'Yonin desu.',fr:'Nous sommes quatre.'},
        {speaker:'みか',original:'お父さんとお母さんがいますか。',latin:'Otōsan to okāsan ga imasu ka.',fr:'Avez-vous un père et une mère ?'},
        {speaker:'アレックス',original:'はい。それから、妹が一人います。',latin:'Hai. Sorekara, imōto ga hitori imasu.',fr:'Oui. Et j’ai aussi une petite sœur.'},
        {speaker:'みか',original:'妹さんは何歳ですか。',latin:'Imōto-san wa nan-sai desu ka.',fr:'Quel âge a votre petite sœur ?'},
        {speaker:'アレックス',original:'十五歳です。',latin:'Jūgo-sai desu.',fr:'Elle a quinze ans.'},
        {speaker:'みか',original:'お兄さんもいますか。',latin:'Oniisan mo imasu ka.',fr:'Avez-vous aussi un grand frère ?'},
        {speaker:'アレックス',original:'いいえ、兄弟は妹だけです。',latin:'Iie, kyōdai wa imōto dake desu.',fr:'Non, je n’ai que ma petite sœur comme frère ou sœur.'},
        {speaker:'みか',original:'そうですか。家族は近くに住んでいますか。',latin:'Sō desu ka. Kazoku wa chikaku ni sunde imasu ka.',fr:'Je vois. Votre famille habite-t-elle près d’ici ?'},
        {speaker:'アレックス',original:'いいえ、フランスに住んでいます。',latin:'Iie, Furansu ni sunde imasu.',fr:'Non, elle habite en France.'}
      ],
      grammar:[
        {title:'Compter les personnes avec 人',example:'四人です。',explanation:'Le compteur 人 (にん, nin) sert à compter les personnes. Deux personnes se dit 二人 (ふたり), quatre personnes 四人 (よにん).'},
        {title:'La particule と pour « et »',example:'お父さんとお母さん',explanation:'と relie des noms dans une énumération : « le père et la mère ».'},
        {title:'La particule が avec います',example:'妹が一人います。',explanation:'います s’emploie pour l’existence ou la présence d’êtres animés. が marque ici ce qui existe.'},
        {title:'Demander l’âge avec 何歳',example:'妹さんは何歳ですか。',explanation:'何歳 (なんさい) signifie « quel âge ». Le compteur 歳 (さい) sert à exprimer l’âge.'},
        {title:'La particule だけ pour « seulement »',example:'妹だけです。',explanation:'だけ se place après le mot concerné et signifie « seulement / ne… que ».'}
      ],
      vocabulary:[
        {term:'家族',latin:'kazoku',meaning:'la famille',kind:'Nom'},
        {term:'何人',latin:'nan-nin',meaning:'combien de personnes',kind:'Expression interrogative'},
        {term:'お父さん',latin:'otōsan',meaning:'le père',kind:'Nom respectueux'},
        {term:'お母さん',latin:'okāsan',meaning:'la mère',kind:'Nom respectueux'},
        {term:'妹',latin:'imōto',meaning:'la petite sœur',kind:'Nom'},
        {term:'兄',latin:'ani',meaning:'le grand frère (le sien)',kind:'Nom'},
        {term:'兄弟',latin:'kyōdai',meaning:'les frères et sœurs',kind:'Nom'},
        {term:'十五歳',latin:'jūgo-sai',meaning:'quinze ans',kind:'Âge'},
        {term:'近く',latin:'chikaku',meaning:'près',kind:'Adverbe'},
        {term:'住んでいます',latin:'sunde imasu',meaning:'habiter (état durable)',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « quatre personnes » ?',options:['四人','四歳','四本'],accepted:['四人'],explanation:'四人 se lit yonin et compte quatre personnes.'},
        {type:'text',question:'Complétez : « J’ai une petite sœur. »',prompt:'妹が一人___。',accepted:['います'],solution:'います',explanation:'います exprime la présence ou l’existence d’un être animé.'},
        {type:'text',question:'Traduisez : « seulement ma petite sœur »',prompt:'妹___',accepted:['だけ'],solution:'だけ',explanation:'だけ signifie seulement.'},
        {type:'choice',question:'Quelle particule relie « le père et la mère » ?',options:['と','が','を'],accepted:['と'],explanation:'と relie deux noms dans une énumération.'}
      ]
    },
    3: {
      title:'カフェで注文する', setting:'Dans un café de Tokyo',
      dialogue:[
        {speaker:'店員',original:'いらっしゃいませ。',latin:'Irasshaimase.',fr:'Bienvenue.'},
        {speaker:'客',original:'こんにちは。コーヒーを一つお願いします。',latin:'Konnichiwa. Kōhī o hitotsu onegaishimasu.',fr:'Bonjour. Un café, s’il vous plaît.'},
        {speaker:'店員',original:'ホットですか、アイスですか。',latin:'Hotto desu ka, aisu desu ka.',fr:'Chaud ou glacé ?'},
        {speaker:'客',original:'ホットでお願いします。',latin:'Hotto de onegaishimasu.',fr:'Chaud, s’il vous plaît.'},
        {speaker:'店員',original:'砂糖とミルクはいかがですか。',latin:'Satō to miruku wa ikaga desu ka.',fr:'Du sucre et du lait ?'},
        {speaker:'客',original:'砂糖は入れないでください。ミルクは少しお願いします。',latin:'Satō wa irenaide kudasai. Miruku wa sukoshi onegaishimasu.',fr:'Sans sucre, s’il vous plaît. Un peu de lait.'},
        {speaker:'店員',original:'かしこまりました。店内でお召し上がりですか。',latin:'Kashikomarimashita. Tennai de omeshiagari desu ka.',fr:'Très bien. Vous consommez sur place ?'},
        {speaker:'客',original:'はい、ここで飲みます。',latin:'Hai, koko de nomimasu.',fr:'Oui, je le bois ici.'},
        {speaker:'店員',original:'四百五十円です。',latin:'Yonhyaku gojū-en desu.',fr:'Cela fait 450 yens.'},
        {speaker:'客',original:'はい、どうぞ。ありがとうございます。',latin:'Hai, dōzo. Arigatō gozaimasu.',fr:'Voilà. Merci beaucoup.'}
      ],
      grammar:[
        {title:'Commander avec を一つお願いします',example:'コーヒーを一つお願いします。',explanation:'を marque l’objet commandé ; 一つ est le compteur général pour un objet.'},
        {title:'Choisir avec ですか',example:'ホットですか、アイスですか。',explanation:'Répéter ですか après deux possibilités permet de demander « A ou B ? ».'},
        {title:'Exprimer une manière avec で',example:'ホットでお願いします。',explanation:'で indique ici la modalité souhaitée : « chaud, s’il vous plaît ».'},
        {title:'Demander de ne pas faire avec ないでください',example:'砂糖は入れないでください。',explanation:'ないでください est la forme négative en てください : « veuillez ne pas… ».'},
        {title:'Le lieu de l’action avec で',example:'ここで飲みます。',explanation:'で indique le lieu où se déroule une action. Il se distingue de に, souvent utilisé avec un lieu d’existence ou une destination.'}
      ],
      vocabulary:[
        {term:'いらっしゃいませ',latin:'irasshaimase',meaning:'bienvenue (formule commerciale)',kind:'Expression'},
        {term:'コーヒー',latin:'kōhī',meaning:'le café',kind:'Nom'},
        {term:'ホット',latin:'hotto',meaning:'chaud',kind:'Adjectif emprunté'},
        {term:'アイス',latin:'aisu',meaning:'glacé',kind:'Adjectif emprunté'},
        {term:'砂糖',latin:'satō',meaning:'le sucre',kind:'Nom'},
        {term:'ミルク',latin:'miruku',meaning:'le lait',kind:'Nom'},
        {term:'入れる',latin:'ireru',meaning:'mettre, ajouter',kind:'Verbe'},
        {term:'店内',latin:'tennai',meaning:'à l’intérieur du magasin',kind:'Nom'},
        {term:'飲みます',latin:'nomimasu',meaning:'boire (poli)',kind:'Verbe'},
        {term:'どうぞ',latin:'dōzo',meaning:'tenez / je vous en prie',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule signifie « sans sucre, s’il vous plaît » ?',options:['砂糖は入れないでください','砂糖を一つください','砂糖はいかがですか'],accepted:['砂糖は入れないでください'],explanation:'入れないでください demande de ne pas ajouter le sucre.'},
        {type:'text',question:'Complétez : « Je bois ici. »',prompt:'ここ___飲みます。',accepted:['で'],solution:'で',explanation:'で marque le lieu où se déroule l’action.'},
        {type:'text',question:'Traduisez : « le sucre »',prompt:'___',accepted:['砂糖'],solution:'砂糖',explanation:'砂糖 se lit satō.'},
        {type:'choice',question:'Que signifie いらっしゃいませ ?',options:['Bienvenue','Merci','Au revoir'],accepted:['Bienvenue'],explanation:'C’est la formule d’accueil utilisée par les commerçants.'}
      ]
    },
    4: {
      title:'駅で切符を買う', setting:'À la gare avant un trajet en train',
      dialogue:[
        {speaker:'旅行者',original:'すみません。京都までの切符を買いたいです。',latin:'Sumimasen. Kyōto made no kippu o kaitai desu.',fr:'Excusez-moi. Je voudrais acheter un billet pour Kyoto.'},
        {speaker:'駅員',original:'片道ですか、往復ですか。',latin:'Katamichi desu ka, ōfuku desu ka.',fr:'Un aller simple ou un aller-retour ?'},
        {speaker:'旅行者',original:'片道です。',latin:'Katamichi desu.',fr:'Un aller simple.'},
        {speaker:'駅員',original:'新幹線ですか、それとも普通電車ですか。',latin:'Shinkansen desu ka, soretomo futsū densha desu ka.',fr:'Le Shinkansen ou un train ordinaire ?'},
        {speaker:'旅行者',original:'新幹線でお願いします。何時に出ますか。',latin:'Shinkansen de onegaishimasu. Nanji ni demasu ka.',fr:'Le Shinkansen, s’il vous plaît. À quelle heure part-il ?'},
        {speaker:'駅員',original:'次の電車は十時十五分に出ます。',latin:'Tsugi no densha wa jūji jūgo-fun ni demasu.',fr:'Le prochain train part à 10 h 15.'},
        {speaker:'旅行者',original:'ホームは何番ですか。',latin:'Hōmu wa nan-ban desu ka.',fr:'Quel est le numéro du quai ?'},
        {speaker:'駅員',original:'三番ホームです。出発の十分前に来てください。',latin:'San-ban hōmu desu. Shuppatsu no juppun mae ni kite kudasai.',fr:'C’est le quai numéro 3. Veuillez venir dix minutes avant le départ.'},
        {speaker:'旅行者',original:'ありがとうございます。カードで払えますか。',latin:'Arigatō gozaimasu. Kādo de haraemasu ka.',fr:'Merci beaucoup. Puis-je payer par carte ?'},
        {speaker:'駅員',original:'はい、もちろんです。こちらにカードを入れてください。',latin:'Hai, mochiron desu. Kochira ni kādo o irete kudasai.',fr:'Oui, bien sûr. Insérez votre carte ici, s’il vous plaît.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec たい',example:'切符を買いたいです。',explanation:'La forme en たい se construit sur la base en -ます sans ます, puis たい : 買います → 買いたい.'},
        {title:'Indiquer une destination avec まで',example:'京都まで',explanation:'まで signifie « jusqu’à ». Dans 京都までの切符, の relie la destination au nom 切符.'},
        {title:'Proposer une alternative avec それとも',example:'新幹線ですか、それとも普通電車ですか。',explanation:'それとも signifie « ou bien » et relie deux choix dans une question.'},
        {title:'Indiquer l’heure avec に',example:'十時十五分に出ます。',explanation:'に marque le moment précis auquel l’action a lieu.'},
        {title:'Demander poliment avec てください',example:'カードを入れてください。',explanation:'La forme en て + ください sert à donner une consigne polie : « veuillez… ».'}
      ],
      vocabulary:[
        {term:'駅',latin:'eki',meaning:'la gare',kind:'Nom'},
        {term:'切符',latin:'kippu',meaning:'le billet',kind:'Nom'},
        {term:'片道',latin:'katamichi',meaning:'l’aller simple',kind:'Nom'},
        {term:'往復',latin:'ōfuku',meaning:'l’aller-retour',kind:'Nom'},
        {term:'新幹線',latin:'shinkansen',meaning:'le train à grande vitesse',kind:'Nom'},
        {term:'普通電車',latin:'futsū densha',meaning:'le train ordinaire',kind:'Nom'},
        {term:'次',latin:'tsugi',meaning:'le prochain, le suivant',kind:'Nom'},
        {term:'ホーム',latin:'hōmu',meaning:'le quai',kind:'Nom'},
        {term:'出発',latin:'shuppatsu',meaning:'le départ',kind:'Nom'},
        {term:'払います',latin:'haraimasu',meaning:'payer',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle forme signifie « je voudrais acheter » ?',options:['買いたいです','買いました','買いません'],accepted:['買いたいです'],explanation:'La forme en たい exprime le souhait.'},
        {type:'text',question:'Complétez : « à 10 h 15 »',prompt:'十時十五分___',accepted:['に'],solution:'に',explanation:'に marque une heure précise.'},
        {type:'text',question:'Traduisez : « le billet »',prompt:'___',accepted:['切符'],solution:'切符',explanation:'切符 se lit kippu.'},
        {type:'choice',question:'Que signifie 往復 ?',options:['Aller-retour','Aller simple','Quai'],accepted:['Aller-retour'],explanation:'往復 signifie aller-retour.'}
      ]
    },
    5: {
      title:'道を聞く', setting:'Demander son chemin dans une rue de Tokyo',
      dialogue:[
        {speaker:'旅行者',original:'すみません。東京駅はどこですか。',latin:'Sumimasen. Tōkyō-eki wa doko desu ka.',fr:'Excusez-moi. Où se trouve la gare de Tokyo ?'},
        {speaker:'通行人',original:'まっすぐ行って、二つ目の信号を右に曲がってください。',latin:'Massugu itte, futatsume no shingō o migi ni magatte kudasai.',fr:'Allez tout droit et tournez à droite au deuxième feu.'},
        {speaker:'旅行者',original:'ここから遠いですか。',latin:'Koko kara tōi desu ka.',fr:'Est-ce loin d’ici ?'},
        {speaker:'通行人',original:'いいえ、歩いて十分ぐらいです。',latin:'Iie, aruite juppun gurai desu.',fr:'Non, environ dix minutes à pied.'},
        {speaker:'旅行者',original:'橋を渡りますか。',latin:'Hashi o watarimasu ka.',fr:'Dois-je traverser le pont ?'},
        {speaker:'通行人',original:'はい。橋を渡ったら、左に小さな公園があります。',latin:'Hai. Hashi o watattara, hidari ni chiisana kōen ga arimasu.',fr:'Oui. Après avoir traversé le pont, il y a un petit parc sur la gauche.'},
        {speaker:'旅行者',original:'駅は公園の近くですか。',latin:'Eki wa kōen no chikaku desu ka.',fr:'La gare est-elle près du parc ?'},
        {speaker:'通行人',original:'そうです。公園の向かいに大きな建物があります。',latin:'Sō desu. Kōen no mukai ni ōkina tatemono ga arimasu.',fr:'Oui. En face du parc, il y a un grand bâtiment.'},
        {speaker:'旅行者',original:'その建物が駅ですか。',latin:'Sono tatemono ga eki desu ka.',fr:'Ce bâtiment est la gare ?'},
        {speaker:'通行人',original:'はい、その建物の中に駅の入口があります。',latin:'Hai, sono tatemono no naka ni eki no iriguchi ga arimasu.',fr:'Oui, l’entrée de la gare se trouve à l’intérieur de ce bâtiment.'}
      ],
      grammar:[
        {title:'Indiquer un itinéraire avec la forme en て',example:'まっすぐ行って、右に曲がってください。',explanation:'La forme en て relie des actions successives : allez tout droit, puis tournez.'},
        {title:'Situer un élément avec に + あります',example:'左に公園があります。',explanation:'あります exprime l’existence d’un objet ou d’un lieu. に indique l’endroit où il se trouve.'},
        {title:'Exprimer une durée approximative avec ぐらい',example:'十分ぐらいです。',explanation:'ぐらい placé après une quantité signifie « environ ».'},
        {title:'Exprimer « après avoir » avec たら',example:'橋を渡ったら、左に公園があります。',explanation:'La forme passée en たら exprime ici une action qui doit être terminée avant la suivante : « une fois le pont traversé ».'},
        {title:'Localiser avec の向かい et の中',example:'公園の向かい · 建物の中',explanation:'の relie deux noms. 向かい signifie « en face de » et 中 « à l’intérieur de ».'}
      ],
      vocabulary:[
        {term:'道',latin:'michi',meaning:'la route, le chemin',kind:'Nom'},
        {term:'まっすぐ',latin:'massugu',meaning:'tout droit',kind:'Adverbe'},
        {term:'信号',latin:'shingō',meaning:'le feu de circulation',kind:'Nom'},
        {term:'右',latin:'migi',meaning:'la droite',kind:'Nom'},
        {term:'左',latin:'hidari',meaning:'la gauche',kind:'Nom'},
        {term:'橋',latin:'hashi',meaning:'le pont',kind:'Nom'},
        {term:'渡ります',latin:'watarimasu',meaning:'traverser',kind:'Verbe'},
        {term:'公園',latin:'kōen',meaning:'le parc',kind:'Nom'},
        {term:'向かい',latin:'mukai',meaning:'en face',kind:'Nom / position'},
        {term:'入口',latin:'iriguchi',meaning:'l’entrée',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « à droite » ?',options:['右','左','中'],accepted:['右'],explanation:'右 se lit migi et signifie la droite.'},
        {type:'text',question:'Complétez : « environ dix minutes »',prompt:'十分___',accepted:['ぐらい'],solution:'ぐらい',explanation:'ぐらい indique une quantité approximative.'},
        {type:'text',question:'Traduisez : « l’entrée »',prompt:'___',accepted:['入口'],solution:'入口',explanation:'入口 se lit iriguchi.'},
        {type:'choice',question:'Que signifie 橋を渡ったら ?',options:['Après avoir traversé le pont','Avant le pont','À côté du pont'],accepted:['Après avoir traversé le pont'],explanation:'渡ったら exprime une action achevée avant la suivante.'}
      ]
    }
  },
  A2: {
    "1": {
      "title": "旅館にチェックインする",
      "setting": "Arrivée dans une auberge traditionnelle à Kanazawa",
      "dialogue": [
        {
          "speaker": "客",
          "original": "予約した田中です。チェックインをお願いします。",
          "latin": "Yoyaku shita Tanaka desu. Chekkuin o onegaishimasu.",
          "fr": "Je suis Tanaka, j’ai une réservation. Je voudrais m’enregistrer."
        },
        {
          "speaker": "係",
          "original": "田中様ですね。パスポートを見せていただけますか。",
          "latin": "Tanaka-sama desu ne. Pasupōto o misete itadakemasu ka.",
          "fr": "Monsieur Tanaka, c’est bien cela ? Pourriez-vous me montrer votre passeport ?"
        },
        {
          "speaker": "客",
          "original": "はい、こちらです。",
          "latin": "Hai, kochira desu.",
          "fr": "Oui, le voici."
        },
        {
          "speaker": "係",
          "original": "ありがとうございます。二泊のご予約でよろしいでしょうか。",
          "latin": "Arigatō gozaimasu. Nihaku no goyoyaku de yoroshii deshō ka.",
          "fr": "Merci. Vous avez bien réservé deux nuits ?"
        },
        {
          "speaker": "客",
          "original": "はい。朝食は何時からですか。",
          "latin": "Hai. Chōshoku wa nanji kara desu ka.",
          "fr": "Oui. À partir de quelle heure le petit-déjeuner est-il servi ?"
        },
        {
          "speaker": "係",
          "original": "七時から九時半まででございます。",
          "latin": "Shichi-ji kara ku-ji han made de gozaimasu.",
          "fr": "De sept heures à neuf heures et demie."
        },
        {
          "speaker": "客",
          "original": "大浴場は自由に使えますか。",
          "latin": "Dai-yokujō wa jiyū ni tsukaemasu ka.",
          "fr": "Peut-on utiliser librement les grands bains ?"
        },
        {
          "speaker": "係",
          "original": "はい。ただし、タオルをお持ちください。",
          "latin": "Hai. Tadashi, taoru o omochi kudasai.",
          "fr": "Oui. Toutefois, veuillez apporter une serviette."
        },
        {
          "speaker": "客",
          "original": "わかりました。荷物を部屋に運んでもらえますか。",
          "latin": "Wakarimashita. Nimotsu o heya ni hakonde moraemasu ka.",
          "fr": "Très bien. Pourriez-vous faire monter mes bagages dans la chambre ?"
        },
        {
          "speaker": "係",
          "original": "もちろんです。係の者がお持ちします。",
          "latin": "Mochiron desu. Kakari no mono ga omochi shimasu.",
          "fr": "Bien sûr. Un membre du personnel va s’en charger."
        }
      ],
      "grammar": [
        {
          "title": "La demande indirecte avec いただけますか",
          "example": "見せていただけますか",
          "explanation": "Cette forme polie demande littéralement si l’on peut recevoir le service de l’interlocuteur : « pourriez-vous… ? »."
        },
        {
          "title": "La durée avec 泊",
          "example": "二泊",
          "explanation": "泊 (はく, haku) sert à compter les nuits passées dans un hébergement."
        },
        {
          "title": "La concession avec ただし",
          "example": "ただし、タオルをお持ちください",
          "explanation": "ただし introduit une réserve ou une condition : « toutefois / cependant »."
        },
        {
          "title": "La forme en てもらう",
          "example": "運んでもらえますか",
          "explanation": "Verbe en て + もらう exprime le fait de recevoir un service. À la forme potentielle polie, cela devient une demande."
        }
      ],
      "vocabulary": [
        {
          "term": "予約",
          "latin": "yoyaku",
          "meaning": "réservation",
          "kind": "Nom"
        },
        {
          "term": "宿泊",
          "latin": "shukuhaku",
          "meaning": "hébergement",
          "kind": "Nom"
        },
        {
          "term": "二泊",
          "latin": "nihaku",
          "meaning": "deux nuits",
          "kind": "Nom"
        },
        {
          "term": "大浴場",
          "latin": "dai-yokujō",
          "meaning": "grand bain collectif",
          "kind": "Nom"
        },
        {
          "term": "荷物",
          "latin": "nimotsu",
          "meaning": "bagages",
          "kind": "Nom"
        },
        {
          "term": "運ぶ",
          "latin": "hakobu",
          "meaning": "transporter",
          "kind": "Nom"
        },
        {
          "term": "ただし",
          "latin": "tadashi",
          "meaning": "toutefois",
          "kind": "Nom"
        },
        {
          "term": "自由に",
          "latin": "jiyū ni",
          "meaning": "librement",
          "kind": "Nom"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie 二泊 ?",
          "options": [
            "Deux nuits",
            "Deux chambres",
            "Deux personnes"
          ],
          "accepted": [
            "Deux nuits"
          ],
          "solution": "Deux nuits",
          "explanation": "泊 sert à compter les nuits."
        },
        {
          "type": "text",
          "question": "Complétez la demande polie : 見せて ___ か。",
          "prompt": "見せて ___ か。",
          "accepted": [
            "いただけます"
          ],
          "solution": "いただけます",
          "explanation": "いただけますか est une demande très polie."
        },
        {
          "type": "choice",
          "question": "Quel mot introduit une réserve ?",
          "options": [
            "ただし",
            "もちろん",
            "こちら"
          ],
          "accepted": [
            "ただし"
          ],
          "solution": "ただし",
          "explanation": "ただし signifie toutefois."
        },
        {
          "type": "text",
          "question": "Écrivez « bagages » en japonais.",
          "prompt": "___",
          "accepted": [
            "荷物"
          ],
          "solution": "荷物",
          "explanation": "荷物 se lit nimotsu."
        }
      ]
    },
    "2": {
      "title": "旅行の計画を相談する",
      "setting": "Deux amis préparent une excursion dans les Alpes japonaises",
      "dialogue": [
        {
          "speaker": "美咲",
          "original": "週末、どこかへ出かけない？",
          "latin": "Shūmatsu, dokoka e dekakenai?",
          "fr": "Et si on partait quelque part ce week-end ?"
        },
        {
          "speaker": "健",
          "original": "いいね。山に登るのはどう？",
          "latin": "Ii ne. Yama ni noboru no wa dō?",
          "fr": "Bonne idée. Que dirais-tu d’aller en montagne ?"
        },
        {
          "speaker": "美咲",
          "original": "天気がよければ、上高地を歩きたいな。",
          "latin": "Tenki ga yokereba, Kamikōchi o arukitai na.",
          "fr": "S’il fait beau, j’aimerais me promener à Kamikōchi."
        },
        {
          "speaker": "健",
          "original": "そこは景色がきれいだし、空気も新鮮だよ。",
          "latin": "Soko wa keshiki ga kirei da shi, kūki mo shinsen da yo.",
          "fr": "Là-bas, les paysages sont beaux et l’air est frais."
        },
        {
          "speaker": "美咲",
          "original": "でも、朝早く出発しなければならないね。",
          "latin": "Demo, asa hayaku shuppatsu shinakereba naranai ne.",
          "fr": "Mais il faudra partir tôt le matin."
        },
        {
          "speaker": "健",
          "original": "電車なら、渋滞を心配しなくてもいいよ。",
          "latin": "Densha nara, jūtai o shinpai shinakute mo ii yo.",
          "fr": "Si on prend le train, pas besoin de s’inquiéter des embouteillages."
        },
        {
          "speaker": "美咲",
          "original": "じゃあ、切符を先に買っておこう。",
          "latin": "Jā, kippu o saki ni katte okō.",
          "fr": "Alors, achetons les billets à l’avance."
        },
        {
          "speaker": "健",
          "original": "帰りに温泉に寄る時間もあるかな。",
          "latin": "Kaeri ni onsen ni yoru jikan mo aru kana.",
          "fr": "On aura peut-être aussi le temps de passer aux sources chaudes au retour."
        },
        {
          "speaker": "美咲",
          "original": "歩く距離によるけど、できれば行きたい。",
          "latin": "Aruku kyori ni yoru kedo, dekireba ikitai.",
          "fr": "Cela dépendra de la distance à parcourir, mais j’aimerais bien y aller si possible."
        },
        {
          "speaker": "健",
          "original": "よし、ルートを調べてから決めよう。",
          "latin": "Yoshi, rūto o shirabete kara kimeyō.",
          "fr": "Parfait, cherchons l’itinéraire avant de décider."
        }
      ],
      "grammar": [
        {
          "title": "La condition en -ば",
          "example": "天気がよければ",
          "explanation": "La forme conditionnelle en -ば exprime « si ». Pour les adjectifs en い, on remplace い par ければ."
        },
        {
          "title": "L’obligation avec なければならない",
          "example": "出発しなければならない",
          "explanation": "Cette construction exprime une obligation : « devoir faire »."
        },
        {
          "title": "La permission négative avec なくてもいい",
          "example": "心配しなくてもいい",
          "explanation": "Verbe négatif en なくてもいい signifie « il n’est pas nécessaire de… »."
        },
        {
          "title": "L’action préparée avec ておく",
          "example": "買っておこう",
          "explanation": "ておく indique qu’on fait quelque chose à l’avance. La forme volitive suggère une décision commune."
        }
      ],
      "vocabulary": [
        {
          "term": "週末",
          "latin": "shūmatsu",
          "meaning": "week-end",
          "kind": "Nom"
        },
        {
          "term": "出かける",
          "latin": "dekakeru",
          "meaning": "sortir, partir",
          "kind": "Nom"
        },
        {
          "term": "景色",
          "latin": "keshiki",
          "meaning": "paysage",
          "kind": "Nom"
        },
        {
          "term": "新鮮",
          "latin": "shinsen",
          "meaning": "frais",
          "kind": "Nom"
        },
        {
          "term": "渋滞",
          "latin": "jūtai",
          "meaning": "embouteillage",
          "kind": "Nom"
        },
        {
          "term": "心配する",
          "latin": "shinpai suru",
          "meaning": "s’inquiéter",
          "kind": "Nom"
        },
        {
          "term": "温泉",
          "latin": "onsen",
          "meaning": "source thermale",
          "kind": "Nom"
        },
        {
          "term": "距離",
          "latin": "kyori",
          "meaning": "distance",
          "kind": "Nom"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle construction exprime une obligation ?",
          "options": [
            "なければならない",
            "なくてもいい",
            "ておく"
          ],
          "accepted": [
            "なければならない"
          ],
          "solution": "なければならない",
          "explanation": "Elle signifie « devoir faire »."
        },
        {
          "type": "text",
          "question": "Complétez « s’il fait beau » : 天気がよ ___",
          "prompt": "天気がよ ___",
          "accepted": [
            "ければ"
          ],
          "solution": "ければ",
          "explanation": "よい devient よければ."
        },
        {
          "type": "choice",
          "question": "Que signifie 渋滞 ?",
          "options": [
            "Embouteillage",
            "Paysage",
            "Source chaude"
          ],
          "accepted": [
            "Embouteillage"
          ],
          "solution": "Embouteillage",
          "explanation": "渋滞 désigne un embouteillage."
        },
        {
          "type": "text",
          "question": "Écrivez « week-end » en japonais.",
          "prompt": "___",
          "accepted": [
            "週末"
          ],
          "solution": "週末",
          "explanation": "週末 se lit shūmatsu."
        }
      ]
    },
    "3": {
      "title": "病院に電話する",
      "setting": "Appel à une clinique avant une consultation",
      "dialogue": [
        {
          "speaker": "受付",
          "original": "はい、さくらクリニックです。",
          "latin": "Hai, Sakura kurinikku desu.",
          "fr": "Oui, clinique Sakura, bonjour."
        },
        {
          "speaker": "患者",
          "original": "明日の午後、診察を受けたいのですが。",
          "latin": "Ashita no gogo, shinsatsu o uketai no desu ga.",
          "fr": "Je souhaiterais avoir une consultation demain après-midi."
        },
        {
          "speaker": "受付",
          "original": "初めてのご来院でしょうか。",
          "latin": "Hajimete no goraiin deshō ka.",
          "fr": "Est-ce votre première visite ?"
        },
        {
          "speaker": "患者",
          "original": "はい。予約が必要ですか。",
          "latin": "Hai. Yoyaku ga hitsuyō desu ka.",
          "fr": "Oui. Faut-il prendre rendez-vous ?"
        },
        {
          "speaker": "受付",
          "original": "予約していただいたほうが、待ち時間が短くなります。",
          "latin": "Yoyaku shite itadaita hō ga, machijikan ga mijikaku narimasu.",
          "fr": "Il vaut mieux réserver ; le temps d’attente sera plus court."
        },
        {
          "speaker": "患者",
          "original": "では、三時ごろは空いていますか。",
          "latin": "Dewa, san-ji goro wa aite imasu ka.",
          "fr": "Dans ce cas, avez-vous une disponibilité vers quinze heures ?"
        },
        {
          "speaker": "受付",
          "original": "三時半でしたら、ご案内できます。",
          "latin": "San-ji han deshitara, goannai dekimasu.",
          "fr": "Nous pouvons vous recevoir à quinze heures trente."
        },
        {
          "speaker": "患者",
          "original": "その時間でお願いします。保険証を持っていけばいいですか。",
          "latin": "Sono jikan de onegaishimasu. Hokenshō o motte ikeba ii desu ka.",
          "fr": "Je prends ce créneau. Dois-je apporter ma carte d’assurance maladie ?"
        },
        {
          "speaker": "受付",
          "original": "はい。お薬を飲んでいる場合は、お薬手帳もお持ちください。",
          "latin": "Hai. Okusuri o nonde iru baai wa, okusuri techō mo omochi kudasai.",
          "fr": "Oui. Si vous prenez des médicaments, veuillez également apporter votre carnet de médicaments."
        },
        {
          "speaker": "患者",
          "original": "わかりました。よろしくお願いします。",
          "latin": "Wakarimashita. Yoroshiku onegaishimasu.",
          "fr": "Très bien. Merci, à demain."
        }
      ],
      "grammar": [
        {
          "title": "La demande avec のですが",
          "example": "診察を受けたいのですが",
          "explanation": "Cette tournure présente une demande de manière atténuée et laisse l’interlocuteur proposer une solution."
        },
        {
          "title": "Le conseil avec たほうがいい",
          "example": "予約していただいたほうが",
          "explanation": "Verbe au passé + ほうがいい exprime ce qu’il serait préférable de faire."
        },
        {
          "title": "La condition avec でしたら",
          "example": "三時半でしたら",
          "explanation": "でしたら est une forme polie et souple de condition : « si c’est à… »."
        },
        {
          "title": "Le cas avec 場合は",
          "example": "飲んでいる場合は",
          "explanation": "場合は signifie « dans le cas où ». Il introduit une situation hypothétique ou générale."
        }
      ],
      "vocabulary": [
        {
          "term": "診察",
          "latin": "shinsatsu",
          "meaning": "consultation médicale",
          "kind": "Nom"
        },
        {
          "term": "受付",
          "latin": "uketsuke",
          "meaning": "accueil, réception",
          "kind": "Nom"
        },
        {
          "term": "待ち時間",
          "latin": "machijikan",
          "meaning": "temps d’attente",
          "kind": "Nom"
        },
        {
          "term": "空いている",
          "latin": "aite iru",
          "meaning": "être disponible",
          "kind": "Nom"
        },
        {
          "term": "保険証",
          "latin": "hokenshō",
          "meaning": "carte d’assurance",
          "kind": "Nom"
        },
        {
          "term": "場合",
          "latin": "baai",
          "meaning": "cas, situation",
          "kind": "Nom"
        },
        {
          "term": "薬手帳",
          "latin": "kusuri techō",
          "meaning": "carnet de médicaments",
          "kind": "Nom"
        },
        {
          "term": "必要",
          "latin": "hitsuyō",
          "meaning": "nécessaire",
          "kind": "Nom"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie 待ち時間 ?",
          "options": [
            "Temps d’attente",
            "Heure du rendez-vous",
            "Ordonnance"
          ],
          "accepted": [
            "Temps d’attente"
          ],
          "solution": "Temps d’attente",
          "explanation": "待ち時間 désigne la durée d’attente."
        },
        {
          "type": "text",
          "question": "Complétez le conseil : 予約した ___ がいい。",
          "prompt": "予約した ___ がいい。",
          "accepted": [
            "ほう"
          ],
          "solution": "ほう",
          "explanation": "たほうがいい sert à donner un conseil."
        },
        {
          "type": "choice",
          "question": "Quelle expression signifie « dans le cas où » ?",
          "options": [
            "場合は",
            "のですが",
            "ごろ"
          ],
          "accepted": [
            "場合は"
          ],
          "solution": "場合は",
          "explanation": "場合は introduit une situation."
        },
        {
          "type": "text",
          "question": "Écrivez « nécessaire » en japonais.",
          "prompt": "___",
          "accepted": [
            "必要"
          ],
          "solution": "必要",
          "explanation": "必要 se lit hitsuyō."
        }
      ]
    },
    "4": {
      "title": "レストランで苦情を伝える",
      "setting": "Un client signale calmement un problème dans un restaurant",
      "dialogue": [
        {
          "speaker": "客",
          "original": "すみません、注文した料理がまだ来ていないのですが。",
          "latin": "Sumimasen, chūmon shita ryōri ga mada kite inai no desu ga.",
          "fr": "Excusez-moi, le plat que j’ai commandé n’est toujours pas arrivé."
        },
        {
          "speaker": "店員",
          "original": "申し訳ございません。確認してまいります。",
          "latin": "Mōshiwake gozaimasen. Kakunin shite mairimasu.",
          "fr": "Je vous prie de nous excuser. Je vais vérifier."
        },
        {
          "speaker": "客",
          "original": "先ほど注文した魚料理です。",
          "latin": "Sakihodo chūmon shita sakana ryōri desu.",
          "fr": "C’est le plat de poisson que j’ai commandé tout à l’heure."
        },
        {
          "speaker": "店員",
          "original": "厨房に伝わっていなかったようです。",
          "latin": "Chūbō ni tsutawatte inakatta yō desu.",
          "fr": "Il semble que la commande n’ait pas été transmise à la cuisine."
        },
        {
          "speaker": "客",
          "original": "そうですか。どのくらいかかりますか。",
          "latin": "Sō desu ka. Dono kurai kakarimasu ka.",
          "fr": "Je vois. Combien de temps cela prendra-t-il ?"
        },
        {
          "speaker": "店員",
          "original": "あと十分ほどでご用意できると思います。",
          "latin": "Ato juppun hodo de goyōi dekiru to omoimasu.",
          "fr": "Je pense que nous pourrons le préparer dans une dizaine de minutes."
        },
        {
          "speaker": "客",
          "original": "わかりました。ただ、あまり遅くなるようでしたら教えてください。",
          "latin": "Wakarimashita. Tada, amari osoku naru yō deshitara oshiete kudasai.",
          "fr": "D’accord. Toutefois, si cela devait prendre beaucoup plus de temps, prévenez-moi."
        },
        {
          "speaker": "店員",
          "original": "かしこまりました。お飲み物を先にお持ちしましょうか。",
          "latin": "Kashikomarimashita. Onomimono o saki ni omochi shimashō ka.",
          "fr": "Bien compris. Puis-je vous apporter votre boisson en attendant ?"
        },
        {
          "speaker": "客",
          "original": "ありがとうございます。それでお願いします。",
          "latin": "Arigatō gozaimasu. Sore de onegaishimasu.",
          "fr": "Merci. Ce serait très bien."
        },
        {
          "speaker": "店員",
          "original": "お待たせして申し訳ございません。",
          "latin": "Omatase shite mōshiwake gozaimasen.",
          "fr": "Veuillez nous excuser de vous avoir fait attendre."
        }
      ],
      "grammar": [
        {
          "title": "Le passé relatif",
          "example": "注文した料理",
          "explanation": "Le verbe au passé placé avant un nom le qualifie : « le plat que j’ai commandé »."
        },
        {
          "title": "L’apparence avec ようだ",
          "example": "伝わっていなかったようです",
          "explanation": "ようです exprime une déduction ou une impression fondée sur les informations disponibles."
        },
        {
          "title": "La durée approximative avec ほど",
          "example": "十分ほど",
          "explanation": "ほど placé après une quantité signifie « environ »."
        },
        {
          "title": "La condition hypothétique avec ようでしたら",
          "example": "遅くなるようでしたら",
          "explanation": "Cette forme polie présente une éventualité avec tact : « si jamais cela devait… »."
        }
      ],
      "vocabulary": [
        {
          "term": "注文",
          "latin": "chūmon",
          "meaning": "commande",
          "kind": "Nom"
        },
        {
          "term": "料理",
          "latin": "ryōri",
          "meaning": "plat, cuisine",
          "kind": "Nom"
        },
        {
          "term": "厨房",
          "latin": "chūbō",
          "meaning": "cuisine",
          "kind": "Nom"
        },
        {
          "term": "確認する",
          "latin": "kakunin suru",
          "meaning": "vérifier",
          "kind": "Nom"
        },
        {
          "term": "伝わる",
          "latin": "tsutawaru",
          "meaning": "être transmis",
          "kind": "Nom"
        },
        {
          "term": "用意する",
          "latin": "yōi suru",
          "meaning": "préparer",
          "kind": "Nom"
        },
        {
          "term": "遅くなる",
          "latin": "osoku naru",
          "meaning": "prendre du retard",
          "kind": "Nom"
        },
        {
          "term": "お待たせする",
          "latin": "omatase suru",
          "meaning": "faire attendre",
          "kind": "Nom"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie 厨房 ?",
          "options": [
            "Cuisine",
            "Salle",
            "Addition"
          ],
          "accepted": [
            "Cuisine"
          ],
          "solution": "Cuisine",
          "explanation": "厨房 désigne la cuisine d’un restaurant."
        },
        {
          "type": "text",
          "question": "Complétez l’approximation : 十分 ___",
          "prompt": "十分 ___",
          "accepted": [
            "ほど"
          ],
          "solution": "ほど",
          "explanation": "ほど indique une quantité approximative."
        },
        {
          "type": "choice",
          "question": "ようです exprime ici…",
          "options": [
            "Une impression / déduction",
            "Une obligation",
            "Un ordre"
          ],
          "accepted": [
            "Une impression / déduction"
          ],
          "solution": "Une impression / déduction",
          "explanation": "ようです permet de présenter une déduction."
        },
        {
          "type": "text",
          "question": "Écrivez « vérifier » en japonais.",
          "prompt": "___",
          "accepted": [
            "確認する"
          ],
          "solution": "確認する",
          "explanation": "確認する se lit kakunin suru."
        }
      ]
    },
    "5": {
      "title": "日本で働くことについて話す",
      "setting": "Deux collègues discutent de leur expérience professionnelle au Japon",
      "dialogue": [
        {
          "speaker": "佐藤",
          "original": "日本で働き始めて、もうどのくらいですか。",
          "latin": "Nihon de hataraki hajimete, mō dono kurai desu ka.",
          "fr": "Depuis combien de temps avez-vous commencé à travailler au Japon ?"
        },
        {
          "speaker": "マリー",
          "original": "日本に来てから、三年になります。",
          "latin": "Nihon ni kite kara, san-nen ni narimasu.",
          "fr": "Cela fait trois ans que je suis venue au Japon."
        },
        {
          "speaker": "佐藤",
          "original": "仕事の進め方に慣れましたか。",
          "latin": "Shigoto no susumekata ni naremashita ka.",
          "fr": "Vous êtes-vous habituée à la manière de travailler ?"
        },
        {
          "speaker": "マリー",
          "original": "最初は大変でしたが、少しずつ慣れてきました。",
          "latin": "Saisho wa taihen deshita ga, sukoshi zutsu narete kimashita.",
          "fr": "C’était difficile au début, mais je m’y suis habituée petit à petit."
        },
        {
          "speaker": "佐藤",
          "original": "会議では、自分の意見を言うようにしていますか。",
          "latin": "Kaigi de wa, jibun no iken o iu yō ni shite imasu ka.",
          "fr": "En réunion, essayez-vous d’exprimer votre propre opinion ?"
        },
        {
          "speaker": "マリー",
          "original": "はい。相手の話を最後まで聞いてから、話すようにしています。",
          "latin": "Hai. Aite no hanashi o saigo made kiite kara, hanasu yō ni shite imasu.",
          "fr": "Oui. J’essaie d’attendre que l’autre ait fini de parler avant de prendre la parole."
        },
        {
          "speaker": "佐藤",
          "original": "それは大切ですね。困ったときは誰に相談しますか。",
          "latin": "Sore wa taisetsu desu ne. Komatta toki wa dare ni sōdan shimasu ka.",
          "fr": "C’est important. À qui demandez-vous conseil lorsque vous avez un problème ?"
        },
        {
          "speaker": "マリー",
          "original": "同じチームの先輩に相談することが多いです。",
          "latin": "Onaji chīmu no senpai ni sōdan suru koto ga ōi desu.",
          "fr": "Je demande souvent conseil à un collègue plus expérimenté de mon équipe."
        },
        {
          "speaker": "佐藤",
          "original": "これから挑戦してみたい仕事はありますか。",
          "latin": "Kore kara chōsen shite mitai shigoto wa arimasu ka.",
          "fr": "Y a-t-il un travail que vous aimeriez essayer à l’avenir ?"
        },
        {
          "speaker": "マリー",
          "original": "将来は、海外の支社と協力する仕事を担当したいと思っています。",
          "latin": "Shōrai wa, kaigai no shisha to kyōryoku suru shigoto o tantō shitai to omotte imasu.",
          "fr": "À l’avenir, j’aimerais être chargée d’un travail en coopération avec nos filiales à l’étranger."
        }
      ],
      "grammar": [
        {
          "title": "La durée écoulée avec てから…になる",
          "example": "日本に来てから三年になります",
          "explanation": "Cette structure indique le temps écoulé depuis un événement : « cela fait trois ans que… »."
        },
        {
          "title": "L’habitude volontaire avec ようにしている",
          "example": "話すようにしています",
          "explanation": "Verbe dictionnaire + ようにする exprime un effort volontaire ; à ている, une habitude installée."
        },
        {
          "title": "L’expérience progressive avec てくる",
          "example": "慣れてきました",
          "explanation": "てくる décrit une évolution qui s’est développée jusqu’au présent."
        },
        {
          "title": "Le discours rapporté avec と思っています",
          "example": "担当したいと思っています",
          "explanation": "Cette forme exprime une intention ou un souhait réfléchi : « je pense que j’aimerais… »."
        }
      ],
      "vocabulary": [
        {
          "term": "進め方",
          "latin": "susumekata",
          "meaning": "façon de procéder",
          "kind": "Nom"
        },
        {
          "term": "慣れる",
          "latin": "nareru",
          "meaning": "s’habituer",
          "kind": "Nom"
        },
        {
          "term": "少しずつ",
          "latin": "sukoshi zutsu",
          "meaning": "petit à petit",
          "kind": "Nom"
        },
        {
          "term": "意見",
          "latin": "iken",
          "meaning": "opinion",
          "kind": "Nom"
        },
        {
          "term": "相手",
          "latin": "aite",
          "meaning": "interlocuteur",
          "kind": "Nom"
        },
        {
          "term": "先輩",
          "latin": "senpai",
          "meaning": "collègue expérimenté",
          "kind": "Nom"
        },
        {
          "term": "挑戦する",
          "latin": "chōsen suru",
          "meaning": "relever un défi",
          "kind": "Nom"
        },
        {
          "term": "支社",
          "latin": "shisha",
          "meaning": "filiale",
          "kind": "Nom"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle structure indique le temps écoulé depuis un événement ?",
          "options": [
            "てから…になる",
            "なくてもいい",
            "ておく"
          ],
          "accepted": [
            "てから…になる"
          ],
          "solution": "てから…になる",
          "explanation": "Elle permet de dire « cela fait… depuis que »."
        },
        {
          "type": "text",
          "question": "Complétez « s’habituer progressivement » : 慣れて ___",
          "prompt": "慣れて ___",
          "accepted": [
            "きました"
          ],
          "solution": "きました",
          "explanation": "てくる indique une évolution jusqu’au présent."
        },
        {
          "type": "choice",
          "question": "Que signifie 先輩 ?",
          "options": [
            "Collègue expérimenté / aîné",
            "Nouveau salarié",
            "Client"
          ],
          "accepted": [
            "Collègue expérimenté / aîné"
          ],
          "solution": "Collègue expérimenté / aîné",
          "explanation": "先輩 désigne une personne plus ancienne ou expérimentée."
        },
        {
          "type": "text",
          "question": "Écrivez « opinion » en japonais.",
          "prompt": "___",
          "accepted": [
            "意見"
          ],
          "solution": "意見",
          "explanation": "意見 se lit iken."
        }
      ]
    }
  },

};
